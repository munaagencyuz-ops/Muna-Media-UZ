"""Clean read-only shell screenshots, without changing any rendered CSS/DOM."""
import argparse,functools,http.server,json,threading
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
a=argparse.ArgumentParser();a.add_argument('--out',type=Path,default=ROOT.parent/'media-shared-shell-clean-visuals');args=a.parse_args();args.out.mkdir(parents=True,exist_ok=True)
class Static(http.server.SimpleHTTPRequestHandler):
 def log_message(self,format,*a):pass
 def do_GET(self):
  u=urlsplit(self.path)
  if u.path=='/api/contact':self.send_response(200);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b'{"available":false}');return
  if not Path(u.path).suffix and not u.path.endswith('/'):self.path=u.path+'.html'
  super().do_GET()
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Static,directory=str(ROOT/'dist')));threading.Thread(target=s.serve_forever,daemon=True).start();files=[];writes=[]
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(headless=True,executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');ctx=b.new_context(reduced_motion='reduce')
  def guard(route):
   r=route.request
   if r.method not in ['GET','HEAD']:writes.append(r.method);route.abort();return
   if urlsplit(r.url).hostname in ['127.0.0.1','fonts.googleapis.com','fonts.gstatic.com']:route.continue_()
   else:route.fulfill(status=200,body='')
  ctx.route('**/*',guard);p=ctx.new_page()
  for width in [320,390,768,1440]:
   p.set_viewport_size({'width':width,'height':960})
   for path in ['/','/ru/','/shaharlar','/ru/shaharlar','/shaharlar/toshkent','/ru/shaharlar/toshkent','/shaharlar/toshkent-influencer-marketing','/ru/shaharlar/toshkent-influencer-marketing']:
    p.goto(f'http://127.0.0.1:{s.server_port}'+path)
    if p.locator('script[src*="/bundles/"]').count():expect(p.locator('#root > main.seo-fallback')).to_have_count(0)
    p.evaluate('document.fonts.ready');p.mouse.move(width-2,400);p.evaluate('document.activeElement?.blur();scrollTo(0,0)')
    name=(path.strip('/').replace('/','-') or 'home-uz')+'-'+str(width)
    f=name+'-top.png';p.screenshot(path=str(args.out/f));files.append(f)
    # Capture from scrollTop0 with a document-coordinate clip: no sticky-header
    # overlay across a tall footer and no focus-triggered skip link in the crop.
    box=p.locator('footer').bounding_box();f=name+'-footer.png';p.screenshot(path=str(args.out/f),clip=box,full_page=True);files.append(f)
    if width<901 and path in ['/','/ru/','/shaharlar/toshkent-influencer-marketing','/ru/shaharlar/toshkent-influencer-marketing']:
     p.locator('.burger-btn').click();f=name+'-drawer-top.png';p.screenshot(path=str(args.out/f));files.append(f)
     p.locator('.mobile-drawer [data-locale-switch]').focus();f=name+'-drawer-locale.png';p.screenshot(path=str(args.out/f));files.append(f)
     p.keyboard.press('Escape');expect(p.locator('.burger-btn')).to_have_attribute('aria-expanded','false')
  b.close()
finally:s.shutdown();s.server_close()
assert not writes
report={'screenshots':files,'count':len(files),'widths':[320,390,768,1440],'writes':len(writes),'css_dom_changes_for_capture':False};(args.out/'report.json').write_text(json.dumps(report,indent=2));print(json.dumps({'screenshots':len(files),'writes':len(writes)}))
