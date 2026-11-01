const {test} = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os'), crypto = require('node:crypto');
const {generate,validateInputs,renderPage,renderDiscovery} = require('../scripts/city-services/render.cjs');
const root = path.resolve(__dirname,'..'), catalog = require('../locales/city-services/catalog.json');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const text = s => s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ').replaceAll('&#39;',"'").replaceAll('&amp;','&');
function assertPage(html,city,service,locale) {
 const prefix=locale==='ru'?'/ru':'', url=prefix+'/shaharlar/'+city.id+'-'+service.id;
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.match(html,new RegExp('<html lang="'+locale+'"'));
 assert.ok(html.includes(`rel="canonical" href="https://munamedia.uz${url}"`));
 for(const l of ['uz','ru','x-default'])assert.ok(html.includes(`hreflang="${l}" href="https://munamedia.uz${l==='ru'?'/ru':''}/shaharlar/${city.id}-${service.id}"`));
 const main=html.match(/<main\b[\s\S]*?<\/main>/)[0];
 const images=[...main.matchAll(/<img\b[^>]*src="(\/assets\/city-services\/[^\"]+)"[^>]*>/g)];
 assert.ok(new Set(images.map(x=>x[1])).size>=5);
 for(const image of images){assert.match(image[0],/alt="[^"]+"/);assert.match(image[0],/width="\d+" height="\d+"/);}
 assert.equal((main.match(/<table\b/g)||[]).length,2);assert.equal((main.match(/<caption>/g)||[]).length,2);assert.equal((main.match(/<thead>/g)||[]).length,2);
 assert.ok(main.includes(`href="${prefix}/?soato=${city.soato}#contact"`));
 assert.ok(main.includes('data-planner="'+service.id+'"'));assert.ok(main.includes('data-brief '));
 assert.ok(main.includes('data-enhanced-fieldset'));assert.ok(main.includes('fieldset disabled'));
 assert.doesNotMatch(main,/<form\b|value="\d|\bNaN\b|\bInfinity\b|\bundefined\b/);
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 assert.deepEqual(graph.map(x=>x['@type']),['WebPage','Service','BreadcrumbList']);
 assert.equal(graph[0].url,'https://munamedia.uz'+url);assert.equal(graph[1].areaServed.name,city.name[locale]);
 assert.equal(graph[2].itemListElement.at(-1).item,graph[0].url);
 if(locale==='uz')assert.doesNotMatch(text(main),/[А-Яа-яЁё‘’ʻʼ`]/);
}
test('synthetic-only contract fixture exercises complete generator and fails closed on malformed source',()=>{
 const scratch=path.join(os.homedir(),'.hermes/cache/scratch');fs.mkdirSync(scratch,{recursive:true});
 const temp=fs.mkdtempSync(path.join(scratch,'city-services-synthetic-'));
 const write=(f,s)=>{fs.mkdirSync(path.dirname(path.join(temp,f)),{recursive:true});fs.writeFileSync(path.join(temp,f),s);};
 try {
  write('locales/city-services/catalog.json',JSON.stringify(catalog));write('locales/city-roster.json',fs.readFileSync(path.join(root,'locales/city-roster.json')));
  const manifest={version:1,services:{},hub:{}};
  function images(key,locale){return Array.from({length:5},(_,i)=>{
   const bytes=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640"><rect width="${i+1}" height="2"/><text x="20" y="20">SYNTHETIC TEST ONLY ${key} ${locale} ${i}</text></svg>`);
   const src='/assets/city-services/synthetic-'+key+'-'+locale+'-'+i+'.'+hash(bytes).slice(0,16)+'.svg';write(src.slice(1),bytes);
   return {id:'test-'+i,src,alt:'SYNTHETIC TEST ONLY '+i,caption:'SYNTHETIC TEST ONLY '+i,width:960,height:640};
  });}
  for(const s of catalog.services){
   manifest.services[s.id]={uz:images(s.id,'uz'),ru:images(s.id,'ru')};
   const pages=catalog.cities.map(c=>({cityId:c.id,locales:Object.fromEntries(['uz','ru'].map(l=>[l,{
    title:'SYNTHETIC TEST ONLY '+c.id+' '+l+' | Muna Media',description:'SYNTHETIC TEST ONLY '+c.id,h1:'SYNTHETIC TEST ONLY '+c.id,intro:'SYNTHETIC TEST ONLY intro',localContext:{heading:'SYNTHETIC TEST ONLY context',text:'SYNTHETIC TEST ONLY '+c.id},scenario:{heading:'SYNTHETIC TEST ONLY scenario',text:'SYNTHETIC TEST ONLY '+s.id+c.id,questions:['TEST QUESTION A','TEST QUESTION B','TEST QUESTION C']},selectionRows:Array.from({length:5},(_,i)=>({criterion:'TEST CRITERION '+i,check:'TEST CHECK '+i,why:'TEST REASON '+i})),executionRows:Array.from({length:4},(_,i)=>({stage:'TEST STAGE '+i,deliverable:'TEST OUTPUT '+i,approval:'TEST APPROVAL '+i})),faq:Array.from({length:4},(_,i)=>({q:'TEST FAQ '+i,a:'TEST ANSWER '+i})),briefPrompts:Array.from({length:5},(_,i)=>'TEST PROMPT '+i)
   }]))}));
   write('locales/city-services/'+s.id+'.json',JSON.stringify({version:1,serviceId:s.id,pages}));
  }
  manifest.hub={uz:images('hub','uz'),ru:images('hub','ru')};
  write('assets/city-services/manifest.json',JSON.stringify(manifest));
  let output=new Map();const built=generate(temp,path.join(temp,'output'),(f,b)=>output.set(f,b));assert.equal(built.routes.length,72);
  for(const c of catalog.cities)for(const s of catalog.services)for(const l of ['uz','ru'])assertPage(output.get((l==='ru'?'ru/':'')+'shaharlar/'+c.id+'-'+s.id+'.html'),c,s,l);
  const data=validateInputs(temp),c=catalog.cities[0],s=catalog.services[0],p=structuredClone(data.editorial[s.id][c.id].uz);p.intro='<img src=x onerror=alert(1)>';
  const escaped=renderPage({city:c,service:s,page:p,images:manifest.services[s.id].uz,locale:'uz',assets:{css:'/a.css',js:'/a.js'},catalog});assert.ok(escaped.includes('&lt;img'));assert.ok(!escaped.includes('<img src=x'));
  const originalCaption=manifest.services[s.id].uz[0].caption;
  manifest.services[s.id].uz[0].caption='UGC — test';write('assets/city-services/manifest.json',JSON.stringify(manifest));assert.throws(()=>validateInputs(temp),/Non-Uzbek image prose/);
  manifest.services[s.id].uz[0].caption=originalCaption;
  manifest.services[s.id].uz[0].src='/assets/city-services/../../secret.svg';write('assets/city-services/manifest.json',JSON.stringify(manifest));assert.throws(()=>validateInputs(temp),/Invalid image/);
 } finally {fs.rmSync(temp,{recursive:true,force:true});}
});
test('real build: complete editorial/image contract, 72 new pages, sitemap and discovery, exact immutable assets',()=>{
 const data=validateInputs(root),dist=path.join(root,'dist'),routes=JSON.parse(fs.readFileSync(path.join(root,'.build/route-manifest.json'))).routes;
 assert.equal(routes.length,146);assert.equal(new Set(routes).size,146);
 const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');assert.equal((sitemap.match(/<loc>/g)||[]).length,146);
 for(const c of catalog.cities)for(const s of catalog.services)for(const l of ['uz','ru']) {
  const url=(l==='ru'?'/ru':'')+'/shaharlar/'+c.id+'-'+s.id,html=fs.readFileSync(path.join(dist,url.slice(1)+'.html'),'utf8');
  assertPage(html,c,s,l);assert.ok(routes.includes(url));assert.ok(sitemap.includes('https://munamedia.uz'+url+'</loc>'));
  const hub=fs.readFileSync(path.join(dist,(l==='ru'?'ru/':'')+'shaharlar.html'),'utf8');assert.ok(hub.includes(`href="${url}"`));
  for(const [,src] of html.matchAll(/(?:href|src)="(\/assets\/[^\"]+)"/g))assert.ok(fs.existsSync(path.join(dist,src.slice(1))),src);
  for(const [,href] of html.matchAll(/href="(\/[^\"]*)"/g)){
   if(href.startsWith('/assets/'))continue;
   const u=new URL(href,'https://munamedia.uz');assert.ok(routes.includes(u.pathname),'Missing route '+href);
  }
 }
 for(const l of ['uz','ru']){
  const html=renderDiscovery(data,l);assert.equal((html.match(/<a href=/g)||[]).length,36);assert.ok((html.match(/<img /g)||[]).length>=5);
 }
 const js=fs.readFileSync(path.join(root,'scripts/city-services/tools.js'),'utf8');assert.doesNotMatch(js,/\beval\s*\(|innerHTML|localStorage|sessionStorage|\bfetch\s*\(|XMLHttpRequest|sendBeacon/);
 for(const [src,bytes] of data.images)assert.equal(hash(fs.readFileSync(path.join(dist,src.slice(1)))),hash(bytes));
 const publicManifest=JSON.parse(fs.readFileSync(path.join(root,'.build/public-manifest.json')));
 for(const entry of publicManifest){assert.doesNotMatch(entry.file,/(^|\/)(locales|scripts|tests|source|CITY-SERVICE-SCOPE\.md)(\/|$)/);if(/^assets\/city-services\.[a-f0-9]+\.(css|js)$/.test(entry.file))assert.ok(entry.file.includes(entry.sha256.slice(0,16)));}
});
test('preservation ledger uses incoming parent hashes, never refreshes legacy fixtures',()=>{
 const dist=path.join(root,'dist'), baseline=require('./city-services-preservation.json'),allowed=new Set(['shaharlar.html','ru/shaharlar.html','sitemap.xml','_worker.js']);
 const publicHashes=baseline.public;
 for(const [file,digest] of Object.entries(publicHashes)){
  assert.ok(fs.existsSync(path.join(dist,file)),'Removed '+file);
  const bytes=fs.readFileSync(path.join(dist,file));
  if(require('./shared-shell-preservation.cjs').verifyAuthorizedShell(file,bytes.toString()))continue;
  if(!allowed.has(file))assert.equal(hash(bytes),digest,'Changed protected output '+file);
 }
 const protectedHashes=baseline.source;
 for(const [file,digest] of Object.entries(protectedHashes)){
  if(require('./shared-shell-preservation.cjs').verifyAuthorizedNav(file,digest))continue;
  assert.equal(hash(fs.readFileSync(path.join(root,file))),digest,'Changed protected source '+file);
 }
});
