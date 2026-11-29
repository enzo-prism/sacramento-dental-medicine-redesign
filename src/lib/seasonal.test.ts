import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { runInNewContext } from "node:vm";
import {
  SEASON_ATTRIBUTE,
  SEASON_OPT_OUT_KEY,
  SEASON_PREVIEW_KEY,
  activeSeason,
  buildSeasonScript,
  christmas2026,
  halloween2026,
  isSeasonInRange,
} from "./seasonal.ts";

// Pacific Standard Time is UTC-8 from November 1, 2026 through the new year.
const NOV_26_LAST_MINUTE = "2026-11-27T07:59:00Z";
const NOV_27_MIDNIGHT = "2026-11-27T08:00:00Z";
const DEC_31_LAST_MINUTE = "2027-01-01T07:59:00Z";
const JAN_1_MIDNIGHT = "2027-01-01T08:00:00Z";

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
  const fixed = new Date(now).getTime();
  class FixedDate extends Date {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(fixed);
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
    },
  };

  const context: Record<string, unknown> = { window, document, Date: FixedDate, Intl, URLSearchParams };
  if (saveData !== undefined) context.navigator = { connection: { saveData } };
  runInNewContext(buildSeasonScript(christmas2026), context);

  lastAttributes = attributes;
  return attributes.get(SEASON_ATTRIBUTE) ?? null;
}
let lastAttributes = new Map<string, string>();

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
    assert.match(read("src/app/[service]/page.tsx"), /seasonal=\{slug !== "dental-emergencies"\}/);
    for (const path of ["src/app/schedule/page.tsx", "src/app/wisdom-teeth-removal-sacramento/page.tsx", "src/components/ScheduleOfficeContacts.tsx", "src/components/sections/Emergency.tsx", "src/components/MobileCTA.tsx"]) {
      assert.doesNotMatch(read(path), /Seasonal|sdm-season/, `${path} must stay undecorated`);
    }
  });
});
