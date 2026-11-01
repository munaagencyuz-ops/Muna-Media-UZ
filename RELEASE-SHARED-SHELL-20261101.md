# Unified site shell and bilingual availability — 2026-11-01

## Published target

- Site: https://munamedia.uz/ . Source branch: `release/uzbek-local-20261027`.
- Final active Worker version: `702728b2-65ec-4288-981f-92fce67e937d`, independently read back at 100% traffic.
- Initial shared-shell publication: `af63f0d1-e379-4f25-a031-d1d8c4bde278`; subsequent city-prefill correction was static-only over the identical reviewed runtime and source map.
- Incoming production version / full rollback reference: `169f203c-4bcc-468a-8749-b8947134c910`.
- **146 canonical routes: 73 Uzbek + 73 Russian.** Final public build: 284 allowlisted files; isolated marketing upload: 250 files. Private CMS/control/source files are excluded from that upload.

## What changed

1. Every route uses the actual homepage `Nav` and `MunaFooter` compiled from `nav.jsx` with React DOM Server 18.2.0. This is one source of truth, not duplicated approximate markup. Crawlable shared HTML is available without JavaScript; current React bundles avoid duplicate shell mounts.
2. City/service pages, both city hubs and all 28 original guides use the same Montserrat/JetBrains Mono foundation, blue/black/white palette, outlined rounded controls and shared footer. Editorial styles cannot restyle the header/footer. Existing main-page sections remain intact.
3. Mobile menus have localized accessible labels, keyboard focus handling, Escape and scroll-lock cleanup. The reproduced Russian influence-pricing overflow at 320px is repaired by scoped wrapping, not document clipping.
4. Completed Uzbek translations for original case archives, including Xiaomi, UnionPay and KoronaPay. Historical source names/numbers are retained; translating a historical claim does not independently validate that campaign result. Removed now-false Russian-only archive notices/descriptions.
5. Enquiry-prefill names are locale-correct for all 120 roster cities. Locale initialization precedes data literals that can call the catalog helper. All 240 city/language combinations are exercised against the actual shipped bundle prefix.
6. Both blog route shapes use the same locale-safe renderer and shared shell; generic page-SEO middleware excludes both language blog prefixes. Missing article translations produce honest localized 404s rather than Russian text masquerading as Uzbek. Both public indexes expose zero article links; this is not a private CMS inventory claim.
7. Existing 72 city/service pages retain five relevant illustrations, two tables, calculators and local brief/copy/download tools. Existing 120-choice hubs and guides remain available.

## Verified execution

| Gate | Result |
|---|---|
| Final build | Passed; 284 staged allowlisted files |
| Final Node test suite | **290 passed, 0 failed/skipped** |
| Full shared-shell browser audit | **584/584**, 146 routes at 320/390/768/1440px; exact normalized shell DOM/computed-style/geometry parity, no duplicate shells, overflow or JavaScript errors |
| Strict complete language audit after shared-label corrections | **146/146**, 73 per language; visible text, accessible attributes, metadata, locale links, expanded/mobile states; 8 local form-error probes |
| Parent final public Chromium audit | **154/154**, all 146 routes at 390px plus 8 desktop representatives, exact same-locale shell and real translated bodies; zero attempted writes |
| City/service tool regression | 72 pages, 288 viewport audits, 98 checks; calculators/brief/download/clipboard retained |
| Original city-hub regression | 22 checks; no real POSTs |
| Actual compiled workerd/SQLite delivery logic | 9 synthetic checks, including concurrent deduplication, partial retry and unknown-outcome fence; no real provider calls |
| Integrated local form browser | **48/48 scenarios**, actual compiled forms/contact/DO logic with isolated provider doubles |
| Actual reviewed compiled release in workerd | All 146 routes return 200; correct language/security headers; private/source/missing targets404; outbound calls0 |
| Final published HTTP/Google technical readiness | **146/146**, HTTP200, correct locale/self-canonical/reciprocal hreflang, no noindex, Googlebot allowed by robots.txt, all URLs in sitemap |
| Published static assets | **85/85** exact frozen bytes with immutable headers; all assets from immediately preceding releases retained |
| npm audit | 0 vulnerabilities |
| git diff --check | Passed |

The 584-check static audit predates only the corrected city-prefill data and parent blog routing integration. Final deployed behavior was rechecked independently with the 154-check public audit, strict language checks, real form submission, and exact asset/module readback; it is not passed off as a new 584-check run of those later bytes.

## One real enquiry and delivery readback

- Followed a real new Russian Telegram/city page CTA to the homepage with its selected city, then verified the Russian city prefill.
- Submitted **one explicitly labelled technical/noncustomer enquiry** through the real browser form. Response HTTP200; the frontend displayed its genuine success screen; Telegram and email acknowledgements were both true.
- Found the exact unique test marker and receipt in the real `info@munamedia.me` Gmail message, with verified sender `leads@notifications.munamedia.uz` and recipient. Exact search returned one message/thread.
- Reconciled the identical idempotency key and payload once: same stored receipt, `duplicate:true`, both acknowledgements persisted. Subsequent exact mailbox search still found one original thread. This is two HTTP POSTs for one unique enquiry, not two client leads.
- Telegram confirmation is the validated exact-destination provider acknowledgement and durable receipt. Independent visual Telegram-message readback was unavailable in the existing browser account; no human-read or visual-group confirmation is claimed.
- Raw payload/nonce/receipt/message IDs and screenshots remain private, outside this repository and public assets.

## Search Console: explicitly incomplete

The actual browser account **info@munamedia.me** has no access to either the domain property or URL-prefix property for this site. A fresh final browser check confirmed the denial. The registered GSC integration returned no properties; the separate Workspace integration returned `invalid_grant`.

**No per-URL Google URL Inspection or impression/indexing result was obtained.** Every URL is explicitly marked `NOT_CHECKED_ACCESS_REQUIRED`; indexed/impression values remain unknown, not false or zero. Technical indexability is not proof of Googlebot fetch, indexing, ranking or traffic. Owner approval to add/verify a new property was requested but not received. No property, verification file, DNS record, sitemap submission, OAuth grant or indexing request was changed.

To close this item, provide access through an existing authorized Search Console account or approve ownership verification for the current account and sitemap submission.

## Preservation and release receipts

- Six original capture/runtime/config source files remain byte-identical: wrapper entry, Worker config, contact handler, Durable Object, contact helper and contact route. Middleware delta is limited to the locale-aware blog exemption.
- All secret binding descriptors, delivery namespace, native email restrictions, rate limiter, compatibility date, eight zone routes and custom-domain attachments match the incoming production snapshot. Only annotations differ in settings.
- Exact reviewed deployed entry SHA-256: `e3c56ad0db8fa24c181ffc870d27668fac7c70d7d3c7e3fdb93ef1dce98feaf8`.
- The first uploader normalized only source-map `sources`, `sourceRoot` and `file`; `sourcesContent`, `mappings` and `names` are identical. Do not claim that first upload's map is byte-identical to the local map. The subsequent static-only publication retained exact deployed entry and map bytes.
- Original eight flat-name bundles and all twelve newly published hashed bundles remain available. Restored the immediately preceding immutable city-hub and city-service CSS, verified against the actual prior deployment manifest, and added a regression against their removal.
- `.com`, Digital, DNS and Access were not changed. No credentials, private live receipts or lead payloads are part of the source publication.

Detailed JSON, per-route checks, screenshots, preceding failed tests and baseline inventories are retained in the parent project workspace. This release is not a production pentest, native-device/Safari/Firefox or human translation certification.
