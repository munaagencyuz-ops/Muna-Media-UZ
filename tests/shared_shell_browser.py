"""Local GET-only acceptance: exact shared shell on every route, four viewports."""
import argparse,functools,http.server,json,re,threading,hashlib,os,shutil,tempfile
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--out',type=Path,default=ROOT.parent/'media-shared-shell-evidence');p.add_argument('--quick',action='store_true');a=p.parse_args();a.out.mkdir(parents=True,exist_ok=True)
class Static(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  u=urlsplit(self.path)
  if u.path=='/api/contact':
   self.send_response(200);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b'{"available":false}');return
  if not Path(u.path).suffix and not u.path.endswith('/'):self.path=u.path+'.html'
  super().do_GET()
 def do_POST(self):raise AssertionError('Writes prohibited')
scratch=Path.home()/'.hermes/cache/scratch';scratch.mkdir(parents=True,exist_ok=True)
frozen=Path(tempfile.mkdtemp(prefix='muna-shared-shell-frozen-',dir=str(scratch)));shutil.copytree(ROOT/'dist',frozen/'dist');
input_manifest=json.loads((ROOT/'.build/public-manifest.json').read_text())
for item in input_manifest:assert hashlib.sha256((frozen/'dist'/item['file']).read_bytes()).hexdigest()==item['sha256'],item['file']+' changed during freeze'
(a.out/'input-manifest.json').write_text(json.dumps(input_manifest,ensure_ascii=False,indent=2))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Static,directory=str(frozen/'dist')));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}'
network={'writes':0,'external_gets_suppressed':set()};results=[];failures=[];screens=[]
def guard(route):
 u=urlsplit(route.request.url)
 if route.request.method not in ['GET','HEAD']:network['writes']+=1;route.abort();return
 if u.hostname in ['127.0.0.1','localhost','fonts.googleapis.com','fonts.gstatic.com']:route.continue_();return
 network['external_gets_suppressed'].add(u.hostname);route.fulfill(status=200,content_type='application/javascript',body='')
def ready(page):
 if page.locator('script[src*="/bundles/"]').count():expect(page.locator('#root > main.seo-fallback')).to_have_count(0)
 page.evaluate('document.fonts.ready')
snapshot=r'''() => {
 const props=['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color','backgroundColor','borderTopWidth','borderBottomWidth','borderLeftWidth','borderRightWidth','borderRadius','padding','margin','display','position','gap','alignItems','justifyContent','gridTemplateColumns','boxShadow','textDecorationLine','whiteSpace'];
 const out={};
 for(const name of ['header','footer']) {
  const el=document.querySelector('[data-muna-shell="'+name+'"]');
  const active=[...el.querySelectorAll('.active')];active.forEach(n=>n.classList.remove('active'));
  const clone=el.cloneNode(true);clone.querySelectorAll('[data-locale-switch]').forEach(n=>n.setAttribute('href','LOCALE_PATH'));
  out[name]={html:clone.outerHTML,styles:[el,...el.querySelectorAll('*')].filter(n=>n.tagName!=='STYLE').map(n=>{const s=getComputedStyle(n),r=n.getBoundingClientRect();return {tag:n.tagName,cls:n.className,css:Object.fromEntries(props.map(k=>[k,s[k]])),width:Math.round(r.width*100)/100,height:Math.round(r.height*100)/100}})};
  active.forEach(n=>n.classList.add('active'));
 }
 return out;
}'''
try:
 with sync_playwright() as pw:
  system=Path('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
  browser=pw.chromium.launch(headless=True,**({'executable_path':str(system)} if system.exists() else {}))
  routes=json.loads((ROOT/'.build/route-manifest.json').read_text())['routes'];assert len(routes)==146 and len(set(routes))==146
  if a.quick:routes=['/','/ru/','/shaharlar','/ru/shaharlar','/shaharlar/toshkent-influencer-marketing','/ru/shaharlar/toshkent-influencer-marketing','/shaharlar/toshkent','/ru/shaharlar/toshkent']
  for width in [320,390,768,1440]:
   ctx=browser.new_context(viewport={'width':width,'height':960},reduced_motion='reduce');ctx.route('**/*',guard)
   page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
   baselines={}
   for locale,path in [('uz','/'),('ru','/ru/')]:
    page.goto(base+path,wait_until='load');ready(page);page.mouse.move(width-2,400);page.wait_for_timeout(50);baselines[locale]=page.evaluate(snapshot)
   for path in routes:
    before=len(errors);locale='ru' if path.startswith('/ru/') else 'uz'
    response=page.goto(base+path,wait_until='load');ready(page);page.mouse.move(width-2,400);page.wait_for_timeout(30)
    item={'path':path,'width':width,'status':response.status,'locale':locale}
    try:
     assert response.status==200
     assert page.locator('nav.nav').count()==1,'duplicate nav'
     assert page.locator('footer').count()==1,'duplicate footer'
     assert page.locator('[data-muna-shell]').count()==2
     actual=page.evaluate(snapshot)
     for part in ['header','footer']:
      assert actual[part]['html']==baselines[locale][part]['html'],part+' DOM mismatch'
      if actual[part]['styles']!=baselines[locale][part]['styles']:
       diffs=[{'index':i,'expected':e,'actual':v} for i,(e,v) in enumerate(zip(baselines[locale][part]['styles'],actual[part]['styles'])) if e!=v]
       item[part+'_style_diffs']=diffs[:8];raise AssertionError(part+' computed-style mismatch')
     overflow=page.evaluate('({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth})');item['overflow']=overflow
     assert overflow['document']==width and overflow['body']<=width,overflow
     target=('/ru'+path if locale=='uz' and path!='/' else '/ru/') if locale=='uz' else path[3:]
     links=page.locator('[data-locale-switch]');assert links.count()==2
     assert links.first.get_attribute('href')==target,('locale',links.first.get_attribute('href'),target)
     if width<=768:
      burger=page.locator('.burger-btn');burger.click();expect(burger).to_have_attribute('aria-expanded','true');expect(burger).to_have_attribute('aria-label','Закрыть меню' if locale=='ru' else 'Menyuni yopish');expect(page.locator('.mobile-drawer')).to_be_visible()
      assert page.evaluate("document.querySelector('.mobile-drawer').contains(document.activeElement)")
      page.keyboard.press('Shift+Tab');assert page.locator('.burger-btn').evaluate('(n)=>n===document.activeElement')
      page.keyboard.press('Shift+Tab');assert page.locator('.mobile-drawer-cta').evaluate('(n)=>n===document.activeElement')
      page.keyboard.press('Tab');assert burger.evaluate('(n)=>n===document.activeElement')
      page.keyboard.press('Escape');expect(burger).to_have_attribute('aria-expanded','false');assert burger.evaluate('(n)=>n===document.activeElement');assert page.evaluate('document.body.style.overflow')==''
      if path in ['/','/ru/','/shaharlar','/ru/shaharlar','/shaharlar/toshkent','/ru/shaharlar/toshkent','/shaharlar/toshkent-influencer-marketing','/ru/shaharlar/toshkent-influencer-marketing']:
       burger.click();page.locator('.mobile-drawer [data-locale-switch]').click();expect(page.locator('html')).to_have_attribute('lang','uz' if locale=='ru' else 'ru');page.go_back(wait_until='load')
     assert errors[before:]==[],errors[before:]
     item['passed']=True
    except Exception as e:item['passed']=False;item['error']=str(e);failures.append(item)
    results.append(item)
    if path in ['/','/ru/','/shaharlar','/ru/shaharlar','/shaharlar/toshkent-influencer-marketing','/ru/shaharlar/toshkent-influencer-marketing','/shaharlar/toshkent','/ru/shaharlar/toshkent']:
     name=path.strip('/').replace('/','-') or 'home-uz';page.evaluate('scrollTo(0,0)');file=f'{name}-{width}-top.png';page.screenshot(path=str(a.out/file));screens.append(file)
     page.locator('footer').scroll_into_view_if_needed();file=f'{name}-{width}-footer.png';page.locator('footer').screenshot(path=str(a.out/file));screens.append(file)
    (a.out/'browser-checks.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
   ctx.close()
  # No-JavaScript and script failure retain the actual shell, content and disabled tools.
  nojs=[]
  for path in ['/','/ru/','/shaharlar','/ru/shaharlar','/shaharlar/toshkent','/ru/shaharlar/toshkent','/shaharlar/toshkent-influencer-marketing','/ru/shaharlar/toshkent-influencer-marketing']:
   ctx=browser.new_context(java_script_enabled=False,viewport={'width':320,'height':960});ctx.route('**/*',guard);page=ctx.new_page();page.goto(base+path)
   assert page.locator('[data-muna-shell]').count()==2;assert page.locator('h1').count()==1
   assert page.locator('div.nav-links').is_visible()
   if 'influencer-marketing' in path:assert page.locator('fieldset[disabled]').count()==2;assert page.locator('#main table').count()==2;assert page.locator('#main img').count()>=5
   nojs.append(path);ctx.close()
  browser.close()
finally:
 server.shutdown();server.server_close()
 report={'frozen_dist':str(frozen/'dist'),'input_manifest_sha256':hashlib.sha256((a.out/'input-manifest.json').read_bytes()).hexdigest(),'routes':len(routes),'viewport_widths':[320,390,768,1440],'checks':len(results),'passed':sum(x['passed'] for x in results),'failed':len(failures),'failures':failures,'nojs_routes':locals().get('nojs',[]),'screenshots':screens,'network':{**network,'external_gets_suppressed':sorted(network['external_gets_suppressed'])}}
 (a.out/'report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(json.dumps({k:v for k,v in report.items() if k not in ['failures','screenshots']},ensure_ascii=False))
assert not failures,str([(x['path'],x['width'],x['error']) for x in failures[:8]])
assert network['writes']==0
