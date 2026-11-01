const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist'),shell=require('../scripts/site-shell/build.cjs');
const hash=b=>createHash('sha256').update(b).digest('hex');
const routes=JSON.parse(fs.readFileSync(path.join(root,'.build/route-manifest.json'))).routes;
test('all 146 locale routes contain the exact canonical Nav and MunaFooter renderings once',()=>{
 assert.equal(routes.length,146);assert.equal(new Set(routes).size,146);
 for(const p of routes){const f=p==='/'?'index.html':p==='/ru/'?'ru/index.html':p.slice(1)+'.html';assert.ok(require('./shared-shell-preservation.cjs').verifyAuthorizedShell(f,fs.readFileSync(path.join(dist,f),'utf8')));}
});
test('published legacy bundle URLs retain their original bytes; all eight current consumers use content hashes',()=>{
 const baseline=require('./city-services-preservation.json');
 const builds=JSON.parse(fs.readFileSync(path.join(root,'.build/bundle-manifest.json')));
 assert.equal(builds.length,8);
 for(const b of builds){
  assert.equal(hash(fs.readFileSync(path.join(root,b.out))),baseline.public[b.out]);assert.equal(hash(fs.readFileSync(path.join(dist,b.out))),baseline.public[b.out]);
  const bytes=fs.readFileSync(path.join(dist,b.immutable)),content=bytes.toString();
  assert.ok(b.immutable.includes(hash(bytes).slice(0,16)));assert.ok(content.includes('__MUNA_STATIC_SHELL__'));assert.ok(content.includes('function MunaFooter'));assert.ok(content.includes('function Nav'));
 }
});
test('safe dynamic language switches support nested and encoded Unicode/apostrophe blog paths without HTML injection',()=>{
 const examples=['/shaharlar/toshkent-influencer-marketing','/blog/salom','/blog/%D1%82%D0%B5%D1%81%D1%82','/blog/o\'zbekiston'];
 for(const p of examples){const f=shell.frame('uz',p);assert.ok(f.header.includes('href="/ru'+p.replaceAll("'",'&#39;')+'"'));assert.ok(shell.frame('ru','/ru'+p).header.includes('href="'+p.replaceAll("'",'&#39;')+'"'));}
 assert.ok(shell.frame('uz','/blog/" onmouseover="alert(1)').header.includes('&quot; onmouseover=&quot;'));
 for(const p of ['//evil.test/','/x?y','/x#z','/../x','/x\\z','/x\n'])assert.throws(()=>shell.frame('uz',p),/Invalid shell pathname/);
 assert.throws(()=>shell.frame('en','/'),/Invalid shell locale/);
});
test('editorial global CSS is scoped to main; canonical shared foundation has independently content-addressed assets',()=>{
 const css=shell.scopeCss(':root{--ink:red}body{margin:0}a,button{color:blue}@media(max-width:500px){h1{font-size:2rem}}','#main');
 assert.ok(css.includes('#main{--ink:red}'));assert.ok(css.includes('#main a,#main button'));assert.doesNotMatch(css,/(^|})body\{/);
 for(const asset of Object.values(shell.build().assets)){assert.ok(asset.file.includes(hash(asset.content).slice(0,16)));assert.equal(fs.readFileSync(path.join(dist,asset.file),'utf8'),asset.content);}
});
