const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const shell = require('../site-shell/build.cjs');

const ORIGIN = 'https://munamedia.uz';
const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
const hash = (b) => createHash('sha256').update(b).digest('hex');

const route = (page, locale) => (locale === 'ru' ? '/ru' : '') + page.slug;

function validate(root) {
  const source = JSON.parse(fs.readFileSync(path.join(root, 'locales/pricing-bofu.json'), 'utf8'));
  if (source.version !== 1 || !Array.isArray(source.pages) || source.pages.length < 2) {
    throw new Error('Invalid locales/pricing-bofu.json');
  }
  const images = new Map();
  for (const page of source.pages) {
    if (!page.slug.startsWith('/pricing/')) throw new Error('Invalid pricing slug: ' + page.slug);
    const imgPath = path.join(root, page.image.src.slice(1));
    const bytes = fs.readFileSync(imgPath);
    const digest = hash(bytes);
    if (!page.image.src.includes(digest.slice(0, 12))) {
      throw new Error('Pricing image is not content-addressed: ' + page.image.src);
    }
    images.set(page.image.src, bytes);
    for (const locale of ['uz', 'ru']) {
      const p = page.locales[locale];
      if (!p) throw new Error(`Missing locale ${locale} for ${page.id}`);
      const serialized = JSON.stringify({ p, alt: page.image.alt[locale], cap: page.image.caption[locale] });
      if (serialized.includes('—')) throw new Error(`Forbidden em-dash in ${page.id}:${locale}`);
      if (locale === 'uz' && /[А-Яа-яЁё‘’ʻʼ`]/.test(serialized)) {
        throw new Error(`Non-Uzbek character or curly apostrophe in ${page.id}:uz`);
      }
      if (!Array.isArray(p.tableRows) || p.tableRows.length < 5) throw new Error(`Insufficient tableRows in ${page.id}:${locale}`);
      if (!Array.isArray(p.faq) || p.faq.length < 5) throw new Error(`Insufficient FAQ in ${page.id}:${locale}`);
    }
  }
  return { source, images };
}

function renderPage({ page, locale, assets }) {
  const p = page.locales[locale];
  const prefix = locale === 'ru' ? '/ru' : '';
  const home = prefix + '/';
  const contactHref = home + '#contact';
  const url = route(page, locale);
  const canonical = ORIGIN + url;
  const imgAlt = page.image.alt[locale];
  const imgCaption = page.image.caption[locale];

  const breadcrumbs = [
    { name: p.homeLabel, item: ORIGIN + home },
    { name: p.sectionLabel, item: ORIGIN + prefix + '/services-uzbekistan' },
    { name: p.h1, item: canonical },
  ];

  const graph = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': canonical + '#page',
      url: canonical,
      name: p.title,
      description: p.description,
      inLanguage: locale,
      primaryImageOfPage: { '@type': 'ImageObject', url: ORIGIN + page.image.src },
      mainEntity: { '@id': canonical + '#service' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': canonical + '#service',
      url: canonical,
      name: p.h1,
      serviceType: p.h1,
      description: p.intro,
      areaServed: { '@type': 'Country', name: 'Uzbekistan' },
      provider: {
        '@type': 'Organization',
        '@id': ORIGIN + '/#organization',
        name: 'Muna Media',
        legalName: 'MAERO LLC',
        taxID: '310905670',
        url: ORIGIN + '/',
        logo: ORIGIN + '/assets/logo/muna-media-navbar-logo.png',
        telephone: '+998 90 138 13 13',
        email: 'info@munamedia.me',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '70 Kichik Beshagach St',
          addressLocality: 'Tashkent',
          postalCode: '100100',
          addressCountry: 'UZ',
        },
        sameAs: [
          'https://munamedia.uz',
          'https://munaagency.com',
          'https://munaagency.uz',
          'https://munaads.uz',
          'https://munadigital.uz',
          'https://munaooh.uz',
          'https://munaevent.uz',
          'https://munavisibility.uz',
          'https://t.me/munamedia',
          'https://www.linkedin.com/company/munamedia',
          'https://www.instagram.com/munamedia.me/',
        ],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, ...b })),
    },
  ];

  const btn = (href, label, cls = '') =>
    `<a class="bp-button${cls ? ' ' + cls : ''}" href="${esc(href)}">${esc(label)} <span aria-hidden="true">↗</span></a>`;

  const html = `<!doctype html><html lang="${locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${esc(canonical)}">${['uz', 'ru', 'x-default']
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${esc(ORIGIN + route(page, l === 'x-default' ? 'uz' : l))}">`)
    .join('')}<meta property="og:type" content="article"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(ORIGIN + page.image.src)}"><meta property="og:image:alt" content="${esc(imgAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(ORIGIN + page.image.src)}"><link rel="stylesheet" href="${esc(assets.css)}"><script type="application/ld+json">${JSON.stringify(graph).replaceAll('<', '\\u003c')}</script><script src="${esc(assets.js)}" defer></script></head><body>
<a class="bp-skip" href="#main">${locale === 'ru' ? 'К содержанию' : "Mazmunga o'tish"}</a>
<main class="seo-fallback" id="main">
  <div class="bp-wrap">
    <nav class="bp-breadcrumb" aria-label="${locale === 'ru' ? 'Навигация' : 'Sahifa yo\'li'}">
      <a href="${esc(home)}">${esc(p.homeLabel)}</a><span aria-hidden="true">/</span>
      <a href="${esc(prefix + '/services-uzbekistan')}">${esc(p.sectionLabel)}</a><span aria-hidden="true">/</span>
      <span>${esc(p.h1)}</span>
    </nav>
  </div>

  <section class="bp-hero bp-wrap">
    <div>
      <p class="bp-eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="bp-lead">${esc(p.intro)}</p>
      <div class="bp-verdict">
        <strong>${esc(p.verdictTitle)}</strong>
        <span>${esc(p.verdictBody)}</span>
      </div>
      <div class="bp-actions">
        ${btn(contactHref, p.primaryCta)}
        ${btn('#worked-example', p.secondaryCta, 'bp-secondary')}
        ${btn('https://t.me/munamedia', 'Telegram', 'bp-ghost')}
      </div>
      <p class="bp-meta">${esc(p.metaLine)} · <a href="tel:+998901381313">+998 90 138 13 13</a></p>
    </div>
    <figure class="bp-figure">
      <img src="${esc(page.image.src)}" alt="${esc(imgAlt)}" width="${page.image.width}" height="${page.image.height}" loading="eager" decoding="async" fetchpriority="high">
      <figcaption>${esc(imgCaption)}</figcaption>
    </figure>
  </section>

  <div class="bp-wrap">
    <nav class="bp-toc" aria-label="${esc(p.tocTitle)}">
      <p class="bp-toc-title">${esc(p.tocTitle)}</p>
      <ul>${p.toc.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')}</ul>
    </nav>
  </div>

  <section id="format-rates" class="bp-section bp-tinted">
    <div class="bp-wrap">
      <div class="bp-section-head">
        <p class="bp-eyebrow">01 / ${locale === 'ru' ? 'ТАРИФЫ И ФОРМАТЫ' : 'FORMAT VA STAVKALAR'}</p>
        <h2>${esc(p.tableSectionTitle)}</h2>
        <p>${esc(p.tableSectionIntro)}</p>
      </div>
      <div class="bp-table-scroll" role="region" aria-label="${esc(p.tableCaption)}" tabindex="0">
        <table>
          <caption>${esc(p.tableCaption)}</caption>
          <thead><tr>${p.tableHeads.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${p.tableRows
            .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`)).join('')}</tr>`)
            .join('')}</tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="cost-drivers" class="bp-section bp-wrap">
    <div class="bp-section-head">
      <p class="bp-eyebrow">02 / ${locale === 'ru' ? 'ФАКТОРЫ ЦЕНЫ' : 'NARX OMILLARI'}</p>
      <h2>${esc(p.driversTitle)}</h2>
      <p>${esc(p.driversIntro)}</p>
    </div>
    <div class="bp-grid-3">
      ${p.drivers
        .map(
          ([title, body], idx) => `<article class="bp-card"><span class="bp-badge">0${idx + 1}</span><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`
        )
        .join('')}
    </div>
  </section>

  <section id="scope-split" class="bp-section bp-tinted">
    <div class="bp-wrap">
      <div class="bp-section-head">
        <p class="bp-eyebrow">03 / 15% OPEN-BOOK</p>
        <h2>${esc(p.scopeTitle)}</h2>
      </div>
      <div class="bp-grid-2">
        <article class="bp-card">
          <span class="bp-badge">OPEN-BOOK 15%</span>
          <h3>${esc(p.includedTitle)}</h3>
          <ul>${p.includedItems.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        </article>
        <article class="bp-card">
          <span class="bp-badge">${locale === 'ru' ? 'ОТДЕЛЬНО В СМЕТЕ' : 'ALOHIDA QATOR'}</span>
          <h3>${esc(p.excludedTitle)}</h3>
          <ul>${p.excludedItems.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
        </article>
      </div>
    </div>
  </section>

  <section id="worked-example" class="bp-section bp-wrap">
    <div class="bp-section-head">
      <p class="bp-eyebrow">04 / ${locale === 'ru' ? 'ПРИМЕР СМЕТЫ И РАСЧЁТ' : 'SMETA MISOLI VA HISOB'}</p>
      <h2>${esc(p.exampleTitle)}</h2>
      <p>${esc(p.exampleNote)}</p>
    </div>
    <div class="bp-example">
      <div class="bp-example-rows">
        ${p.exampleRows
          .map(
            ([label, val, isTotal]) =>
              `<div class="bp-example-row${isTotal ? ' bp-total' : ''}"><span>${esc(label)}</span><strong>${esc(val)}</strong></div>`
          )
          .join('')}
      </div>
      <div class="bp-actions">${btn(contactHref, p.primaryCta)}</div>
    </div>

    <div class="bp-tool" data-bofu-estimator="${esc(page.estimatorMode)}" data-locale="${locale}">
      <h3>${esc(p.estTitle)}</h3>
      <p style="margin-top:8px">${esc(p.estIntro)}</p>
      <div class="bp-fields">
        ${p.estFields
          .map(
            ([key, label, def]) =>
              `<label>${esc(label)}<input type="text" inputmode="decimal" autocomplete="off" data-f="${esc(key)}" value="${esc(def)}"></label>`
          )
          .join('')}
      </div>
      <button type="button" class="bp-button" data-est-calc>${esc(p.estBtn)}</button>
      <div class="bp-result" aria-live="polite">
        <strong data-est-output>${esc(p.estInitial)}</strong>
      </div>
    </div>
  </section>

  <section id="confidence" class="bp-section bp-tinted">
    <div class="bp-wrap">
      <div class="bp-section-head">
        <p class="bp-eyebrow">05 / ${locale === 'ru' ? 'ПРОЗРАЧНОСТЬ И ОГРАНИЧЕНИЯ' : 'KAFOLAT VA CHEKLOVLAR'}</p>
        <h2>${esc(p.confidenceTitle)}</h2>
      </div>
      <div class="bp-grid-2">
        <article class="bp-card">
          <h3>${esc(p.guardrailsTitle)}</h3>
          <ul>${p.guardrails.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>
        </article>
        <article class="bp-card">
          <h3>${esc(p.disqualifiersTitle)}</h3>
          <ul>${p.disqualifiers.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
        </article>
      </div>
      <div class="bp-cfo-box">
        <div>
          <h3>${esc(p.cfoTitle)}</h3>
          <p>${esc(p.cfoDesc)}</p>
          <p class="bp-status" data-copy-status="${esc(page.id)}" role="status" aria-live="polite"></p>
        </div>
        <button type="button" class="bp-button" data-copy-summary="${esc(page.id)}" data-summary-text="${esc(p.cfoText)}" data-copied-label="${esc(p.cfoCopied)}" data-error-label="${esc(p.cfoError)}">${esc(p.cfoBtn)}</button>
      </div>
    </div>
  </section>

  <section id="faq" class="bp-section bp-wrap bp-faq">
    <div class="bp-section-head">
      <p class="bp-eyebrow">06 / FAQ</p>
      <h2>${esc(p.faqTitle)}</h2>
    </div>
    <div>
      ${p.faq.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
    </div>
    <div style="margin-top:32px">
      <h3>${esc(p.relatedTitle)}</h3>
      <div class="bp-links">
        ${p.relatedLinks.map(([href, label]) => btn(href, label, 'bp-secondary')).join('')}
      </div>
    </div>
    <p class="bp-freshness">${esc(p.freshness)}</p>
  </section>

  <section class="bp-close">
    <div class="bp-wrap">
      <p class="bp-eyebrow">MUNA MEDIA / «MAERO»</p>
      <h2>${esc(p.closeTitle)}</h2>
      <p>${esc(p.closeText)}</p>
      <div class="bp-actions">
        ${btn(contactHref, p.primaryCta, 'bp-secondary')}
        ${btn('https://t.me/munamedia', 'Telegram', 'bp-ghost')}
      </div>
    </div>
  </section>
</main>
</body></html>\n`;

  return shell.inject(html, locale, url);
}

function generate(root, dist, write) {
  const { source, images } = validate(root);
  const routes = [];
  const assets = {};
  const rawCss = fs.readFileSync(path.join(__dirname, 'page.css'), 'utf8');
  const css = shell.scopeCss(rawCss, '#main');
  const js = fs.readFileSync(path.join(__dirname, 'tools.js'), 'utf8');
  assets.css = '/assets/pricing-bofu.' + hash(css).slice(0, 16) + '.css';
  assets.js = '/assets/pricing-bofu.' + hash(js).slice(0, 16) + '.js';
  write(assets.css.slice(1), css);
  write(assets.js.slice(1), js);
  for (const [src, bytes] of images) write(src.slice(1), bytes);
  for (const page of source.pages) {
    for (const locale of ['uz', 'ru']) {
      const url = route(page, locale);
      routes.push(url);
      write(url.slice(1) + '.html', renderPage({ page, locale, assets }));
    }
  }
  return { routes, pages: source.pages };
}

module.exports = { generate, validate, route };
