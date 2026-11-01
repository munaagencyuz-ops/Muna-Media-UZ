"""Loopback-only acceptance for actual generated city/service HTML and shipped JS/CSS.
No provider calls, POSTs, credentials, deployment or persistent browser data.
Run: python3 tests/city-services-browser.py [--out ABSOLUTE_EVIDENCE_DIRECTORY]
"""
import argparse,functools,http.server,json,re,threading,hashlib
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser();parser.add_argument('--out',type=Path,default=ROOT.parent/'media-city-services-evidence');parser.add_argument('--synthetic-root',type=Path,help='Explicit isolated fixture root only; never production acceptance');args=parser.parse_args();args.out.mkdir(parents=True,exist_ok=True)
BUILD_ROOT=args.synthetic_root or ROOT
if args.synthetic_root:assert 'city-services-synthetic-' in str(args.synthetic_root)
catalog=json.loads((BUILD_ROOT/'locales/city-services/catalog.json').read_text());routes=json.loads((BUILD_ROOT/'.build/route-manifest.json').read_text())['routes']
checks=[];attempts=[];errors=[];blocked=set()
class Static(http.server.SimpleHTTPRequestHandler):
 def log_message(self,format,*a):pass
 def do_GET(self):
  u=urlsplit(self.path)
  if '.' not in Path(u.path).name and not u.path.endswith('/'):self.path=u.path+'.html'+('?' + u.query if u.query else '')
  super().do_GET()
 def do_POST(self):attempts.append('SERVER POST');self.send_error(405)
def guard(route):
 req=route.request;u=urlsplit(req.url)
 if req.method not in ['GET','HEAD']:attempts.append(req.method);route.abort()
 elif u.hostname=='127.0.0.1':route.continue_()
 else:blocked.add(u.hostname);route.abort()
def check(kind,**data):
 checks.append({'kind':kind,**data});(args.out/'browser-checks.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2))
def overflow(page,width):
 value=page.evaluate('''() => ({document:document.documentElement.scrollWidth,body:document.body.scrollWidth})''')
 assert value['document']<=width and value['body']<=width,(page.url,width,value)
 for wrapper in page.locator('.cs-table-scroll,.hub-plan-scroll').all():
  dimensions=wrapper.evaluate('''x=>{x.scrollLeft=x.scrollWidth;return {width:x.clientWidth,scroll:x.scrollWidth,left:x.scrollLeft,last:x.querySelector('tr:last-child>*:last-child').getBoundingClientRect().right,right:x.getBoundingClientRect().right}}''')
  assert dimensions['last']<=dimensions['right']+1,dimensions
  if dimensions['scroll']>dimensions['width']:assert dimensions['left']>0,dimensions
  wrapper.evaluate('x=>x.scrollLeft=0')
 return value
def image_audit(page,selector='main .cs-figure img'):
 imgs=page.locator(selector);assert imgs.count()>=5
 srcs=imgs.evaluate_all('(xs)=>xs.map(x=>x.getAttribute("src"))');assert len(set(srcs))>=5
 for image in imgs.all():
  image.scroll_into_view_if_needed();image.evaluate('x=>x.decode()')
  assert image.evaluate('x=>x.complete&&x.naturalWidth>0&&x.getBoundingClientRect().width>100&&x.getBoundingClientRect().height>50')
  assert image.get_attribute('alt') and image.get_attribute('width') and image.get_attribute('height')
  assert image.locator('..').locator('figcaption').inner_text().strip()
 return srcs
def numeric_results(page):
 lines=page.locator('[data-result]').inner_text().splitlines();values=[]
 parts=page.evaluate("new Intl.NumberFormat(document.documentElement.lang==='ru'?'ru-RU':'uz-UZ').formatToParts(12345.6)")
 group=next(x['value'] for x in parts if x['type']=='group');decimal=next(x['value'] for x in parts if x['type']=='decimal')
 for line in lines:
  v=line.split(': ',1)[1];values.append(float(v.replace(group,'').replace(decimal,'.')))
 return values
def fill_row(page,values,index=0):
 row=page.locator('[data-row]').nth(index)
 for key,value in values.items():row.locator(f'[data-field="{key}"]').fill(value)
def calculate(page):page.locator('[data-calculate]').click()
def reset(page):page.locator('[data-reset]').click()
def screenshot(page,name,full=False):page.screenshot(path=str(args.out/name),full_page=full)
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Static,directory=str(BUILD_ROOT/'dist')));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}'
try:
 with sync_playwright() as pw:
  chrome=Path('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');browser=pw.chromium.launch(headless=True,**({'executable_path':str(chrome)} if chrome.exists() else {}))
  ctx=browser.new_context(viewport={'width':390,'height':844},reduced_motion='reduce',permissions=['clipboard-read','clipboard-write']);ctx.route('**/*',guard)
  page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));visited=set();new_routes=[]
  # All real 72 pages, all requested widths, full asset decoding and internal URL/fragment coverage.
  for city in catalog['cities']:
   for service in catalog['services']:
    for locale in ['uz','ru']:
     prefix='/ru' if locale=='ru' else '';url=f'{prefix}/shaharlar/{city["id"]}-{service["id"]}';new_routes.append(url)
     response=page.goto(base+url);assert response.status==200
     assert page.locator('html').get_attribute('lang')==locale;assert page.locator('h1').count()==1
     assert page.locator('main').count()==1;assert page.locator('main table').count()>=2
     for table in page.locator('main table').all():assert table.locator('caption').inner_text().strip() and table.locator('thead th[scope=col]').count()>=3
     assert page.locator('link[rel=canonical]').get_attribute('href')=='https://munamedia.uz'+url
     assert page.locator('link[rel=alternate][hreflang]').count()==3
     image_audit(page)
     for width,height in [(320,844),(390,844),(768,1024),(1440,1000)]:
      page.set_viewport_size({'width':width,'height':height});overflow(page,width)
      controls=page.locator('button,input[type=text],textarea,.cs-languages a,.cs-button').evaluate_all('(xs)=>xs.filter(x=>x.getBoundingClientRect().width).map(x=>({tag:x.tagName,h:x.getBoundingClientRect().height}))')
      assert all(c['h']>=44 for c in controls),controls
     for href in set(page.locator('a[href]').evaluate_all('(xs)=>xs.map(x=>x.getAttribute("href"))')):
      if href.startswith('#'):assert page.locator(href).count()==1;continue
      if not href.startswith('/'):continue
      u=urlsplit(href);assert u.path in routes,href
      if u.path not in visited:assert ctx.request.get(base+u.path).status==200;visited.add(u.path)
     if locale=='uz':assert not re.search('[А-Яа-яЁё‘’ʻʼ`]',page.locator('main').inner_text())
     check('all_page_audit',url=url,images=5,tables=2,widths=[320,390,768,1440],links=True)
  assert len(new_routes)==72 and len(set(new_routes))==72
  # Representative actual calculator/brief interactions in every service and locale.
  for service in catalog['services']:
   sid=service['id']
   for locale in ['uz','ru']:
    prefix='/ru' if locale=='ru' else '';url=f'{prefix}/shaharlar/margilon-{sid}'
    page.goto(base+url);page.set_viewport_size({'width':390,'height':844});expect(page.locator('[data-enhanced-fieldset]').first).to_be_enabled()
    assert all(value=='' for value in page.locator('[data-field]').evaluate_all('(xs)=>xs.map(x=>x.value)'))
    calculate(page);assert page.locator('[data-state]').get_attribute('data-state')=='error';assert page.locator('[data-result]').inner_text()==''
    page.locator('[data-planner]').screenshot(path=str(args.out/f'{sid}-{locale}-empty-error.png'))
    valid_first_row={'influencer-marketing':{'cost':'1200','views':'2000'},'telegram-marketing':{'budget':'600','rate':'20','cost':'90','views':'3000'},'outdoor-advertising':{'count':'2','periods':'3','rate':'100','production':'50','extras':'25'}}
    fill_row(page,valid_first_row[sid])
    first=page.locator('[data-field]').first
    for bad in ['-1','1e3','NaN','Infinity','12foo','1 23','1000000000001']:
     first.fill(bad);calculate(page);assert page.locator('[data-state]').get_attribute('data-state')=='error'
     assert not re.search(r'\bNaN\b|\bInfinity\b',page.locator('[data-result]').inner_text())
    reset(page)
    if sid=='influencer-marketing':
     fill_row(page,{'cost':'1 200,50','views':'2000'});page.locator('[data-add]').click();fill_row(page,{'cost':'799,50','views':'3000'},1)
     calculate(page);assert numeric_results(page)==[float(Decimal('1200.50')+Decimal('799.50')),5000,400],page.locator('[data-result]').inner_text()
    elif sid=='telegram-marketing':
     fill_row(page,{'budget':'600','rate':'20','cost':'90','views':'3000'});calculate(page);assert numeric_results(page)==[600,30000,90,3000,30]
    else:
     fill_row(page,{'count':'2','periods':'3','rate':'100,50','production':'50','extras':'25'});calculate(page);assert numeric_results(page)==[float(Decimal('2')*Decimal('3')*Decimal('100.50')),50,25,678]
     page.locator('[data-add]').click();fill_row(page,{'count':'1','periods':'2','rate':'200','production':'100','extras':'0'},1);calculate(page);assert numeric_results(page)==[1003,150,25,1178]
    assert page.locator('[data-state]').get_attribute('data-state')=='calculated'
    if sid!='telegram-marketing':
     page.locator('[data-remove]').last.click();assert page.locator('[data-row]').count()==1
     assert page.locator('[data-result]').inner_text()==''
     calculate(page)
    # Local export contains actual entered answers, values, city/service and check states.
    answer='SYNTHETIC TEST ONLY <img src=x onerror=alert(1)> & "quoted"'
    page.locator('[data-answer]').first.fill(answer);page.locator('[data-check]').first.check()
    page.locator('[data-prepare]').click();preview=page.locator('[data-preview]').input_value()
    assert answer in preview and ('Marg\'ilon' in preview if locale=='uz' else 'Маргилан' in preview)
    assert '[x]' in preview and '[ ]' in preview and 'UZS' in preview
    assert page.locator('[data-preview] img').count()==0
    page.locator('[data-copy]').click();assert page.evaluate('navigator.clipboard.readText()')==preview
    with page.expect_download() as info:page.locator('[data-download]').click()
    download=info.value;target=args.out/f'{sid}-{locale}-brief.txt';download.save_as(str(target));assert target.read_text()==preview
    page.locator('[data-planner]').screenshot(path=str(args.out/f'{sid}-{locale}-valid-calculation.png'))
    page.locator('[data-brief]').screenshot(path=str(args.out/f'{sid}-{locale}-brief-preview.png'))
    page.evaluate("() => { navigator.clipboard.writeText = async () => { throw new Error('SYNTHETIC permission denied'); }; }")
    page.locator('[data-copy]').click();expect(page.locator('[data-preview]')).to_be_focused()
    assert page.locator('[data-preview]').evaluate('x=>x.selectionEnd-x.selectionStart')==len(preview)
    check('tools_valid_export_copy_download',service=sid,locale=locale,brief_sha256=hashlib.sha256(preview.encode()).hexdigest())
    page.locator('[data-answer]').first.fill('CHANGED');assert page.locator('[data-preview]').input_value()=='';expect(page.locator('[data-copy]')).to_be_disabled()
    page.locator('[data-clear-brief]').click();assert page.locator('[data-answer]').first.input_value()=='';expect(page.locator('[data-check]').first).not_to_be_checked()
    reset(page)
    zeros={key:'0' for key in page.locator('[data-field]').evaluate_all('(xs)=>xs.map(x=>x.dataset.field)')}
    if sid=='telegram-marketing':zeros['rate']='20'
    fill_row(page,zeros);calculate(page);assert page.locator('[data-state]').get_attribute('data-state')=='calculated'
    assert not re.search(r'\bNaN\b|\bInfinity\b',page.locator('[data-result]').inner_text())
    if sid!='outdoor-advertising':assert ('nol' in page.locator('[data-result]').inner_text() if locale=='uz' else 'нулю' in page.locator('[data-result]').inner_text())
    if sid=='telegram-marketing':fill_row(page,{'rate':'0'});calculate(page);assert page.locator('[data-state]').get_attribute('data-state')=='error'
    reset(page)
    overflow_values={'influencer-marketing':{'cost':'1000000000000','views':'0.000001'},'telegram-marketing':{'budget':'1000000000000','rate':'0.000001','cost':'0','views':'0'},'outdoor-advertising':{'count':'10000','periods':'10000','rate':'1000000000000','production':'0','extras':'0'}}
    fill_row(page,overflow_values[sid]);calculate(page);assert page.locator('[data-state]').get_attribute('data-state')=='error'
    if sid=='outdoor-advertising':fill_row(page,{'count':'1.5'});calculate(page);expect(page.locator('[data-field=count]')).to_be_focused()
    reset(page);assert page.locator('[data-row]').count()==1
    assert all(v=='' for v in page.locator('[data-field]').evaluate_all('(xs)=>xs.map(x=>x.value)'))
    # Keyboard focus and native FAQ disclosure, no motion-required behavior.
    page.locator('[data-field]').first.focus();page.keyboard.press('Tab');assert page.evaluate('document.activeElement.hasAttribute("data-field")')
    faq=page.locator('.cs-faq details').first;faq.locator('summary').focus();page.keyboard.press('Enter');assert faq.get_attribute('open') is not None
    page.keyboard.press('Enter')
    image_audit(page)
    for width,height in [(320,844),(390,844),(768,1024),(1440,1000)]:
     page.set_viewport_size({'width':width,'height':height});page.evaluate('window.scrollTo(0,0)');overflow(page,width);screenshot(page,f'{sid}-{locale}-{width}-top.png')
     if width in [390,1440]:screenshot(page,f'{sid}-{locale}-{width}-full.png',True)
    check('tools_boundaries_reset_keyboard_screenshots',service=sid,locale=locale)
    # Actual protected homepage city-prefill consumer, with all outbound writes denied.
    link=page.locator('.cs-hero a.cs-button').first.get_attribute('href');page.goto(base+link)
    expect(page.locator('form [name=task]')).to_be_visible();task=page.locator('form [name=task]').input_value()
    assert '1730412' in task and ('Marg' in task or 'Марг' in task),task
    check('unchanged_contact_city_prefill',locale=locale,service=sid,href=link)
    for broken in [False,True]:
     fallback=browser.new_context(java_script_enabled=broken,viewport={'width':390,'height':844});fallback.route('**/*',guard)
     if broken:fallback.route('**/assets/city-services.*.js',lambda r:r.abort())
     f=fallback.new_page();f.goto(base+url)
     expect(f.locator('[data-tool-fallback]').first).to_be_visible();expect(f.locator('[data-field]').first).to_be_disabled()
     assert f.locator('main table').count()==2 and f.locator('.cs-brief-note li').count()>=5
     assert f.locator('.cs-hero a.cs-button').first.get_attribute('href')==link
     image_audit(f);overflow(f,390);fallback.close()
    check('nojs_and_script_failure',service=sid,locale=locale)
  for locale in ['uz','ru']:
   prefix='/ru' if locale=='ru' else '';page.goto(base+prefix+'/shaharlar');assert page.locator('[data-soato]').count()==120;assert page.locator('[data-guide]').count()==14
   assert page.locator('#city-service-table tbody tr').count()==12 and page.locator('#city-service-table a').count()==36
   image_audit(page,'.hub-plan-gallery img');page.locator('#service-city-filter').fill('Маргилан');expect(page.locator('[data-service-city]:visible')).to_have_count(1)
   page.locator('#service-city-filter').fill('NO MATCH');expect(page.locator('#service-city-empty')).to_be_visible();page.locator('#service-city-reset').click();expect(page.locator('[data-service-city]:visible')).to_have_count(12)
   for width in [320,390,768,1440]:page.set_viewport_size({'width':width,'height':1000});overflow(page,width)
   check('hub_additive_matrix_images_filter',locale=locale,links=36,cities_preserved=120,guides_preserved=14)
  assert not errors,errors;assert not attempts,attempts
  ctx.close();browser.close()
 summary={'synthetic_fixture_only':bool(args.synthetic_root),'new_pages_audited':len(new_routes),'viewport_audits':len(new_routes)*4,'checks_passed':len(checks),'page_errors':errors,'attempted_writes':attempts,'external_hosts_blocked':sorted(blocked),'static_server_stopped':True}
 (args.out/'browser-summary.json').write_text(json.dumps(summary,indent=2));print(json.dumps(summary,indent=2))
finally:server.shutdown();server.server_close()
