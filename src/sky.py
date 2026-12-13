"""Sky finder (Tamil): point the phone at the sky and see the 27 nakshatras, the grahas, Saptarishi with Arundhati,
Dhruva and Agastya named in Tamil over the camera view. Everything runs in the browser with the bundled
astronomy-engine (assets/panch.js): phone compass + tilt + GPS -> horizon coordinates -> screen.
Stars are J2000 positions of each nakshatra's traditional asterism; the yogatara (junction star) is marked.
Called from src/build.py; returns the URL for the sitemap."""
import json

import kb
from kb import esc

URL = '/ta/nakshatra/sky.html'

# (English name, RA hours J2000, Dec degrees J2000, magnitude) per nakshatra; yoga = index of the yogatara; lines join stars
NAKS = [
    dict(y=0, s=[('Sheratan β Ari', 1.9107, 20.808, 2.6), ('Mesarthim γ Ari', 1.8922, 19.296, 3.9), ('Hamal α Ari', 2.1196, 23.462, 2.0)], l=[(1, 0), (0, 2)]),
    dict(y=2, s=[('35 Ari', 2.7243, 27.707, 4.6), ('39 Ari', 2.7985, 29.247, 4.5), ('41 Ari', 2.8331, 27.261, 3.6)], l=[(0, 1), (1, 2), (2, 0)]),
    dict(y=0, s=[('Alcyone η Tau', 3.7914, 24.105, 2.9), ('Atlas', 3.8194, 24.053, 3.6), ('Electra', 3.7479, 24.113, 3.7), ('Maia', 3.7638, 24.368, 3.9),
                 ('Merope', 3.7721, 23.948, 4.2), ('Taygeta', 3.7535, 24.467, 4.3)], l=[]),
    dict(y=0, s=[('Aldebaran α Tau', 4.5987, 16.509, 0.9), ('θ² Tau', 4.4777, 15.871, 3.4), ('γ Tau', 4.3299, 15.628, 3.7), ('δ Tau', 4.3823, 17.543, 3.8),
                 ('ε Tau', 4.4770, 19.180, 3.5)], l=[(0, 1), (1, 2), (2, 3), (3, 4)]),
    dict(y=0, s=[('Meissa λ Ori', 5.5856, 9.934, 3.4), ('φ¹ Ori', 5.5803, 9.489, 4.4), ('φ² Ori', 5.6151, 9.291, 4.1)], l=[(0, 1), (1, 2), (2, 0)]),
    dict(y=0, s=[('Betelgeuse α Ori', 5.9195, 7.407, 0.5)], l=[]),
    dict(y=0, s=[('Pollux β Gem', 7.7553, 28.026, 1.1), ('Castor α Gem', 7.5767, 31.888, 1.6)], l=[(0, 1)]),
    dict(y=0, s=[('δ Cnc', 8.7447, 18.154, 3.9), ('γ Cnc', 8.7214, 21.469, 4.7), ('θ Cnc', 8.5266, 18.094, 5.3)], l=[(1, 0), (0, 2)]),
    dict(y=4, s=[('δ Hya', 8.6276, 5.704, 4.2), ('σ Hya', 8.6460, 3.341, 4.4), ('η Hya', 8.7204, 3.399, 4.3), ('ρ Hya', 8.8073, 5.838, 4.4),
                 ('ε Hya', 8.7796, 6.419, 3.4), ('ζ Hya', 8.9232, 5.946, 3.1)], l=[(0, 1), (1, 2), (2, 3), (3, 5), (5, 4), (4, 0)]),
    dict(y=0, s=[('Regulus α Leo', 10.1395, 11.967, 1.4), ('η Leo', 10.1222, 16.763, 3.5), ('Algieba γ Leo', 10.3329, 19.841, 2.0), ('ζ Leo', 10.2782, 23.417, 3.4),
                 ('μ Leo', 9.8794, 26.007, 3.9), ('ε Leo', 9.7642, 23.774, 3.0)], l=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5)]),
    dict(y=0, s=[('Zosma δ Leo', 11.2351, 20.524, 2.6), ('Chertan θ Leo', 11.2373, 15.429, 3.3)], l=[(0, 1)]),
    dict(y=0, s=[('Denebola β Leo', 11.8177, 14.572, 2.1), ('93 Leo', 11.7998, 20.219, 4.5)], l=[(0, 1)]),
    dict(y=1, s=[('γ Crv', 12.2634, -17.542, 2.6), ('δ Crv', 12.4977, -16.515, 2.9), ('β Crv', 12.5731, -23.397, 2.7), ('ε Crv', 12.1688, -22.620, 3.0),
                 ('α Crv', 12.1402, -24.729, 4.0)], l=[(0, 1), (1, 2), (2, 3), (3, 0), (3, 4)]),
    dict(y=0, s=[('Spica α Vir', 13.4199, -11.161, 1.0)], l=[]),
    dict(y=0, s=[('Arcturus α Boo', 14.2610, 19.182, 0.0)], l=[]),
    dict(y=0, s=[('Zubenelgenubi α Lib', 14.8480, -16.042, 2.8), ('Zubeneschamali β Lib', 15.2835, -9.383, 2.6), ('γ Lib', 15.5921, -14.789, 3.9),
                 ('ι Lib', 15.2037, -19.792, 4.5)], l=[(0, 1), (1, 2), (2, 3), (3, 0)]),
    dict(y=1, s=[('β Sco', 16.0906, -19.805, 2.6), ('δ Sco', 16.0056, -22.622, 2.3), ('π Sco', 15.9809, -26.114, 2.9)], l=[(0, 1), (1, 2)]),
    dict(y=0, s=[('Antares α Sco', 16.4901, -26.432, 1.0), ('σ Sco', 16.3531, -25.593, 2.9), ('τ Sco', 16.5980, -28.216, 2.8)], l=[(1, 0), (0, 2)]),
    dict(y=7, s=[('ε Sco', 16.8361, -34.293, 2.3), ('μ Sco', 16.8645, -38.048, 3.0), ('ζ Sco', 16.9097, -42.361, 3.6), ('η Sco', 17.2026, -43.239, 3.3),
                 ('θ Sco', 17.6220, -42.998, 1.9), ('ι Sco', 17.7931, -40.127, 3.0), ('κ Sco', 17.7081, -39.030, 2.4), ('Shaula λ Sco', 17.5601, -37.104, 1.6),
                 ('υ Sco', 17.5127, -37.296, 2.7)], l=[(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 7), (7, 8)]),
    dict(y=0, s=[('Kaus Media δ Sgr', 18.3499, -29.828, 2.7), ('Kaus Australis ε Sgr', 18.4029, -34.385, 1.9)], l=[(0, 1)]),
    dict(y=0, s=[('Nunki σ Sgr', 18.9211, -26.297, 2.0), ('Ascella ζ Sgr', 19.0435, -29.880, 2.6)], l=[(0, 1)]),
    dict(y=0, s=[('Altair α Aql', 19.8464, 8.868, 0.8), ('Tarazed γ Aql', 19.7710, 10.613, 2.7), ('Alshain β Aql', 19.9219, 6.407, 3.7)], l=[(1, 0), (0, 2)]),
    dict(y=0, s=[('Rotanev β Del', 20.6258, 14.595, 3.6), ('Sualocin α Del', 20.6606, 15.912, 3.8), ('γ Del', 20.7776, 16.124, 4.3), ('δ Del', 20.7243, 15.075, 4.4)],
         l=[(0, 1), (1, 2), (2, 3), (3, 0)]),
    dict(y=0, s=[('λ Aqr', 22.8769, -7.580, 3.7)], l=[]),
    dict(y=0, s=[('Markab α Peg', 23.0794, 15.205, 2.5), ('Scheat β Peg', 23.0629, 28.083, 2.4)], l=[(0, 1)]),
    dict(y=0, s=[('Algenib γ Peg', 0.2206, 15.184, 2.8), ('Alpheratz α And', 0.1398, 29.091, 2.1)], l=[(0, 1)]),
    dict(y=0, s=[('ζ Psc', 1.2289, 7.576, 5.2)], l=[]),
]

# other stars that matter in Tamil tradition: (key, Tamil name, English name, RA h, Dec °, mag, note)
EXTRA = [
    ('kratu', 'க்ரது', 'Dubhe α UMa', 11.0621, 61.751, 1.8), ('pulaha', 'புலஹர்', 'Merak β UMa', 11.0307, 56.383, 2.4),
    ('pulastya', 'புலஸ்தியர்', 'Phecda γ UMa', 11.8972, 53.695, 2.4), ('atri', 'அத்ரி', 'Megrez δ UMa', 12.2571, 57.033, 3.3),
    ('angiras', 'அங்கிரஸ்', 'Alioth ε UMa', 12.9005, 55.960, 1.8), ('vasishta', 'வசிஷ்டர்', 'Mizar ζ UMa', 13.3987, 54.925, 2.2),
    ('marichi', 'மரீசி', 'Alkaid η UMa', 13.7923, 49.313, 1.9), ('arundhati', 'அருந்ததி', 'Alcor 80 UMa', 13.4204, 54.988, 4.0),
    ('dhruva', 'துருவ நட்சத்திரம்', 'Polaris α UMi', 2.5303, 89.264, 2.0), ('abhijit', 'அபிஜித்', 'Vega α Lyr', 18.6156, 38.784, 0.0),
    ('agastya', 'அகத்தியர்', 'Canopus α Car', 6.3992, -52.696, -0.7), ('sirius', 'சிரியஸ் (மிருகவியாதன்)', 'Sirius α CMa', 6.7525, -16.716, -1.5),
]
SAPTA_LINES = [('kratu', 'pulaha'), ('pulaha', 'pulastya'), ('pulastya', 'atri'), ('atri', 'kratu'), ('atri', 'angiras'), ('angiras', 'vasishta'), ('vasishta', 'marichi')]

CSS = '''<style>
.skyhero{background:linear-gradient(160deg,#0b1430,#1d2b5c 60%,#3b2a5e);color:#f4ead2;border-radius:18px;padding:18px 16px;margin:10px 0 16px;box-shadow:0 6px 20px rgba(0,0,0,.18)}
.skyhero h1{color:#ffe7a8;margin:0 0 6px}.skyhero p{margin:6px 0;color:#e8e1cf}
.skyhero label{display:block;font-size:14px;margin:12px 0 4px;color:#ffe7a8}
.skyhero select{width:100%;font-size:16px;padding:9px;border-radius:10px;border:1px solid #c9a94f;background:#fffaf0;color:#2a1a0a}
.skyhero .btn.big{margin-top:12px;font-size:17px}
#skyNow{font-size:14.5px;line-height:1.6}
.skytab td small{display:block;opacity:.75;font-size:12px}
.skytab .up{color:#1d7a3a;font-weight:700}.skytab .dn{opacity:.7}
#skyOv{position:fixed;inset:0;z-index:10000;background:#05070f;display:none;touch-action:none;-webkit-user-select:none;user-select:none}
#skyOv.on{display:block}
#skyOv video,#skyOv canvas{position:absolute;inset:0;width:100%;height:100%}
#skyOv video{object-fit:cover;opacity:.75}
.skybar{position:absolute;left:0;right:0;top:0;display:flex;gap:8px;align-items:center;padding:calc(env(safe-area-inset-top) + 8px) 10px 8px;background:linear-gradient(180deg,rgba(0,0,0,.65),rgba(0,0,0,0))}
.skybar button{font-size:18px;min-width:44px;height:44px;border-radius:22px;border:1px solid rgba(255,231,168,.5);background:rgba(10,14,30,.7);color:#ffe7a8}
.skybar .dir{flex:1;text-align:center;color:#ffe7a8;font-size:14px;line-height:1.3;text-shadow:0 1px 2px #000}
.skyinfo{position:absolute;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom) + 10px);background:rgba(10,14,30,.82);color:#f4ead2;border:1px solid rgba(255,231,168,.35);border-radius:14px;padding:10px 12px;font-size:14.5px;line-height:1.5;min-height:22px}
.skyinfo b{color:#ffe7a8}.skyinfo small{display:block;opacity:.8;font-size:12.5px}
.skyhint{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 62px);text-align:center;color:#ffe7a8;font-size:13px;text-shadow:0 1px 2px #000;pointer-events:none}
</style>'''


def generate(I, ads):
    L = I['ta']
    names = L['naks']
    pl = L['pl']
    data = dict(
        naks=[dict(n=names[k], s=[[a, b, c, d] for a, b, c, d in x['s']], y=x['y'], l=x['l']) for k, x in enumerate(NAKS)],
        extra=[dict(k=a, n=b, e=c, ra=d, dec=e, m=f) for a, b, c, d, e, f in EXTRA],
        sapta=SAPTA_LINES,
        pl={k: pl[k] for k in ('Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu')},
    )
    opts = ''.join(f'<option value="n{k}">{esc(n)}</option>' for k, n in enumerate(names))
    opts_pl = ''.join(f'<option value="p{k}">{esc(pl[k])}</option>' for k in ('Moon', 'Jupiter', 'Venus', 'Saturn', 'Mars', 'Mercury'))
    rows = ''.join(f'<tr><td><b>{esc(names[k])}</b></td><td>{esc(x["s"][x["y"]][0])}<small>{len(x["s"])} நட்சத்திரக் கூட்டம்</small></td>'
                   f'<td id="sv{k}">…</td></tr>' for k, x in enumerate(NAKS))
    body = CSS + f'''<section class="skyhero">
<h1>🔭 வானில் நட்சத்திரம் பாருங்கள்</h1>
<p>போனை வானை நோக்கிப் பிடியுங்கள் — 27 நட்சத்திரங்கள், நவகிரகங்கள், சப்தரிஷி மண்டலம், அருந்ததி, துருவ நட்சத்திரம் எங்கே இருக்கின்றன என்று தமிழில் காட்டும்.</p>
<label for="skyT">எதைத் தேட வேண்டும்? (உங்கள் ஜன்ம நட்சத்திரத்தைத் தேர்ந்தெடுக்கலாம்)</label>
<select id="skyT"><option value="">— எதுவும் இல்லை, வானைச் சுற்றிப் பார்க்கிறேன் —</option>
<optgroup label="27 நட்சத்திரங்கள்">{opts}</optgroup>
<optgroup label="கிரகங்கள்">{opts_pl}</optgroup>
<optgroup label="மற்றவை"><option value="xarundhati">அருந்ததி (சப்தரிஷி மண்டலம்)</option><option value="xdhruva">துருவ நட்சத்திரம்</option><option value="xagastya">அகத்தியர் நட்சத்திரம்</option><option value="xabhijit">அபிஜித்</option></optgroup>
</select>
<button type="button" class="btn big" id="skyGo">🔭 வானைப் பாருங்கள்</button>
<p id="skyNow">இப்போதைய வானத்தைக் கணக்கிடுகிறது…</p>
</section>
<h2>எப்படிப் பயன்படுத்துவது</h2>
<ul>
<li>திறந்த வெளியில், மொட்டை மாடியில் நின்று பாருங்கள். கேமராவும் திசைகாட்டியும் (compass) பயன்படுத்த அனுமதி கேட்கும் — "Allow" தொடுங்கள்.</li>
<li>முதலில் போனை ஆங்கில "8" வடிவில் இரண்டு மூன்று முறை அசைத்தால் திசைகாட்டி சரியாகும்.</li>
<li>பெயர் சற்றுத் தள்ளி தெரிந்தால், திரையை விரலால் இடம்-வலமாக இழுத்துச் சரிசெய்யலாம். இரண்டு விரலால் பெரிதாக்கலாம்.</li>
<li>பகலிலும் நட்சத்திரங்கள் எங்கே உள்ளன என்று காட்டும்; ஆனால் கண்ணுக்குத் தெரிவது இரவில்தான். ⚠️ சூரியனை நேரடியாகவோ கேமரா வழியாகவோ பார்க்க வேண்டாம் — கண்ணுக்குக் கேடு.</li>
<li>மொபைல் இல்லாமல் கணினியிலும் திறக்கலாம்: விரலால் / மவுஸால் வானைச் சுற்றிப் பார்க்கலாம்.</li>
</ul>
<h2>27 நட்சத்திரங்கள் — இப்போது வானில்</h2>
<p class="note">ஒவ்வொரு நட்சத்திரமும் வானில் ஒரு சிறு நட்சத்திரக் கூட்டம். அதில் முதன்மையானது "யோகதாரை". உங்கள் ஊரில் இப்போது அது அடிவானத்துக்கு மேலே உள்ளதா என்று கீழே காணலாம்.</p>
<div class="tw"><table class="skytab"><tr><th>நட்சத்திரம்</th><th>வானில் யோகதாரை</th><th>இப்போது</th></tr>{rows}</table></div>
<h2>அருந்ததி பார்த்தல்</h2>
<p>திருமணத்தன்று மணமக்களுக்கு அருந்ததி நட்சத்திரத்தைக் காட்டுவது தமிழ் மரபு. வடக்கு வானில் தெரியும் சப்தரிஷி மண்டலத்தின் (ஏழு முனிவர்கள்) கைப்பிடிப் பகுதியில் உள்ள வசிஷ்டர் நட்சத்திரத்தின் அருகே மங்கலாகத் தெரியும் சிறு நட்சத்திரமே அருந்ததி — வசிஷ்டரை விட்டுப் பிரியாத கற்பின் அடையாளம். தமிழ்நாட்டில் சப்தரிஷி மண்டலம் பெரும்பாலும் பிப்ரவரி முதல் ஜூன் வரை இரவில் வடக்கு வானில் நன்றாகத் தெரியும்; மேலே "அருந்ததி" என்று தேர்ந்தெடுத்தால் இப்போது எங்கே உள்ளது என்று காட்டும்.</p>
<h2>நட்சத்திரப் பிரிவும் நட்சத்திரக் கூட்டமும்</h2>
<p>ஜாதகத்தில் "நட்சத்திரம்" என்பது சந்திரன் செல்லும் பாதையை (ராசி மண்டலத்தை) 27 சம பாகங்களாக — ஒவ்வொன்றும் 13°20′ — பிரித்ததில் ஒரு பாகம். வானில் உள்ள நட்சத்திரக் கூட்டங்கள் அந்தப் பாகங்களுக்கு அடையாளம். அதனால் திரையில் சந்திரன் செல்லும் பாதை (மஞ்சள் புள்ளிக்கோடு) மீது ஒவ்வொரு பாகத்தின் பெயரும் தனியாகக் காட்டப்படும். நிலைகள் லாஹிரி அயனாம்சத்தில், இந்தத் தளத்தின் ஜாதகக் கணக்கு பயன்படுத்தும் அதே astronomy-engine கொண்டு கணக்கிடப்படுகின்றன.</p>
<p><a class="btn big" href="/ta/#horo">உங்கள் ஜாதகம் — ஜன்ம நட்சத்திரம் அறிய →</a></p>
<!--AD-->
<div id="skyOv" aria-hidden="true">
<video id="skyVid" playsinline muted autoplay></video>
<canvas id="skyCv"></canvas>
<div class="skybar"><button type="button" id="skyX" aria-label="மூடு">✕</button><div class="dir" id="skyDir"></div><button type="button" id="skyCam" aria-label="கேமரா">📷</button><button type="button" id="skyFix" aria-label="திசை திருத்தம் நீக்கு">↺</button></div>
<div class="skyhint" id="skyHint"></div>
<div class="skyinfo" id="skyInfo">நடுவில் உள்ள வட்டத்தை ஒரு நட்சத்திரத்தின் மேல் வையுங்கள்.</div>
</div>
<script src="/assets/panch.js" defer></script>
<script>window.addEventListener('DOMContentLoaded',function(){{
var D={json.dumps(data, ensure_ascii=False)};
''' + JS + '''
});</script>'''
    crumbs = [('முகப்பு', '/ta/'), ('27 நட்சத்திரங்கள்', '/ta/nakshatra/'), ('வானில் பாருங்கள்', None)]
    return [kb.page('ta', 'வானில் நட்சத்திரம் பாருங்கள் — போனை வானை நோக்கிக் காட்டினால் தமிழில் பெயர் | சுப ஜாதகம்',
                    'போனை வானை நோக்கிப் பிடியுங்கள்: 27 நட்சத்திரங்கள், நவகிரகங்கள், சப்தரிஷி மண்டலம், அருந்ததி, துருவ நட்சத்திரம் — தமிழில் பெயருடன் உடனே. உங்கள் ஜன்ம நட்சத்திரம் இப்போது வானில் எங்கே?',
                    URL, [('ta', URL)], body, crumbs, ads)]


# the browser side. Frames: ENU = (east, north, up). A body's horizon position (alt, az) becomes an ENU unit vector;
# the camera is three ENU vectors (right, up, forward) from the phone's orientation (or from dragging, without sensors).
JS = r'''
var A=window.Astronomy,J=window.Jothidam;if(!A||!J)return;
var RAD=Math.PI/180,$=function(i){return document.getElementById(i);};
var DIR8=['வடக்கு','வடகிழக்கு','கிழக்கு','தென்கிழக்கு','தெற்கு','தென்மேற்கு','மேற்கு','வடமேற்கு'];
function dir8(az){return DIR8[Math.round(((az%360)+360)%360/45)%8];}
function hm(d){return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
var obs={lat:13.0827,lon:80.2707,name:'சென்னை',gps:false};
try{var pp=JSON.parse(localStorage.getItem('sj.panchPlace')||'null');if(pp&&isFinite(pp.lat)&&isFinite(pp.lon)){obs.lat=+pp.lat;obs.lon=+pp.lon;obs.name=pp.label||pp.name||obs.name;}}catch(e){}
// ---- catalogue: every point with its J2000 vector
var P=[];// {n:label, e:english, ra, dec, m, k:'n3'|'x..', y:true if yogatara or named star}
D.naks.forEach(function(x,k){x.idx=[];x.s.forEach(function(s,i){x.idx.push(P.length);P.push({n:i===x.y?x.n:'',e:s[0],ra:s[1],dec:s[2],m:s[3],k:'n'+k,y:i===x.y,g:k});});});
var XI={};D.extra.forEach(function(x){XI[x.k]=P.length;P.push({n:x.n,e:x.e,ra:x.ra,dec:x.dec,m:x.m,k:'x'+x.k,y:true,g:-1});});
P.forEach(function(p){p.v=A.VectorFromSphere(new A.Spherical(p.dec,p.ra*15,1),A.MakeTime(new Date()));});
var PL=['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn'],PCOL={Sun:'#ffcf3f',Moon:'#f2f0e6',Mercury:'#c9c3b5',Venus:'#fff6d8',Mars:'#ff7a4f',Jupiter:'#f3d9a6',Saturn:'#e8cf8a',Rahu:'#9aa3c7',Ketu:'#9aa3c7'};
function enu(h){var ca=Math.cos(h.lat*RAD);return [ca*Math.sin(h.lon*RAD),ca*Math.cos(h.lon*RAD),Math.sin(h.lat*RAD)];}
function hor(rot,v){var h=A.HorizonFromVector(A.RotateVector(rot,v),'normal');return {alt:h.lat,az:h.lon};}
// ---- sky state for a moment
var S=null;
function compute(date){
  var t=A.MakeTime(date),o=new A.Observer(obs.lat,obs.lon,0),rot=A.Rotation_EQJ_HOR(t,o),out={t:date,stars:[],pl:[],ecl:[],zones:[]};
  P.forEach(function(p){var h=hor(rot,p.v);out.stars.push({alt:h.alt,az:h.az,u:enu({lat:h.alt,lon:h.az})});});
  var ay=J.ayanamsa(date),dpsi=A.e_tilt(t).dpsi/3600;
  PL.forEach(function(b){var e=A.Equator(b,t,o,false,true),v=A.VectorFromSphere(new A.Spherical(e.dec,e.ra*15,1),t),h=hor(rot,v);out.pl.push({b:b,n:D.pl[b],alt:h.alt,az:h.az,u:enu({lat:h.alt,lon:h.az})});});
  // ecliptic of date -> horizon
  var r2=A.CombineRotation(A.Rotation_ECT_EQD(t),A.Rotation_EQD_HOR(t,o));
  function eclH(lonTrue){var v=A.VectorFromSphere(new A.Spherical(0,lonTrue,1),t);var h=A.HorizonFromVector(A.RotateVector(r2,v),'normal');return {alt:h.lat,az:h.lon,u:enu({lat:h.lat,lon:h.lon})};}
  for(var g=0;g<360;g+=3)out.ecl.push(eclH(g));
  for(var k=0;k<27;k++){out.zones.push({k:k,a:eclH(k*40/3+ay+dpsi),m:eclH((k+.5)*40/3+ay+dpsi)});}
  // Rahu / Ketu: mean node (tropical of date)
  var T=(date.getTime()/864e5+2440587.5-2451545)/36525,nd=((125.04452-1934.136261*T)%360+360)%360;
  [['Rahu',nd],['Ketu',(nd+180)%360]].forEach(function(x){var h=eclH(x[1]+dpsi);out.pl.push({b:x[0],n:D.pl[x[0]],alt:h.alt,az:h.az,u:h.u,shadow:true});});
  // Moon's nakshatra
  var ml=((A.EclipticGeoMoon(t).lon-dpsi-ay)%360+360)%360;out.moonNak=Math.floor(ml/(40/3));
  out.sunAlt=out.pl[0].alt;
  return out;
}
function find(st,key){
  if(!key)return null;
  if(key[0]==='n'){var k=+key.slice(1),x=D.naks[k],i=x.idx[x.y];return {n:x.n,i:i,alt:st.stars[i].alt,az:st.stars[i].az,u:st.stars[i].u};}
  if(key[0]==='p'){var b=key.slice(1);for(var j=0;j<st.pl.length;j++)if(st.pl[j].b===b)return st.pl[j];}
  if(key[0]==='x'){var q=XI[key.slice(1)];return {n:P[q].n,i:q,alt:st.stars[q].alt,az:st.stars[q].az,u:st.stars[q].u};}
  return null;
}
function riseText(key){// next time above 3° within 24 h, 10-minute steps
  var now=Date.now();for(var m=10;m<=1440;m+=10){var d=new Date(now+m*6e4),st=computeLite(d,key);if(st>3)return 'சுமார் '+hm(d)+' மணிக்கு உதிக்கும்';}return 'இன்று உங்கள் ஊரில் உதிக்காது';
}
function computeLite(d,key){var t=A.MakeTime(d),o=new A.Observer(obs.lat,obs.lon,0);
  if(key[0]==='p'){var e=A.Equator(key.slice(1),t,o,false,true);return A.HorizonFromVector(A.RotateVector(A.Rotation_EQJ_HOR(t,o),A.VectorFromSphere(new A.Spherical(e.dec,e.ra*15,1),t)),'normal').lat;}
  var i=key[0]==='n'?D.naks[+key.slice(1)].idx[D.naks[+key.slice(1)].y]:XI[key.slice(1)];return hor(A.Rotation_EQJ_HOR(t,o),P[i].v).alt;}
function status(o){if(!o)return '';var day=S.sunAlt>-6;
  if(o.alt>3)return '<span class="up">வானில் உள்ளது</span> · '+dir8(o.az)+', '+Math.round(o.alt)+'° உயரத்தில்'+(day&&o.b!=='Sun'&&o.b!=='Moon'?'<small>இப்போது பகல் — இருட்டிய பின் கண்ணுக்குத் தெரியும்</small>':'');
  return '<span class="dn">அடிவானத்துக்குக் கீழே</span>';}
// ---- the page: summary + table
function refreshPage(){
  S=compute(new Date());
  var up=D.naks.filter(function(x,k){return S.stars[x.idx[x.y]].alt>3;}).map(function(x){return x.n;});
  var mo=S.pl[1];
  $('skyNow').innerHTML='📍 '+obs.name+' · '+hm(S.t)+'<br>🌙 சந்திரன் இப்போது <b>'+D.naks[S.moonNak].n+'</b> நட்சத்திரத்தில் — '+(mo.alt>0?dir8(mo.az)+' வானில் '+Math.round(mo.alt)+'° உயரத்தில்':'அடிவானத்துக்குக் கீழே')+
    '<br>✨ இப்போது அடிவானத்துக்கு மேலே: '+(up.length?up.join(', '):'—')+(S.sunAlt>-6?'<br><small>(இப்போது பகல் / அந்தி — நட்சத்திரங்கள் இருட்டிய பின் தெரியும்)</small>':'');
  D.naks.forEach(function(x,k){var c=$('sv'+k);if(!c)return;var o=find(S,'n'+k);c.innerHTML=o.alt>3?status(o):'<span class="dn">அடிவானத்துக்குக் கீழே</span><small>'+riseText('n'+k)+'</small>';});
}
var qs=new URLSearchParams(location.search),q=qs.get('n');if(q!=null&&/^\d+$/.test(q)&&+q<27)$('skyT').value='n'+q;
try{refreshPage();}catch(e){$('skyNow').textContent='';}
if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(p){obs.lat=p.coords.latitude;obs.lon=p.coords.longitude;obs.name='உங்கள் இடம்';obs.gps=true;try{refreshPage();}catch(e){}},function(){},{timeout:10000,maximumAge:600000});
// ---- the viewer
var ov=$('skyOv'),cv=$('skyCv'),cx=cv.getContext('2d'),vid=$('skyVid'),stream=null,camOn=true,running=false,raf=0,lastCalc=0,wake=null;
var mode='drag',cam={r:[1,0,0],u:[0,0,1],f:[0,1,0]},sm=null,yaw=180,pitch=40,fov=62,azOff=0,iosC=null,haveAbs=false,target='';
function norm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function rotZ(v,d){var c=Math.cos(d*RAD),s=Math.sin(d*RAD);return [c*v[0]+s*v[1],-s*v[0]+c*v[1],v[2]];}// turn a direction clockwise (east-ward) by d degrees
function camFromYawPitch(){var f=enu({lat:pitch,lon:yaw}),r=[Math.cos(yaw*RAD),-Math.sin(yaw*RAD),0];cam={r:r,u:cross(r,f),f:f};}
function onOri(e){
  if(e.alpha==null||e.beta==null)return;
  var al=e.alpha,abs=e.type==='deviceorientationabsolute'||e.absolute===true;
  if(e.webkitCompassHeading!=null&&!abs){var c=360-e.webkitCompassHeading-al;if(e.webkitCompassAccuracy==null||e.webkitCompassAccuracy>=0){
      if(iosC==null)iosC=c;else{var dd=((c-iosC+540)%360)-180;iosC+=dd*0.05;}}al+=iosC||0;}
  else if(!abs){if(haveAbs)return;}
  if(abs)haveAbs=true;
  var a=al*RAD,b=e.beta*RAD,g=e.gamma*RAD,cA=Math.cos(a),sA=Math.sin(a),cB=Math.cos(b),sB=Math.sin(b),cG=Math.cos(g),sG=Math.sin(g);
  var X=[cA*cG-sA*sB*sG,cG*sA+cA*sB*sG,-cB*sG],Y=[-cB*sA,cA*cB,sB],Z=[cG*sA*sB+cA*sG,sA*sG-cA*cG*sB,cB*cG];
  var th=((screen.orientation&&screen.orientation.angle)||window.orientation||0)*RAD,ct=Math.cos(th),st=Math.sin(th);
  var r=[ct*X[0]-st*Y[0],ct*X[1]-st*Y[1],ct*X[2]-st*Y[2]],u=[st*X[0]+ct*Y[0],st*X[1]+ct*Y[1],st*X[2]+ct*Y[2]],f=[-Z[0],-Z[1],-Z[2]];
  if(!sm)sm={u:u,f:f};else{var k=0.3;for(var i=0;i<3;i++){sm.u[i]+=(u[i]-sm.u[i])*k;sm.f[i]+=(f[i]-sm.f[i])*k;}}
  if(mode!=='sensor'){mode='sensor';$('skyHint').textContent='பெயர் தள்ளி இருந்தால் விரலால் இடம்-வலம் இழுத்துச் சரிசெய்யுங்கள்';setTimeout(function(){$('skyHint').textContent='';},6000);}
}
function currentCam(){if(mode!=='sensor'||!sm)return cam;var f=norm(sm.f),r=norm(cross(f,sm.u)),u=cross(r,f);
  return {r:rotZ(r,-azOff),u:rotZ(u,-azOff),f:rotZ(f,-azOff)};}
var W=0,H=0,dpr=1;
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);}
function proj(c,v,F){var z=dot(v,c.f);if(z<=0.02)return null;return [W/2+F*dot(v,c.r)/z,H/2-F*dot(v,c.u)/z,z];}
function label(t,x,y,col,size,bold){cx.font=(bold?'700 ':'')+size+'px "Noto Sans Tamil","Latha",sans-serif';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.75)';cx.strokeText(t,x,y);cx.fillStyle=col;cx.fillText(t,x,y);}
function draw(){
  if(!running)return;raf=requestAnimationFrame(draw);
  var now=Date.now();if(now-lastCalc>20000){S=compute(new Date());lastCalc=now;}
  var c=currentCam(),F=(H/2)/Math.tan(fov/2*RAD),tsec=now/1000;
  cx.clearRect(0,0,W,H);
  if(!camOn){var gr=cx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#030614');gr.addColorStop(1,'#101a3a');cx.fillStyle=gr;cx.fillRect(0,0,W,H);}
  // horizon + directions
  cx.strokeStyle='rgba(120,200,140,.7)';cx.lineWidth=1.5;cx.beginPath();var pen=false;
  for(var az=0;az<=360;az+=2){var p=proj(c,enu({lat:0,lon:az}),F);if(p){pen?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]);pen=true;}else pen=false;}cx.stroke();
  for(var i=0;i<8;i++){var p=proj(c,enu({lat:0,lon:i*45}),F);if(p){cx.textAlign='center';label(DIR8[i],p[0],p[1]+18,'#9fe0b0',i%2?12:15,!(i%2));}}
  var zen=proj(c,[0,0,1],F);if(zen){cx.textAlign='center';label('உச்சி',zen[0],zen[1],'rgba(255,255,255,.5)',11);}
  // ecliptic + nakshatra zones
  cx.setLineDash([4,6]);cx.strokeStyle='rgba(233,196,106,.55)';cx.lineWidth=1.2;cx.beginPath();pen=false;
  S.ecl.concat([S.ecl[0]]).forEach(function(e){var p=proj(c,e.u,F);if(p){pen?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]);pen=true;}else pen=false;});cx.stroke();cx.setLineDash([]);
  S.zones.forEach(function(z){var p=proj(c,z.a.u,F);if(p){cx.strokeStyle='rgba(233,196,106,.5)';cx.beginPath();cx.moveTo(p[0],p[1]-6);cx.lineTo(p[0],p[1]+6);cx.stroke();}
    var m=proj(c,z.m.u,F);if(m){cx.textAlign='center';label(D.naks[z.k].n+' பிரிவு',m[0],m[1]-8,'rgba(233,196,106,.6)',10.5);}});
  // asterism lines
  cx.lineWidth=1.2;
  D.naks.forEach(function(x,k){var on=target==='n'+k;cx.strokeStyle=on?'rgba(255,215,120,.95)':'rgba(255,215,120,.45)';x.l.forEach(function(l){var a=proj(c,S.stars[x.idx[l[0]]].u,F),b=proj(c,S.stars[x.idx[l[1]]].u,F);if(a&&b){cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();}});});
  cx.strokeStyle='rgba(170,200,255,.5)';D.sapta.forEach(function(l){var a=proj(c,S.stars[XI[l[0]]].u,F),b=proj(c,S.stars[XI[l[1]]].u,F);if(a&&b){cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke();}});
  // stars
  var best=null,bd=1e9,zoom=62/fov;
  P.forEach(function(p,i){var s=S.stars[i],q=proj(c,s.u,F);if(!q)return;var below=s.alt<0;
    var r=Math.max(1.3,(4.6-p.m*0.85))*Math.sqrt(zoom);cx.globalAlpha=below?.35:1;cx.fillStyle=p.g>=0?'#fff8e7':'#dfe8ff';cx.beginPath();cx.arc(q[0],q[1],r,0,7);cx.fill();
    if(p.y&&p.g>=0){cx.strokeStyle='rgba(255,207,90,.9)';cx.lineWidth=1;cx.beginPath();cx.arc(q[0],q[1],r+3,0,7);cx.stroke();}
    if(p.n){cx.textAlign='left';label(p.n,q[0]+r+5,q[1]+4,p.g>=0?'#ffd27a':'#bcd0ff',p.g>=0?14:12.5,p.g>=0);}
    cx.globalAlpha=1;var d=Math.hypot(q[0]-W/2,q[1]-H/2);if(d<bd){bd=d;best={kind:'s',i:i,alt:s.alt,az:s.az};}});
  // planets
  S.pl.forEach(function(p){var q=proj(c,p.u,F);if(!q)return;var r=p.b==='Sun'||p.b==='Moon'?9:5;cx.globalAlpha=p.alt<0?.4:1;
    if(p.shadow){cx.strokeStyle=PCOL[p.b];cx.lineWidth=1.5;cx.beginPath();cx.arc(q[0],q[1],5,0,7);cx.stroke();}else{cx.fillStyle=PCOL[p.b];cx.beginPath();cx.arc(q[0],q[1],r,0,7);cx.fill();}
    cx.textAlign='left';label(p.n+(p.shadow?' (சாயா கிரகம்)':''),q[0]+r+5,q[1]+4,PCOL[p.b],13.5,true);cx.globalAlpha=1;
    var d=Math.hypot(q[0]-W/2,q[1]-H/2);if(d<bd+6){bd=d;best={kind:'p',p:p,alt:p.alt,az:p.az};}});
  // target: ring or edge arrow
  var tg=find(S,target);
  if(tg){var q=proj(c,tg.u,F),inside=q&&q[0]>20&&q[0]<W-20&&q[1]>70&&q[1]<H-80;
    if(inside){var rr=18+4*Math.sin(tsec*4);cx.strokeStyle='#ff5a5a';cx.lineWidth=2.5;cx.beginPath();cx.arc(q[0],q[1],rr,0,7);cx.stroke();}
    else{var vx=dot(tg.u,c.r),vy=-dot(tg.u,c.u);if(Math.hypot(vx,vy)<1e-3){vx=0;vy=1;}var ang=Math.atan2(vy,vx),ex=W/2+Math.cos(ang)*Math.min(W,H)*0.36,ey=H/2+Math.sin(ang)*Math.min(W,H)*0.36;
      cx.save();cx.translate(ex,ey);cx.rotate(ang);cx.fillStyle='#ff5a5a';cx.beginPath();cx.moveTo(22,0);cx.lineTo(-10,-13);cx.lineTo(-4,0);cx.lineTo(-10,13);cx.closePath();cx.fill();cx.restore();
      cx.textAlign='center';label(tg.n+' இந்தப் பக்கம்',ex,ey+(Math.sin(ang)>0?-22:30),'#ffb3a8',13,true);}}
  // crosshair
  cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=1.2;cx.beginPath();cx.arc(W/2,H/2,22,0,7);cx.stroke();
  // heading readout
  var fz=c.f,head=(Math.atan2(fz[0],fz[1])/RAD+360)%360,alt=Math.asin(Math.max(-1,Math.min(1,fz[2])))/RAD;
  $('skyDir').textContent=dir8(head)+' '+Math.round(head)+'° · உயரம் '+Math.round(alt)+'°'+(azOff?' · திருத்தம் '+(azOff>0?'+':'')+Math.round(azOff)+'°':'');
  // info for what's in the centre
  var info='';if(best&&bd<60){if(best.kind==='p'){var pp=best.p;info='<b>'+pp.n+'</b>'+(pp.shadow?' — சாயா கிரகம்; வானில் கண்ணுக்குத் தெரியாது, கணக்கிட்ட புள்ளி மட்டும்':pp.b==='Moon'?' — இப்போது '+D.naks[S.moonNak].n+' நட்சத்திரத்தில்':'')+'<small>'+dir8(best.az)+' · '+Math.round(best.alt)+'° உயரம்'+(pp.b==='Sun'?' · ⚠️ சூரியனை நேரடியாகப் பார்க்க வேண்டாம்':'')+'</small>';}
    else{var p=P[best.i];var g=p.g>=0?(p.y?'யோகதாரை (முதன்மை நட்சத்திரம்)':'நட்சத்திரக் கூட்டத்தில் ஒன்று'):p.k==='xarundhati'?'வசிஷ்டரின் அருகே மங்கலாக — திருமணத்தில் காட்டும் அருந்ததி':p.k==='xdhruva'?'எப்போதும் வடக்கில் நிலையாக இருக்கும் நட்சத்திரம்':['xkratu','xpulaha','xpulastya','xatri','xangiras','xvasishta','xmarichi'].indexOf(p.k)>=0?'சப்தரிஷி மண்டலம்':'';
      info='<b>'+(p.g>=0?D.naks[p.g].n:p.n)+'</b>'+(g?' — '+g:'')+'<small>'+p.e+' · '+dir8(best.az)+' · '+Math.round(best.alt)+'° உயரம்'+(best.alt<0?' · அடிவானத்துக்குக் கீழே':'')+'</small>';}}
  else if(tg)info='தேடுவது: <b>'+tg.n+'</b> — '+(tg.alt>0?dir8(tg.az)+', '+Math.round(tg.alt)+'° உயரத்தில்':'இப்போது அடிவானத்துக்குக் கீழே')+'<small>சிவப்பு அம்புக்குறி காட்டும் பக்கம் போனைத் திருப்புங்கள்</small>';
  else info='நடுவில் உள்ள வட்டத்தை ஒரு நட்சத்திரத்தின் மேல் வையுங்கள்.';
  var box=$('skyInfo');if(box._h!==info){box.innerHTML=info;box._h=info;}
}
function startCam(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){camOn=false;return;}
  navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false}).then(function(s){stream=s;vid.srcObject=s;vid.style.display='';camOn=true;}).catch(function(){camOn=false;vid.style.display='none';});}
function stopCam(){if(stream){stream.getTracks().forEach(function(t){t.stop();});stream=null;}vid.srcObject=null;vid.style.display='none';camOn=false;}
function open(){
  target=$('skyT').value;ov.classList.add('on');ov.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';resize();
  S=compute(new Date());lastCalc=Date.now();sm=null;mode='drag';
  var tg=find(S,target),mo=S.pl[1];if(tg&&tg.alt>-10){yaw=tg.az;pitch=Math.max(5,tg.alt);}else if(mo.alt>5){yaw=mo.az;pitch=mo.alt;}else{yaw=180;pitch=45;}camFromYawPitch();
  try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')window.addEventListener('deviceorientation',onOri);}).catch(function(){});}
    else{window.addEventListener('deviceorientationabsolute',onOri);window.addEventListener('deviceorientation',onOri);}}catch(e){}
  startCam();try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(function(w){wake=w;}).catch(function(){});}catch(e){}
  try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:'used-sky-ta',event:true});}catch(e){}
  running=true;draw();
}
function close(){running=false;cancelAnimationFrame(raf);stopCam();ov.classList.remove('on');ov.setAttribute('aria-hidden','true');document.body.style.overflow='';
  window.removeEventListener('deviceorientationabsolute',onOri);window.removeEventListener('deviceorientation',onOri);if(wake){try{wake.release();}catch(e){}wake=null;}}
$('skyGo').addEventListener('click',open);$('skyX').addEventListener('click',close);
$('skyCam').addEventListener('click',function(){camOn?stopCam():startCam();});
$('skyFix').addEventListener('click',function(){azOff=0;iosC=null;});
window.addEventListener('resize',function(){if(running)resize();});
// drag: pans the view without sensors; with sensors it corrects the compass. Two fingers zoom.
var pts={},pd=null,pinch=null;
cv.addEventListener('pointerdown',function(e){pts[e.pointerId]=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);var k=Object.keys(pts);if(k.length===2){var a=pts[k[0]],b=pts[k[1]];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),f:fov};}});
cv.addEventListener('pointermove',function(e){var o=pts[e.pointerId];if(!o)return;var k=Object.keys(pts);
  if(k.length===2&&pinch){pts[e.pointerId]=[e.clientX,e.clientY];var a=pts[k[0]],b=pts[k[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);fov=Math.max(20,Math.min(110,pinch.f*pinch.d/Math.max(d,1)));return;}
  var dx=e.clientX-o[0],dy=e.clientY-o[1];pts[e.pointerId]=[e.clientX,e.clientY];var degPx=fov/H;
  if(mode==='sensor'){azOff+=dx*degPx;}else{yaw=(yaw-dx*degPx+360)%360;pitch=Math.max(-30,Math.min(90,pitch+dy*degPx));camFromYawPitch();}});
function up(e){delete pts[e.pointerId];if(Object.keys(pts).length<2)pinch=null;}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',function(e){e.preventDefault();fov=Math.max(20,Math.min(110,fov*(e.deltaY>0?1.1:0.9)));},{passive:false});
window.addEventListener('popstate',function(){if(running)close();});
'''
