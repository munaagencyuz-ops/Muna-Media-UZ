// Exercise the actual shipped bundle prefix, including locale initialization order.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),roster=require('../locales/city-roster.json');
test('all 120 city enquiry prefills use their real Uzbek/Russian display name in shipped JS',()=>{
 const entry=JSON.parse(fs.readFileSync(path.join(root,'.build/bundle-manifest.json'))).find(x=>x.out==='assets/bundles/index.bundle.js');
 const code=fs.readFileSync(path.join(root,entry.immutable),'utf8');const end=code.indexOf('function MunaLeadContactNotice(');assert.ok(end>0,'Contact helper boundary after locale and city data');
 const prefix=code.slice(0,end)+'window.__qaCityTask = munaCityTask;\n})();';
 for(const locale of ['uz','ru']){
  const context={React:{createElement(){}},document:{documentElement:{lang:locale}},window:{location:{search:''}},URLSearchParams};
  vm.runInNewContext(prefix,context);
  for(const city of roster.cities){
   context.window.location.search='?soato='+city.soato_code;
   const name=locale==='uz'?city.name_uz_display:city.administrative_status==='capital_city'?'Ташкент':city.name_ru_source;
   assert.ok(typeof name==='string'&&name.length>0,city.soato_code);
   assert.equal(context.window.__qaCityTask(),(locale==='uz'?'Shahar: ':'Город: ')+name+' (SOATO '+city.soato_code+')',locale+city.soato_code);
  }
  for(const invalid of ['', '?soato=unknown','?soato=__proto__','?soato=constructor']){context.window.location.search=invalid;assert.equal(context.window.__qaCityTask(),'');}
 }
});
