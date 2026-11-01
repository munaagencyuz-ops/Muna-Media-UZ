// Explicit synthetic test fixture only. Never used by a production build.
// Creates an isolated complete static build outside the checkout for browser tool tests.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),catalog=require('../locales/city-services/catalog.json');
function syntheticPage(city,service,locale){
 const s='SYNTHETIC TEST ONLY '+city.id+' '+service.id+' '+locale;
 return {title:s+' | Muna Media',description:s,h1:s,intro:'SYNTHETIC TEST ONLY: isolated browser interaction fixture, not publication content.',localContext:{heading:'SYNTHETIC TEST ONLY context',text:s},scenario:{heading:'SYNTHETIC TEST ONLY scenario',text:s,questions:['SYNTHETIC QUESTION A','SYNTHETIC QUESTION B','SYNTHETIC QUESTION C']},selectionRows:Array.from({length:5},(_,i)=>({criterion:'SYNTHETIC CRITERION '+i,check:'SYNTHETIC CHECK '+i,why:'SYNTHETIC REASON '+i})),executionRows:Array.from({length:4},(_,i)=>({stage:'SYNTHETIC STAGE '+i,deliverable:'SYNTHETIC OUTPUT '+i,approval:'SYNTHETIC APPROVAL '+i})),faq:Array.from({length:4},(_,i)=>({q:'SYNTHETIC FAQ '+i,a:'SYNTHETIC ANSWER '+i})),briefPrompts:Array.from({length:5},(_,i)=>'SYNTHETIC PROMPT '+i)};
}
function stageFixture(target){
 const write=(f,b)=>{const dest=path.join(target,f);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,b);};
 fs.mkdirSync(path.join(target,'.build'),{recursive:true});
 for(const f of ['locales/city-services/catalog.json','locales/city-roster.json','assets/city-services/manifest.json'])write(f,fs.readFileSync(path.join(root,f)));
 const visual=require('../assets/city-services/manifest.json');
 const imagePaths=new Set([...Object.values(visual.services).flatMap(s=>[...s.uz,...s.ru]),...visual.hub.uz,...visual.hub.ru].map(x=>x.src.slice(1)));
 for(const f of imagePaths)write(f,fs.readFileSync(path.join(root,f)));
 for(const service of catalog.services)write('locales/city-services/'+service.id+'.json',JSON.stringify({version:1,serviceId:service.id,pages:catalog.cities.map(city=>({cityId:city.id,locales:Object.fromEntries(['uz','ru'].map(l=>[l,syntheticPage(city,service,l)]))}))}));
 const files=require('../scripts/public-files.json');
 for(const f of files){write(f,fs.readFileSync(path.join(root,f)));write('dist/'+f,fs.readFileSync(path.join(root,f)));}
 require('../scripts/stage-locales.cjs')(target,path.join(target,'dist'),files);
 return target;
}
module.exports={syntheticPage,stageFixture};
if(require.main===module){const target=path.resolve(process.argv[2]);if(!target.includes('city-services-synthetic-'))throw Error('Fixture destination must be clearly named and isolated');console.log(stageFixture(target));}
