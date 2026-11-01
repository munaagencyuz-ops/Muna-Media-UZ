// Read-only extraction of Cyrillic literals after the same JSX compilation as production.
const fs=require('node:fs'),path=require('node:path'),esbuild=require('esbuild');
const root=path.resolve(__dirname,'..');
async function extract(){
 const catalog=JSON.parse(fs.readFileSync(path.join(root,'locales/uz.json'),'utf8'));
 const result=[];
 for(const build of require('./build-bundles.cjs').builds){
  for(const file of build.inputs){
   const code=(await esbuild.transform(fs.readFileSync(path.join(root,file),'utf8'),{loader:'jsx',target:'es2018'})).code;
   for(const match of code.matchAll(/"(?:[^"\\]|\\.)*"/g)){
    let value;try{value=JSON.parse(match[0].replace(/\\x([a-f0-9]{2})/gi,'\\u00$1'));}catch{continue;}
    if(/[А-Яа-яЁё]/.test(value)&&!Object.hasOwn(catalog,value))result.push({file,value});
   }
  }
 }
 return Array.from(new Map(result.map(x=>[x.file+'\0'+x.value,x])).values());
}
module.exports={extract};
if(require.main===module)extract().then(x=>console.log(JSON.stringify(x,null,2)));
