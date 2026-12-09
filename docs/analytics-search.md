# Analytics and search operations

GA4 and Search Console last verified: November 6, 2026

This document separates code readiness from account-side enablement. A package,
resource ID, DNS token, or successful build is not proof that traffic is being
collected.

## Vercel Web Analytics

`@vercel/analytics` is installed and `SiteAnalytics` is mounted only when
`VERCEL_WEB_ANALYTICS_ENABLED=true`. The `beforeSend` boundary:

- removes query strings and URL fragments;
- reports `/schedule` as `/conversion`;
- keeps the public `/reviews` aggregate;
- excludes `/privacy-practices`; and
- never sends form values, contact details, treatment reasons, UTM values, or
  click IDs as custom events.
- allowlisted custom events only (see the table under Google Analytics 4).
  These fire from Vercel Analytics `track` and GA/gtag with no properties.

The Vercel project currently has an analytics resource ID, but its Web Analytics
feature is disabled. Vercel CLI classifies enabling it on this Pro team as a
paid action that requires an interactive owner confirmation. Do not set the env
flag until that feature is enabled. After approval:

```bash
vercel project web-analytics enable sacramento-dental-medicine-redesign --scope enzo-design-prisms-projects
vercel env add VERCEL_WEB_ANALYTICS_ENABLED production --scope enzo-design-prisms-projects
```

Redeploy after setting the variable. Verify `/_vercel/insights/script.js` is
200, one sanitized page-view request is accepted, and the project API reports
`features.webAnalytics: true`. Verify real dashboard/API data later; an empty
new resource immediately after release is expected.

Speed Insights is a separate Vercel product. It is not enabled because Vercel
currently prices it at $10 per project per month on Pro. Do not enable it
without a separate spend approval.

## Google Analytics 4

The authorized GA4 property is `552407134`; its production web stream is
`15554690024` with measurement ID `G-E1QV3QH6XD`. The root layout initializes it
only on `sacramentodentalmedicine.com` and `www.sacramentodentalmedicine.com`, so
local, preview, and generated Vercel URLs cannot contaminate production data.

The application owns page views: automatic initial views and Enhanced
Measurement browser-history views are disabled. Scroll, outbound, search, form,
video and download measurement remain off. Google Signals remains off.

Every event inherits sanitized tag-wide location, title, referrer and content
group before the tag loads. Page-specific fields must stay out of the initial
`config` call: config scope overrides later global `set` calls. Explicit page
views deduplicate React effect replays. Excluded/unknown routes disable the
loaded tag as well as skipping manual views.

| Public route | Reported path | Content group |
| --- | --- | --- |
| Home | `/` | Home |
| Reviews | `/reviews` | Reviews |
| Services directory | `/our-services` | Care overview |
| New patients | `/new-patients` | Visit information |
| Dental technology | `/technology` | Technology |
| Patient guides (index & 12 articles) | `/guides` | Patient guides |
| Interactive tools (index & 4 tools) | `/tools` | Interactive tools |
| Post-op recovery guides (index & 4 trackers) | `/post-op` | Recovery guides |
| Dental symptom guides (index & 8 pages) | `/symptoms` | Symptom guides |
| Areas served (index & 8 community pages) | `/areas-we-serve` | Areas served |
| Canonical practice fact sheet | `/facts` | Practice facts |
| Doctor biography | `/team` | Team |
| Scheduling | `/conversion` | Contact page |
| Wisdom-teeth paid landing | `/campaign` | Campaign landing |
| Reviewed treatment pages (23 treatment routes, incl. `/dental-fillings`, `/dental-bridges`, `/dental-bonding`, `/evening-dentist-antelope`, `/emergency-root-canal`) | `/care` | Care information |

`/conversion` is a legacy aggregate path, **not a completed lead or key event**.
Privacy, unknown routes and nonproduction hosts are excluded. No form values,
contact details, treatment reasons, click IDs or user IDs are sent. Do not
equate page visits with appointments.

Allowlisted custom events (no parameters):

| Event | Trigger |
| --- | --- |
| `click_to_call` | Any `tel:` click on any page (site-wide `ConversionClickTracker` in the root layout) |
| `click_to_email` | Any `mailto:` click on any page (same tracker) |
| `generate_lead` | Accepted landing-page appointment request (Formspree success) |
| `scheduler_link_click` | Click to the on-site schedule page from another page |
| `jarvis_booking_start` | First click or tab into the Jarvis scheduler frame on `/schedule`, once per visit |
| `Schedule Phone Click` | The office `tel:` link beside/below Jarvis (also fires `click_to_call`) |
| `Schedule Email Click` | The office `mailto:` link beside/below Jarvis (also fires `click_to_email`) |

On November 6, `click_to_call`, `click_to_email` and `generate_lead` were created and read back as GA4 Key Events, with ONCE_PER_EVENT counting and no assigned revenue values. The two
`Schedule ... Click` events are placement detail for `/schedule` and should not
also be Key Events, or `/schedule` contact clicks count twice.

`jarvis_booking_start` is a funnel step, not a booking. Jarvis runs in a
cross-origin iframe, so the site cannot see a completed appointment; take the
weekly count of online bookings from Jarvis itself. Do not mark
`jarvis_booking_start` as a Key Event unless the report clearly labels it as
"started online booking".

Accepted landing-page leads also dispatch `sdm:openai-lead`, which the existing
sandboxed `/measurement/openai.html` iframe turns into OpenAI `lead_created`.
The public pixel ID is `NEXT_PUBLIC_OPENAI_ADS_PIXEL_ID`, falling back to
`YWA2U3Z6abzG5ipuKrBkKb` on production. Measurement is consent-gated (opt-in).
Ad-group tracking should include `&click_id={oppref}` alongside
`utm_source=chatgpt`. Ads Manager reserves the `oppref` query key and rejects
`oppref={oppref}`. The website accepts the documented custom-key macro as
an alias only for `chatgpt` or `openai` traffic, while retaining native
`oppref` support. Both forms enter the same consent, expiry and URL-cleanup
path, and the isolated measurement frame receives the original reference as
`oppref`. Unrelated `click_id` values are not treated as OpenAI attribution.
See [OpenAI tracking parameters](https://developers.openai.com/ads/campaign-management#tracking-parameters).
This lets the click reference be stored
for up to 30 days in first-party `localStorage`.

Acquisition now preserves only recognized referral origins (no paths or query
strings), and fixed allowlisted `utm_source` + `utm_medium` pairs. Both must be
recognized. Unknown external referrers become `other-referral / referral`.
Raw campaign names, campaign IDs, terms and content stay suppressed. See
`src/lib/google-analytics.ts` for the exact allowlists. Examples:

- `utm_source=google&utm_medium=cpc` identifies paid Google visits.
- `utm_source=facebook&utm_medium=paid_social` identifies paid social visits.
- Recognized Google or AI referral origins can identify incoming organic/referral traffic.

The landing `page_view` also sets a fixed `ai_referrer` event parameter when
`document.referrer`'s host is one of `chatgpt.com` (including `chat.openai.com`),
`perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com`, `claude.ai`, or
`you.com`. As of December 7, 2026, when `document.referrer` is empty and a
landing carries OpenAI's documented unpaid `utm_source=chatgpt.com` tag with no
`utm_medium` and no paid click-ID markers (`gclid`, `fbclid`, `ttclid`,
`msclkid`, `oppref`, `click_id`), acquisition falls back to `chatgpt.com /
referral` and sets `ai_referrer = "chatgpt.com"` on the landing `page_view`
(paid tags retain priority). The value is the canonical host label only. It is
not set on tag-wide `set` calls or later route-change hits. Creating a GA4
custom channel group named **AI referrals** that matches those sources is an
account-side step; the website cannot create it.


Click-ID-only paid visits cannot reliably be distinguished from organic visits;
use approved source/medium tags when managing acquisition links. Historical
Direct traffic cannot be reconstructed, and browser/referrer restrictions still
limit attribution. This is privacy-reduced traffic measurement, not an
individual patient attribution system.

On September 6, the stream's email redaction was confirmed active and URL query
redaction was enabled for 30 additional keys: `name`, `first_name`, `last_name`,
`email`, `phone`, `telephone`, `address`, `dob`, `patient_id`, `visittype`, `date`,
`datelabel`, `time`, `reason`, `symptoms`, `medical_history`, `notes`, `message`,
`insurance`, `insurance_id`, `policy_number`, `utm_campaign`, `utm_term`,
`utm_content`, `gclid`, `fbclid`, `ttclid`, `ad_id`, `token`, `access_token`.
This is defense in depth, not a replacement for application sanitization.

For QA, open `/?analytics=off` in the test tab before browsing. The session-only
opt-out prevents loading Google Analytics and persists across navigation in that
tab. Open `/?analytics=on` to restore measurement. Reload after changing the
flag on the same path. Preview/local hosts never load the production tag.
The existing internal-traffic filter remains in Testing; do not activate it
without validating its rule. Retention and advertising settings were not expanded.

Use GA4 Traffic acquisition with **Session source / medium**, and Pages and
screens with **Content group** or **Page title**, to inspect new traffic. Allow
normal report processing time after release. September 6 marks a reporting
break: older views used a single title and mostly the homepage path.

The signed-in Chrome account can view/edit this property. Native API read/write access was verified on November 6, 2026; this supersedes the September API-access limitation. Do not infer API permissions from
a successful website request.

Validation includes lifecycle/privacy unit tests and real Google tag requests
in an isolated fixture with collection blocked, including a parameterless probe
to verify inherited context after SPA navigation. No synthetic leads are sent.

References: [Google tag configuration](https://developers.google.com/analytics/devguides/collection/ga4/reference/config),
[manual page views](https://developers.google.com/analytics/devguides/collection/ga4/views),
[Google healthcare data guidance](https://support.google.com/analytics/answer/13297105).

## Google Search Console

On November 6, 2026, the authenticated native Google API identity `enzo@design-prism.com` was verified as Owner of `sc-domain:sacramentodentalmedicine.com`. This supersedes the September `siteUnverifiedUser`/403 observation. Preserve existing verification records. URL Inspection reports `/dental-emergencies` indexed with the intended canonical; a successful inspection does not request indexing.

Canonical sitemap: `https://sacramentodentalmedicine.com/sitemap.xml`. Submit and read it back following deployment. Monitor clicks, impressions, query intent and canonical selection after recrawling. Keep treatment page analytics grouped for privacy. Contact clicks are intent, accepted requests are leads, and a scheduler start is not a confirmed appointment.
