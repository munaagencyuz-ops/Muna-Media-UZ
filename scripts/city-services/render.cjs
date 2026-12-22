const fs = require('node:fs'), path = require('node:path'), {createHash} = require('node:crypto');
const copy = require('./copy.cjs');
const shell=require('../site-shell/build.cjs');
const cityGuideSlugs = new Set(require('../../locales/cities.cjs').map(c => c.slug));
const ORIGIN = 'https://munamedia.uz';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const hash = b => createHash('sha256').update(b).digest('hex');
const route = (city, service, locale) => (locale === 'ru' ? '/ru' : '') + '/shaharlar/' + city.id + '-' + service.id;
function text(s, label) { if (typeof s !== 'string' || s.trim().length < 3 || /<[^>]*>|\[TODO\]|\bundefined\b/.test(s)) throw Error('Invalid editorial text: ' + label); }
function list(value, min, label) { if (!Array.isArray(value) || value.length < min) throw Error('Incomplete ' + label); }
function validateInputs(root) {
 const read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
 const catalog = read('locales/city-services/catalog.json'), manifest = read('assets/city-services/manifest.json'), roster = read('locales/city-roster.json');
 if (catalog.version !== 1 || manifest.version !== 1 || catalog.cities.length !== 12 || catalog.services.length !== 3 || new Set(catalog.cities.map(c => c.id)).size !== 12 || new Set(catalog.cities.map(c => c.soato)).size !== 12) throw Error('Invalid city/service catalog');
 const editorial = {}, images = new Map();
 for (const city of catalog.cities) {
  if (!/^[a-z]+$/.test(city.id) || !/^\d{4,7}$/.test(city.soato) || !roster.cities.some(c => c.soato_code === city.soato)) throw Error('Unverified city ' + city.id);
 }
 function validateImages(arr, label) {
  list(arr, 5, label); if (new Set(arr.map(x => x.src)).size !== arr.length) throw Error('Duplicate images ' + label);
  for (const image of arr) {
   if (!/^\/assets\/city-services\/[a-z0-9.-]+\.(?:webp|png|jpg|svg)$/.test(image.src) || !Number.isInteger(image.width) || image.width < 320 || !Number.isInteger(image.height) || image.height < 180) throw Error('Invalid image ' + label);
   text(image.alt, label + ' alt'); text(image.caption, label + ' caption');
   if (label.endsWith('uz') && /[А-Яа-яЁё‘’ʻʼ`—]/.test(image.alt + ' ' + image.caption)) throw Error('Non-Uzbek image prose ' + label);
   const bytes = fs.readFileSync(path.join(root, image.src.slice(1))), digest = hash(bytes);
   if (!image.src.includes(digest.slice(0, 12))) throw Error('Image filename is not content addressed: ' + image.src);
   if (image.src.endsWith('.svg') && /<script|<foreignObject|(?:href|src)\s*=\s*["'](?!#)|\bon\w+\s*=|<!ENTITY/i.test(bytes.toString())) throw Error('Unsafe SVG ' + image.src);
   images.set(image.src, bytes);
  }
 }
 for (const service of catalog.services) {
  if (!['influencer-marketing','telegram-marketing','outdoor-advertising'].includes(service.id)) throw Error('Unknown service');
  const source = read('locales/city-services/' + service.id + '.json');
  if (source.version !== 1 || source.serviceId !== service.id || source.pages.length !== 12 || new Set(source.pages.map(p => p.cityId)).size !== 12) throw Error('Incomplete service ' + service.id);
  editorial[service.id] = {};
  for (const page of source.pages) {
   if (!catalog.cities.some(c => c.id === page.cityId)) throw Error('Unknown editorial city');
   for (const locale of ['uz','ru']) {
    const p = page.locales[locale]; if (!p) throw Error('Missing locale ' + page.cityId);
    for (const key of ['title','description','h1','intro']) text(p[key], key);
    if (!p.title.includes('Muna Media')) throw Error('Missing title brand');
    for (const key of ['localContext','scenario']) for (const field of ['heading','text']) text(p[key]?.[field], key + field);
    list(p.scenario.questions, 3, 'scenario questions'); p.scenario.questions.forEach(q => text(q,'question'));
    for (const [key,min,fields] of [['selectionRows',5,['criterion','check','why']],['executionRows',4,['stage','deliverable','approval']],['faq',4,['q','a']]]) {
     list(p[key], min, key); for (const row of p[key]) for (const field of fields) text(row[field], key + field);
    }
    list(p.briefPrompts, 5, 'brief'); p.briefPrompts.forEach(q => text(q,'brief prompt'));
    if (new Set(p.scenario.questions).size !== p.scenario.questions.length || new Set(p.briefPrompts).size !== p.briefPrompts.length) throw Error('Repeated questions');
    const visible = JSON.stringify(p);
    if (locale === 'uz' && /[А-Яа-яЁё‘’ʻʼ`]/.test(visible)) throw Error('Non-Uzbek editorial prose ' + page.cityId);
   }
   editorial[service.id][page.cityId] = page.locales;
  }
  for (const locale of ['uz','ru']) {
   if (new Set(source.pages.map(p => p.locales[locale].scenario.text)).size !== 12) throw Error('Repeated local scenario');
   validateImages(manifest.services?.[service.id]?.[locale], service.id + locale);
  }
 }
 for (const locale of ['uz','ru']) validateImages(manifest.hub?.[locale], 'hub ' + locale);
 return {catalog, manifest, editorial, images};
}
function figure(image, hero = false) {
 return `<figure class="cs-figure${hero?' cs-hero-art':''}"><img src="${esc(image.src)}" alt="${esc(image.alt)}" width="${image.width}" height="${image.height}" loading="${hero?'eager':'lazy'}" decoding="async"${hero?' fetchpriority="high"':''}><figcaption>${esc(image.caption)}</figcaption></figure>`;
}
function table(caption, heads, rows, fields) {
 return `<div class="cs-table-scroll" role="region" aria-label="${esc(caption)}" tabindex="0"><table><caption>${esc(caption)}</caption><thead><tr>${heads.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => '<tr>' + fields.map((f,i) => `<${i?'td':'th scope="row"'}>${esc(r[f])}</${i?'td':'th'}>`).join('') + '</tr>').join('')}</tbody></table></div>`;
}
function tools(service, city, p, locale) {
 const t = copy[locale];
 const fields = service.id === 'influencer-marketing' ? [['cost','cost'],['views','views']] : service.id === 'telegram-marketing' ? [['budget','budget'],['rate','rate'],['cost','directCost'],['views','directViews']] : [['count','count',true],['periods','periods',true],['rate','outdoorRate'],['production','production'],['extras','extras']];
 const fallback = `<p class="cs-tool-fallback" data-tool-fallback>${esc(t.fallback)} <a href="mailto:info@munamedia.me">info@munamedia.me</a></p>`;
 return `<section id="planner" class="cs-section cs-tinted"><div class="cs-wrap"><div class="cs-section-head"><p class="cs-eyebrow">04 / ${esc(t.plan)}</p><h2>${esc(t.toolTitle)}</h2><p>${esc(t.toolIntro)}</p></div><div class="cs-tool" data-planner="${service.id}">${fallback}<fieldset disabled data-enhanced-fieldset><legend>${esc(t.plan)}</legend><div data-rows><div class="cs-input-row" data-row><div class="cs-row-heading"><h3 data-row-name>${locale==='ru'?'Позиция':'Pozitsiya'} 1</h3>${service.id==='telegram-marketing'?'':`<button type="button" class="cs-quiet" data-remove disabled>${esc(t.remove)}</button>`}</div><div class="cs-fields">${fields.map(([key,label,integer]) => `<label>${esc(t.fields[label])}<input type="text" inputmode="${integer?'numeric':'decimal'}" autocomplete="off" maxlength="32" data-field="${key}" data-label="${esc(t.fields[label])}"${integer?' data-integer="true"':''}></label>`).join('')}</div></div></div><div class="cs-actions">${service.id==='telegram-marketing'?'':`<button type="button" class="cs-secondary" data-add>${esc(t.add)}</button>`}<button type="button" data-calculate>${esc(t.calculate)}</button><button type="button" class="cs-quiet" data-reset>${esc(t.reset)}</button></div></fieldset><div class="cs-result" aria-live="polite" aria-atomic="true"><h3>${esc(t.result)}</h3><p data-result></p><p data-state data-state-value="empty">${esc(t.initial)}</p></div></div><p class="cs-formula">${esc(t.formula[service.id])}</p></div></section>
 <section id="brief" class="cs-section cs-wrap"><div class="cs-section-head"><p class="cs-eyebrow">05 / ${esc(t.answers)}</p><h2>${esc(t.brief)}</h2><p>${esc(t.briefIntro)}</p></div><div class="cs-brief-layout"><div data-brief data-city="${esc(city.name[locale])}" data-service="${esc(service.label[locale])}">${fallback}<fieldset disabled data-enhanced-fieldset><legend>${esc(t.checklist)}</legend><div class="cs-checklist">${p.selectionRows.map(r => `<label><input type="checkbox" data-check data-label="${esc(r.criterion)}"><span>${esc(r.criterion)}</span></label>`).join('')}</div><div class="cs-answers">${p.briefPrompts.map(q => `<label>${esc(q)}<textarea data-answer data-prompt="${esc(q)}" maxlength="3000" rows="2"></textarea></label>`).join('')}</div><div class="cs-actions"><button type="button" data-prepare>${esc(t.prepare)}</button><button type="button" class="cs-quiet" data-clear-brief>${esc(t.clearBrief)}</button></div><label class="cs-preview-label">${esc(t.preview)}<textarea data-preview readonly rows="8"></textarea></label><div class="cs-actions"><button type="button" class="cs-secondary" data-copy disabled>${esc(t.copy)}</button><button type="button" class="cs-secondary" data-download disabled>${esc(t.download)}</button></div><p data-brief-state role="status" aria-live="polite"></p></fieldset></div><aside>${figure(p.images[4])}<div class="cs-brief-note"><h3>${esc(t.answers)}</h3><ol>${p.briefPrompts.map(q => `<li>${esc(q)}</li>`).join('')}</ol></div></aside></div></section>`;
}
function renderPage({city, service, page, images, locale, assets, catalog}) {
 const t = copy[locale], prefix = locale === 'ru' ? '/ru' : '', home = prefix + '/', hub = prefix + '/shaharlar', url = route(city, service, locale), canonical = ORIGIN + url, cta = home + '?soato=' + city.soato + '#contact';
 const p = {...page, images};
 const breadcrumbs = [{name:t.home,item:ORIGIN+home},{name:t.cities,item:ORIGIN+hub},{name:p.h1,item:canonical}];
 const graph = [
  {'@context':'https://schema.org','@type':'WebPage','@id':canonical+'#page',url:canonical,name:p.title,description:p.description,inLanguage:locale,primaryImageOfPage:{'@type':'ImageObject',url:ORIGIN+images[0].src},mainEntity:{'@id':canonical+'#service'}},
  {'@context':'https://schema.org','@type':'Service','@id':canonical+'#service',url:canonical,name:p.h1,serviceType:service.label[locale],description:p.intro,areaServed:{'@type':'City',name:city.name[locale]},provider:{'@type':'Organization','@id':ORIGIN+'/#organization',name:'Muna Media',legalName:'MAERO LLC',taxID:'310905670',url:ORIGIN+'/',logo:ORIGIN+'/assets/logo/muna-media-navbar-logo.png',telephone:'+998 90 138 13 13',email:'info@munamedia.me',address:{'@type':'PostalAddress',streetAddress:'70 Kichik Beshagach St',addressLocality:'Tashkent',postalCode:'100100',addressCountry:'UZ'},sameAs:['https://munamedia.uz','https://munaagency.com','https://munaagency.uz','https://munaads.uz','https://munadigital.uz','https://munaooh.uz','https://munaevent.uz','https://munavisibility.uz','https://t.me/munamedia','https://www.linkedin.com/company/munamedia','https://www.instagram.com/munamedia.me/']}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbs.map((b,i)=>({'@type':'ListItem',position:i+1,...b}))}
 ];
 const button = (href,label,secondary=false) => `<a class="cs-button${secondary?' cs-secondary':''}" href="${href}">${esc(label)} <span aria-hidden="true">↗</span></a>`;
 const logo = `<a href="${home}" class="cs-brand" aria-label="Muna Media · ${esc(t.home)}"><img src="/assets/logo/muna-media-navbar-logo.jpg" alt="MUNA MEDIA" width="156" height="60"></a>`;
 return shell.inject(`<!doctype html><html lang="${locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${canonical}">${['uz','ru','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${ORIGIN+route(city,service,l==='x-default'?'uz':l)}">`).join('')}<meta property="og:type" content="website"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${ORIGIN+images[0].src}"><meta property="og:image:alt" content="${esc(images[0].alt)}"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="${assets.css}"><script type="application/ld+json">${JSON.stringify(graph).replaceAll('<','\\u003c')}</script><script src="${assets.js}" defer></script></head><body>
 <a class="cs-skip" href="#main">${esc(t.skip)}</a>
 <main class="seo-fallback" id="main"><div class="cs-wrap"><nav class="cs-breadcrumb" aria-label="${esc(t.plan)}"><a href="${home}">${esc(t.home)}</a><span>/</span><a href="${hub}">${esc(t.cities)}</a><span>/</span><span>${esc(city.name[locale])}</span></nav></div>
 <section class="cs-hero cs-wrap"><div><p class="cs-eyebrow">${esc(t.eyebrow)}</p><h1>${esc(p.h1)}</h1><p class="cs-lead">${esc(p.intro)}</p><div class="cs-actions">${button(cta,t.contact)}${button('#planner',t.tools,true)}</div><p class="cs-meta">${esc(city.name[locale])} · ${esc(city.region[locale])}</p></div>${figure(images[0],true)}</section>
 <nav class="cs-section-nav cs-wrap" aria-label="${esc(t.plan)}"><a href="#scenario">01 / ${esc(t.local)}</a><a href="#selection">02 / ${esc(t.selection)}</a><a href="#execution">03 / ${esc(t.execution)}</a><a href="#brief">05 / ${esc(t.answers)}</a></nav>
 <section id="scenario" class="cs-section cs-wrap"><div class="cs-editorial-pair">${figure(images[1])}<div><p class="cs-eyebrow">01 / ${esc(t.local)}</p><h2>${esc(p.localContext.heading)}</h2><p>${esc(p.localContext.text)}</p><div class="cs-scenario"><p class="cs-kicker">${esc(t.example)}</p><h3>${esc(p.scenario.heading)}</h3><p>${esc(p.scenario.text)}</p><ul>${p.scenario.questions.map(q=>`<li>${esc(q)}</li>`).join('')}</ul></div></div></div></section>
 <section id="selection" class="cs-section cs-tinted"><div class="cs-wrap"><div class="cs-editorial-pair cs-compact"><div><p class="cs-eyebrow">02 / ${esc(t.services)}</p><h2>${esc(t.selection)}</h2><p>${esc(t.note)}</p></div>${figure(images[2])}</div>${table(t.selectionCaption,t.selectionHeads,p.selectionRows,['criterion','check','why'])}</div></section>
 <section id="execution" class="cs-section cs-wrap"><div class="cs-editorial-pair cs-compact">${figure(images[3])}<div><p class="cs-eyebrow">03 / ${esc(t.plan)}</p><h2>${esc(t.execution)}</h2></div></div>${table(t.executionCaption,t.executionHeads,p.executionRows,['stage','deliverable','approval'])}</section>
 ${tools(service,city,p,locale)}
 <section class="cs-section cs-wrap cs-faq"><div><p class="cs-eyebrow">06 / FAQ</p><h2>${esc(t.faq)}</h2></div><div>${p.faq.map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>
 <section class="cs-section cs-wrap cs-related"><h2>${esc(t.related)}</h2><div>${catalog.services.filter(s=>s.id!==service.id).map(s=>button(route(city,s,locale),s.label[locale],true)).join('')}${button(prefix+service.parentPath,`${service.label[locale]} — ${t.parentService}`,false)}${service.id==='outdoor-advertising'?button(`${prefix}/pricing/toshkent-tashqi-reklama-narxlari`,locale==='ru'?'Цены на наружную рекламу в Ташкенте':'Toshkentda tashqi reklama narxlari',true)+button(`${prefix}/pricing/viloyatlarda-reklama-narxi`,locale==='ru'?'Цены на рекламу в регионах (12 городов)':'Viloyatlarda reklama narxi',true):service.id==='telegram-marketing'?button(`${prefix}/pricing/telegram-reklama-narxlari`,locale==='ru'?'Стоимость рекламы в Telegram-каналах':'Telegram reklama narxlari',true)+button(`${prefix}/pricing/viloyatlarda-reklama-narxi`,locale==='ru'?'Цены на рекламу в регионах (12 городов)':'Viloyatlarda reklama narxi',true):button(`${prefix}/pricing/viloyatlarda-reklama-narxi`,locale==='ru'?'Цены на рекламу в регионах (12 городов)':'Viloyatlarda reklama narxi',true)}${cityGuideSlugs.has(city.id)?button(`${hub}/${city.id}`,`${t.cityGuide}: ${city.name[locale]}`,true):''}${button(hub,t.allCities,true)}</div><h3>${esc(t.peerCities)}</h3><div>${catalog.cities.filter(c=>c.id!==city.id).map(c=>button(route(c,service,locale),c.name[locale],true)).join('')}</div><details class="cs-source"><summary>${esc(t.source)}</summary><p>${esc(city.name[locale])} · ${esc(city.region[locale])}. ${esc(t.population)}: ${new Intl.NumberFormat(locale==='ru'?'ru-RU':'uz-UZ',{maximumFractionDigits:1}).format(city.populationThousands)} ${esc(t.thousand)}.</p><p>${esc(t.populationNote)}</p><a href="${esc(catalog.source.population_source)}" rel="noopener">stat.uz · 01.01.2026</a></details></section>
 <section class="cs-close"><div class="cs-wrap"><p class="cs-eyebrow">MUNA MEDIA / ${esc(city.name[locale])}</p><h2>${esc(t.closeTitle)}</h2><p>${esc(t.closeText)}</p>${button(cta,t.contact,true)}</div></section></main>
 </body></html>\n`,locale,url);
}
function renderDiscovery(data, locale) {
 const {catalog,manifest} = data, t = copy[locale];
 return `<section class="hub-section hub-wrap" id="city-service-plans"><div class="hub-section-head"><p class="hub-eyebrow">04 / ${esc(t.plan)}</p><h2>${esc(t.hubTitle)}</h2><p>${esc(t.hubIntro)}</p></div><div class="hub-plan-filter" hidden><label for="service-city-filter">${esc(t.hubSearch)}</label><input id="service-city-filter" type="search" autocomplete="off" aria-controls="city-service-table"><button id="service-city-reset" type="button">${esc(t.hubReset)}</button></div><div class="hub-plan-scroll" role="region" aria-label="${esc(t.hubCaption)}" tabindex="0"><table id="city-service-table"><caption>${esc(t.hubCaption)}</caption><thead><tr><th scope="col">${esc(t.hubCity)}</th>${catalog.services.map(s=>`<th scope="col">${esc(s.label[locale])}</th>`).join('')}</tr></thead><tbody>${catalog.cities.map(c=>`<tr data-service-city="${esc(Object.values(c.name).join(' '))}"><th scope="row">${esc(c.name[locale])}</th>${catalog.services.map(s=>`<td><a href="${route(c,s,locale)}">${esc(s.label[locale])}<span aria-hidden="true"> ↗</span></a></td>`).join('')}</tr>`).join('')}</tbody></table></div><p id="service-city-status" role="status" aria-live="polite">12 / 12</p><p id="service-city-empty" hidden>${esc(t.hubEmpty)}</p><h3 class="hub-plan-gallery-title">${esc(t.hubGallery)}</h3><div class="hub-plan-gallery">${manifest.hub[locale].map(image=>figure(image)).join('')}</div></section>`;
}
function generate(root, dist, write) {
 const data = validateInputs(root), routes = [], assets = {};
 for (const ext of ['css','js']) {
  const raw = fs.readFileSync(path.join(__dirname,ext==='css'?'page.css':'tools.js'),'utf8');
  const content=ext==='css'?shell.scopeCss(raw,'#main'):raw;
  assets[ext] = '/assets/city-services.'+hash(content).slice(0,16)+'.'+ext; write(assets[ext].slice(1),content);
 }
 for (const [src,bytes] of data.images) write(src.slice(1),bytes);
 for (const city of data.catalog.cities) for (const service of data.catalog.services) for (const locale of ['uz','ru']) {
  const url = route(city,service,locale); routes.push(url);
  write(url.slice(1)+'.html',renderPage({city,service,page:data.editorial[service.id][city.id][locale],images:data.manifest.services[service.id][locale],locale,assets,catalog:data.catalog}));
 }
 if (routes.length!==72 || new Set(routes).size!==72) throw Error('City service route mismatch');
 return {routes, data};
}
module.exports = {generate, validateInputs, renderPage, renderDiscovery, figure, route, esc};
