"""Browser smoke test for HENDAM's academy audit.
Run: python -m pip install playwright; python -m playwright install chromium
Then: python tests/academy-audit-smoke.py [--version 159] [--chromium PATH]
Optional --url points to a deployed copy rather than the local checkout.
Tests use an isolated browser context; never touch a real user's storage.
"""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import argparse, json, sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASELINE = json.loads((ROOT/'tests/academy-ids-v158.json').read_text())
parser=argparse.ArgumentParser()
parser.add_argument('--chromium')
parser.add_argument('--version',type=int,required=True)
parser.add_argument('--url')
args=parser.parse_args()
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=None
if not args.url:
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
url=args.url or f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-proxy-server'])
    context=browser.new_context(viewport={'width':414,'height':896},is_mobile=True,has_touch=True,device_scale_factor=2)
    page=context.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url,wait_until='domcontentloaded',timeout=45000)
    page.wait_for_function("typeof HENDAM_ACADEMY_AUDIT !== 'undefined' && typeof h119OpenLesson === 'function'")
    meta=page.locator('meta[name="hendam-version"]').get_attribute('content')
    assert int(meta)==args.version,meta
    lessons=page.evaluate('''() => Object.fromEntries(h119LessonKeys().map(([i,j])=>[i+':'+j,hdGuides[i][2][j][0]]))''')
    assert lessons==BASELINE['lessons'], 'Changed lesson keys or titles'
    old=page.evaluate('() => Object.keys(h158Map).sort()')
    assert old==BASELINE['v158'], 'Changed v158 coverage'
    current=page.evaluate('() => HENDAM_ACADEMY_AUDIT.lessons')
    expected=min(100,20*(args.version-158))
    assert len(current)==expected,(len(current),expected)
    assert not set(current)&set(old)
    assert page.evaluate('() => hdItems.length')==150
    # All required records have directly linked sources and valid item IDs.
    integrity=page.evaluate('''() => Object.entries(HENDAM_ACADEMY_AUDIT.lessons).flatMap(([key,r])=>{
       const errors=[];
       if(!r.body||!r.example||!r.tip||!r.note||!r.items.length||!r.refs.length)errors.push(key+' incomplete');
       for (const item of r.items) if(!h119Item(item))errors.push(key+' unknown item '+item);
       for (const [id,scope] of r.refs) if(!HENDAM_ACADEMY_AUDIT.sources[id]?.url.startsWith('https://')||HENDAM_ACADEMY_AUDIT.sources[id]?.http!==200||!HENDAM_ACADEMY_AUDIT.sources[id]?.read||!scope)errors.push(key+' bad source '+id);
       return errors;
    })''')
    assert not integrity,integrity
    teaching=page.evaluate('() => HENDAM_LESSON_DEPTH')
    assert set(teaching)==set(BASELINE['lessons']), 'Missing or duplicated detailed lesson IDs'
    assert all(len(x['sections'])==2 and x['goal'] and x['analysis'] and x['summary'] for x in teaching.values())
    assert set(k for k,r in teaching.items() if r.get('legacyRefs'))==set(old), 'Legacy documentation mismatch'
    assert not page.evaluate("""() => Object.entries(HENDAM_LESSON_DEPTH).flatMap(([key,r])=>{
      const errs=[];
      for(const id of r.legacyItems||[])if(!h119Item(id))errs.push(key+' bad legacy item');
      for(const [id,scope] of r.legacyRefs||[])if(HENDAM_ACADEMY_AUDIT.sources[id]?.http!==200||!scope)errs.push(key+' bad legacy source');
      return errs;
    })""")
    # Seed existing progress and saved wardrobe in a fresh isolated profile.
    sentinel={'7:0':{'completed':True,'date':'2026-12-01T00:00:00Z','wrong':2},'2:7':{'completed':True,'lastCorrect':True}}
    page.evaluate('(p)=>localStorage.setItem("hendam-academy-v2",JSON.stringify(p))',sentinel)
    page.evaluate('() => localStorage.setItem("hendam-wardrobe-v1",JSON.stringify({owned:[hdItems[0].key],favorites:[hdItems[1].key],wishlist:[]}))')
    page.evaluate('() => localStorage.setItem("hendam-looks-v1", JSON.stringify([looks[0].id]))')
    page.reload(wait_until='domcontentloaded')
    assert page.evaluate('() => hdProgress()')==sentinel
    stored=page.evaluate('() => Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))')
    page.locator('nav [data-page="3"]').click()
    assert page.locator('.h119-academy-hub').is_visible()
    assert '120' in page.locator('.h119-academy-hub').inner_text()
    # Render and open EVERY lesson through the existing academy route.
    # Preserve every original educational image, not merely the number of images.
    result=page.evaluate(r'''() => {
       const keys=h119LessonKeys(), errors=[], counts={seen:0,new:0,old:0,links:0,words:[]}, imgSources=html=>{
         const tmp=document.createElement('div');tmp.innerHTML=html;
         return [...tmp.querySelectorAll('.h119-lesson-text img')].map(x=>x.getAttribute('src')).sort().join('|');
       };
       for(const [i,j] of keys){
         const key=i+':'+j, record=HENDAM_ACADEMY_AUDIT.lessons[key], teaching=HENDAM_LESSON_DEPTH[key];
         h119OpenLesson(i,j);
         const panel=document.querySelector('#academyPanel'), article=panel?.querySelector('.h119-lesson-detail');
         if(!article||panel.hidden||article.querySelector('h2')?.textContent!==hdGuides[i][2][j][0])errors.push(key+' route');
         else counts.seen++;
         if(!article?.querySelector('[data-h142-complete]')||article.querySelector('.h119-quiz'))errors.push(key+' reading-first');
         if(imgSources(h158Markup(i,j))!==imgSources(article?.outerHTML||''))errors.push(key+' visual changed');
         const lesson=article?.querySelector('.h-full-lesson');
         const audit=article?.querySelector('.h-audit-lesson'), olds=article?.querySelectorAll('.h150-audit')||[];
         if(record)counts.new++;else if(h158Map[key])counts.old++;
         const refs=record?.refs||teaching.legacyRefs,items=record?.items||teaching.legacyItems;
         if(!lesson||!teaching||lesson.dataset.lessonKey!==key){errors.push(key+' detailed lesson missing');continue;}
         const essential=[teaching.goal,...teaching.sections.flat(),teaching.analysis,teaching.summary];
         if(essential.some(x=>!lesson.textContent.includes(x)))errors.push(key+' teaching content missing');
         if(lesson.querySelectorAll('.h-lesson-explanation').length!==2||
            !lesson.querySelector('.h-lesson-goal')||
            !lesson.querySelector('.h-lesson-worked .h-lesson-analysis')||
            !lesson.querySelector('.h-lesson-exceptions')||
            !lesson.querySelector('.h-lesson-summary')||
            lesson.querySelectorAll('details').length)errors.push(key+' teaching not visible');
         if(record&&[record.body,record.example,record.tip,record.note].some(x=>!lesson.textContent.includes(x)))errors.push(key+' core not updated');
         if(!record&&!lesson.textContent.includes(h158Map[key][0]))errors.push(key+' legacy note lost');
         counts.words.push(lesson.innerText.trim().split(/\s+/).length);
         if(!audit||olds.length!==1||audit.dataset.auditKey!==key||Number(audit.dataset.auditBatch)!==(record?.batch||158))errors.push(key+' audit');
         else{
           audit.querySelector('summary').click();
           if(!audit.open)errors.push(key+' sources fold not expanded');
           const references=audit.querySelector('.h146-refs');
           references?.querySelector('summary').click();
           if(!references?.open)errors.push(key+' reference not expanded');
           const renderedRefs=[...references.querySelectorAll('a')];
           if(renderedRefs.length!==refs.length)errors.push(key+' refs count');
           if(renderedRefs.some((a,n)=>a.href!==HENDAM_ACADEMY_AUDIT.sources[refs[n][0]].url))errors.push(key+' reference url');
           counts.links+=renderedRefs.length;
           if([...audit.querySelectorAll('[data-h119-item]')].map(b=>Number(b.dataset.h119Item)).join(',')!==items.join(','))errors.push(key+' catalogue links');
         }
         if(document.documentElement.scrollWidth>window.innerWidth+2)errors.push(key+' horizontal overflow');
       }
       return {counts,errors};
    }''')
    assert not result['errors'],result['errors']
    assert result['counts']['seen']==120 and result['counts']['new']==expected and result['counts']['old']==20,result
    assert min(result['counts']['words'])>=140, 'One or more lessons still too short'
    page.set_viewport_size({'width':375,'height':812})
    narrow=page.evaluate("""() => h119LessonKeys().flatMap(([i,j])=>{
      h119OpenLesson(i,j);
      const lesson=document.querySelector('.h-full-lesson');
      return lesson&&lesson.scrollWidth<=lesson.clientWidth+2&&document.documentElement.scrollWidth<=innerWidth+2?[]:[i+':'+j];
    })""")
    assert not narrow,('375px layout overflow',narrow)
    page.set_viewport_size({'width':414,'height':896})
    # Actual UI clicks: back, level selection, lesson, completion; linked garment modal.
    page.locator('[data-h119-ac-back]').click()
    key=next(k for k,v in current.items() if v['batch']==min(args.version,163) and k not in sentinel)
    level=page.evaluate('(k)=>{const [i,j]=k.split(":").map(Number);return h119Levels[i][j]}',key)
    page.locator(f'[data-h119-ac-level="{level}"]').click()
    page.locator(f'[data-h119-lesson="{key}"]').click()
    page.locator('.h-audit-lesson > summary').click()
    garment=page.locator('.h-audit-pieces button').first
    garment.click()
    assert page.locator('#itemDialog').is_visible(), 'Catalogue link failed'
    page.locator('#itemDialog form button').click()
    assert page.locator('#itemDialog').count()==0 or not page.locator('#itemDialog').is_visible()
    page.locator('[data-h142-complete]').click()
    assert page.evaluate('(key)=>hdProgress()[key]?.completed',key)
    assert page.evaluate('()=>hdProgress()["7:0"]')==sentinel['7:0']
    assert page.evaluate('()=>hdProgress()["2:7"]')==sentinel['2:7']
    # Next/back navigation with real clicks.
    page.locator('[data-h119-lesson-next]').click()
    page.locator('[data-h119-ac-back]').click() if page.locator('[data-h119-ac-back]').count() else None
    assert page.locator('.h119-academy-hub').is_visible()
    # Smoke all five original primary destinations and ensure no overflow.
    for dest in ['0','1','2','6','3']:
        page.locator(f'nav [data-page="{dest}"]').click()
        assert page.locator('#app').inner_text().strip()
        assert page.evaluate('()=>document.documentElement.scrollWidth<=innerWidth+2'),dest
    if '0:4' in current:
        page.evaluate('()=>h119OpenLesson(0,4)')
        page.locator('.h-audit-lesson > summary').click()
        page.locator('.h-audit-fragrance').click()
        assert page.evaluate('()=>page===5&&scentTab==="finder"'), 'Fragrance finder shortcut failed'
        page.locator('nav [data-page="3"]').click()
    # Verify persistence through reload; unrelated localStorage unchanged.
    page.reload(wait_until='domcontentloaded')
    assert page.evaluate('(key)=>hdProgress()[key]?.completed',key)
    storage_after=page.evaluate('() => Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))')
    assert all(storage_after.get(k)==v for k,v in stored.items() if k!='hendam-academy-v2'), 'Unrelated saved data changed'
    # Service worker: verify that all versioned audit assets are actually precached,
    # and that the installed application renders the audit without a network.
    page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=30000)
    cache_info=page.evaluate('''async () => {
      const keys=await caches.keys(); const active=keys.find(k=>k.startsWith('hendam-v'+document.querySelector('meta[name="hendam-version"]').content+'-'));
      const c=active&&await caches.open(active);
      return {active,paths:c?(await c.keys()).map(r=>new URL(r.url).pathname.split('/').pop()+new URL(r.url).search):[]};
    }''')
    assert cache_info['active'],cache_info
    for asset in ('academy-audit-data.js','academy-lesson-depth.js','academy-audit.js','academy-audit.css','styling-v119.js'):
      assert f'{asset}?v={args.version}' in cache_info['paths'],asset
    context.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    page.locator('nav [data-page="3"]').click()
    page.evaluate('(k)=>h119OpenLesson(...k.split(":").map(Number))',key)
    assert page.locator('.h-audit-lesson').count()==1 and page.evaluate('(k)=>hdProgress()[k]?.completed',key)
    context.set_offline(False)
    assert not errors,errors
    browser.close()
    print(json.dumps({'version':args.version,'lesson_count':120,'prior_v158_preserved':20,
        'new_reviewed':expected,'detailed_lessons':len(teaching),'lesson_words_min':min(result['counts']['words']),'lesson_words_avg':round(sum(result['counts']['words'])/120),'lesson_words_max':max(result['counts']['words']),'links_rendered':result['counts']['links'],'runtime_errors':len(errors),
        'device':'414×896 and 375×812 iPhone-sized Chromium viewports','route_navigation':'passed',
        'progress_persistence':'passed','catalogue_links':'passed','original_images':'passed',
        'primary_destinations':'passed','cache':cache_info['active'],'offline':'passed'},ensure_ascii=False,indent=2))
if server:server.shutdown()
