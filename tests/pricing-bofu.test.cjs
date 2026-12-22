const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { validate, route } = require('../scripts/pricing-bofu/render.cjs');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const hash = (b) => createHash('sha256').update(b).digest('hex');

test('BOFU pricing pages: valid bilingual source, WebP covers, SEO, JSON-LD, zero em-dash, valid routes', () => {
  const { source, images } = validate(root);
  const routes = JSON.parse(fs.readFileSync(path.join(root, '.build/route-manifest.json'), 'utf8')).routes;
  const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');

  assert.equal(source.pages.length, 5);
  for (const [src, bytes] of images) {
    const distBytes = fs.readFileSync(path.join(dist, src.slice(1)));
    assert.equal(hash(distBytes), hash(bytes), src);
  }

  const js = fs.readFileSync(path.join(root, 'scripts/pricing-bofu/tools.js'), 'utf8');
  assert.doesNotMatch(js, /\beval\s*\(|innerHTML|localStorage|sessionStorage|\bfetch\s*\(|XMLHttpRequest|sendBeacon/);

  for (const page of source.pages) {
    for (const locale of ['uz', 'ru']) {
      const url = route(page, locale);
      const html = fs.readFileSync(path.join(dist, url.slice(1) + '.html'), 'utf8');
      assert.ok(routes.includes(url), 'Missing route in manifest: ' + url);
      assert.ok(sitemap.includes(`https://munamedia.uz${url}</loc>`), 'Missing route in sitemap: ' + url);
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      assert.ok(html.includes(`<link rel="canonical" href="https://munamedia.uz${url}">`));
      for (const l of ['uz', 'ru', 'x-default']) {
        assert.ok(html.includes(`hreflang="${l}" href="https://munamedia.uz${route(page, l === 'x-default' ? 'uz' : l)}"`));
      }
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.ok(html.includes(page.image.src), page.image.src);
      assert.ok(!html.includes('—'), 'Em-dash found in rendered HTML: ' + url);

      const main = html.match(/<main\b[\s\S]*?<\/main>/)[0];
      assert.equal((main.match(/<table\b/g) || []).length, 1);
      assert.ok(main.includes('data-bofu-estimator'));
      assert.ok(main.includes('data-copy-summary'));
      assert.ok(main.includes('MAERO'));

      if (locale === 'uz') {
        const textOnly = main.replace(/<[^>]+>/g, ' ').replaceAll('Русский', '');
        assert.doesNotMatch(textOnly, /[А-Яа-яЁё‘’ʻʼ`]/, 'Cyrillic or curly apostrophe in UZ main: ' + url);
      }

      for (const [, href] of main.matchAll(/href="(\/[^"]*)"/g)) {
        if (href.startsWith('/assets/')) {
          assert.ok(fs.existsSync(path.join(dist, href.slice(1))), 'Missing asset: ' + href);
          continue;
        }
        const u = new URL(href, 'https://munamedia.uz');
        assert.ok(routes.includes(u.pathname), 'Broken internal link on ' + url + ': ' + href);
      }

      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      assert.deepEqual(graph.map((x) => x['@type']), ['WebPage', 'Service', 'FAQPage', 'BreadcrumbList']);
      assert.equal(graph[1].provider.legalName, 'MAERO LLC');
      assert.equal(graph[1].provider.taxID, '310905670');
      assert.equal(graph[2].mainEntity.length, 5);
    }
  }
});
