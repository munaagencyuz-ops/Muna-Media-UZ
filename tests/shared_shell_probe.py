"""Read-only loopback render probe for intrinsic overflow diagnosis."""
import functools,http.server,json,threading,argparse
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
args=argparse.ArgumentParser();args.add_argument('--nojs',action='store_true');a=args.parse_args()
root=Path(__file__).resolve().parents[1]
class Static(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  u=urlsplit(self.path)
  if u.path=='/api/contact':self.send_response(200);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b'{"available":false}');return
  if not Path(u.path).suffix and not u.path.endswith('/'):self.path=u.path+'.html'
  super().do_GET()
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Static,directory=str(root/'dist')));threading.Thread(target=s.serve_forever,daemon=True).start()
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(headless=True,executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');c=b.new_context(viewport={'width':320,'height':960},java_script_enabled=not a.nojs,reduced_motion='reduce')
  def guard(route):
   r=route.request;u=urlsplit(r.url)
   if r.method not in ['GET','HEAD']:raise AssertionError('Writes prohibited')
   if u.hostname in ['127.0.0.1','fonts.googleapis.com','fonts.gstatic.com']:route.continue_()
   else:route.fulfill(status=200,body='')
  c.route('**/*',guard);p=c.new_page();p.goto(f'http://127.0.0.1:{s.server_port}/ru/influence');p.evaluate('document.fonts.ready');p.mouse.move(318,400);p.wait_for_timeout(30)
  if not a.nojs:
   captures=[]
   for n in range(12):
    p.goto(f'http://127.0.0.1:{s.server_port}/influence');p.goto(f'http://127.0.0.1:{s.server_port}/ru/influence');p.evaluate('document.fonts.ready');p.mouse.move(318,400);p.wait_for_timeout(30)
    capture=p.evaluate('''()=>({width:document.documentElement.scrollWidth,root:document.querySelector('#root').innerHTML.slice(0,100),offenders:[...document.querySelectorAll('body *')].filter(n=>n.scrollWidth>n.clientWidth+2&&getComputedStyle(n).overflow==='visible').map(n=>({tag:n.tagName,cls:n.className,id:n.id,text:n.textContent.slice(0,150),width:n.clientWidth,scroll:n.scrollWidth,style:n.getAttribute('style')}))})''');captures.append(capture)
    if capture['width']>320:print('CAUGHT',json.dumps(capture,ensure_ascii=False));break
   (root.parent/'media-shared-shell-evidence/ru-influence-320-timeline.json').write_text(json.dumps(captures,ensure_ascii=False,indent=2))
  result=p.evaluate('''()=>[...document.querySelectorAll('body *')].filter(n=>{const r=n.getBoundingClientRect();return r.width&&(r.right>innerWidth+1||r.left< -1)}).map(n=>({tag:n.tagName,cls:n.className,id:n.id,text:n.textContent.slice(0,200),rect:n.getBoundingClientRect().toJSON(),display:getComputedStyle(n).display,cols:getComputedStyle(n).gridTemplateColumns,padding:getComputedStyle(n).padding,style:n.getAttribute('style'),ancestors:[n.parentElement,n.parentElement?.parentElement,n.parentElement?.parentElement?.parentElement].filter(Boolean).map(x=>({tag:x.tagName,id:x.id,cls:x.className,style:x.getAttribute('style'),overflow:getComputedStyle(x).overflow})),scroll:n.scrollWidth}))''')
  label='nojs' if a.nojs else 'rendered';out=root.parent/'media-shared-shell-evidence';out.mkdir(exist_ok=True);(out/('ru-influence-320-'+label+'-overflow.json')).write_text(json.dumps({'width':p.evaluate('document.documentElement.scrollWidth'),'offenders':result},ensure_ascii=False,indent=2));p.screenshot(path=str(out/('ru-influence-320-'+label+'-overflow.png')),full_page=True);print('DOCUMENT WIDTH',p.evaluate('document.documentElement.scrollWidth'));print(json.dumps(result[:16],ensure_ascii=False,indent=2));b.close()
finally:s.shutdown();s.server_close()
