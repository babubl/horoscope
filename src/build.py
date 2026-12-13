"""Build the site from src/: index.html (English) plus /ta/ /ml/ /te/ /kn/ /hi/ language pages,
per-language manifests and sitemap.xml.  Run from the repo root:  python3 src/build.py"""
import html
import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(__file__))
from seo import SEO, LANGS, NATIVE, LOCALE, BRAND  # noqa: E402

SITE = 'https://subajathagam.in'
tmpl = open('src/template.html').read()
astro = open('src/vendor/astronomy.browser.min.js').read()
engine = open('src/engine.js').read()
i18n = open('src/i18n.js').read()
culture = open('src/culture.js').read()

# the calculation core is one external file named by its content hash: cached once, shared by all six language pages
import glob  # noqa: E402
import hashlib  # noqa: E402
core = ('/* astronomy-engine 2.1.19 (MIT) — Don Cross, https://github.com/cosinekitty/astronomy */\n' + astro + '\n;\n' + engine + '\n;\n' + i18n + '\n;\n' + culture + '\n')
CORE = f'/assets/core.{hashlib.sha256(core.encode()).hexdigest()[:10]}.js'
for old_core in glob.glob('assets/core.*.js'):
    if '/' + old_core != CORE:
        os.remove(old_core)
open(CORE.lstrip('/'), 'w').write(core)
CORE_TAG = f'<script src="{CORE}"></script>'
base = tmpl.replace('<script>/*ASTRONOMY*/</script>\n<script>/*ENGINE*/</script>', CORE_TAG)
assert CORE_TAG in base

# ---- the merged UI dictionaries, evaluated with node exactly as the page does
i0 = tmpl.index('const I = {')
i1 = tmpl.index('\n};\n', i0) + 3
js = i18n + '\n' + tmpl[i0:i1] + '''
Object.assign(I.en, I_EXTRA.en); Object.assign(I.ta, I_EXTRA.ta);
for (const l of ['ml', 'te', 'kn', 'hi']) I[l] = Object.assign({}, I.en, I_EXTRA[l]);
process.stdout.write(JSON.stringify(I));'''
I = json.loads(subprocess.run(['node', '-'], input=js, capture_output=True, text=True, check=True).stdout)


def gfonts(l):
    block = tmpl[tmpl.index('const FONT_FAM = {'):tmpl.index('};', tmpl.index('const FONT_FAM = {'))]
    m = re.search(r"\b" + l + r": '([^']*)'", block)
    return 'https://fonts.googleapis.com/css2?family=Marcellus&family=Inter:wght@400;500;600;700&family=' + m.group(1) + '&display=swap'


def path(l):
    return '/' if l == 'en' else f'/{l}/'


def esc(x):
    return html.escape(x, quote=True)


def seo_section(l):
    d = SEO[l]
    faq = ''.join(f'<h3>{esc(q)}</h3><p>{esc(a)}</p>' for q, a in d['faq'])
    links = ''.join(f'<a href="{path(x)}" hreflang="{x}" lang="{x}">{NATIVE[x]}</a>' for x in LANGS if x != l)
    kb = [('calendar/', '📅', 'lCal'), ('panchangam/', '☀', 'lPanchCity'), ('nakshatra/', '★', 'lNaks'), ('rasi/', '♈', 'lRasi'), ('baby-names.html', '👶', 'lBaby')]
    kl = l if l in ('ta', 'te') else 'ta'
    links = ''.join(f'<a href="/{kl}/{h}" lang="{kl}">{ic} {I[kl][k]}</a>' for h, ic, k in kb) + links
    return f'''<section class="card seo" id="about-site" lang="{l}">
    <h2>{esc(d['h2'])}</h2>
    <p>{esc(d['intro'])}</p>
    {faq}
    <nav class="langs" aria-label="Languages">{links}</nav>
  </section>'''


def jsonld(l):
    d = SEO[l]
    url = SITE + path(l)
    g = [
        {'@type': 'WebSite', '@id': SITE + '/#site', 'name': 'Suba Jathagam', 'alternateName': [BRAND[x] for x in LANGS if x != 'en'],
         'url': SITE + '/', 'inLanguage': LANGS},
        {'@type': 'WebApplication', 'name': BRAND[l], 'url': url, 'applicationCategory': 'LifestyleApplication', 'operatingSystem': 'Any',
         'inLanguage': l, 'description': d['desc'], 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'INR'}, 'isAccessibleForFree': True,
         'featureList': ['Rasi and Navamsa charts (South and North Indian style)', 'Vimshottari dasa and bhukti', '10 porutham and 36 guna marriage matching',
                         'Daily panchangam and Rahu kalam', 'Traditional printable horoscope', 'Tamil, Malayalam, Telugu, Kannada, Hindi and English']},
        {'@type': 'FAQPage', 'inLanguage': l, 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in d['faq']]},
    ]
    return '<script type="application/ld+json">\n' + json.dumps({'@context': 'https://schema.org', '@graph': g}, ensure_ascii=False) + '\n</script>\n'


def prerender(page, l):
    """Fill data-t elements with the language's text, so search engines and slow phones see it before scripts run."""
    D = I[l]
    head, rest = page.split('<body>', 1)
    body, tail = rest.split(CORE_TAG, 1)

    def fill(m):
        k = m.group(2)
        v = D.get(k, I['en'].get(k))
        return m.group(1) + esc(v) + m.group(4) if isinstance(v, str) else m.group(0)
    body = re.sub(r'(<[a-z0-9]+[^>]*\bdata-t="(\w+)"[^>]*>)([^<]*)(<)', fill, body)
    body = body.replace(f'<option value="{l}" lang="{l}">', f'<option value="{l}" lang="{l}" selected>')
    body = body.replace('<span id="langCur">English</span>', f'<span id="langCur">{NATIVE[l]}</span>', 1)
    body = body.replace(f'data-lang="{l}" lang="{l}" hreflang', f'class="on" data-lang="{l}" lang="{l}" hreflang', 1)
    open_tag = '<body class="indic story tamil">' if l == 'ta' else '<body class="indic story telugu">' if l == 'te' else '<body class="indic">' if l != 'en' else '<body>'
    return head + open_tag + body + CORE_TAG + tail


_m = re.search(r"adsenseClient: '([^']*)'", tmpl)
ADS_CLIENT = _m.group(1) if _m else ''
if ADS_CLIENT:
    open('ads.txt', 'w').write(f'google.com, {ADS_CLIENT.replace("ca-", "")}, DIRECT, f08c47fec0942fa0\n')
titles = {l: SEO[l]['title'] for l in LANGS}
alts = ''.join(f'<link rel="alternate" hreflang="{l}" href="{SITE}{path(l)}">\n' for l in LANGS) + f'<link rel="alternate" hreflang="x-default" href="{SITE}/">\n'

sys.path.insert(0, 'src')
import images_data as _IMG  # noqa: E402
_bt, _nv = _IMG.TEMPLE.get('thanjavur-big-temple'), _IMG.DEITY.get('navagraha')
import kb as _kb  # noqa: E402
import nakshatra as _NK  # noqa: E402
NK_STORIES = _NK.STORIES
from kb_data import EVENT_NAMES as _EN  # noqa: E402
from temples_data import TEMPLES as _TEMPLES  # noqa: E402


def home_data(l):
    city, lat, lon = _kb.HOME[l]
    tr = _kb.TRAD[l]
    evs = _kb.node_json(f"""global.Astronomy=require('./src/vendor/astronomy.browser.min.js');const F=require('./src/festivals.js');
const reg={{}};F.EVENTS.forEach(e=>reg[e.id]=e.reg);const now=new Date();
process.stdout.write(JSON.stringify(F.compute({{lat:{lat},lon:{lon},tz:'Asia/Kolkata'}},[now.getUTCFullYear(),now.getUTCMonth()+1,1],[2027,12,31]).filter(e=>reg[e.id]==='all'||reg[e.id].split(' ').includes('{tr}')).map(e=>({{d:e.date,id:e.id}}))));""")
    ids = {e['id'] for e in evs}
    by = {t['slug']: t for t in _TEMPLES}
    wk = ['suryanar-kovil', 'thingalur', 'vaitheeswaran-koil', 'thiruvenkadu', 'alangudi', 'kanjanur', 'thirunallar']
    return json.dumps(dict(events=evs, names={k: _EN[k] for k in ids}), ensure_ascii=False, separators=(',', ':'))


EXPLORE_IMG = (_IMG.url(_bt['file'], 640) if _bt else '/icons/og-image.jpg', _IMG.url(_nv['file'], 640) if _nv else '/icons/og-image.jpg')
for l in LANGS:
    d = SEO[l]
    p = base
    p = p.replace('<html lang="en">', f'<html lang="{l}">', 1)
    p = re.sub(r'<title>.*?</title>', f'<title>{esc(d["title"])}</title>', p, count=1)
    p = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(d["desc"])}">', p, count=1)
    p = re.sub(r'<meta name="keywords" content="[^"]*">', f'<meta name="keywords" content="{esc(d["keywords"])}">', p, count=1)
    p = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{SITE}{path(l)}">\n' + alts.rstrip('\n'), p, count=1)
    p = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(d["title"])}">', p, count=1)
    p = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(d["desc"])}">', p, count=1)
    p = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{SITE}{path(l)}">', p, count=1)
    p = re.sub(r'<meta property="og:locale" content="[^"]*">\n<meta property="og:locale:alternate" content="[^"]*">',
               f'<meta property="og:locale" content="{LOCALE[l]}">\n' + '\n'.join(f'<meta property="og:locale:alternate" content="{LOCALE[x]}">' for x in LANGS if x != l), p, count=1)
    p = re.sub(r'<script type="application/ld\+json">.*?</script>\n', lambda m: jsonld(l), p, count=1, flags=re.S)
    p = re.sub(r'<link href="https://fonts.googleapis.com/css2\?[^"]*" rel="stylesheet" id="gf">', lambda m: f'<link href="{gfonts(l)}" rel="stylesheet" id="gf">', p, count=1)
    p = p.replace('<link rel="manifest" href="/manifest.webmanifest">', f'<link rel="manifest" href="{"/" if l == "en" else path(l)}manifest.webmanifest">', 1)
    if ADS_CLIENT:
        p = p.replace('</head>', f'<meta name="google-adsense-account" content="{ADS_CLIENT}">\n</head>', 1)
    p = p.replace('</head>', f'<script>window.SJ_LANG={json.dumps(l)};window.SJ_TITLES={json.dumps(titles, ensure_ascii=False)};</script>\n</head>', 1)
    p = p.replace('%%HOME_DATA%%', home_data(l).replace('</', '<\\/'))
    # the app opens in the language the visitor chose (kept until they change it); with no choice yet, the root opens Tamil
    p = p.replace('</head>', '<script>(function(){try{if(/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent))return;var s=localStorage.getItem("sj.langPick"),h="' + l + '";var w=s||(h==="en"?"ta":null);if(w&&w!==h&&/^(en|ta|ml|te|kn|hi)$/.test(w))location.replace((w==="en"?"/":"/"+w+"/")+location.search+location.hash);}catch(e){}})();</script>\n</head>', 1)
    p = p.replace('/*FLOW*/', _NK.FLOW_JS, 1)
    p = p.replace('<!--SEO-->', seo_section(l), 1)
    if l in NK_STORIES:
        # the phone menu: first four steps in the bar, every section in the "more" sheet
        p = re.sub(r'<nav class="bnav" aria-label="Sections">.*?</nav>', lambda m: _NK.mobile_nav(l, 'panch', app=True), p, count=1, flags=re.S)
    p = prerender(p, l)
    out = 'index.html' if l == 'en' else f'{l}/index.html'
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    open(out, 'w').write(p)
    print(out, len(p))

# ---- manifests
for l in LANGS:
    m = {
        'name': f'{BRAND[l]} · Suba Jathagam' if l != 'en' else 'Suba Jathagam',
        'short_name': BRAND[l] if l != 'en' else 'Suba Jathagam',
        'description': SEO[l]['desc'], 'lang': l, 'dir': 'ltr',
        'id': path(l), 'start_url': path(l) + '?source=pwa', 'scope': '/',
        'display': 'standalone', 'orientation': 'portrait', 'background_color': '#f7efe0', 'theme_color': '#6e1216',
        'categories': ['lifestyle', 'entertainment', 'books'],
        'icons': [{'src': '/icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
                  {'src': '/icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
                  {'src': '/icons/icon-maskable-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'maskable'},
                  {'src': '/icons/icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
        'shortcuts': [{'name': I[l]['tabHoro'], 'url': path(l) + '?source=pwa#horo', 'icons': [{'src': '/icons/icon-192.png', 'sizes': '192x192'}]},
                      {'name': I[l]['tabMatch'], 'url': path(l) + '?source=pwa#match', 'icons': [{'src': '/icons/icon-192.png', 'sizes': '192x192'}]},
                      ] + ([{'name': I[l]['tabPanch'], 'url': path(l) + '?source=pwa', 'icons': [{'src': '/icons/icon-192.png', 'sizes': '192x192'}]}] if l in ('ta', 'te') else []),
    }
    out = 'manifest.webmanifest' if l == 'en' else f'{l}/manifest.webmanifest'
    open(out, 'w').write(json.dumps(m, ensure_ascii=False, indent=2) + '\n')

# ---- nakshatra knowledge pages (27 stars x 6 languages)
import nakshatra  # noqa: E402
# ads on the knowledge pages: website only, never inside the Android app (it sets jothidam.app)
ads_head = (f'<meta name="google-adsense-account" content="{ADS_CLIENT}">\n<script>(function(){{var app=false;try{{app=sessionStorage.getItem("jothidam.app")==="1"||/[?&]source=twa/.test(location.search);}}catch(e){{}}'
            f'if(!app){{var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADS_CLIENT}";document.head.appendChild(s);}}}})();</script>' if ADS_CLIENT else '')
kb_urls = nakshatra.generate(I, ads_head)
print('nakshatra pages', len(kb_urls))

# ---- live panchangam bundle for the city pages (cached by the browser and service worker)
open('assets/panch.js', 'w').write(astro + '\n' + engine + '\n' + open('src/panch_widget.js').read())
import kb  # noqa: E402
_k = kb.generate(I, ads_head)
print('calendar / panchangam / names / rasi pages', len(_k))
kb_urls += _k
import temples  # noqa: E402
_t = temples.generate(I, ads_head)
print('temple / parigaram pages', len(_t))
kb_urls += _t
import tcal  # noqa: E402
_c, CAL_DAYS, CAL_EVS = tcal.generate(I, ads_head)
print('tamil calendar pages', len(_c))
kb_urls += _c
import vastu  # noqa: E402
_v = vastu.generate(I, ads_head, CAL_DAYS)
print('vastu pages', len(_v))
kb_urls += _v
import sky  # noqa: E402
_s = sky.generate(I, ads_head)
print('sky finder pages', len(_s))
kb_urls += _s

# ---- only the jathagam and porutham tools are in every language; every other page is Tamil only.
# The old English / Malayalam / Telugu / Kannada / Hindi pages become permanent redirects to their Tamil page.
def stub(to):
    u = SITE + to
    return (f'<!doctype html>\n<html lang="ta"><head><meta charset="utf-8"><title>சுப ஜாதகம்</title><meta name="robots" content="noindex,follow">'
            f'<link rel="canonical" href="{u}"><meta http-equiv="refresh" content="0;url={to}"><script>location.replace({json.dumps(to)}+location.hash)</script></head>'
            f'<body><p><a href="{to}">{u}</a></p></body></html>\n')


_ta_urls = []
for loc, alts_ in kb_urls:
    if loc.startswith(('/ta/', '/te/')):
        _ta_urls.append(loc)
        continue
    to = dict(alts_).get('ta')
    if to:
        open(loc.lstrip('/') + ('index.html' if loc.endswith('/') else ''), 'w').write(stub(to))
print('Tamil pages', len(_ta_urls), 'redirect stubs', len(kb_urls) - len(_ta_urls))

# ---- sitemap with language alternates
xl = ''.join(f'    <xhtml:link rel="alternate" hreflang="{x}" href="{SITE}{path(x)}"/>\n' for x in LANGS) + f'    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}/"/>\n'
urls = ''.join(f'  <url><loc>{SITE}{path(l)}</loc><changefreq>weekly</changefreq><priority>{"1.0" if l == "en" else "0.9"}</priority>\n{xl}  </url>\n' for l in LANGS)
for loc in _ta_urls:
    urls += f'  <url><loc>{SITE}{loc}</loc><changefreq>monthly</changefreq><priority>{"0.8" if loc.endswith("/") else "0.7"}</priority></url>\n'
for pg, fq, pr in [('guide.html', 'monthly', '0.7'), ('about.html', 'yearly', '0.4'), ('privacy.html', 'yearly', '0.3'), ('terms.html', 'yearly', '0.3')]:
    urls += f'  <url><loc>{SITE}/{pg}</loc><changefreq>{fq}</changefreq><priority>{pr}</priority></url>\n'
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls + '</urlset>\n')
print('manifests, sitemap.xml')
subprocess.run([sys.executable, 'src/pages.py'], check=True)

# ---- service worker: precache the current core and bump the cache version whenever the core changes
sw = open('sw.js').read()
sw = re.sub(r"'/assets/core\.[0-9a-f]+\.js', ", '', sw)
sw = sw.replace("'/assets/site.css', ", f"'/assets/site.css', '{CORE}', ", 1)
sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = 'subajathagam-{hashlib.sha256((core + ''.join(open(f).read() for f in ('assets/site.css', 'assets/kb.css', 'assets/theme.css', 'assets/sj.js', 'assets/divine.js', 'assets/daysheet.js', 'assets/panch.js'))).encode()).hexdigest()[:8]}';", sw, count=1)
open('sw.js', 'w').write(sw)
print('core', CORE, len(core))
