const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const load=async file=>{
 const {outputFiles}=require('esbuild').buildSync({entryPoints:[path.join(root,file)],bundle:true,format:'esm',platform:'neutral',write:false});
 return import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'));
};
const block=text=>[{_type:'block',children:[{_type:'span',text}]}];
const source={title:'Русская статья',slug:'routing-fixture',excerpt:'Русский анонс.',body:block('Исходная статья.'),translations:{uz:{title:'Reklama rejasi',excerpt:'Rejani tekshiring.',body:block('Avval maqsadni belgilang.')}}};
test('both Pages blog route shapes use the same complete bilingual renderer',async()=>{
 const old=global.fetch;
 global.fetch=async(url,init)=>{assert.equal(new URL(url).hostname,'synthetic-routing.api.sanity.io');assert.equal(init.method||'GET','GET');return Response.json({result:source});};
 try{
  for(const file of ['functions/blog/[slug].js','functions/blog/[[slug]].js'])for(const [locale,prefix,title] of [['uz','',source.translations.uz.title],['ru','/ru',source.title]]){
   const fn=await load(file),route=prefix+'/blog/routing-fixture';
   const response=await fn.onRequestGet({request:new Request('https://munamedia.uz'+route),env:{SANITY_PROJECT_ID:'synthetic-routing',SANITY_DATASET:'fixture'},params:{slug:'routing-fixture'}});
   const html=await response.text();assert.equal(response.status,200,file+route);assert.ok(html.includes('<html lang="'+locale+'">'));assert.ok(html.includes('<h1>'+title+'</h1>'));
   assert.ok(html.includes('href="https://munamedia.uz'+route+'"'));assert.equal((html.match(/data-muna-shell="header"/g)||[]).length,1);assert.equal((html.match(/data-muna-shell="footer"/g)||[]).length,1);
  }
 }finally{global.fetch=old;}
});
test('single-segment route cannot leak an untranslated Russian article into Uzbek',async()=>{
 const old=global.fetch;
 global.fetch=async()=>Response.json({result:{...source,translations:undefined}});
 try{
  const fn=await load('functions/blog/[slug].js');
  const response=await fn.onRequestGet({request:new Request('https://munamedia.uz/blog/routing-fixture'),env:{SANITY_PROJECT_ID:'synthetic-routing',SANITY_DATASET:'fixture'}});
  const html=await response.text();assert.equal(response.status,404);assert.ok(html.includes('<html lang="uz">'));assert.ok(!html.includes('<h1>'+source.title+'</h1>'));
 }finally{global.fetch=old;}
});
test('middleware leaves both locale blog indexes and articles to their own SEO renderer',async()=>{
 const fn=await load('functions/_middleware.js');
 const oldFetch=global.fetch,oldRewriter=global.HTMLRewriter;
 global.fetch=async()=>{throw Error('Generic pageSeo must not run for blog routes');};
 global.HTMLRewriter=class{constructor(){throw Error('Generic rewriter must not run for blog routes');}};
 try{
  for(const route of ['/blog','/blog/routing-fixture','/ru/blog','/ru/blog/routing-fixture']){
   const expected=new Response('<title>Article-specific SEO</title>',{headers:{'content-type':'text/html'}});let next=0;
   const actual=await fn.onRequest({request:new Request('https://munamedia.uz'+route),env:{SANITY_PROJECT_ID:'synthetic-routing',SANITY_DATASET:'fixture'},next:()=>{next++;return expected;}});
   assert.equal(actual,expected,route);assert.equal(next,1);
  }
 }finally{global.fetch=oldFetch;global.HTMLRewriter=oldRewriter;}
});
test('middleware still rewrites ordinary pages and does not exempt misleading blog prefixes',async()=>{
 const fn=await load('functions/_middleware.js');const old=global.HTMLRewriter;let rewrites=0;
 global.HTMLRewriter=class{on(){return this;}transform(response){rewrites++;return response;}};
 try{
  for(const route of ['/about','/ru/about','/blogger','/ru/blogger']){
   const response=await fn.onRequest({request:new Request('https://munamedia.uz'+route),env:{},next:()=>new Response('<head></head>',{headers:{'content-type':'text/html'}})});
   assert.equal(response.status,200);
  }
  assert.equal(rewrites,4);
 }finally{global.HTMLRewriter=old;}
});
