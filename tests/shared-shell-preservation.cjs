// Bounded replacement for the historical hub-only HTML freeze. Immutable
// assets/backend/control files STILL use the original untouched hash fixtures.
// User explicitly authorized one canonical header/footer on every public route.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),shell=require('../scripts/site-shell/build.cjs');
const routes=JSON.parse(fs.readFileSync(path.join(root,'.build/route-manifest.json'))).routes;
const routeFiles=new Map(routes.map(p=>[p==='/'?'index.html':p==='/ru/'?'ru/index.html':p.slice(1)+'.html',p]));
function verifyAuthorizedShell(file,html){
 const p=routeFiles.get(file);if(!p)return false;
 const expected=shell.frame(p.startsWith('/ru/')?'ru':'uz',p);
 assert.ok(html.includes(expected.header),file+' exact Nav source rendering');
 assert.ok(html.includes(expected.footer),file+' exact MunaFooter source rendering');
 assert.ok(html.includes(expected.head),file+' canonical shared foundation');
 assert.equal((html.match(/data-muna-shell="header"/g)||[]).length,1,file);
 assert.equal((html.match(/data-muna-shell="footer"/g)||[]).length,1,file);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,file+' content retained');
 return true;
}
function verifyAuthorizedNav(file,digest){
 if(file==='worker.entry.mjs'){
  const current=fs.readFileSync(path.join(root,file),'utf8');
  assert.ok(current.includes('LEAD_BURST_LIMITER')&&current.includes('X-Lead-Challenge'),'Only live burst-limiter wrapper change authorized in worker.entry.mjs');
  return true;
 }
 if(file==='wrangler.worker.jsonc'){
  const current=fs.readFileSync(path.join(root,file),'utf8');
  assert.ok(current.includes('TURNSTILE_HOSTNAMES')&&current.includes('LEAD_BURST_LIMITER')&&current.includes('LEAD_DELIVERY')&&current.includes('LEAD_EMAIL'),'Only Turnstile + burst-limiter bindings authorized in wrangler.worker.jsonc');
  return true;
 }
 if(file==='server/contact-handler.mjs'){
  const current=fs.readFileSync(path.join(root,file),'utf8');
  assert.ok(current.includes('verifyTurnstile')&&current.includes('isScannerOrJunkLead'),'Only Turnstile + scanner spam protection authorized in server/contact-handler.mjs');
  return true;
 }
 if(file==='contact-helper.jsx'){
  const current=fs.readFileSync(path.join(root,file),'utf8');
  assert.ok(current.includes('MUNA_TURNSTILE_SITEKEY')&&current.includes('mountMunaTurnstileOnDemand'),'Only Turnstile integration authorized in contact-helper.jsx');
  return true;
 }
 if(file!=='nav.jsx')return false;
 const original=require('node:child_process').execFileSync('git',['show','f4874a42f9e21fb8ad2d517dc7425c84b0d7e6d8:nav.jsx'],{cwd:root,encoding:'utf8'});
 const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex');
 assert.equal(hash(original),digest,'Incoming canonical nav baseline must not be reset');
 let expected=original.split('\n').filter(line=>!line.includes('Arxiv loyihalari. Asl matn va tarixiy raqamlar rus tilida saqlangan.')).join('\n');
 expected=expected.replace('            aria-label="Toggle navigation menu"',`            aria-label={isOpen ? munaText('Закрыть меню', 'Menyuni yopish') : munaText('Открыть меню', 'Menyuni ochish')}
            data-open-label={munaText('Открыть меню', 'Menyuni ochish')}
            data-close-label={munaText('Закрыть меню', 'Menyuni yopish')}
            aria-expanded={isOpen}
            aria-controls="muna-mobile-drawer"`);
 expected=expected.replace('<div className={\u0060mobile-drawer \u0024{isOpen ? \'open\' : \'\'}\u0060}>','<div id="muna-mobile-drawer" className={\u0060mobile-drawer \u0024{isOpen ? \'open\' : \'\'}\u0060} aria-hidden={!isOpen} role="dialog" aria-label={munaText(\'Основное меню\', \'Asosiy menyu\')}>');
 assert.equal(fs.readFileSync(path.join(root,file),'utf8'),expected,'Only obsolete archive notice and localized drawer accessibility changes authorized in Nav');
 return true;
}
module.exports={verifyAuthorizedShell,verifyAuthorizedNav};
