# City × service expansion: approved implementation scope

## Authorization and target

Owner approved development/publication after reviewing the bilingual matrix and added hard requirements: at least five relevant images per page, tables on every page, and useful interactive tools.

Target ONLY `https://munamedia.uz`: 12 agreed cities × 3 primary services × RU/UZ = 72 new landing pages. Subformats are content/intent clusters within primary pages, not 108 near-duplicate landing pages. Existing site source baseline `5db26da0506e96b622d6e6dd2dd1651b0c6ad383`, branch `release/uzbek-local-20261027`. Parent integration owner handles release; children must not deploy, push, commit, access credentials, send enquiries/emails/Telegram messages, change DNS/Access or touch Digital / `.com`.

Protected: exact live Worker/API/DO/server/Functions sources and bindings; existing contacts `+998 90 138 13 13`, `info@munamedia.me`; eight existing React bundles; all 28 old guide pages and other legacy pages unless an explicitly scoped additive link is needed. Existing functional city-directory choices, guide links and sections must not be deleted. Official geography/population files remain evidence, not service-coverage proof.

## Canonical contract and ownership

Immutable input/contract: `locales/city-services/catalog.json`, `locales/city-services/contract.json`. Read both before implementation.

- Editorial influencer owner: `locales/city-services/influencer-marketing.json` only.
- Editorial Telegram owner: `locales/city-services/telegram-marketing.json` only.
- Editorial outdoor owner: `locales/city-services/outdoor-advertising.json` only.
- Visual owner: `assets/city-services/` and `scripts/build-city-service-images.py` only. Public manifest `assets/city-services/manifest.json` follows contract. Keep source/provenance report in parent workspace, not public asset folder.
- Implementation owner: `scripts/city-services/`, `tests/city-services*`, necessary bounded stage-locales integration, and additive city-hub links/section in `scripts/city-hub/`. May update exact legacy route-count expectations to preserve the original 74 routes as a subset plus 72 new ones; never regenerate protected old-HTML hash fixtures from changed output. Do not edit editorial/visual owner files or runtime/backend/shared React source.
- Parent owns review, reconciliation, final full build, frozen-runtime deployment/readback, source commit/push and user handoff.

New paths: `/shaharlar/{city.id}-{service.id}` and `/ru/shaharlar/{city.id}-{service.id}`. These avoid manufacturing missing city-parent URLs and preserve the existing city-guide slugs. Example: `/shaharlar/toshkent-influencer-marketing`. Both locale versions self-canonical, reciprocal hreflang (uz/ru/x-default), semantic single H1 and truthful schema. Add all 72 pages to sitemap and a genuinely usable linked city/service matrix in both existing city hubs. No orphan pages.

## Content and distinct usefulness

Each of 36 city/service combinations needs a distinct, substantive campaign-planning scenario and actionable local brief, not just city-name substitution. Use the verified city/region identity and dated population scale carefully. Population is not platform reach, search volume, buying power, verified coverage or a current market forecast.

Use locale-specific title, description, H1, intro, local context, scenario, 5+ relevant selection checks, 4+ execution/approval rows, 4+ meaningful FAQ answers, 5+ brief prompts. Common service explanations may be shared, but local scenario/checks must differ materially. Clearly describe proposed scenarios as planning examples, never completed client cases. Natural Uzbek, straight apostrophes and no Russian leftovers. RU business copy should be plain and concrete.

Influencer scope: creators/bloggers, UGC production, Instagram and YouTube integrations. Distinguish production rights from publishing/advertising use rights. Do not invent rates, typical reach/conversions, portfolios, named local creators, consent, guarantees or regulatory requirements. Instagram/YouTube here is creator integration, not automatic Meta/Google Ads.

Telegram scope: official Telegram Ads versus direct channel placements, creative/landing/measurement workflow, audience geography and advertising terms to verify. Do not assert unsupported exact city targeting, guaranteed moderation, reach, live inventory or fixed rates. Vendor/platform controls must not be invented.

Outdoor scope: billboard/LED planning, exact addresses/dates, supplier confirmation, creative specs, production/logistics/permission responsibilities and proof of placement. Do not invent bookable boards, addresses, traffic, permits, prices or local offices. Diagrams/concepts must not look like proof of an installed campaign.

Avoid publishing repetitive defensive disclaimers in every paragraph. A concise truthful availability/conditions note plus concrete verification checklist is sufficient. Preserve useful commercial language without inventing deliverables, rights or current capacity.

## Images and tables: hard acceptance

Every NEW locale landing must contain at least FIVE distinct, meaningful editorial images inside main content. Logos, icons, CSS backgrounds, duplicate responsive sources and invisible image tags do not count. Use real optimized image files, width/height, descriptive locale alt and visible relevant captions. Explain five distinct topics, not five nearly identical text posters/phones. Original branded illustrations/diagrams are permitted; never present them as photos, actual platform screenshots, real placements or completed cases. Do not fabricate local landmarks, customer evidence or product controls. No third-party image reuse without documented source/license.

Visual set contract: exactly five or more images per service × locale, reusable across the matching city pages when honestly service-specific. Prefer text-light professional editorial compositions; include no invented numerical results. Palette #295AE9, black/white/neutral gray/pale blue; no green. Hero above fold eager/high priority; below-fold images lazy. Optimize payload and inspect rendered full-size masters plus contact sheets.

Every NEW page needs at least TWO useful semantic HTML tables: format/selection comparison and work/deliverables/approval (no fabricated pricing table). Use captions and column headers; mobile horizontal overflow is constrained to the table wrapper, all rightmost cells reachable. Additive hub changes should also include a real city/service table; if substantial new visual content is added to hubs, satisfy five meaningful images there too while preserving existing sections.

## Interactive tools: actual behavior

Use vanilla client JS and established CSS, no new framework or outbound provider/API integration. At least one service-specific working calculator/planner plus a useful brief/checklist/export interaction on every new page. Examples:

- Influencer: compare user-entered creator cost and forecast views, total budget/views and CPM. Views are not deduplicated reach; forecasts supplied by user, never claimed actual results.
- Telegram: compare user-entered Ads CPM/budget and direct-channel placement cost/expected views in one explicitly selected or fixed currency (UZS). Never assume FX, budget minimums or city targeting.
- Outdoor: sum user-entered locations/periods/placement costs plus production/other costs, showing units and what is/is not included. Do not estimate market rates, exposure or lead volume.
- Every service: preparation checklist and local text-brief copy/download; no auto submission or customer data storage. Contact link preserves the exact current `/?soato=<verified id>#contact` locale contract. Do not claim automatic service/task prefill unless actually implemented and verified without modifying protected bundles.

Inputs blank by default, or clearly labelled illustrative examples only. Reject nonfinite, negative, malformed and absurdly large inputs; define zero/empty semantics. No Infinity/NaN or misleading green success on invalid input. Handle decimal comma sensibly. Use textContent for user text; no eval/HTML injection. Keyboard accessible, labelled controls, live result state, useful empty/error/reset states, reduced motion and >=44 px touch targets. No telemetry of entered rates/briefs, no persistent browser storage of task text, no auto lead submission. No-JS users retain content, tables, images, CTA and clear tool availability/fallback.

## Verification/release gate

- Freeze protected original output and exact live Worker/module/map/settings/route state. Render only static additions over that exact runtime at publication.
- Require source/content/asset manifest reconciliation: 12 unique verified city IDs, three services, 36 complete RU/UZ editorial pairs, 72 unique new routes and preserved original 74; five meaningful loaded images and two tables on every new page.
- Test 146 total routes, canonical/hreflang/H1/schema/sitemap, locale text and all internal links. No new unknown target URLs or orphan landing pages.
- Exercise actual tools for each service in both locales: valid, empty, zero, negative, comma, malformed, overflow and reset; verify math against independent fixtures, add/remove behavior and copy/download contents. Test no-JS/load failure, keyboard, and contact prefill while blocking POST.
- Browser review all 72 pages for assets/basic semantics/overflow; representative 320/390/768/1440 screenshots for every service/locale plus long-city cases. Inspect typography, surfaces, motion, icons and performance, not only DOM counts. At least one genuinely polished full page per service must pass visual review before replication is called complete.
- Run npm build and full npm test on a stable converged source; keep old protections. Run local/staging Shannon if configured; missing credentials are a reported limitation, not permission to invoke paid inference or weaken scope.
- Parent independently reviews, fixes real findings, deploys only after gates, reads exact target back and verifies public UI and asset bytes. No new real lead is needed for static-content acceptance.

Reports/evidence belong in `/Users/munamedia/projects/muna-sites-release-20261027/` under task-specific names. No child should spin/poll waiting for another child; work against the frozen contract and clearly identify final integration dependencies.
