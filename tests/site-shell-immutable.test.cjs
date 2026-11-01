// Published immutable URLs must survive shell changes and new deploys.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const previous={
 'assets/city-hub.59ff34c1e0d12cda.css':'59ff34c1e0d12cda2ad6d3efeec2b03560aa19f411fc14afd8bc9394da5061d3',
 'assets/city-services.ebafc916d282dfd1.css':'ebafc916d282dfd1645db542fb9d3b114caa4208856c696a5ed53e8c209f7d0a'
};
test('retains exact previously published immutable city CSS in source and staged output',()=>{
 const allowlist=JSON.parse(fs.readFileSync(path.join(root,'scripts/public-files.json')));
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'.build/public-manifest.json')));
 for(const [file,digest] of Object.entries(previous)){
  assert.ok(allowlist.includes(file),file);
  for(const base of [root,path.join(root,'dist')])assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(base,file))).digest('hex'),digest,file);
  assert.equal(manifest.find(e=>e.file===file)?.sha256,digest,file);
 }
});
