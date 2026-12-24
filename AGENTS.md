<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Sacramento Dental Medicine

Marketing site redesign for Sacramento Dental Medicine (Antelope, CA) — Dr. Michael Narodovich and Dr. Lucas L. Sheppard. Next.js 16 App Router, React 19, Tailwind v4, npm.

This site is live at https://sacramentodentalmedicine.com/ in Vercel project `sacramento-dental-medicine-redesign`.

Sibling practice site: `enzo-prism/waikiki-dental`. Do not mix copy, phone numbers, hours, doctors, or brand tokens between the two.

## Source of truth

- Content, hours, services, doctors, reviews, schema: `src/data/site.ts`
- Design tokens: `src/app/globals.css`
- Online booking: Jarvis iframe plus office phone/email on `/schedule`
- Home title, description, and social copy: `seo` in `src/data/site.ts`
- Reviews metadata: `src/app/reviews/page.tsx` (derived from `socialProof`)
- Social-card layout: `src/lib/social-image.tsx`
- Favicon and app-icon generator: `scripts/generate-seo-assets.py`
- Canonical / OG origin: `src/lib/site-url.ts` (public production domain by default)

Do not invent insurance lists, CareCredit, or extra mailboxes. The verified
front-desk email is `office@sacramentodentalmedicine.com` (`contact.email`).
The Google rating and review counts are a dated snapshot in `socialProof`;
re-check the live Business Profile before changing them. Do not claim same-day
emergency visits are guaranteed.

## Metadata and social sharing

- Home and Reviews have separate title, description, Open Graph, and X copy.
- Home social images live at `src/app/opengraph-image.tsx` and
  `src/app/twitter-image.tsx`; Reviews overrides them inside
  `src/app/reviews/`.
- Keep social images at 1200×630 and preserve explicit alt text, width, height,
  and `image/png` metadata.
- Social cards must use the existing mark, palette, contact data, and verified
  review snapshot. Do not add unverified ratings or generic stock-office claims.
- Regenerate `favicon.ico`, `icon.png`, and `apple-icon.png` with
  `python3 scripts/generate-seo-assets.py`. The script must read the canonical
  `public/images/logo-mark.png`, never a previously generated icon.
- A successful build is not production verification. After `main` deploys,
  read back the live Home and Reviews `<head>` tags and confirm every icon,
  Open Graph, and X image endpoint returns 200 with the expected content type.

## Scheduler

`/schedule` embeds Jarvis
(`https://schedule.jarvisanalytics.com/frame?eoid=9251&elid=9000000000334`)
as the only online booking. Directly beside/below it, show the office phone
(`contact.phoneHref`) and the verified front-desk email (`contact.emailHref`).
Do not add a second request form. Phone and email clicks fire allowlisted
custom events (`Schedule Phone Click`, `Schedule Email Click`) with no PII.
Site-wide, every `tel:` and `mailto:` click also fires `click_to_call` /
`click_to_email` from `ConversionClickTracker` in the root layout (mount it
nowhere else, or clicks double count). The Jarvis iframe carries
`data-jarvis-scheduler`; `JarvisBookingTracker` fires `jarvis_booking_start`
the first time focus enters it. Completed bookings are only visible in Jarvis.

## Redirects

Legacy hosts, legacy paths, and trailing slashes live in
`src/lib/redirects.ts`, served by `next.config.ts`. Every old URL must reach its
final canonical URL in one 308; `src/lib/redirects.test.ts` enforces it. When a
page or legacy path is added, add it there, never as a redirect to another
redirect.

## Text and print

- Render copy strings that may hold a phone number, "Medi-Cal" or a doctor's
  name through `keepTogether` (`src/lib/keep-together.ts`) so they never split
  across lines. The data strings stay plain, because JSON-LD reuses them. In a
  flex row, wrap the result in a `<span>`.
- Print rules sit at the end of `globals.css`. Dark bands print dark on white.

## Seasonal layer

Small, optional delight on top of the design system, never a re-theme. The
current layer is Christmas (`christmas-2026`, "City of Trees, lit for the
season", November 27 – December 31 on the practice's America/Los_Angeles
calendar), configured in `src/lib/seasonal.ts`. Halloween (`halloween-2026`,
October 1–31) is kept there as history.

- **Gating:** an inline `<head>` script (`SeasonScript`,
  `src/components/Seasonal.tsx`) sets `<html data-sdm-season="christmas">`
  before first paint while the season is in range, so it switches on and off
  without a redeploy and never flashes or shifts layout. Save-Data visitors
  also get `data-sdm-season-still`, which keeps every CSS animation off.
  Every seasonal piece carries `.sdm-season-only` (hidden by default), and
  all seasonal CSS (end of `globals.css`) is keyed off that attribute; the
  larger art is CSS-background SVG, so it only downloads in season. Set
  `activeSeason` to `null` to ship no script at all. After December 31 the
  layer is inert on its own; set `activeSeason` to `null` or point it at the
  next theme.
- **404 trap:** Next serves unmatched URLs as a client-rendered error shell,
  so the server head script never runs there. `SeasonRuntime`
  (`src/components/SeasonalClient.tsx`, mounted in the root layout) re-runs the
  same script once when the attribute is missing, then swaps the favicon.
- **Preview / opt-out:** `?season=christmas` previews it for the rest of the
  tab session (even out of season), `?season=off` keeps it off in that
  browser, `?season=auto` resets.
- **Inventory:** Home hero gets a "Merry Christmas from Antelope" chip whose
  gold star turns in, a gold bow that pops on before its ribbon draws itself
  under "Antelope,", a pine bough with gold and periwinkle ornaments that
  settles over the photo's top-right corner (`HeroBough`), a string of lights
  across the top of the photo that switches on in a sweep (`HeroLights`,
  desktop), a snow flurry inside the photo once per session (`SnowFlurry`,
  desktop), and the practice tooth in a knit beanie and gold scarf peeking
  out from behind the photo (`HeroTooth`, desktop). The Home scheduling night
  band gets a gold star, twinkling stars, and a City of Trees treeline wrapped
  in lights along its bottom edge (`NightBandLights`). The footer gets
  Sacramento's skyline in gold (street trees, Tower Bridge, the Capitol) whose
  lights shimmer on, with a greeting (`FooterGreeting`). The favicon becomes a
  periwinkle ornament with a tooth (`public/seasonal/christmas-2026/icon.svg`),
  and the 404 page shows the bundled-up tooth in a snowy night. Nothing else
  changes.
- **Premium pass (time arc, light, loops):** the head script also sets
  `data-sdm-phase` (`advent` Nov 27–Dec 23, `eve` Dec 24–25, `newyear`
  Dec 26–31) and `data-sdm-daypart` (`day`, `dusk` = sunset ± 30 min from the
  weekly Antelope sunset table in `seasonal.ts`, `night`), re-checked every 10
  minutes. Review previews: `&phase=eve|newyear` and `&daypart=dusk|night`
  (ignored when the season is off). Dusk/night bring up bulb halos, coloured
  light pools and an evening wash on the hero photo (a night sky behind the
  phone strand). Eve plays a once-per-session shooting star + bulb chase;
  New Year swaps the chip/footer greeting to "Happy New Year" and adds gold
  glints and gold dust. Hero snow is three CSS layers (max 40 flakes desktop,
  20 phones) and loops, so the hero carries a "Pause holiday animations"
  toggle (`aria-pressed`, saved as `sdm-season-motion` in localStorage, hidden
  for reduced motion/Save-Data); loops also pause off screen. Phones get their
  own composition: strand from the pause control to the bough, tooth under
  the bough (tablets get a three-swag strand). Taps pluck the strand, make the
  tooth wave and sway the bough (`data-sdm-touch`, never focusable).
  `data-sdm-hold` (set when no measurement choice is stored) holds any hero
  reveal piece the consent card covers until it is answered or 8s pass; the
  card itself is never changed.
- **Never decorate** CTAs, the phone number, ratings or reviews, the
  scheduler or `/schedule`, the Emergency band, `/dental-emergencies`,
  `/privacy-practices`, or the mobile CTA bar. Those pages render
  `<Footer seasonal={false} />`; `src/lib/seasonal.test.ts` guards this. Keep
  the tone warm for anxious patients: no candy-shaming or decay imagery, and
  no invented holiday hours, closures, offers, or gift cards.
- **Rules:** decorative art is `aria-hidden`, never shifts layout (absolutely
  positioned, or in flow only when revealed before first paint), never sits
  behind text or buttons, and animates only `transform`/`opacity`. One-off
  motion stays under 5 seconds (WCAG 2.2.2) and is skipped for reduced motion
  and Save-Data (`seasonalMotionAllowed`, `data-sdm-season-still`). The
  `--sdm-noel-*` and `--sdm-bulb-*` tokens are for seasonal art only; ember
  stays the emergency color. Art is original hand-drawn SVG, never AI or
  stock.
- **Next year:** add a new `SeasonalTheme` id and dates plus a versioned
  `public/seasonal/<id>/` folder.

## Commands

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm test
npm run build
python3 scripts/generate-seo-assets.py  # only after changing the practice mark or icon treatment
```

## Cursor Cloud specific instructions

- Install is `npm ci`. Dev server is already started in the `dev` terminal on port 3000.
- After UI or content changes, run `npm run lint`, `npm test`, and `npm run build`. Open http://localhost:3000 and click through Home, `/schedule`, Emergency, Doctors, and New Patients (FAQ lives there).
- `/schedule` should show the Jarvis iframe and the office phone/email, with no Formspree request form.
- Preserve `sacramentodentalmedicine.com` as the canonical production domain and verify it after every release.
- Positioning: grow new-patient volume via search, phone, and simple lead capture. Keep booking friction low.
- Design: tokens in `src/app/globals.css` only. Periwinkle is atmosphere; navy is action. Ember is emergencies. Keep a single night band (Visit). Primary Book pills: header, hero, Visit, footer, mobile bar.
- Hero / waiting / still-life images are atmospheric stand-ins, not the Elverta office. Do not write alt text or copy that claims they are the practice's rooms.
- `officePhotos` in `src/data/site.ts` are real Elverta Road interiors and the storefront (`/images/office-*.webp`). Keep those alts honest (office rooms, not patients).
