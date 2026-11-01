const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
test('all-eight build propagates shared nav into new immutable URLs, preserves old bytes and is deterministic',()=>{
 const {builds}=require('../scripts/build-bundles.cjs');assert.equal(builds.length,8);
 const tmp=fs.mkdtempSync(path.join(root,'.build/bundle-test-'));
 try {
  for(const file of new Set(builds.flatMap(b=>b.inputs)))fs.copyFileSync(path.join(root,file),path.join(tmp,file));
  for(const dir of ['assets/bundles','scripts'])fs.mkdirSync(path.join(tmp,dir),{recursive:true});
  fs.copyFileSync(path.join(root,'assets/layout-fixes.css'),path.join(tmp,'assets/layout-fixes.css'));
  fs.copyFileSync(path.join(root,'scripts/public-files.json'),path.join(tmp,'scripts/public-files.json'));
  for(const b of builds)fs.copyFileSync(path.join(root,b.out),path.join(tmp,b.out));
  const legacy=builds.map(b=>hash(path.join(tmp,b.out)));
  const pages=fs.readdirSync(root).filter(f=>f.endsWith('.html'));for(const f of pages)fs.copyFileSync(path.join(root,f),path.join(tmp,f));
  const build=()=>{execFileSync(process.execPath,[path.join(root,'scripts/build-bundles.cjs')],{cwd:tmp,stdio:'pipe'});return JSON.parse(fs.readFileSync(path.join(tmp,'.build/bundle-manifest.json')));};
  const first=build();const before=first.map(b=>hash(path.join(tmp,b.immutable)));
  fs.appendFileSync(path.join(tmp,'nav.jsx'),'\nwindow.__SYNTHETIC_NAV_PROPAGATION = true;\n');
  const second=build(),after=second.map(b=>hash(path.join(tmp,b.immutable)));
  assert.ok(after.every((h,i)=>h!==before[i]));assert.deepEqual(builds.map(b=>hash(path.join(tmp,b.out))),legacy);
  for(const b of first)assert.ok(fs.existsSync(path.join(tmp,b.immutable)),'previous immutable bundle retained');
  let references=0;
  for(const file of pages){const html=fs.readFileSync(path.join(tmp,file),'utf8');for(const [,asset,version] of html.matchAll(/(assets\/bundles\/[a-z-]+\.([a-f0-9]{16})\.bundle\.js)/g)){assert.equal(version,hash(path.join(tmp,asset)).slice(0,16));assert.ok(second.some(b=>b.immutable===asset));references++;}assert.doesNotMatch(html,/assets\/bundles\/[a-z-]+\.bundle\.js\?v=/);}
  assert.ok(references>=21);
  const htmlHashes=pages.map(f=>hash(path.join(tmp,f)));assert.deepEqual(build(),second);assert.deepEqual(pages.map(f=>hash(path.join(tmp,f))),htmlHashes);
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
