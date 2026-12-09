import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { runInNewContext } from "node:vm";
import {
  ARC_RECHECK_MS,
  CONSENT_CHOICE_KEY,
  DAYPART_ATTRIBUTE,
  HOLD_ATTRIBUTE,
  HOLD_MS,
  PAUSED_ATTRIBUTE,
  PHASE_ATTRIBUTE,
  SEASON_ATTRIBUTE,
  SEASON_MOTION_KEY,
  SEASON_OPT_OUT_KEY,
  SEASON_PREVIEW_KEY,
  activeSeason,
  buildSeasonScript,
  christmas2026,
  halloween2026,
  isSeasonInRange,
  seasonDaypart,
  seasonPhase,
} from "./seasonal.ts";
import { OPENAI_CONSENT_KEY } from "./openai-measurement.ts";

// Pacific Standard Time is UTC-8 from November 1, 2026 through the new year.
const NOV_26_LAST_MINUTE = "2026-11-27T07:59:00Z";
const NOV_27_MIDNIGHT = "2026-11-27T08:00:00Z";
const DEC_31_LAST_MINUTE = "2027-01-01T07:59:00Z";
const JAN_1_MIDNIGHT = "2027-01-01T08:00:00Z";
const DEC_23_LAST_MINUTE = "2026-12-24T07:59:00Z";
const DEC_24_MIDNIGHT = "2026-12-24T08:00:00Z";
const DEC_25_LAST_MINUTE = "2026-12-26T07:59:00Z";
const DEC_26_MIDNIGHT = "2026-12-26T08:00:00Z";

describe("seasonPhase / seasonDaypart", () => {
  it("switch at local midnight on Dec 24 and Dec 26", () => {
    assert.equal(seasonPhase(christmas2026, new Date(DEC_23_LAST_MINUTE)), "advent");
    assert.equal(seasonPhase(christmas2026, new Date(DEC_24_MIDNIGHT)), "eve");
    assert.equal(seasonPhase(christmas2026, new Date(DEC_25_LAST_MINUTE)), "eve");
    assert.equal(seasonPhase(christmas2026, new Date(DEC_26_MIDNIGHT)), "newyear");
    assert.equal(seasonPhase(christmas2026, new Date(DEC_31_LAST_MINUTE)), "newyear");
  });

  it("put dusk 30 minutes either side of the local sunset", () => {
    // Dec 10 sunset 16:44 PST; Dec 28 sunset 16:51 PST.
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-11T00:13:00Z")), "day");
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-11T00:14:00Z")), "dusk");
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-11T01:13:00Z")), "dusk");
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-11T01:14:00Z")), "night");
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-29T00:20:00Z")), "day");
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-29T00:21:00Z")), "dusk");
    assert.equal(seasonDaypart(christmas2026, new Date("2026-12-29T01:21:00Z")), "night");
  });

  it("agree with the inline script", () => {
    for (const iso of [DEC_23_LAST_MINUTE, DEC_24_MIDNIGHT, DEC_26_MIDNIGHT, "2026-12-11T00:14:00Z", "2026-12-11T01:14:00Z", "2026-12-11T15:10:00Z"]) {
      runScript({ now: iso, local: DENIED() });
      assert.equal(lastAttributes.get(PHASE_ATTRIBUTE), seasonPhase(christmas2026, new Date(iso)), iso);
      assert.equal(lastAttributes.get(DAYPART_ATTRIBUTE), seasonDaypart(christmas2026, new Date(iso)), iso);
    }
  });
});

describe("isSeasonInRange", () => {
  it("follows the practice's Pacific calendar day, not UTC", () => {
    assert.equal(isSeasonInRange(christmas2026, new Date(NOV_26_LAST_MINUTE)), false);
    assert.equal(isSeasonInRange(christmas2026, new Date(NOV_27_MIDNIGHT)), true);
    assert.equal(isSeasonInRange(christmas2026, new Date(DEC_31_LAST_MINUTE)), true);
    assert.equal(isSeasonInRange(christmas2026, new Date(JAN_1_MIDNIGHT)), false);
  });

  it("hands over from Halloween with no overlap", () => {
    assert.ok(halloween2026.endsOn < christmas2026.startsOn);
    assert.equal(isSeasonInRange(halloween2026, new Date(NOV_27_MIDNIGHT)), false);
  });

  it("is the active season", () => {
    assert.equal(activeSeason, christmas2026);
  });
});

type Store = Map<string, string> | "throws";

function storageArea(store: Map<string, string>) {
  return {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  };
}

/** Runs the real inline script against a fake browser. */
function runScript({
  now,
  search = "",
  local = new Map<string, string>(),
  session = new Map<string, string>(),
  saveData,
}: {
  now: string;
  search?: string;
  local?: Store;
  session?: Store;
  saveData?: boolean;
}) {
  const attributes = new Map<string, string>();
  clock.now = new Date(now).getTime();
  clock.timeouts = [];
  clock.intervals = [];
  class FixedDate extends Date {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(clock.now);
      else super(...(args as [string]));
    }
  }
  const window: Record<string, unknown> = { location: { search, pathname: "/" } };
  for (const [name, store] of [
    ["localStorage", local],
    ["sessionStorage", session],
  ] as const) {
    Object.defineProperty(window, name, {
      get() {
        if (store === "throws") throw new Error("SecurityError: storage is blocked");
        return storageArea(store);
      },
    });
  }
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => void attributes.set(name, value),
      removeAttribute: (name: string) => void attributes.delete(name),
    },
  };

  const context: Record<string, unknown> = {
    window,
    document,
    Date: FixedDate,
    Intl,
    URLSearchParams,
    setTimeout: (fn: () => void, ms: number) => void clock.timeouts.push({ fn, ms }),
    setInterval: (fn: () => void, ms: number) => void clock.intervals.push({ fn, ms }),
  };
  if (saveData !== undefined) context.navigator = { connection: { saveData } };
  runInNewContext(buildSeasonScript(christmas2026), context);

  lastAttributes = attributes;
  return attributes.get(SEASON_ATTRIBUTE) ?? null;
}
let lastAttributes = new Map<string, string>();
const clock = {
  now: 0,
  timeouts: [] as { fn: () => void; ms: number }[],
  intervals: [] as { fn: () => void; ms: number }[],
};
const DENIED = () => new Map([[CONSENT_CHOICE_KEY, "denied"]]);

describe("buildSeasonScript", () => {
  it("turns the season on only inside the date range", () => {
    assert.equal(runScript({ now: NOV_26_LAST_MINUTE }), null);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT }), "christmas");
    assert.equal(runScript({ now: DEC_31_LAST_MINUTE }), "christmas");
    assert.equal(runScript({ now: JAN_1_MIDNIGHT }), null);
  });

  it("previews out of season with ?season=christmas for the rest of the session", () => {
    const session = new Map<string, string>();
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, search: "?season=christmas", session }), "christmas");
    assert.equal(session.get(SEASON_PREVIEW_KEY), "1");
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, session }), "christmas");
  });

  it("opts a browser out with ?season=off and resets with ?season=auto", () => {
    const local = new Map<string, string>();
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, search: "?season=off", local }), null);
    assert.equal(local.get(SEASON_OPT_OUT_KEY), "off");
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, local }), null);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, search: "?season=auto", local }), "christmas");
    assert.equal(local.has(SEASON_OPT_OUT_KEY), false);
  });

  it("an explicit ?season=off wins over an active preview", () => {
    const session = new Map([[SEASON_PREVIEW_KEY, "1"]]);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, search: "?season=off", session }), null);
    assert.equal(session.has(SEASON_PREVIEW_KEY), false);
  });

  it("still follows the calendar (and honors ?season=) when storage is blocked", () => {
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, local: "throws", session: "throws" }), "christmas");
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, local: "throws", session: "throws" }), null);
    assert.equal(
      runScript({ now: JAN_1_MIDNIGHT, search: "?season=christmas", local: "throws", session: "throws" }),
      "christmas",
    );
  });

  it("marks Save-Data visitors so every seasonal animation stays still", () => {
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, saveData: true }), "christmas");
    assert.equal(lastAttributes.has(`${SEASON_ATTRIBUTE}-still`), true);
    assert.equal(runScript({ now: NOV_27_MIDNIGHT, saveData: false }), "christmas");
    assert.equal(lastAttributes.has(`${SEASON_ATTRIBUTE}-still`), false);
    assert.equal(runScript({ now: JAN_1_MIDNIGHT, saveData: true }), null);
    assert.equal(lastAttributes.size, 0);
  });

  it("tags the phase on the Pacific calendar: advent, eve Dec 24-25, newyear Dec 26-31", () => {
    const at = (iso: string) => (runScript({ now: iso, local: DENIED() }), lastAttributes.get(PHASE_ATTRIBUTE));
    assert.equal(at(NOV_27_MIDNIGHT), "advent");
    assert.equal(at(DEC_23_LAST_MINUTE), "advent");
    assert.equal(at(DEC_24_MIDNIGHT), "eve");
    assert.equal(at(DEC_25_LAST_MINUTE), "eve");
    assert.equal(at(DEC_26_MIDNIGHT), "newyear");
    assert.equal(at(DEC_31_LAST_MINUTE), "newyear");
    runScript({ now: JAN_1_MIDNIGHT, local: DENIED() });
    assert.equal(lastAttributes.has(PHASE_ATTRIBUTE), false, "off on Jan 1");
  });

  it("tags the daypart around the local December sunset (16:44 on Dec 10)", () => {
    const at = (iso: string) => (runScript({ now: iso, local: DENIED() }), lastAttributes.get(DAYPART_ATTRIBUTE));
    assert.equal(at("2026-12-10T19:00:00Z"), "day"); // 11:00
    assert.equal(at("2026-12-11T00:13:00Z"), "day"); // 16:13
    assert.equal(at("2026-12-11T00:14:00Z"), "dusk"); // 16:14, sunset - 30
    assert.equal(at("2026-12-11T01:13:00Z"), "dusk"); // 17:13
    assert.equal(at("2026-12-11T01:14:00Z"), "night"); // 17:14, sunset + 30
    assert.equal(at("2026-12-11T08:00:00Z"), "night"); // midnight
    assert.equal(at("2026-12-11T15:09:00Z"), "night"); // 07:09, before sunrise
    assert.equal(at("2026-12-11T15:10:00Z"), "day"); // 07:10
  });

  it("re-checks the daypart every 10 minutes while the tab is open", () => {
    runScript({ now: "2026-12-11T00:13:00Z", local: DENIED() });
    assert.equal(lastAttributes.get(DAYPART_ATTRIBUTE), "day");
    assert.equal(clock.intervals.length, 1);
    assert.equal(clock.intervals[0].ms, ARC_RECHECK_MS);
    clock.now += ARC_RECHECK_MS;
    clock.intervals[0].fn();
    assert.equal(lastAttributes.get(DAYPART_ATTRIBUTE), "dusk");
  });

  it("previews &phase= and &daypart= only while the season is on", () => {
    runScript({ now: NOV_27_MIDNIGHT, search: "?season=christmas&phase=eve&daypart=night", local: DENIED() });
    assert.equal(lastAttributes.get(PHASE_ATTRIBUTE), "eve");
    assert.equal(lastAttributes.get(DAYPART_ATTRIBUTE), "night");
    assert.equal(clock.intervals.length, 0, "a fully previewed arc does not tick");
    runScript({ now: NOV_27_MIDNIGHT, search: "?phase=newyear&daypart=bogus", local: DENIED() });
    assert.equal(lastAttributes.get(PHASE_ATTRIBUTE), "newyear");
    assert.notEqual(lastAttributes.get(DAYPART_ATTRIBUTE), "bogus");
    runScript({ now: JAN_1_MIDNIGHT, search: "?phase=eve&daypart=night" });
    assert.equal(lastAttributes.size, 0);
    runScript({ now: NOV_27_MIDNIGHT, search: "?season=off&phase=eve" });
    assert.equal(lastAttributes.size, 0);
  });

  it("restores a saved pause before first paint", () => {
    runScript({ now: NOV_27_MIDNIGHT, local: new Map([[SEASON_MOTION_KEY, "paused"]]) });
    assert.equal(lastAttributes.has(PAUSED_ATTRIBUTE), true);
    runScript({ now: NOV_27_MIDNIGHT, local: DENIED() });
    assert.equal(lastAttributes.has(PAUSED_ATTRIBUTE), false);
  });

  it("holds the hero reveal while the consent card may show, and lets go after 8s", () => {
    runScript({ now: NOV_27_MIDNIGHT });
    assert.equal(lastAttributes.has(HOLD_ATTRIBUTE), true);
    const release = clock.timeouts.find((timer) => timer.ms === HOLD_MS);
    assert.ok(release, "self-release timer");
    release.fn();
    assert.equal(lastAttributes.has(HOLD_ATTRIBUTE), false);
    for (const choice of ["granted", "denied"]) {
      runScript({ now: NOV_27_MIDNIGHT, local: new Map([[CONSENT_CHOICE_KEY, choice]]) });
      assert.equal(lastAttributes.has(HOLD_ATTRIBUTE), false, `no hold once ${choice}`);
    }
    assert.equal(CONSENT_CHOICE_KEY, OPENAI_CONSENT_KEY);
  });

  it("escapes markup in the inlined config", () => {
    assert.doesNotMatch(buildSeasonScript(christmas2026), /<\/?script/i);
  });
});

describe("seasonal layer boundaries", () => {
  it("ships the seasonal favicon and art", () => {
    assert.ok(activeSeason);
    assert.ok(activeSeason.startsOn <= activeSeason.endsOn);
    assert.ok(existsSync(join(process.cwd(), "public", activeSeason.icon)), `${activeSeason.icon} is missing`);
    const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");
    for (const [, url] of css.matchAll(/url\("(\/seasonal\/[^"]+)"\)/g)) {
      assert.ok(existsSync(join(process.cwd(), "public", url)), `${url} is missing`);
    }
  });

  it("keeps decorations off the scheduler, privacy, and emergency pages", () => {
    const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");
    assert.match(read("src/app/schedule/page.tsx"), /<Footer seasonal=\{false\} \/>/);
    assert.match(read("src/app/privacy-practices/page.tsx"), /<Footer seasonal=\{false\} \/>/);
    assert.match(read("src/app/wisdom-teeth-removal-sacramento/page.tsx"), /<Footer seasonal=\{false\} \/>/);
    assert.match(read("src/app/[service]/page.tsx"), /const isEmergency = slug === "dental-emergencies" \|\| slug === "emergency-root-canal"/);
    assert.match(read("src/app/[service]/page.tsx"), /seasonal=\{!isEmergency\}/);
    for (const path of ["src/app/schedule/page.tsx", "src/app/wisdom-teeth-removal-sacramento/page.tsx", "src/components/ScheduleOfficeContacts.tsx", "src/components/sections/Emergency.tsx", "src/components/MobileCTA.tsx"]) {
      assert.doesNotMatch(read(path), /Seasonal|sdm-season/, `${path} must stay undecorated`);
    }
  });
});
