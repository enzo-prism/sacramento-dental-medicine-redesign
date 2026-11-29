/* ------------------------------------------------------------------ *
 * Seasonal layer — small, optional delight on top of the design system,
 * never a re-theme. See AGENTS.md "Seasonal layer".
 *
 * Pages are prerendered, so the season is decided in the browser by a
 * tiny <head> script (`buildSeasonScript`) that sets
 * <html data-sdm-season="christmas"> before first paint. Decorations switch
 * on and off on the practice's local calendar day without a redeploy, and
 * every seasonal style is keyed off that attribute.
 *
 * This module has no imports so the Node test runner can load it directly.
 * ------------------------------------------------------------------ */

export const SEASON_ATTRIBUTE = "data-sdm-season";

/** `?season=christmas` previews, `?season=off` opts out, `?season=auto` resets. */
export const SEASON_QUERY_PARAM = "season";
/** localStorage: "off" keeps decorations off in this browser. */
export const SEASON_OPT_OUT_KEY = "sdm-season";
/** sessionStorage: "1" forces the season on for this tab (previews/QA). */
export const SEASON_PREVIEW_KEY = "sdm-season-preview";

export type SeasonName = "halloween" | "christmas";

export type SeasonalTheme = {
  id: string;
  name: SeasonName;
  /** Inclusive local calendar days (YYYY-MM-DD) in `timeZone`. */
  startsOn: string;
  endsOn: string;
  timeZone: string;
  /** Seasonal favicon swapped in after hydration. */
  icon: string;
};

/** October 2026. Retired; kept as history (its favicon stays in public/). */
export const halloween2026: SeasonalTheme = {
  id: "halloween-2026",
  name: "halloween",
  startsOn: "2026-10-01",
  endsOn: "2026-10-31",
  timeZone: "America/Los_Angeles",
  icon: "/seasonal/halloween-2026/icon.svg",
};

/**
 * December 2026: "City of Trees, lit for the season". Starts the day after
 * Thanksgiving and switches itself off on New Year's Day.
 */
export const christmas2026: SeasonalTheme = {
  id: "christmas-2026",
  name: "christmas",
  startsOn: "2026-11-27",
  endsOn: "2026-12-31",
  timeZone: "America/Los_Angeles",
  icon: "/seasonal/christmas-2026/icon.svg",
};

/** The season this build knows about, or null to ship no seasonal script. */
export const activeSeason: SeasonalTheme | null = christmas2026;

/** sessionStorage key: the Christmas Eve hero moment has played this session. */
export function eveMomentStorageKey(theme: SeasonalTheme) {
  return `sdm-season-eve:${theme.id}`;
}

/* ---------------------------------------------------------------- *
 * Time arc: the head script also tags the page with where December
 * is (`data-sdm-phase`) and the local time of day (`data-sdm-daypart`),
 * on the practice's own calendar and clock, so the lights read as lit
 * at dusk and the greeting hands over to New Year on Dec 26.
 * ---------------------------------------------------------------- */

export const PHASE_ATTRIBUTE = "data-sdm-phase";
export const DAYPART_ATTRIBUTE = "data-sdm-daypart";
/** Set before first paint when the visitor paused the looping decorations. */
export const PAUSED_ATTRIBUTE = "data-sdm-paused";
/**
 * Set before first paint while the advertising-measurement choice card may
 * still be on screen (no stored choice yet), so the hero's one-off reveal
 * waits instead of playing underneath it. Released when the card is
 * answered, when it turns out not to cover the art, or after HOLD_MS.
 */
export const HOLD_ATTRIBUTE = "data-sdm-hold";
export const HOLD_MS = 8_000;
/** localStorage: "paused" keeps the looping decorations still. */
export const SEASON_MOTION_KEY = "sdm-season-motion";
/**
 * The measurement choice card's storage key. Mirrors OPENAI_CONSENT_KEY in
 * openai-measurement.ts (kept literal so this module stays import-free;
 * seasonal.test.ts asserts they match).
 */
export const CONSENT_CHOICE_KEY = "sdm_openai_measurement_consent_v1";

export type SeasonPhase = "advent" | "eve" | "newyear";
export type SeasonDaypart = "day" | "dusk" | "night";
export const SEASON_PHASES: readonly SeasonPhase[] = ["advent", "eve", "newyear"];
export const SEASON_DAYPARTS: readonly SeasonDaypart[] = ["day", "dusk", "night"];

/**
 * Antelope / Sacramento sunset by week, in local minutes after midnight
 * (16:46 at the end of November, earliest ~16:44 in early December,
 * 16:51 by Christmas). Each row applies from its MM-DD onwards.
 */
export const SUNSET_MINUTES: readonly [string, number][] = [
  ["11-01", 1006],
  ["12-04", 1004],
  ["12-11", 1005],
  ["12-18", 1007],
  ["12-25", 1011],
];
/** Dusk runs from 30 minutes before sunset to 30 minutes after it. */
export const DUSK_HALF_WINDOW = 30;
/** About 07:10 local sunrise all December; before it is still night. */
export const SUNRISE_MINUTES = 430;
/** The open tab re-checks the daypart (and phase) this often. */
export const ARC_RECHECK_MS = 10 * 60 * 1000;

function localClock(now: Date, timeZone: string) {
  const parts: Record<string, string> = {};
  for (const part of new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).formatToParts(now)) {
    parts[part.type] = part.value;
  }
  return { monthDay: `${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function sunsetMinutes(monthDay: string) {
  let sunset = SUNSET_MINUTES[0][1];
  for (const [from, minutes] of SUNSET_MINUTES) if (monthDay >= from) sunset = minutes;
  return sunset;
}

/** advent Nov 27–Dec 23, eve Dec 24–25, newyear Dec 26–31 (local calendar). */
export function seasonPhase(theme: SeasonalTheme, now: Date): SeasonPhase {
  const { monthDay } = localClock(now, theme.timeZone);
  if (monthDay >= "12-24" && monthDay <= "12-25") return "eve";
  if (monthDay >= "12-26" && monthDay <= "12-31") return "newyear";
  return "advent";
}

/** dusk = sunset ± 30 min; day = sunrise until dusk; otherwise night. */
export function seasonDaypart(theme: SeasonalTheme, now: Date): SeasonDaypart {
  const { monthDay, minutes } = localClock(now, theme.timeZone);
  if (!Number.isFinite(minutes)) return "day";
  const sunset = sunsetMinutes(monthDay);
  if (minutes >= sunset - DUSK_HALF_WINDOW && minutes < sunset + DUSK_HALF_WINDOW) return "dusk";
  if (minutes >= SUNRISE_MINUTES && minutes < sunset - DUSK_HALF_WINDOW) return "day";
  return "night";
}

/** YYYY-MM-DD for `now` on the theme's local calendar. */
export function seasonLocalDate(now: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).format(now);
}

export function isSeasonInRange(theme: SeasonalTheme, now: Date) {
  const today = seasonLocalDate(now, theme.timeZone);
  return today >= theme.startsOn && today <= theme.endsOn;
}

/** Client helper: the season the head script applied, if any. */
export function readActiveSeason(): string | null {
  if (typeof document === "undefined") return null;
  return document.documentElement.getAttribute(SEASON_ATTRIBUTE);
}

/** Client helper: true when the active season is switched on for this page. */
export function seasonIsOn() {
  return Boolean(activeSeason) && readActiveSeason() === activeSeason?.name;
}

/** Client helper: the phase the head script applied ("advent" when unknown). */
export function readSeasonPhase(): SeasonPhase {
  if (typeof document === "undefined") return "advent";
  const phase = document.documentElement.getAttribute(PHASE_ATTRIBUTE) as SeasonPhase | null;
  return phase && SEASON_PHASES.includes(phase) ? phase : "advent";
}

/** Client helper: one-off seasonal motion is allowed for this visitor. */
export function seasonalMotionAllowed() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  if (document.documentElement.hasAttribute(`${SEASON_ATTRIBUTE}-still`)) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !connection?.saveData;
}

/**
 * Inline <head> script. It runs synchronously before first paint, so
 * seasonal art never flashes in or shifts layout, and it fails closed (no
 * attribute) on any error. Save-Data visitors also get
 * `data-sdm-season-still`, which keeps every CSS animation off. Storage
 * access is individually guarded because
 * blocked site data makes even the `localStorage` getter throw.
 *
 * While the season is on it also sets the time arc (`data-sdm-phase`,
 * `data-sdm-daypart`, re-checked every 10 minutes), the visitor's saved
 * pause (`data-sdm-paused`), and the consent-card hold (`data-sdm-hold`,
 * self-released after HOLD_MS even if the app never hydrates). Review
 * previews: `&phase=eve|newyear|advent` and `&daypart=day|dusk|night`,
 * ignored whenever the season is off.
 */
export function buildSeasonScript(theme: SeasonalTheme) {
  const config = JSON.stringify({
    attribute: SEASON_ATTRIBUTE,
    name: theme.name,
    startsOn: theme.startsOn,
    endsOn: theme.endsOn,
    timeZone: theme.timeZone,
    param: SEASON_QUERY_PARAM,
    optOutKey: SEASON_OPT_OUT_KEY,
    previewKey: SEASON_PREVIEW_KEY,
    phaseAttr: PHASE_ATTRIBUTE,
    daypartAttr: DAYPART_ATTRIBUTE,
    pausedAttr: PAUSED_ATTRIBUTE,
    holdAttr: HOLD_ATTRIBUTE,
    holdMs: HOLD_MS,
    motionKey: SEASON_MOTION_KEY,
    consentKey: CONSENT_CHOICE_KEY,
    phases: SEASON_PHASES,
    dayparts: SEASON_DAYPARTS,
    sunset: SUNSET_MINUTES,
    dusk: DUSK_HALF_WINDOW,
    sunrise: SUNRISE_MINUTES,
    recheck: ARC_RECHECK_MS,
  }).replace(/</g, "\\u003c");

  return `(function(c){try{
var d=document.documentElement;
function area(n){try{return window[n]||null}catch(e){return null}}
function get(s,k){try{return s?s.getItem(k):null}catch(e){return null}}
function put(s,k,v){try{if(s){if(v===null)s.removeItem(k);else s.setItem(k,v)}}catch(e){}}
var ls=area("localStorage"),ss=area("sessionStorage"),u=null,q=null;
try{u=new URLSearchParams(window.location.search);q=u.get(c.param)}catch(e){}
if(q==="off"){put(ls,c.optOutKey,"off");put(ss,c.previewKey,null)}
else if(q===c.name){put(ls,c.optOutKey,null);put(ss,c.previewKey,"1")}
else if(q==="auto"){put(ls,c.optOutKey,null);put(ss,c.previewKey,null)}
if(q==="off"||get(ls,c.optOutKey)==="off")return;
var on=q===c.name||get(ss,c.previewKey)==="1";
if(!on){var t=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:c.timeZone}).format(new Date());
on=/^\\d{4}-\\d{2}-\\d{2}$/.test(t)&&t>=c.startsOn&&t<=c.endsOn}
if(!on)return;
d.setAttribute(c.attribute,c.name);
try{var n=navigator.connection;if(n&&n.saveData)d.setAttribute(c.attribute+"-still","")}catch(e){}
if(get(ls,c.motionKey)==="paused")d.setAttribute(c.pausedAttr,"");
var k=get(ls,c.consentKey);
if(k!=="granted"&&k!=="denied"){d.setAttribute(c.holdAttr,"");try{setTimeout(function(){d.removeAttribute(c.holdAttr)},c.holdMs)}catch(e){}}
function pick(v,list){for(var i=0;i<list.length;i++)if(list[i]===v)return v;return null}
var fp=pick(u&&u.get("phase"),c.phases),fd=pick(u&&u.get("daypart"),c.dayparts);
function arc(){try{var p={};new Intl.DateTimeFormat("en-US",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:c.timeZone}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var md=p.month+"-"+p.day,m=+p.hour*60+ +p.minute,s=c.sunset[0][1];
for(var i=0;i<c.sunset.length;i++)if(md>=c.sunset[i][0])s=c.sunset[i][1];
var ph=md>="12-24"&&md<="12-25"?"eve":md>="12-26"&&md<="12-31"?"newyear":"advent";
var dp=m!==m?"day":m>=s-c.dusk&&m<s+c.dusk?"dusk":m>=c.sunrise&&m<s-c.dusk?"day":"night";
d.setAttribute(c.phaseAttr,fp||ph);d.setAttribute(c.daypartAttr,fd||dp)}catch(e){}}
arc();
if(!(fp&&fd)){try{setInterval(arc,c.recheck)}catch(e){}}
}catch(e){}})(${config});`;
}
