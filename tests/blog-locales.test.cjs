const {test} = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const load = async file => {
  const {outputFiles} = require('esbuild').buildSync({entryPoints:[path.join(root,file)],bundle:true,format:'esm',platform:'neutral',write:false});
  return import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'));
};
const fn = load('functions/blog/[[slug]].js');
const shellModule = load('functions/_shared/site-shell.js');
const env = {SANITY_PROJECT_ID:'synthetic-only',SANITY_DATASET:'synthetic',SANITY_API_TOKEN:'synthetic-token'};
const body = text => [{_type:'block',style:'normal',children:[{_type:'span',text}]}];
const legacy = {title:'Услуги и кейсы: неизменяемый русский архив',slug:'fixture',excerpt:'Блог о рекламе, услугах и кейсах.',publishedAt:'2026-01-02T23:30:00Z',seoTitle:'Архивный SEO-заголовок',seoDescription:'Русское описание.',body:body('Исходный русский текст без подмены слов «кейсы» и «услуги».')};
const uz = {title:"Reklama rejasini qanday tuzish kerak",excerpt:"Kampaniya maqsadi, auditoriyasi va kanallarini tanlang.",seoTitle:'Reklama rejasi | Muna Media',seoDescription:'Reklama rejasini tuzish uchun amaliy qadamlar.',body:body("Avval maqsadni belgilang. Keyin auditoriya va reklama kanallarini tanlang.")};
const bilingual = {...legacy,translations:{uz}};
const main = html => html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
const canonical = (html, route) => assert.ok(html.includes(`<link rel="canonical" href="https://munamedia.uz${route}">`));
async function request(route, result, options = {}) {
  const old = global.fetch, calls = [];
  global.fetch = async (url, init = {}) => {
    calls.push({url:String(url),init});
    assert.equal(init.method || 'GET', 'GET');
    assert.equal(new URL(url).hostname, 'synthetic-only.api.sanity.io');
    if (options.throw) throw new Error('Synthetic offline failure');
    return options.response ? options.response() : Response.json({result});
  };
  try {
    const response = await (await fn).onRequestGet({request:new Request('https://preview.invalid'+route),env:options.env || env});
    return {response,html:await response.text(),calls};
  } finally { global.fetch = old; }
}

for (const [locale,route] of [['uz','/blog'],['ru','/ru/blog']]) {
  test(`${route}: exact canonical shell, one header/footer, locale metadata and empty UI`, async () => {
    const {response,html,calls} = await request(route,[]);
    assert.equal(response.status,200);
    assert.equal(response.headers.get('content-language'),locale);
    assert.match(html,new RegExp(`<html lang="${locale}">`));
    canonical(html,route);
    for (const [lang,target] of [['uz','/blog'],['ru','/ru/blog'],['x-default','/blog']]) assert.ok(html.includes(`hreflang="${lang}" href="https://munamedia.uz${target}"`));
    assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    const shell = (await shellModule).getSiteShell(locale,route,{localeUrls:{uz:'/blog',ru:'/ru/blog'}});
    for (const key of ['head','header','footer','scripts']) assert.ok(html.includes(shell[key]),key);
    assert.equal((html.match(/data-muna-shell="header"/g)||[]).length,1);
    assert.equal((html.match(/data-muna-shell="footer"/g)||[]).length,1);
    assert.ok(!/nav-inner|nav-links|1180px/.test(main(html)));
    assert.ok(!/noindex/.test(html));
    assert.equal(calls.length,1);
    assert.ok(main(html).includes(locale==='uz'?'Hozircha':'Пока нет'));
    assert.ok(main(html).includes(`href="${locale==='ru'?'/ru':''}/cases"`));
    if(locale==='uz') assert.ok(!/[А-Яа-яЁё]/.test(main(html)));
  });
}

test('legacy Russian archive copy is preserved exactly in Russian index and article', async () => {
  for(const route of ['/ru/blog','/ru/blog/fixture']) {
    const {response,html} = await request(route,route.endsWith('/fixture')?legacy:[legacy]);
    assert.equal(response.status,200); canonical(html,route);
    assert.ok(main(html).includes(legacy.title));
    assert.ok(main(html).includes(legacy.excerpt));
    assert.ok(!main(html).includes('Loyihalar'));
    assert.ok(main(html).includes('3 января 2026'));
    if(route.endsWith('/fixture')) assert.ok(!/hreflang="uz"/.test(html));
  }
});

test('Russian-only content never masquerades as Uzbek card or translated article', async () => {
  const index = await request('/blog',[legacy]);
  assert.equal(index.response.status,200);
  assert.ok(!main(index.html).includes(legacy.title));
  assert.ok(!main(index.html).includes(legacy.excerpt));
  assert.ok(main(index.html).includes('href="/ru/blog"'));
  const article = await request('/blog/fixture',legacy);
  assert.equal(article.response.status,404);
  assert.match(article.html,/<html lang="uz">/);
  assert.ok(main(article.html).includes('tarjimasi hali yo&#039;q'));
  assert.ok(main(article.html).includes('href="/ru/blog/fixture"'));
  assert.ok(!main(article.html).includes(legacy.body[0].children[0].text));
  assert.ok(!/rel="canonical"|hreflang=/.test(article.html));
  assert.ok(article.html.includes('noindex,follow'));
});

for (const [locale,prefix,content] of [['uz','',uz],['ru','/ru',legacy]]) {
  test(`complete bilingual ${locale} article and index have genuine matching content and routes`,async()=>{
    for(const article of [false,true]) {
      const route=prefix+'/blog'+(article?'/fixture':'');
      const {response,html}=await request(route,article?bilingual:[bilingual]);
      assert.equal(response.status,200);canonical(html,route);
      assert.ok(main(html).includes(content.title));
      assert.ok(main(html).includes(content.excerpt.replaceAll("'",'&#039;')));
      assert.ok(html.includes(`hreflang="uz" href="https://munamedia.uz/blog${article?'/fixture':''}"`));
      assert.ok(html.includes(`hreflang="ru" href="https://munamedia.uz/ru/blog${article?'/fixture':''}"`));
      if(locale==='uz') {
        assert.ok(!/[А-Яа-яЁё]/.test(main(html)));
        assert.ok(!html.includes(legacy.seoTitle));
        assert.ok(main(html).includes('3-yanvar'));
      }
      if(article) assert.ok(html.includes(`<title>${content.seoTitle}</title>`));
    }
  });
}

test('source explicitly tagged uz is available in Uzbek only; no Russian fallback',async()=>{
  const source={...uz,language:'uz',slug:'fixture',publishedAt:legacy.publishedAt};
  const available=await request('/blog/fixture',source);
  assert.equal(available.response.status,200);
  assert.ok(!/hreflang="ru"/.test(available.html));
  const absent=await request('/ru/blog/fixture',source);
  assert.equal(absent.response.status,404);
  assert.ok(main(absent.html).includes('пока нет русского перевода'));
  assert.ok(main(absent.html).includes('href="/blog/fixture"'));
});

test('incomplete/unsupported locale content fails closed, without untranslated metadata fallback',async()=>{
  for(const partial of [{title:uz.title},{...uz,body:[]},{...uz,excerpt:''}]) {
    const result=await request('/blog/fixture',{...legacy,translations:{uz:partial}});
    assert.equal(result.response.status,404);
    assert.ok(!result.html.includes(legacy.seoDescription));
  }
  const unknown=await request('/ru/blog/fixture',{...legacy,language:'en',translations:{ru:legacy}});
  assert.equal(unknown.response.status,404);
  const noSeo=await request('/blog/fixture',{...legacy,translations:{uz:{...uz,seoTitle:undefined,seoDescription:undefined}}});
  assert.equal(noSeo.response.status,200);
  assert.ok(noSeo.html.includes(`<title>${uz.title}</title>`));
  assert.ok(!noSeo.html.includes(legacy.seoTitle));
});

test('single-language article switcher points to other index, never unavailable article',async()=>{
  const {html}=await request('/ru/blog/fixture',legacy);
  const switches=[...html.matchAll(/<a\b[^>]*data-locale-switch="true"[^>]*>/g)].map(m=>m[0]);
  assert.ok(switches.length>0);
  for(const anchor of switches) assert.ok(anchor.includes('href="/blog"'),anchor);
  assert.ok(!html.includes('hreflang="uz"'));
});

test('all CMS text and attribute contexts stay escaped; active URL schemes are rejected',async()=>{
  const evil='"\'><img src=x onerror=alert(1)>&';
  const fixture={...legacy,title:evil,excerpt:evil,seoTitle:evil,seoDescription:evil,body:[{_type:'block',style:'h2',children:[{text:evil,marks:['strong','em','ok','bad','bad2','bad3']}],markDefs:[{_key:'ok',_type:'link',href:'https://example.invalid/?a=1&b="q"'},{_key:'bad',_type:'link',href:'javascript:alert(1)'},{_key:'bad2',_type:'link',href:'data:text/html,<script>alert(1)</script>'},{_key:'bad3',_type:'link',href:'//evil.invalid'}]}]};
  const {response,html}=await request('/ru/blog/fixture',fixture);
  assert.equal(response.status,200);
  assert.ok(!html.includes('<img src=x'));
  assert.ok(html.includes('&quot;&#039;&gt;&lt;img src=x onerror=alert(1)&gt;&amp;'));
  assert.ok(main(html).includes('<strong>'));
  assert.ok(main(html).includes('<em>'));
  assert.ok(main(html).includes('https://example.invalid/?a=1&amp;b=&quot;q&quot;'));
  assert.ok(!/href="(?:javascript:|data:|\/\/evil)/.test(html));
});

test('invalid timestamps are omitted, lists preserved, malformed blocks do not crash',async()=>{
  const fixture={...legacy,publishedAt:'not-a-date',body:[null,{_type:'image'},...body('Текст.'),{_type:'block',listItem:'bullet',children:[{text:'Один'}]},{_type:'block',listItem:'bullet',children:[{text:'Два'}]},{_type:'block',listItem:'number',children:[{text:'Три'}]},{_type:'block',style:'blockquote',children:[{text:'Цитата'}]}]};
  const {response,html}=await request('/ru/blog/fixture',fixture);
  assert.equal(response.status,200);
  assert.ok(!html.includes('<time'));
  assert.ok(html.includes('<ul><li>Один</li><li>Два</li></ul><ol><li>Три</li></ol><blockquote>Цитата</blockquote>'));
});

test('encoded non-ASCII and apostrophe slugs are safe, decoded exact query is retained',async()=>{
  const slug="o'zbekiston",route='/ru/blog/o%27zbekiston';
  const result=await request(route,{...legacy,slug});
  assert.equal(result.response.status,200);canonical(result.html,route);
  assert.equal(new URL(result.calls[0].url).searchParams.get('$slug'),JSON.stringify(slug));
});

test('malformed and nested slug URLs return localized true404 without CMS reads',async()=>{
  for(const route of ['/blog/%E0%A4%A','/ru/blog/%2Fbad','/blog/x/y','/blogger','/ru/blog/%00bad']) {
    const result=await request(route,legacy);
    assert.equal(result.response.status,404,route);
    assert.equal(result.calls.length,0,route);
    assert.ok(result.html.includes('noindex,follow'));
  }
});

test('CMS publication filter/auth/query semantics preserved; no requests to real APIs',async()=>{
  const result=await request('/ru/blog/fixture',legacy);
  assert.equal(result.calls.length,1);
  const call=result.calls[0],url=new URL(call.url);
  assert.equal(call.init.headers.authorization,'Bearer synthetic-token');
  assert.ok(url.pathname.includes('/data/query/synthetic'));
  assert.match(url.searchParams.get('query'),/_type == "blogPost" && slug.current == \$slug && published == true/);
  assert.equal(url.searchParams.get('$slug'),'"fixture"');
  const empty=await request('/blog',[],{env:{}});
  assert.equal(empty.calls.length,0);
  assert.equal(empty.response.status,200);
});

test('CMS failures are localized 503/no-store, never false-empty 200 or leaked backend details',async()=>{
  for(const options of [{throw:true},{response:()=>new Response('private-backend-details',{status:403})},{response:()=>new Response('{invalid json')},{response:()=>Response.json({result:{wrong:'type'}})}]) {
    const {response,html}=await request('/blog',null,options);
    assert.equal(response.status,503);
    assert.equal(response.headers.get('cache-control'),'no-store');
    assert.match(html,/<html lang="uz">/);
    assert.ok(main(html).includes('Blog hozircha ochilmadi'));
    assert.ok(!html.includes('private-backend-details'));
    assert.ok(!html.includes('Hozircha o&#039;zbek tilida maqolalar'));
  }
});
