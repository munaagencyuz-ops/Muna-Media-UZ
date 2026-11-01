const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const sharedUiInputs = ['nav.jsx', 'tweaks-panel.jsx'];

const builds = [
  {
    out: 'assets/bundles/index.bundle.js',
    inputs: [...sharedUiInputs, 'contact-helper.jsx', 'sections.jsx', 'app.jsx'],
  },
  {
    out: 'assets/bundles/about.bundle.js',
    inputs: [...sharedUiInputs, 'contact-helper.jsx', 'about-sections.jsx', 'about-app.jsx'],
  },
  {
    out: 'assets/bundles/influence.bundle.js',
    inputs: [...sharedUiInputs, 'contact-helper.jsx', 'influence-sections.jsx', 'influence-app.jsx'],
  },
  {
    out: 'assets/bundles/services.bundle.js',
    inputs: [...sharedUiInputs, 'contact-helper.jsx', 'services-uzbekistan-sections.jsx', 'services-uzbekistan-app.jsx'],
  },
  {
    out: 'assets/bundles/service-detail.bundle.js',
    inputs: [...sharedUiInputs, 'service-detail-data.jsx', 'service-detail-sections.jsx', 'service-detail-app.jsx'],
  },
  {
    out: 'assets/bundles/case-detail.bundle.js',
    inputs: [...sharedUiInputs, 'case-study-sections.jsx', 'case-study-app.jsx'],
  },
  {
    out: 'assets/bundles/cases.bundle.js',
    inputs: [...sharedUiInputs, 'cases-sections.jsx', 'cases-app.jsx'],
  },
  {
    out: 'assets/bundles/koronapay.bundle.js',
    inputs: [...sharedUiInputs, 'koronapay-sections.jsx', 'koronapay-app.jsx'],
  },
];

async function buildOne({ out, inputs }) {
  const localeDir = path.resolve(__dirname, '../locales');
  const serviceCopy = require(path.join(localeDir, 'services-uz.cjs'));
  const cityNames = Object.fromEntries(require(path.join(localeDir,'city-roster.json')).cities.map(c=>[c.soato_code,{uz:c.name_uz_display,ru:c.administrative_status==='capital_city'?'Ташкент':c.name_ru_source}]));
  // Locale must initialize before catalog replacements can call munaText in names.
  const source = fs.readFileSync(path.join(localeDir, 'runtime.jsx'), 'utf8')+'\nconst MUNA_CITY_NAMES = '+JSON.stringify(cityNames)+';\n' + inputs
    .map((file) => `// ---- ${file} ----\n${fs.readFileSync(file, 'utf8')}` + (file === 'service-detail-data.jsx' ? `\nif (MUNA_UZ) Object.entries(${JSON.stringify(serviceCopy)}).forEach(([key,value]) => {if(SERVICE_PAGES[key]) Object.assign(SERVICE_PAGES[key],value)});` : ''))
    .join('\n\n');
  const result = await esbuild.transform(source, {
    loader: 'jsx',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    target: 'es2018',
    format: 'iife',
    banner: '// @ts-nocheck',
  });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const catalog = require(path.join(localeDir, 'uz.json'));
  const localized = result.code.replace(/"(?:[^"\\]|\\.)*"/g, token => {
    let value; try { value=JSON.parse(token.replace(/\\x([a-f0-9]{2})/gi, '\\u00$1')); } catch { return token; }
    if (!Object.hasOwn(catalog,value)) return token;
    const uz=value.match(/^\s*/)[0]+catalog[value].trim()+value.match(/\s*$/)[0];
    return `munaText(${token},${JSON.stringify(uz)})`;
  });
  // Published /assets/* URLs are immutable. Retain all eight legacy files.
  // Staged pages use a static canonical shell, so legacy app shell mounts are inert.
  const guarded = localized.replace(/function Nav\(\) \{/, 'function Nav() { if (window.__MUNA_STATIC_SHELL__) return null;')
    .replace(/function MunaFooter\(\) \{/, 'function MunaFooter() { if (window.__MUNA_STATIC_SHELL__) return null;');
  const bytes=guarded.trimEnd()+'\n';
  const hash=require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,16);
  const immutable=out.replace('.bundle.js','.'+hash+'.bundle.js');
  fs.writeFileSync(immutable,bytes);
  return {out,immutable};
}

async function buildAll() {
  const built=[];
  for (const build of builds) built.push(await buildOne(build));
  require('./site-shell/build.cjs').build();
  const manifestPath=path.resolve('scripts/public-files.json');
  const publicFiles=JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  for(const entry of built)if(!publicFiles.includes(entry.immutable))publicFiles.push(entry.immutable);
  fs.writeFileSync(manifestPath,JSON.stringify(publicFiles,null,2)+'\n');
  fs.mkdirSync('.build',{recursive:true});
  fs.writeFileSync('.build/bundle-manifest.json',JSON.stringify(built,null,2)+'\n');
  // Immutable assets need a new URL whenever their bytes change.
  const crypto = require('crypto');
  for (const file of fs.readdirSync('.').filter(file => file.endsWith('.html'))) {
    const html = fs.readFileSync(file, 'utf8');
    const styleVersion = crypto.createHash('sha256').update(fs.readFileSync('assets/layout-fixes.css')).digest('hex').slice(0, 16);
    let updated = html.replace(/<link rel="stylesheet" href="\/assets\/layout-fixes\.css[^\"]*"\s*\/?>\n?/g, '');
    if (updated.includes('assets/bundles/')) {
      updated = updated.replace('</head>', `<link rel="stylesheet" href="/assets/layout-fixes.css?v=${styleVersion}" />\n</head>`);
      // Remove inherited page-level clipping; decorative section masks stay intact.
      updated = updated.replace(/(body\s*\{[^}]*?)overflow-x:\s*hidden;?/g, '$1');
      updated = updated.replace(/(text-rendering: optimizeLegibility;\n)[ \t]*\n/g, '$1');
    }
    updated = updated.replace(/assets\/bundles\/([a-z-]+)(?:\.[a-f0-9]{16})?\.bundle\.js(?:\?[^"']*)?/g, (all,name) => built.find(entry=>entry.out===`assets/bundles/${name}.bundle.js`)?.immutable || all);
    if (['index.html','about.html','influence.html','services-uzbekistan.html'].includes(file)) {
      // Keep a usable email fallback before React attaches (also on script failure).
      // The Uzbek staging template already supplies its localized email link.
      updated = updated.replace(/(<main class="seo-fallback"[\s\S]*?)(<\/nav>)/, (all, before, end) =>
        before.includes('mailto:info@munamedia.me') ? all : before + '<a href="mailto:info@munamedia.me">Написать на email</a>' + end);
    }
    if (updated !== html) fs.writeFileSync(file, updated);
  }
}

module.exports = { builds, buildAll };
if (require.main === module) buildAll().catch((error) => {
  console.error(error);
  process.exit(1);
});
