"""Run from the project root with Python Playwright and Chromium installed."""
import json
import shutil
import threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
rows = json.loads(Path('data.json').read_text())
expected = {r['category'] for r in rows}
errors = []


def watch(p):
    p.set_default_timeout(6000)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)


def check_ui(browser, width, height):
    p = browser.new_page(viewport=dict(width=width, height=height), reduced_motion='reduce')
    watch(p)
    p.goto(url)
    p.wait_for_selector('#start:enabled')
    p.evaluate("""localStorage.removeItem('ksa-board-reset');localStorage.setItem('ksa-top','[{"streak":99}]');localStorage.setItem('ksa-game-v1',JSON.stringify({
       seconds:10,bests:{mix:37},selected:['gaming','anime','tv','football','history','cars','creators','nostalgia']
    }))""")
    p.reload()
    p.click('#options')
    choices = '[data-key=category] button'
    assert p.evaluate("best()===37 && prefs.selected.length===keys.length")
    assert p.evaluate("!('seconds' in prefs) && !document.querySelector('#clock,[data-key=seconds]') && localStorage.getItem('ksa-top')==='[]'")
    buttons = p.locator(choices)
    assert set(buttons.evaluate_all('bs=>bs.map(b=>b.value)')) == expected
    for idx,b in enumerate(buttons.all()):
        b.scroll_into_view_if_needed()
        assert b.is_visible() and b.inner_text()
        b.click()
        assert b.get_attribute('aria-pressed') == ('true' if idx==len(expected)-1 else 'false'), (idx,b.inner_text())
    assert p.locator(choices+'[aria-pressed=true]').count() == 1
    p.click('#selectAll')
    p.keyboard.press('Escape')
    p.click('#start')
    seen = set()
    for i in range(len(expected)):
        if i:
            p.evaluate('round()')
        seen.add(p.evaluate('target.category'))
        assert p.evaluate("""reference.category===target.category &&
          target.metricGroup===reference.metricGroup && target.displayUnit===reference.displayUnit &&
          document.querySelector('article+article small').textContent===categories[target.category]""")
    assert seen == expected
    assert p.evaluate("""decks.every(d => d.pairs.every(p =>
         p.a.displayUnit===p.b.displayUnit && p.a.metricGroup===p.b.metricGroup))""")
    print(width, p.evaluate('keys.map(k=>categories[k])'))
    p.evaluate("""()=>{const [a,b]=[reference,target];window.sample=[a,b];
        if(a.value===b.value){const x=decks[0].pairs.at(-1);sample=[x.a,x.b]}
        [reference,target]=sample}""")
    for i in range(3):
        if i:
            p.evaluate("""()=>{round();[reference,target]=sample.reverse()}""")
        higher = p.evaluate('target.value>reference.value')
        p.click('#up' if higher == (i < 2) else '#down')
        feedback = p.locator('.pairFeedback').inner_text()
        assert ('سؤال جديد' if i < 2 else '33٪') in feedback, feedback
    p.wait_for_timeout(2500)
    p.click('#next')
    p.click('#trophy')
    assert p.input_value('#player') == 'مجهول'
    assert p.locator('#board td').nth(2).inner_text() == '2'
    assert p.locator('#board tr').count() == 1
    for value, result in [('<b>bad</b>', 'مجهول'), ('ريم', 'ريم'), ('', 'مجهول'), ('سعود','سعود')]:
        p.fill('#player', value)
        p.click('#nickname button')
        assert p.locator('#board td').nth(1).inner_text() == result
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.reload()
    p.click('#options')
    p.click('#leaders')
    assert p.input_value('#player') == 'سعود'
    p.evaluate("""()=>{for(let i=1;i<30;i++)ranking.finish(i,'اختبار')}""")
    p.keyboard.press('Escape')
    p.click('#leaders')
    assert p.locator('#board tr').count()==20
    assert p.evaluate("JSON.parse(localStorage.getItem('ksa-top')).at(-1).streak===10")
    p.keyboard.press('Escape')
    p.keyboard.press('Escape')
    p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
    p.wait_for_function('navigator.serviceWorker.controller!==null')
    p.context.set_offline(True)
    p.reload()
    p.click('#start')
    p.click('#up')
    p.wait_for_selector('.pairFeedback')
    p.close()


def check_remote(browser):
    p = browser.new_page(service_workers='block', reduced_motion='reduce')
    watch(p)
    names = []
    positions = []
    def respond(route):
        name = route.request.url.split('/')[-1]
        names.append(name)
        if name=='record_answer': positions.append(route.request.post_data_json['p_position'])
        payload = {'signup':dict(access_token='test',expires_at=4102444800),
                   'record_answer':dict(total=10,wrong=6),
                   'top_streaks':[dict(player_name='ضيف',streak=17,mode='كورة')]}
        route.fulfill(json=payload.get(name, {}),headers={'Access-Control-Allow-Origin':'*'})
    p.route('**/config.js',lambda r:r.fulfill(content_type='application/javascript',
        body="window.GAME_CONFIG={SUPABASE_URL:'https://test.supabase.co',SUPABASE_ANON_KEY:'test'}"))
    p.route('https://test.supabase.co/**', respond)
    p.goto(url)
    p.click('#trophy')
    p.wait_for_selector('#boardStatus:has-text("عالميًا")')
    assert p.locator('#board td').nth(1).inner_text()=='ضيف'
    p.fill('#player','ضيف')
    p.click('#nickname button')
    p.wait_for_selector('#boardStatus:has-text("عالميًا")')
    p.keyboard.press('Escape')
    p.click('#start')
    for i in range(3):
        p.click('#up' if p.evaluate('target.value>=reference.value') else '#down')
        p.wait_for_selector('.pairFeedback:has-text("60٪")')
        p.click('#next')
    while p.evaluate('target.value===reference.value'):
        p.evaluate('round()')
    p.click('#up' if p.evaluate('target.value<reference.value') else '#down')
    p.wait_for_selector('.pairFeedback:has-text("60٪")')
    p.click('#next')
    assert {'record_answer','record_streak','rename_player','top_streaks','signup'}<=set(names),names
    assert positions==[1,2,3,4],positions
    p.context.set_offline(True)
    p.click('#trophy')
    p.wait_for_selector('#boardStatus:has-text("تعذّر")')
    assert p.locator('#board td').nth(2).inner_text()=='3'
    p.close()


with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(390,844),(1280,720)]:
        check_ui(browser,*size)
    check_remote(browser)
    browser.close()
server.shutdown()
assert not errors,errors
print('UI, rankings, pair statistics and offline checks passed')
