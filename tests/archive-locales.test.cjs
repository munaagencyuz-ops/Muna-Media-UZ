const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'locales/uz.json'),'utf8'));
const archiveFiles=['case-study-sections.jsx','cases-sections.jsx','koronapay-sections.jsx'];
function localize(code){return code.replace(/"(?:[^"\\]|\\.)*"/g,token=>{
 let value;try{value=JSON.parse(token.replace(/\\x([a-f0-9]{2})/gi,'\\u00$1'));}catch{return token;}
 return Object.hasOwn(catalog,value)?`munaText(${token},${JSON.stringify(value.match(/^\s*/)[0]+catalog[value].trim()+value.match(/\s*$/)[0])})`:token;
});}
function compile(file,uz){
 const source=fs.readFileSync(path.join(root,file),'utf8');
 const code=localize(esbuild.transformSync(source,{loader:'jsx',jsxFactory:'React.createElement',jsxFragment:'React.Fragment',target:'es2018'}).code);
 const context={MUNA_UZ:uz,munaText:(ru,uzText)=>uz?uzText:ru,window:{},React:{createElement:(type,props,...children)=>({type,props,children}),useState:()=>{},useEffect:()=>{},useRef:()=>{}}};
 vm.createContext(context);vm.runInContext(code,context);return context;
}
test('all archive source literals have exact Uzbek entries, no historic exemptions',async()=>{
 const missing=await require('../scripts/audit-locale-source.cjs').extract();assert.deepEqual(missing.filter(x=>archiveFiles.includes(x.file)),[]);
});
test('Uzbek detailed case data and every rendered archive section contain no Cyrillic',()=>{
 for(const file of archiveFiles){
  const ctx=compile(file,true);
  const names=file==='case-study-sections.jsx'?['CaseHero','CaseChallenge','CaseExecution','CaseResults','CaseCTA']:file==='koronapay-sections.jsx'?['KPHero','KPChallenge','KPSolution','KPResults','KPConclusions']:['CasesHero','CasesGrid','CasesCTA'];
  const exports=Object.keys(ctx.window).filter(k=>typeof ctx.window[k]==='function'&&!/Footer/.test(k));
  for(const name of exports){
   // All exports here are pure render functions; locale shell is outside this test.
   for(const brand of file==='case-study-sections.jsx'?['xiaomi','unionpay']:[null]){
    if(brand)ctx.window.CASE_STUDY=brand;
    const text=JSON.stringify(ctx.window[name]());assert.ok(!/[А-Яа-яЁё]/.test(text),file+':'+name+' '+brand);
   }
  }
  assert.ok(exports.length>0,file);
 }
});
test('Russian detailed case data remains the original source prose and numbers',()=>{
 const ctx=compile('case-study-sections.jsx',false);
 for(const brand of ['xiaomi','unionpay']){
  ctx.window.CASE_STUDY=brand;const original=JSON.stringify(ctx.window.CaseHero());
  assert.ok(/[А-Яа-яЁё]/.test(original));assert.ok(!original.includes('Mahsulot taqdimoti'));
 }
 const kp=compile('koronapay-sections.jsx',false);assert.ok(JSON.stringify(kp.window.KPResults()).includes('344 762 просмотра'));
});
test('archive result amounts and cited source links survive literal localization',()=>{
 const up=compile('case-study-sections.jsx',true);up.window.CASE_STUDY='unionpay';
 const result=JSON.stringify(up.window.CaseResults());
 for(const n of ['130 260','91 940','2 573','13,91%','2 966 000','1 151 439','38','munamedia.me/cases/union-pay'])assert.ok(result.includes(n),n);
 const kp=compile('koronapay-sections.jsx',true);const data=JSON.stringify([kp.window.KPHero(),kp.window.KPResults()]);
 for(const n of ['2021-2022','344 762','4 918','2 486','$300k','27','15'])assert.ok(data.includes(n),n);
 const x=compile('case-study-sections.jsx',true);x.window.CASE_STUDY='xiaomi';const text=JSON.stringify([x.window.CaseHero(),x.window.CaseExecution()]);
 for(const name of ['Xiaomi','13T','PUBG','Instagram','Telegram','Facebook'])assert.ok(text.includes(name),name);
});
