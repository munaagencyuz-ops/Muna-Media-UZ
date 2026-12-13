const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const telHref = 'tel:+998901381313';
const canonicalPhone = '+998 90 138 13 13';
const stale = /\+998331301313|\+998 33 130 13 13|\+998\*{4}1313/;
const canonicalAddress = {
  '@type': 'PostalAddress',
  streetAddress: '70 Kichik Beshagach St',
  addressLocality: 'Tashkent',
  postalCode: '100100',
  addressCountry: 'UZ',
};
const canonicalSameAs = [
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
];
const bundles = ['index','about','influence','services','service-detail','case-detail','cases','koronapay'];

test('owner-approved Second Brain telephone and canonical NAP schema are in all authoring and generated HTML', () => {
  const sources = fs.readdirSync(root).filter(f => f.endsWith('.html'));
  const staged = fs.readdirSync(path.join(root,'dist'), {recursive:true}).filter(f => f.endsWith('.html'));
  let sourceAgencies = 0, stagedAgencies = 0;
  for (const [prefix, files] of [['', sources], ['dist/', staged]]) {
    for (const file of files) {
      const html = read(prefix+file);
      assert.ok(!stale.test(html), prefix+file+' stale phone');
      for (const match of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
        const data = JSON.parse(match[1]);
        for (const node of Array.isArray(data) ? data : [data]) {
          if (node['@type'] === 'Service' && node.provider) {
            assert.equal(node.provider.legalName, 'MAERO LLC', prefix+file);
            assert.equal(node.provider.taxID, '310905670', prefix+file);
            assert.equal(node.provider.telephone, canonicalPhone, prefix+file);
            assert.equal(node.provider.email, 'info@munamedia.me', prefix+file);
            assert.deepEqual(node.provider.address, canonicalAddress, prefix+file);
            assert.deepEqual(node.provider.sameAs, canonicalSameAs, prefix+file);
          }
          if (node['@type'] !== 'AdvertisingAgency') continue;
          assert.equal(node.name, 'Muna Media', prefix+file);
          assert.equal(node.legalName, 'MAERO LLC', prefix+file);
          assert.equal(node.taxID, '310905670', prefix+file);
          assert.equal(node.telephone, canonicalPhone, prefix+file);
          assert.equal(node.email, 'info@munamedia.me', prefix+file);
          assert.deepEqual(node.address, canonicalAddress, prefix+file);
          assert.deepEqual(node.sameAs, canonicalSameAs, prefix+file);
          assert.equal(node.contactPoint[0].telephone, canonicalPhone, prefix+file);
          assert.equal(node.contactPoint[0].email, 'info@munamedia.me', prefix+file);
          if (prefix) stagedAgencies++; else sourceAgencies++;
        }
      }
    }
  }
  assert.equal(sourceAgencies, 21);
  assert.equal(stagedAgencies, 72); // 21 original pages in two languages + 30 city hub/guide pages.
  for (const codeFile of ['functions/_middleware.js', 'scripts/city-services/render.cjs', 'server/blog-handler.mjs']) {
    const code = read(codeFile);
    assert.ok(!stale.test(code), codeFile+' stale phone');
    assert.ok(code.includes('MAERO LLC') && code.includes('310905670') && code.includes(canonicalPhone), codeFile+' canonical NAP');
  }
});

test('all eight bundles carry canonical telephone and the approved footer image, not a fabricated blob wordmark', () => {
  for (const file of ['nav.jsx','sections.jsx','about-sections.jsx','services-uzbekistan-sections.jsx',...bundles.map(b=>'assets/bundles/'+b+'.bundle.js')]) {
    const text = read(file);
    assert.ok(!stale.test(text),file+' stale phone');
    assert.ok(text.includes(canonicalPhone),file+' visible canonical phone');
    if (!file.endsWith('services-uzbekistan-sections.jsx')) assert.ok(text.includes(telHref),file+' dial link');
  }
  const footer = read('nav.jsx').split('function MunaFooter')[1];
  assert.ok(footer.includes('src="/assets/logo/muna-media-navbar-logo.png"'));
  assert.ok(footer.includes('alt="Muna Media"'));
  assert.ok(!footer.includes('className="blob"'));
  for (const bundle of bundles) {
    const footerBundle = read('assets/bundles/'+bundle+'.bundle.js').split('function MunaFooter')[1];
    assert.ok(footerBundle.includes('/assets/logo/muna-media-navbar-logo.png'),bundle);
  }
});
