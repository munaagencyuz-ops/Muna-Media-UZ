# City × service release — 2026-11-01

## Published result

- **72 new locale pages**: 12 agreed cities × three primary services × Uzbek/Russian.
- **146 total existing and new routes**; all returned HTTP 200 in independent public readback.
- Service families: influencer marketing (bloggers, UGC, Instagram/YouTube integrations), Telegram marketing (official Ads and direct channel placements), outdoor planning (billboard/LED).
- Discovery: https://munamedia.uz/shaharlar#city-service-plans and https://munamedia.uz/ru/shaharlar#city-service-plans.
- New route pattern: `/shaharlar/{city}-{service}` and `/ru/shaharlar/{city}-{service}`. Existing city guides retain their original URLs.
- Active Worker version: `169f203c-4bcc-468a-8749-b8947134c910`, independently read back at 100% traffic.
- Previous version: `3aad75e7-e31f-4f62-b2ae-2e3e737a9a0e`.

Examples:

| Direction | Uzbek | Russian |
|---|---|---|
| Influencer | https://munamedia.uz/shaharlar/toshkent-influencer-marketing | https://munamedia.uz/ru/shaharlar/toshkent-influencer-marketing |
| Telegram | https://munamedia.uz/shaharlar/toshkent-telegram-marketing | https://munamedia.uz/ru/shaharlar/toshkent-telegram-marketing |
| Outdoor | https://munamedia.uz/shaharlar/toshkent-outdoor-advertising | https://munamedia.uz/ru/shaharlar/toshkent-outdoor-advertising |

## Owner requirements met

Every new page has:

1. Five distinct, visible, relevant editorial illustrations, with localized alt/caption, explicit dimensions and lazy loading below the hero. Fifteen original text-free SVG scenes are intentionally shared by the corresponding service across cities/locales; these are not 360 unique photographs, real campaigns or depictions of local inventory.
2. Two real HTML tables: selection/verification criteria and work/deliverable/approval stages. Mobile tables scroll independently with their final cells reachable.
3. A functioning service calculator plus local checklist/brief construction, clipboard copy/manual fallback and UTF-8 text download. Inputs are blank initially. Entered rates and forecasts are user assumptions, not market prices or promised results. No task text is sent or persistently stored by these tools.
4. Distinct bilingual city/service planning content, scenario questions, FAQs and brief prompts; proposed scenarios are not claimed client cases.
5. Single H1, self-canonical, reciprocal Uzbek/Russian/x-default alternates, visible-content-consistent schemas, sitemap inclusion, links from the city hub and related-direction links.
6. Existing city-prefill enquiry destinations. The CTA transfers the selected city; service/brief text is not falsely claimed to transfer automatically.

Both existing city hubs add a searchable linked city/service matrix and five relevant illustrations without removing their 120 city choices, original sections or guide access.

## Verification actually run

Parent final gates after integration and the two Uzbek caption-punctuation fixes:

- Deterministic original illustration builder: **15 SVGs generated**.
- `npm run build`: passed, **268 allowlisted public files**.
- `npm test`: **261 passed, zero failed/skipped**.
- `tests/city-services-browser.py`: actual final sources, **72 pages / 288 viewport audits / 98 checks**, no page errors or attempted writes. Widths: 320, 390, 768, 1440.
- Independent artifact checks: all 72 pages satisfy image/table/locale/link/metadata requirements; original file removals zero; protected source hashes unchanged.
- Exact previous production Worker + new static asset callback exercised in real local workerd: all 72 pages return 200 with correct runtime indexing transformation and security headers; true missing route 404, local capture disabled, no outbound requests/provider writes.
- Public HTTP acceptance: **146 routes return 200**; all 72 new application HTML bodies equal the frozen final build after excluding only the known runtime-added index meta tag and exact Cloudflare analytics injection. All 15 new image files and the CSS/JS match their frozen bytes.
- Public browser: three actual service calculators in both locales, correct independently checked arithmetic, loaded images/tables, mobile/desktop bounds, stale-result invalidation, exact brief downloads, existing homepage city prefill once per locale and real hub search/navigation. **Zero attempted writes or submitted leads**.
- Legacy public preservation: 89 existing GET targets compared; only the two hubs changed, the other **87 bodies and all statuses preserved**. API probes were not repeated in that batch to avoid spending the existing readiness rate budget.
- Actual public sitemap equals the frozen XML and includes the complete route set. Readiness returned `{"available":true}` during independent public acceptance.
- `git diff --check`: passed.

Detailed logs, browser screenshots, baseline inventories and private runtime receipts are retained in the parent project workspace, outside the public asset allowlist and repository checkpoint.

## Runtime and scope preservation

Published only reviewed static additions, hub updates and sitemap over the **exact downloaded live Worker entry and map** using an explicit no-build config, `--no-bundle` and `--keep-vars`. The ordinary build's random temporary-path Worker comment was not deployed.

Post-deploy authenticated readback proves:

- Entry SHA-256 unchanged: `96b62431d400ba4ae4f6daccf831dd97b96691bea6cfeea381723b202bc62fa2`.
- Map SHA-256 unchanged: `494b2a9f78fe78ecfaab0d934b06c40a7007904647de11c4ceb58a3dc2a741ec`.
- Every binding descriptor, compatibility setting, zone route and custom-domain attachment unchanged. Only release annotations differ.
- Eight legacy React bundles, all 28 existing guide HTML documents and unrelated page source retained byte-for-byte. Old immutable hub CSS/JS URLs remain available.
- No Worker/API/DO/contact source, credentials, migration, DNS, Access, Digital site or `.com` site changed. Existing Telegram/email delivery was not reimplemented or exercised with another real enquiry.

## Limitations and rollback

Chromium verification is not physical-device/Safari/Firefox or screen-reader speech certification. No measured search volume, ranking gain, live inventory, permissions, creator availability or campaign results are claimed. Search engine indexing is not established by a deploy or sitemap check.

Shannon CLI 3.5.0 is installed, but no configured provider credentials/config or enabled Pi-auth mode was present. No paid or production penetration scan was initiated; this is not a pentest pass. Local escaping, numeric bounds, no-egress and adversarial-input checks ran as documented.

The previous version above is the rollback reference for code/static assets. Resource data is not rolled back by a Worker rollback; this static-only release made no resource-data changes. Source branch remains `release/uzbek-local-20261027`.
