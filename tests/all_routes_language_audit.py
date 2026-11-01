"""Chromium render audit for the complete manifest; loopback only, no live writes.
The static handler models extensionless Pages paths, not Workers/Functions.
Run: python3 tests/all_routes_language_audit.py --out ../language-evidence
"""
import argparse, hashlib, json, os, re, shutil, tempfile, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright

CYR = re.compile('[А-Яа-яЁё]')
ROOT = Path(__file__).resolve().parents[1]

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass
    def do_GET(self):
        parsed = urlsplit(self.path)
        p = unquote(parsed.path)
        file = Path(self.directory) / p.lstrip('/')
        if not Path(p).suffix and file.with_suffix('.html').is_file():
            self.path = p + '.html' + ('?' + parsed.query if parsed.query else '')
        super().do_GET()

SNAPSHOT = r"""() => {
 const clean=s=>(s||'').replace(/\s+/g,' ').trim();
 const visible=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&!!e.getClientRects().length;};
 const texts=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(w.nextNode()){const n=w.currentNode; if(!['SCRIPT','STYLE','NOSCRIPT'].includes(n.parentElement.tagName)&&visible(n.parentElement)&&clean(n.textContent))texts.push(clean(n.textContent));}
 const attrs=[];for(const e of document.querySelectorAll('[aria-label],[title],[placeholder],[alt],option')){
  for(const a of ['aria-label','title','placeholder','alt'])if(e.hasAttribute(a))attrs.push({tag:e.tagName,attribute:a,text:clean(e.getAttribute(a)),visible:visible(e)});
  if(e.tagName==='OPTION')attrs.push({tag:'OPTION',attribute:'text',text:clean(e.textContent),visible:visible(e)});
 }
 return {lang:document.documentElement.lang,title:document.title,description:document.querySelector('meta[name=description]')?.content,
 canonical:[...document.querySelectorAll('link[rel=canonical]')].map(e=>e.href),
 alternates:[...document.querySelectorAll('link[hreflang]')].map(e=>({lang:e.hreflang,href:e.href})),
 h1:[...document.querySelectorAll('h1')].filter(visible).map(e=>clean(e.textContent)),h2:[...document.querySelectorAll('h2')].filter(visible).map(e=>clean(e.textContent)),
 texts,attrs,footer:{elements:document.querySelectorAll('footer').length,text:clean(document.querySelector('footer')?.innerText)},
 links:[...document.querySelectorAll('a[href]')].map(e=>({text:clean(e.textContent),href:e.getAttribute('href'),lang:e.lang,switch:!!e.dataset.localeSwitch})),
 forms:document.querySelectorAll('form').length};
}"""

def wrong_uz(s):
    return bool(CYR.search(s.replace('Русский','')))

def main():
    a=argparse.ArgumentParser();a.add_argument('--root',default=str(ROOT/'dist'));a.add_argument('--out',required=True);a.add_argument('--states',action='store_true');args=a.parse_args()
    out=Path(args.out).resolve();out.mkdir(parents=True,exist_ok=True)
    if (out/'routes.jsonl').exists():raise FileExistsError('Use a new evidence directory to preserve prior runs')
    manifest=json.loads((ROOT/'.build/route-manifest.json').read_text());routes=sorted(set(manifest['routes']))
    assert len(routes)==146 and len([r for r in routes if r.startswith('/ru/')])==73
    source=Path(args.root).resolve()
    def inventory(base):
        return {str(p.relative_to(base)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(base.rglob('*')) if p.is_file()}
    before=inventory(source)
    snapshot=Path(tempfile.mkdtemp(prefix='muna-language-snapshot-',dir=os.environ.get('TMPDIR',str(Path.home()/'.hermes/cache/scratch'))))
    shutil.copytree(source,snapshot/'dist');frozen=inventory(snapshot/'dist')
    assert before==frozen==inventory(source),'Build changed while copying; retry after build completes'
    (out/'input-hashes.json').write_text(json.dumps({'source':str(source),'files':frozen},indent=2)+'\n')
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(snapshot/'dist')));threading.Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:'+str(server.server_port);rows=[];blocked=[]
    try:
      with sync_playwright() as p:
        browser=p.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
        context=browser.new_context(viewport={'width':1440,'height':1000})
        def guard(route):
            req=route.request
            if urlsplit(req.url).hostname not in {'127.0.0.1','localhost'} or req.method not in {'GET','HEAD'}:
                blocked.append({'url':req.url,'method':req.method});return route.abort()
            if '/api/' in urlsplit(req.url).path:
                return route.fulfill(status=503,content_type='application/json',body='{"ok":false,"available":false,"code":"UNAVAILABLE"}')
            return route.continue_()
        context.route('**/*',guard)
        for index,path in enumerate(routes):
            page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            row={'path':path,'locale':'ru' if path.startswith('/ru/') else 'uz'}
            try:
                response=page.goto(base+path,wait_until='networkidle',timeout=20000)
                page.wait_for_timeout(100)
                # Trigger reveal observers across the full document, without smooth scrolling.
                page.evaluate("async()=>{document.documentElement.style.scrollBehavior='auto';for(let y=0;y<document.body.scrollHeight;y+=800){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,5));}scrollTo({top:0,behavior:'instant'});}")
                page.wait_for_timeout(100)
                snap=page.evaluate(SNAPSHOT);row.update(snap);row['status']=response.status;row['final_path']=urlsplit(page.url).path;row['page_errors']=errors
                row['body_sha256']=hashlib.sha256('\n'.join(snap['texts']).encode()).hexdigest();row['body_characters']=len(' '.join(snap['texts']))
                expected='https://munamedia.uz'+path
                rawpath=path[3:] if row['locale']=='ru' else path
                counterpart=rawpath if row['locale']=='ru' else '/ru'+path
                expected_alts={'uz':'https://munamedia.uz'+rawpath,'ru':'https://munamedia.uz/ru'+rawpath,'x-default':'https://munamedia.uz'+rawpath}
                problems=[]
                if response.status!=200:problems.append('HTTP status')
                if snap['lang']!=row['locale']:problems.append('html lang')
                if snap['canonical']!=[expected]:problems.append('canonical')
                if {x['lang']:x['href'] for x in snap['alternates']}!=expected_alts:problems.append('hreflang')
                if len(snap['h1'])!=1:problems.append('visible h1 count')
                if not any(x['href']==counterpart and x['lang']==('uz' if row['locale']=='ru' else 'ru') for x in snap['links']):problems.append('equivalent locale switch')
                if errors:problems.append('JavaScript error')
                row['cyrillic_text']=[t for t in snap['texts'] if wrong_uz(t)]
                row['cyrillic_attributes']=[x for x in snap['attrs'] if wrong_uz(x['text'])]
                if row['locale']=='uz' and (row['cyrillic_text'] or row['cyrillic_attributes'] or wrong_uz(snap['title']) or wrong_uz(snap['description'] or '')):problems.append('untranslated Cyrillic')
                if row['locale']=='ru' and len(' '.join(row['cyrillic_text']))<100:problems.append('Russian prose missing')
                row['uzbek_in_russian']=[t for t in snap['texts'] if re.search(r"\b(?:Bosh sahifa|Xizmatlar|Loyihalar|Bog'lanish|Brifga|uchun|qiling|yuborish|O'zbekistondagi)\b",t)] if row['locale']=='ru' else []
                if row['uzbek_in_russian']:problems.append('Uzbek prose on Russian route')
                if row['locale']=='uz' and 'rus tilida saqlangan' in (snap['description'] or ''):problems.append('obsolete Russian-only archive metadata')
                row['generic_english_labels']=[x for x in snap['attrs'] if x['text']=='Toggle navigation menu']
                if row['generic_english_labels']:problems.append('untranslated generic English aria-label')
                if snap['footer']['elements']!=1:problems.append('shared footer missing or duplicated')
                if not any(x['href']=='tel:+998901381313' for x in snap['links']):problems.append('canonical phone missing')
                if not any(x['href']=='mailto:info@munamedia.me' for x in snap['links']):problems.append('canonical email missing')
                row['cross_locale_links']=[x for x in snap['links'] if x['href'].startswith('/') and not x['href'].startswith('//') and not x['href'].startswith(('/assets/','/api/','/cms/')) and x['lang'] not in {'uz','ru'} and ((row['locale']=='ru' and not x['href'].startswith('/ru/')) or (row['locale']=='uz' and x['href'].startswith('/ru/')))]
                if row['cross_locale_links']:problems.append('cross-locale internal link')
                row['problems']=problems
                if args.states and page.locator('button.burger-btn').count():
                    page.set_viewport_size({'width':390,'height':844});page.locator('button.burger-btn').click();page.wait_for_timeout(150)
                    menu=page.evaluate(SNAPSHOT);row['mobile_menu_cyrillic']=[t for t in menu['texts'] if wrong_uz(t)]
                    if row['locale']=='uz' and row['mobile_menu_cyrillic']:row['problems'].append('mobile menu untranslated')
                    page.locator('button.burger-btn').click()
                if args.states:
                    for detail in page.locator('details').all():detail.evaluate('(e)=>e.open=true')
                    expanded=page.evaluate(SNAPSHOT);row['expanded_cyrillic']=[t for t in expanded['texts'] if wrong_uz(t)]
                    if row['locale']=='uz' and row['expanded_cyrillic']:row['problems'].append('expanded content untranslated')
                    if snap['forms']:
                        fixture_posts=[]
                        def contact_fixture(route):
                            if route.request.method=='POST':fixture_posts.append(route.request.method)
                            route.fulfill(status=503,content_type='application/json',body='{"ok":false,"available":false,"code":"UNAVAILABLE"}')
                        page.route('**/api/contact',contact_fixture)
                        form=page.locator('form').first
                        for name,value in {'name':'SYNTHETIC LOCAL QA','company':'SYNTHETIC NO DELIVERY','phone':'+998900000000','email':'synthetic@example.invalid'}.items():
                            field=form.locator('[name="'+name+'"]')
                            if field.count():field.fill(value)
                        for field in form.locator('textarea').all():field.fill('SYNTHETIC LOCAL ONLY - DO NOT SEND')
                        for field in form.locator('select').all():
                            options=field.locator('option').all();choice=next((o.get_attribute('value') or o.inner_text() for o in options if o.get_attribute('value')),None)
                            if choice:field.select_option(choice)
                        form.locator('button[type="submit"]').click();page.wait_for_timeout(200)
                        failure=page.evaluate(SNAPSHOT)
                        expected_error="Shakl hozir ishlamayapti. Email yoki Telegram orqali yozing." if row['locale']=='uz' else 'Форма сейчас недоступна. Напишите нам по email или в Telegram.'
                        row['form_error_fixture']={'intercepted_posts':len(fixture_posts),'expected_localized_error':expected_error,'shown':any(expected_error in t for t in failure['texts']),'new_text':[t for t in failure['texts'] if t not in snap['texts']]}
                        if not row['form_error_fixture']['shown']:row['problems'].append('localized fixture form error missing')
                        if row['locale']=='uz' and any(wrong_uz(t) for t in failure['texts']):row['problems'].append('form error untranslated')
            except Exception as e:row['problems']=['audit exception'];row['error']=str(e)
            finally:page.close()
            rows.append(row)
            with (out/'routes.jsonl').open('a') as f:f.write(json.dumps(row,ensure_ascii=False)+'\n')
            if (index+1)%20==0:print('Audited',index+1,flush=True)
        browser.close()
    finally:server.shutdown();server.server_close();shutil.rmtree(snapshot)
    # Persist before aggregation; totals never depend on manually counted excerpts.
    (out/'routes.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
    rows=json.loads((out/'routes.json').read_text());counts={l:len([r for r in rows if r['locale']==l]) for l in ['uz','ru']}
    summary={'routes':len(rows),'locales':counts,'passed':sum(not r['problems'] for r in rows),'failed':[{'path':r['path'],'problems':r['problems']} for r in rows if r['problems']],'browser':'Google Chrome / Chromium via Playwright','external_requests_blocked':len(blocked),'non_GET_requests_blocked':sum(x['method'] not in {'GET','HEAD'} for x in blocked),'live_posts':0,'scope':'loopback staged dist; no production request; API unavailable fixture; not routing/lead integration proof'}
    summary.update({'staged_inputs_changed_during_run':inventory(source)!=frozen,'mocked_form_posts':sum(r.get('form_error_fixture',{}).get('intercepted_posts',0) for r in rows),'input_files_hashed':len(frozen)})
    assert len(rows)==146 and len({r['path'] for r in rows})==146 and counts=={'uz':73,'ru':73}
    (out/'summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n');(out/'blocked.json').write_text(json.dumps(blocked,ensure_ascii=False,indent=2)+'\n');print(json.dumps(summary,ensure_ascii=False,indent=2))
    raise SystemExit(1 if summary['failed'] else 0)
if __name__=='__main__':main()
