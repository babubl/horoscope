"""Source for the Malayalam, Telugu, Kannada and Hindi UI strings, plus new keys for English and Tamil.
Sanskrit-derived name lists (60 samvatsaras, yogas, karanas) are transliterated into each script
from one Harvard-Kyoto source so spellings stay consistent.
Run from the repo root:  python3 src/i18n_src.py   ->  writes src/i18n.js
"""
import json
from indic_transliteration import sanscript as S

SCRIPT = {'hi': S.DEVANAGARI, 'te': S.TELUGU, 'kn': S.KANNADA, 'ml': S.MALAYALAM}
import re as _re
def tr(s, l):
    out = S.transliterate(s, S.HK, SCRIPT[l])
    if l == 'ml':  # modern Malayalam: chillu letters and the ൗ vowel sign
        out = out.replace('ൌ', 'ൗ')
        out = _re.sub('ര്(?=[\u0D15-\u0D39])', 'ർ', out)
        for a, b in [('ന്', 'ൻ'), ('ണ്', 'ൺ'), ('ര്', 'ർ'), ('ല്', 'ൽ'), ('ള്', 'ൾ'), ('മ്', 'ം')]:
            out = _re.sub(a + '(?![\u0D00-\u0D7F])', b, out)
    return out
def final_m(s, l):
    return {'hi': _re.sub('म्$', 'म', s), 'te': _re.sub('మ్$', 'ం', s), 'kn': _re.sub('ಮ್$', 'ಂ', s),
            'ml': _re.sub('മ്$', 'ം', s)}[l]

YEARS_HK = ("prabhava vibhava zukla pramodUta prajotpatti AMgIrasa zrImukha bhAva yuva dhAtR Izvara bahudhAnya pramAthi "
            "vikrama vRSa citrabhAnu svabhAnu tAraNa pArthiva vyaya sarvajit sarvadhAri virodhi vikRti khara naMdana vijaya "
            "jaya manmatha durmukhi hevilaMbi vilaMbi vikAri zArvari plava zubhakRt zobhakRt krodhi vizvAvasu parAbhava plavaMga "
            "kIlaka saumya sAdhAraNa virodhikRt paridhAvi pramAdIca AnaMda rAkSasa nala piMgala kAlayukti siddhArthi raudri "
            "durmati duMdubhi rudhirodgAri raktAkSi krodhana akSaya").split()
YOGAS_HK = ("viSkaMbha prIti AyuSmAn saubhAgya zobhana atigaMDa sukarmA dhRti zUla gaMDa vRddhi dhruva vyAghAta harSaNa vajra "
            "siddhi vyatIpAta varIyAn parigha ziva siddha sAdhya zubha zukla brahma indra vaidhRti").split()
KARANAS_HK = "bava bAlava kaulava taitila gara vaNija viSTi zakuni catuSpAda nAga kiMstughna".split()
# Tamil solar month names and Kerala month names, for showing those calendars in other scripts
TAMIL_MONTHS_HK = "cittirai vaikAsi Ani ADi AvaNi puraTTAsi aippasi kArttikai mArgaLi tai mAsi paMguni".split()
MAL_MONTHS_HK = "meDam iDavam mithunam karkkiDakam ciMgam kanni tulAm vRzcikam dhanu makaram kuMbham mInam".split()
SLOKA_HK = ["jananI janmasaukhyAnAM vardhanI kulasaMpadAm |", "padavI pUrvapuNyAnAM likhyate janmapatrikA ||"]

EN_NEW = {
    'tagline': 'Horoscope, matching & panchangam in your language',
    'heroTitle': 'Your horoscope, the traditional way',
    'heroSub': 'Accurate jathagam / kundli, marriage matching and daily panchangam — free, in Tamil, Malayalam, Telugu, Kannada, Hindi and English.',
    'horoSub': 'Enter birth details. Uses Lahiri ayanamsa; the chart style and calendar follow your tradition.',
    'matchTitle': 'Marriage matching',
    'matchSub': 'Enter both birth details. See the 10 Porutham check and the 36-guna (Ashtakoota) score; your tradition decides which is shown first.',
    'weekdayNote': 'Calendar date, weekday and panchangam follow the sunrise-to-sunrise day at the birth place.',
    'beforeSunriseNote': 'Born before sunrise, so the traditional day is the previous calendar day.',
    'waSiteMsg': 'Free horoscope, marriage matching and daily panchangam — in Tamil, Malayalam, Telugu, Kannada, Hindi and English. Try Suba Jathagam:',
    'waHoro': 'My horoscope on Suba Jathagam — {name}Rasi: {rasi}, Nakshatra: {star}, Lagna: {lagna}. See yours free:',
    'waMatch': 'Marriage match on Suba Jathagam: {score} — {verdict}. Check your match free:',
    'chevvai': 'Mars dosha (Chevvai / Kuja / Manglik)', 'chevBoth': 'Mars dosha',
    'chevNone': 'Mars is not in houses {houses} from Lagna or Moon.',
    'jathagamBtn': 'Traditional horoscope',
    'jathagamHint': 'A traditional printable horoscope in your culture’s style — print it or save as PDF.',
    'matchPrintHint': 'Traditional matching report — print it or save as PDF.',
    'sheetMatchTitle': 'Marriage Matching',
    'langName': 'English', 'langLabel': 'Language', 'tradLabel': 'Tradition',
    'tr_ta': 'Tamil', 'tr_ml': 'Kerala', 'tr_te': 'Telugu', 'tr_kn': 'Kannada', 'tr_hi': 'North Indian',
    'chartStyle': 'Chart style', 'southStyle': 'South Indian', 'northStyle': 'North Indian',
    'cal_ta': 'Tamil date', 'cal_ml': 'Malayalam date', 'cal_te': 'Telugu calendar', 'cal_kn': 'Kannada calendar', 'cal_hi': 'Hindu calendar',
    'lunarMonths': ['Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashvina', 'Kartika', 'Margashira', 'Pausha', 'Magha', 'Phalguna'],
    'malMonths': ['Medam', 'Edavam', 'Mithunam', 'Karkidakam', 'Chingam', 'Kanni', 'Thulam', 'Vrischikam', 'Dhanu', 'Makaram', 'Kumbham', 'Meenam'],
    'adhika': 'Adhika', 'samvFmt': '{name} samvatsara', 'shakaFmt': 'Shaka {n}', 'vikramFmt': 'Vikram Samvat {n}', 'kollamFmt': 'Kollavarsham {n}',
    'pakShort': ['Shukla', 'Krishna'],
    'poruthamTab': '10 Porutham', 'gunaTab': '36 Guna (Ashtakoota)',
    'k_varna': 'Varna', 'k_vashya': 'Vashya', 'k_tara': 'Tara', 'k_yoni': 'Yoni', 'k_maitri': 'Graha Maitri', 'k_gana': 'Gana', 'k_bhakoot': 'Bhakoot', 'k_nadi': 'Nadi',
    'mk_varna': 'Spiritual and work compatibility', 'mk_vashya': 'Mutual attraction and influence', 'mk_tara': 'Health and fortune',
    'mk_yoni': 'Physical and intimate compatibility', 'mk_maitri': 'Mental compatibility and friendship', 'mk_gana': 'Temperament',
    'mk_bhakoot': 'Family welfare, prosperity and love', 'mk_nadi': 'Health and progeny (most important)',
    'points': 'Points', 'gunaOutOf': 'out of 36', 'gunaScore': 'Guna score',
    'gvd_excellent': 'Very high agreement across all eight kootas.', 'gvd_good': 'A good match by the 36-guna method.',
    'gvd_average': 'Acceptable (18 or more), but study the full charts before deciding.',
    'gvd_notRecommended': 'Below 18 gunas; tradition does not recommend this match without a detailed chart study.',
    'nadiDosha': 'Nadi dosha', 'nadiDoshaNote': 'Both have the same Nadi; tradition treats this as a serious concern.', 'bhakootDosha': 'Bhakoot dosha',
    'doshaCancelledGen': 'present, but cancelled by a traditional exception',
    'varnaN': ['', 'Shudra', 'Vaishya', 'Kshatriya', 'Brahmin'], 'vashyaN': ['Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Keeta'], 'nadiN': ['Aadi', 'Madhya', 'Antya'],
    'gunaRules': 'Ashtakoota (Guna Milan): 8 kootas, 36 points. 18 or more is acceptable; Nadi and Bhakoot doshas are checked separately. Families and astrologers differ on some points.',
    'papaTitle': 'Papasamyam (Kerala)', 'papaPts': '{n} papa points', 'papaOk': 'Balanced — the girl’s papa points do not exceed the boy’s.',
    'papaBad': 'Not balanced — the girl has more papa points than the boy.',
    'papaRule': 'Sun, Mars, Saturn and Rahu in houses 1, 2, 4, 7, 8 or 12 from Lagna, Moon and Venus; one point each.',
}

TA_NEW = {
    'tagline': 'உங்கள் மொழியில் ஜாதகம், பொருத்தம், பஞ்சாங்கம்',
    'heroSub': 'துல்லியமான ஜாதகம், திருமணப் பொருத்தம், தினசரி பஞ்சாங்கம் — இலவசம், தமிழ் உட்பட 6 மொழிகளில்.',
    'horoSub': 'பிறப்பு விவரங்களை உள்ளிடவும். லஹிரி அயனாம்சம்; கட்ட முறையும் பஞ்சாங்கமும் உங்கள் மரபுப்படி.',
    'matchTitle': 'திருமணப் பொருத்தம்',
    'matchSub': 'இருவரின் பிறப்பு விவரங்களையும் உள்ளிடவும். 10 பொருத்தமும் 36 குண (அஷ்டகூட) மதிப்பெண்ணும் பார்க்கலாம்.',
    'waSiteMsg': 'இலவச ஜாதகம், திருமணப் பொருத்தம், தினசரி பஞ்சாங்கம் — தமிழ், மலையாளம், தெலுங்கு, கன்னடம், இந்தி, ஆங்கிலத்தில். சுப ஜாதகம்:',
    'waMatch': 'சுப ஜாதகம் திருமணப் பொருத்தம்: {score} — {verdict}. உங்கள் பொருத்தத்தையும் இலவசமாகப் பாருங்கள்:',
    'chevNone': 'லக்னம் அல்லது சந்திரனிலிருந்து {houses} வீடுகளில் செவ்வாய் இல்லை.',
    'jathagamHint': 'உங்கள் மரபு பாணியில் பாரம்பரிய ஜாதகம் — அச்சிடலாம் அல்லது PDF-ஆக சேமிக்கலாம்.',
    'langName': 'தமிழ்', 'langLabel': 'மொழி', 'tradLabel': 'மரபு',
    'tr_ta': 'தமிழ்', 'tr_ml': 'கேரளம்', 'tr_te': 'தெலுங்கு', 'tr_kn': 'கன்னடம்', 'tr_hi': 'வட இந்திய',
    'chartStyle': 'கட்ட முறை', 'southStyle': 'தென்னிந்திய', 'northStyle': 'வட இந்திய',
    'cal_ta': 'தமிழ் தேதி', 'cal_ml': 'மலையாளத் தேதி', 'cal_te': 'தெலுங்கு பஞ்சாங்கம்', 'cal_kn': 'கன்னட பஞ்சாங்கம்', 'cal_hi': 'இந்து பஞ்சாங்கம்',
    'lunarMonths': ['சைத்ரம்', 'வைசாகம்', 'ஜ்யேஷ்டம்', 'ஆஷாடம்', 'ஷ்ராவணம்', 'பாத்ரபதம்', 'ஆஸ்வயுஜம்', 'கார்த்திகம்', 'மார்கசீர்ஷம்', 'புஷ்யம்', 'மாகம்', 'பால்குனம்'],
    'malMonths': ['மேடம்', 'இடவம்', 'மிதுனம்', 'கர்க்கடகம்', 'சிங்கம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனு', 'மகரம்', 'கும்பம்', 'மீனம்'],
    'adhika': 'அதிக', 'samvFmt': '{name} வருடம்', 'shakaFmt': 'சக {n}', 'vikramFmt': 'விக்ரம சம்வத் {n}', 'kollamFmt': 'கொல்லம் ஆண்டு {n}',
    'pakShort': ['வளர்பிறை', 'தேய்பிறை'],
    'poruthamTab': '10 பொருத்தம்', 'gunaTab': '36 குணம் (அஷ்டகூடம்)',
    'k_varna': 'வர்ணம்', 'k_vashya': 'வசியம்', 'k_tara': 'தாரை', 'k_yoni': 'யோனி', 'k_maitri': 'கிரக மைத்ரி', 'k_gana': 'கணம்', 'k_bhakoot': 'பகூடம் (ராசி)', 'k_nadi': 'நாடி',
    'mk_varna': 'ஆன்மீக, தொழில் ஒற்றுமை', 'mk_vashya': 'பரஸ்பர ஈர்ப்பு', 'mk_tara': 'ஆரோக்கியம், அதிர்ஷ்டம்', 'mk_yoni': 'உடல் ஒற்றுமை',
    'mk_maitri': 'மன ஒற்றுமை, நட்பு', 'mk_gana': 'குணம்', 'mk_bhakoot': 'குடும்ப நலம், செல்வம், அன்பு', 'mk_nadi': 'ஆரோக்கியம், சந்ததி (மிக முக்கியம்)',
    'points': 'குணங்கள்', 'gunaOutOf': '36-க்கு', 'gunaScore': 'குண பொருத்தம்',
    'gvd_excellent': 'எட்டு கூடங்களிலும் மிகச் சிறந்த ஒற்றுமை.', 'gvd_good': '36 குண முறைப்படி நல்ல பொருத்தம்.',
    'gvd_average': 'ஏற்கத்தக்கது (18 அல்லது அதற்கு மேல்), ஆனால் முடிவுக்கு முன் முழு ஜாதகத்தையும் பார்க்கவும்.',
    'gvd_notRecommended': '18-க்குக் குறைவான குணங்கள்; விரிவான ஜாதக ஆய்வின்றி மரபு இதைப் பரிந்துரைக்காது.',
    'nadiDosha': 'நாடி தோஷம்', 'nadiDoshaNote': 'இருவருக்கும் ஒரே நாடி; மரபில் இது கடுமையான தோஷம்.', 'bhakootDosha': 'பகூட தோஷம்',
    'doshaCancelledGen': 'உள்ளது, ஆனால் மரபு விதிவிலக்கால் நிவர்த்தி',
    'varnaN': ['', 'சூத்திர', 'வைசிய', 'க்ஷத்திரிய', 'பிராமண'], 'vashyaN': ['சதுஷ்பாதம்', 'மனிதம்', 'ஜலசரம்', 'வனசரம்', 'கீடம்'], 'nadiN': ['ஆதி', 'மத்ய', 'அந்த்ய'],
    'gunaRules': 'அஷ்டகூடம் (குண பொருத்தம்): 8 கூடங்கள், 36 குணங்கள். 18 அல்லது அதற்கு மேல் ஏற்கத்தக்கது; நாடி, பகூட தோஷங்கள் தனியாகப் பார்க்கப்படுகின்றன. சில விதிகளில் மரபுகளிடையே வேறுபாடு உண்டு.',
    'papaTitle': 'பாப சாம்யம் (கேரளம்)', 'papaPts': '{n} பாப புள்ளிகள்', 'papaOk': 'சமம் — பெண்ணின் பாப புள்ளிகள் ஆணை விட அதிகமில்லை.',
    'papaBad': 'சமமில்லை — பெண்ணுக்கு ஆணை விட அதிக பாப புள்ளிகள்.',
    'papaRule': 'லக்னம், சந்திரன், சுக்கிரனிலிருந்து 1, 2, 4, 7, 8, 12-ல் சூரியன், செவ்வாய், சனி, ராகு; ஒவ்வொன்றுக்கும் ஒரு புள்ளி.',
}

HI = {
    'appName': 'शुभ जातक', 'tagline': 'आपकी भाषा में कुंडली, मिलान और पंचांग', 'tabHoro': 'कुंडली', 'tabMatch': 'कुंडली मिलान', 'tabPanch': 'पंचांग',
    'horoTitle': 'जन्म कुंडली', 'horoSub': 'जन्म विवरण भरें। लाहिड़ी अयनांश; चार्ट शैली और पंचांग आपकी परंपरा के अनुसार।',
    'matchTitle': 'विवाह मिलान', 'matchSub': 'वर और कन्या दोनों का जन्म विवरण भरें। 36 गुण (अष्टकूट) और 10 पोरुथम — दोनों देख सकते हैं।',
    'makeChart': 'कुंडली बनाएँ', 'doMatch': 'मिलान देखें', 'name': 'नाम', 'gender': 'लिंग', 'male': 'पुरुष', 'female': 'स्त्री',
    'dob': 'जन्म तिथि', 'tob': 'जन्म समय', 'pob': 'जन्म स्थान',
    'placeHint': 'शहर या कस्बे का नाम लिखें और सूची से चुनें', 'advanced': 'अक्षांश, देशांतर और समय क्षेत्र', 'lat': 'अक्षांश', 'lon': 'देशांतर', 'tz': 'UTC अंतर (जैसे +05:30)',
    'boy': 'वर (लड़का)', 'girl': 'कन्या (लड़की)', 'searching': 'खोज रहे हैं…', 'noPlace': 'स्थान नहीं मिला — नीचे अक्षांश/देशांतर भरें।',
    'pickPlace': 'कृपया सूची से स्थान चुनें या अक्षांश/देशांतर भरें।', 'fillAll': 'कृपया तिथि, समय और स्थान भरें।',
    'footer': 'गणना: लाहिड़ी अयनांश, मध्यम राहु/केतु, राशि-भाव पद्धति, विंशोत्तरी दशा। ज्योतिष एक पारंपरिक मान्यता है; चिकित्सा, कानूनी या वित्तीय निर्णयों के लिए केवल इस पर निर्भर न रहें।',
    'aiSettings': 'AI फलादेश सेटिंग्स', 'aiSettingsSub': 'फलादेश Google Gemini आपकी अपनी API key से लिखता है। Key आपके ब्राउज़र से सीधे केवल Google को जाती है।',
    'apiKey': 'Gemini API key', 'getKey': 'Google AI Studio से मुफ़्त key लें ↗', 'model': 'मॉडल', 'remember': 'इस ब्राउज़र में key याद रखें',
    'save': 'सहेजें', 'cancel': 'रद्द करें', 'clearKey': 'Key हटाएँ',
    'summary': 'मुख्य विवरण', 'lagna': 'लग्न', 'rasi': 'राशि (चंद्र राशि)', 'star': 'नक्षत्र', 'tamilMonth': 'तमिल मास', 'tithi': 'तिथि', 'yoga': 'योग',
    'karana': 'करण', 'weekday': 'वार', 'ayan': 'अयनांश',
    'rasiChart': 'लग्न कुंडली', 'navChart': 'नवांश कुंडली', 'planets': 'ग्रह स्थिति', 'planet': 'ग्रह', 'sign': 'राशि', 'degree': 'अंश', 'house': 'भाव',
    'starPada': 'नक्षत्र · चरण', 'navamsa': 'नवांश', 'status': 'स्थिति',
    'exalted': 'उच्च', 'debilitated': 'नीच', 'own': 'स्वराशि', 'retro': 'वक्री', 'combust': 'अस्त',
    'dasa': 'विंशोत्तरी दशा', 'dasaBal': 'जन्म के समय शेष दशा', 'mahadasa': 'महादशा', 'from': 'आरंभ', 'to': 'समाप्ति', 'current': 'वर्तमान',
    'bhuktis': 'वर्तमान महादशा की अंतर्दशाएँ', 'bhukti': 'अंतर्दशा',
    'doshas': 'दोष जाँच', 'chevvai': 'मांगलिक दोष (मंगल दोष)', 'rahuKetu': 'राहु–केतु (नाग) दोष', 'kalaSarpa': 'काल सर्प योग',
    'present': 'है', 'absent': 'नहीं है', 'cancelled': 'है, पर निरस्त',
    'chevDet': '{ref} से {h}वें भाव में मंगल।', 'chevNone': 'लग्न या चंद्र से {houses} भाव में मंगल नहीं है।', 'chevCancel': ' मंगल की राशि-स्थिति से यह दोष निरस्त होता है।',
    'fromLagna': 'लग्न', 'fromMoon': 'चंद्र',
    'rkDet': 'राहु {r}वें भाव में, केतु {k}वें भाव में।', 'rkRule': 'लग्न से 1, 2, 7 या 8वें भाव में राहु या केतु हो तो गिना जाता है।',
    'ksDet': 'सातों ग्रह राहु–केतु अक्ष के एक ही ओर हैं।', 'ksNone': 'ग्रह राहु–केतु अक्ष के दोनों ओर फैले हैं।',
    'aiTitle': 'ज्योतिषी का फलादेश', 'aiBtn': 'मेरा फलादेश लिखें', 'aiMatchBtn': 'मिलान विश्लेषण लिखें',
    'aiNeedKey': 'लिखित फलादेश के लिए सेटिंग्स (गियर आइकन) में Gemini API key जोड़ें।', 'aiWorking': 'लिख रहे हैं…', 'aiRetry': 'फिर कोशिश करें',
    'print': 'प्रिंट / PDF सहेजें', 'years': 'वर्ष', 'yrs': 'व', 'mos': 'मा',
    'matchScore': 'पोरुथम अंक', 'outOf': '10 में से', 'poruthams': '10 पोरुथम', 'porutham': 'पोरुथम', 'result': 'परिणाम', 'meaning': 'क्या दर्शाता है',
    'good': 'मिलान है', 'medium': 'मध्यम', 'bad': 'मिलान नहीं',
    'v_excellent': 'उत्तम मिलान', 'v_good': 'अच्छा मिलान', 'v_average': 'सामान्य मिलान', 'v_weak': 'कमज़ोर मिलान', 'v_notRecommended': 'परंपरा के अनुसार अनुशंसित नहीं',
    'vd_excellent': 'रज्जु और वेधै सहित अधिकांश पोरुथम मिलते हैं।', 'vd_good': 'स्वीकार्य मिलान; रज्जु और वेधै ठीक हैं।',
    'vd_average': 'कई पोरुथम कमज़ोर हैं; निर्णय से पहले पूरी कुंडली देखें।', 'vd_weak': 'बहुत कम पोरुथम मिलते हैं।',
    'vd_notRecommended': 'रज्जु या वेधै नहीं मिलता। कुल अंक कितने भी हों, दक्षिण भारतीय परंपरा इसे गंभीर दोष मानती है।',
    'doshaCompat': 'दोष साम्य', 'balanced': 'संतुलित', 'unbalanced': 'असंतुलित', 'chevBoth': 'मांगलिक दोष', 'rkBoth': 'राहु–केतु दोष', 'yes': 'हाँ', 'no': 'नहीं',
    'compatNote': 'परंपरा के अनुसार दोनों में एक जैसा दोष होना, या दोनों में न होना, अच्छा माना जाता है।', 'bothCharts': 'दोनों कुंडलियाँ',
    'p_dinam': 'दिनम्', 'p_ganam': 'गणम्', 'p_mahendram': 'महेंद्रम्', 'p_streeDeergham': 'स्त्री दीर्घम्', 'p_yoni': 'योनि', 'p_rasi': 'राशि',
    'p_rasiAdhipathi': 'राशि अधिपति', 'p_vasyam': 'वश्यम्', 'p_rajju': 'रज्जु', 'p_vedhai': 'वेधै',
    'm_dinam': 'दैनिक स्वास्थ्य और सामंजस्य', 'm_ganam': 'स्वभाव (देव / मनुष्य / राक्षस)', 'm_mahendram': 'संतान और समृद्धि',
    'm_streeDeergham': 'पत्नी का सुख और समृद्धि', 'm_yoni': 'शारीरिक अनुकूलता', 'm_rasi': 'पारिवारिक सामंजस्य और वंश',
    'm_rasiAdhipathi': 'राशि स्वामियों की मित्रता', 'm_vasyam': 'परस्पर आकर्षण और स्नेह', 'm_rajju': 'दांपत्य की दीर्घायु (सबसे महत्वपूर्ण)', 'm_vedhai': 'बाधाओं से मुक्ति',
    'critical': 'महत्वपूर्ण', 'countLbl': 'गणना {n}',
    'gana': ['देव', 'मनुष्य', 'राक्षस'], 'rajjuN': ['शिरो (सिर)', 'कंठ (गला)', 'उदर (नाभि)', 'कटि (कमर)', 'पाद (पैर)'],
    'yoniN': ['अश्व', 'गज', 'मेष (बकरा)', 'सर्प', 'श्वान', 'मार्जार', 'मूषक', 'गौ', 'महिष', 'व्याघ्र', 'मृग', 'वानर', 'नकुल', 'सिंह'],
    'rasis': ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुंभ', 'मीन'],
    'naks': ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वा फाल्गुनी', 'उत्तरा फाल्गुनी', 'हस्त', 'चित्रा',
             'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वा भाद्रपद', 'उत्तरा भाद्रपद', 'रेवती'],
    'pl': {'Sun': 'सूर्य', 'Moon': 'चंद्र', 'Mars': 'मंगल', 'Mercury': 'बुध', 'Jupiter': 'गुरु', 'Venus': 'शुक्र', 'Saturn': 'शनि', 'Rahu': 'राहु', 'Ketu': 'केतु'},
    'ab': {'Sun': 'सू', 'Moon': 'चं', 'Mars': 'मं', 'Mercury': 'बु', 'Jupiter': 'गु', 'Venus': 'शु', 'Saturn': 'श', 'Rahu': 'रा', 'Ketu': 'के', 'Asc': 'ल'}, 'rAb': 'व',
    'tithis': ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी'],
    'pournami': 'पूर्णिमा', 'amavasai': 'अमावस्या', 'shukla': 'शुक्ल पक्ष', 'krishna': 'कृष्ण पक्ष',
    'days': ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
    'center': 'राशि', 'centerNav': 'नवांश',
    'weekdayNote': 'पंचांग तिथि, वार और विवरण जन्म स्थान के सूर्योदय से सूर्योदय तक के दिन के अनुसार हैं।',
    'appPitch': 'Android ऐप — विज्ञापन नहीं, बिना इंटरनेट चले, पारंपरिक कुंडली प्रिंट करें।', 'getApp': 'ऐप लें · ₹10', 'printInApp': 'ऐप में प्रिंट / PDF · ₹10',
    'previewWm': 'नमूना · शुभ जातक ऐप',
    'heroTitle': 'आपकी कुंडली, पारंपरिक रूप में', 'heroSub': 'सटीक जन्म कुंडली, विवाह मिलान और दैनिक पंचांग — मुफ़्त, हिंदी सहित 6 भाषाओं में।',
    'todayLbl': 'आज', 'seeFull': 'पूरा पंचांग ›', 'panchTitle': 'दैनिक पंचांग', 'panchSub': 'आपके शहर के लिए तिथि, नक्षत्र, योग, करण और दिन का शुभ-अशुभ समय।',
    'panchPlace': 'शहर', 'panchDate': 'तारीख', 'today': 'आज',
    'till': 'तक', 'then': 'फिर', 'rahuKalam': 'राहु काल', 'yamagandam': 'यमगंड', 'kuligai': 'गुलिक काल', 'abhijit': 'अभिजित मुहूर्त',
    'avoid': 'शुभ कार्य टालें', 'goodTime': 'शुभ समय', 'nextDay': 'अगले दिन', 'moonSignToday': 'चंद्र', 'sunSignToday': 'सूर्य',
    'printPdf': 'प्रिंट / PDF', 'jathagamHint': 'आपकी परंपरा की शैली में पारंपरिक जन्म कुंडली — प्रिंट करें या PDF सहेजें।',
    'matchPrintHint': 'पारंपरिक मिलान रिपोर्ट — प्रिंट करें या PDF सहेजें।',
    'popular': 'प्रमुख शहर', 'fromMap': 'और स्थान', 'placeSel': 'चुना गया', 'placeAuto': 'उपयोग में', 'typeMore': 'और शहर देखने के लिए लिखते रहें',
    'noMatch': 'स्थान नहीं मिला। दूसरी वर्तनी आज़माएँ, या नीचे अक्षांश-देशांतर भरें।',
    'fbTitle': 'अपनी राय बताएँ', 'fbSub': 'गलत परिणाम, छूटा हुआ शहर या कोई सुझाव? आपका संदेश सीधे निर्माता तक पहुँचेगा।', 'fbRate': 'शुभ जातक कितना उपयोगी लगा?',
    'fbType': 'विषय', 'fbMsg': 'आपका संदेश', 'fbName': 'नाम (वैकल्पिक)', 'fbContact': 'जवाब चाहिए तो फ़ोन या ईमेल (वैकल्पिक)', 'fbSend': 'भेजें',
    'fbSending': 'भेज रहे हैं…', 'fbThanks': 'धन्यवाद! आपकी राय हमें मिल गई।', 'fbFail': 'अभी भेज नहीं पाए। थोड़ी देर बाद फिर कोशिश करें।', 'fbNeedMsg': 'कृपया छोटा सा संदेश लिखें।',
    'fbTypes': ['सुझाव', 'गलत परिणाम', 'शहर नहीं मिला', 'प्रशंसा', 'अन्य'], 'lFeedback': 'राय',
    'sheetMatchTitle': 'कुंडली मिलान', 'sheetGroom': 'वर', 'sheetBride': 'कन्या', 'sheetScore': 'मिलान', 'sheetDosha': 'दोष साम्य',
    'waSite': 'परिवार के साथ साझा करें', 'waHoro': 'शुभ जातक पर मेरी कुंडली — {name}राशि: {rasi}, नक्षत्र: {star}, लग्न: {lagna}। अपनी कुंडली मुफ़्त देखें:',
    'waMatch': 'शुभ जातक पर कुंडली मिलान: {score} — {verdict}। अपना मिलान मुफ़्त देखें:',
    'waSiteMsg': 'मुफ़्त जन्म कुंडली, कुंडली मिलान और दैनिक पंचांग — हिंदी, तमिल, तेलुगु, कन्नड़, मलयालम और अंग्रेज़ी में। शुभ जातक:',
    'visitsLbl': 'बार देखा गया', 'lGuide': 'मार्गदर्शिका', 'lAbout': 'हमारे बारे में', 'lPrivacy': 'गोपनीयता', 'lTerms': 'शर्तें', 'adLabel': 'विज्ञापन',
    'jathagamBtn': 'पारंपरिक कुंडली', 'father': 'पिता का नाम', 'mother': 'माता का नाम', 'gothram': 'गोत्र (वैकल्पिक)', 'printNow': 'प्रिंट', 'close': 'बंद करें',
    'tamilDate': 'तमिल तिथि', 'starLord': 'नक्षत्र स्वामी', 'sunrise': 'सूर्योदय', 'sunset': 'सूर्यास्त', 'nazhigai': 'जन्म घटी',
    'beforeSunriseNote': 'सूर्योदय से पहले जन्म, इसलिए पंचांग का दिन पिछली तारीख का है।',
    'varusham': 'वर्ष', 'transits': 'वर्तमान गोचर', 'transitSub': 'आज की ग्रह स्थिति, आपकी चंद्र राशि ({r}) से गिनकर।', 'fromMoonH': 'चंद्र से', 'fromLagnaH': 'लग्न से',
    'sadeSati': 'साढ़ेसाती', 'sadePart': ['', 'पहला चरण', 'दूसरा चरण (जन्म राशि पर)', 'तीसरा चरण'], 'ashtama': 'अष्टम शनि (ढैय्या)',
    'ardhashtama': 'चतुर्थ शनि (ढैय्या)', 'kandaka': 'कंटक शनि (सप्तम)', 'saturnClear': 'चंद्र राशि से शनि साढ़ेसाती, ढैय्या या कंटक स्थिति में नहीं है।',
    'guruGood': 'गुरु चंद्र राशि से शुभ भाव (2, 5, 7, 9 या 11) में गोचर कर रहे हैं।', 'guruNeutral': 'इस समय गुरु का गोचर कम सहायक भाव में है।',
    'share': 'साझा लिंक कॉपी करें', 'copied': 'लिंक कॉपी हुआ', 'nodeType': 'राहु / केतु', 'nodeMean': 'मध्यम (Mean)', 'nodeTrue': 'स्पष्ट (True)',
    'rulesNote': 'नियम सामान्य दक्षिण भारतीय (तिरुक्कणित) पद्धति के अनुसार: कन्या के नक्षत्र से वर के नक्षत्र तक गिनती; रज्जु और वेधै निर्णायक। कुछ नियमों पर ज्योतिषियों में मतभेद है।',
    # new
    'langName': 'हिन्दी', 'langLabel': 'भाषा', 'tradLabel': 'परंपरा', 'tr_ta': 'तमिल', 'tr_ml': 'केरल', 'tr_te': 'तेलुगु', 'tr_kn': 'कन्नड़', 'tr_hi': 'उत्तर भारतीय',
    'chartStyle': 'चार्ट शैली', 'southStyle': 'दक्षिण भारतीय', 'northStyle': 'उत्तर भारतीय',
    'cal_ta': 'तमिल तिथि', 'cal_ml': 'मलयालम तिथि', 'cal_te': 'तेलुगु पंचांग', 'cal_kn': 'कन्नड़ पंचांग', 'cal_hi': 'हिंदू पंचांग',
    'lunarMonths': ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'],
    'adhika': 'अधिक', 'samvFmt': '{name} संवत्सर', 'shakaFmt': 'शक {n}', 'vikramFmt': 'विक्रम संवत {n}', 'kollamFmt': 'कोल्लम वर्ष {n}', 'pakShort': ['शुक्ल', 'कृष्ण'],
    'poruthamTab': '10 पोरुथम', 'gunaTab': '36 गुण (अष्टकूट)',
    'k_varna': 'वर्ण', 'k_vashya': 'वश्य', 'k_tara': 'तारा', 'k_yoni': 'योनि', 'k_maitri': 'ग्रह मैत्री', 'k_gana': 'गण', 'k_bhakoot': 'भकूट', 'k_nadi': 'नाड़ी',
    'mk_varna': 'आध्यात्मिक और कार्य अनुकूलता', 'mk_vashya': 'परस्पर आकर्षण और प्रभाव', 'mk_tara': 'स्वास्थ्य और भाग्य', 'mk_yoni': 'शारीरिक अनुकूलता',
    'mk_maitri': 'मानसिक अनुकूलता और मित्रता', 'mk_gana': 'स्वभाव', 'mk_bhakoot': 'परिवार का कल्याण, समृद्धि और प्रेम', 'mk_nadi': 'स्वास्थ्य और संतान (सबसे महत्वपूर्ण)',
    'points': 'अंक', 'gunaOutOf': '36 में से', 'gunaScore': 'गुण मिलान',
    'gvd_excellent': 'आठों कूटों में बहुत अच्छा मेल।', 'gvd_good': '36 गुण पद्धति से अच्छा मिलान।',
    'gvd_average': 'स्वीकार्य (18 या अधिक), पर निर्णय से पहले पूरी कुंडली देखें।', 'gvd_notRecommended': '18 से कम गुण; विस्तृत कुंडली अध्ययन के बिना परंपरा यह मिलान अनुशंसित नहीं करती।',
    'nadiDosha': 'नाड़ी दोष', 'nadiDoshaNote': 'दोनों की नाड़ी एक है; परंपरा में इसे गंभीर दोष माना जाता है।', 'bhakootDosha': 'भकूट दोष',
    'doshaCancelledGen': 'है, पर पारंपरिक अपवाद से निरस्त',
    'varnaN': ['', 'शूद्र', 'वैश्य', 'क्षत्रिय', 'ब्राह्मण'], 'vashyaN': ['चतुष्पद', 'मानव', 'जलचर', 'वनचर', 'कीट'], 'nadiN': ['आदि', 'मध्य', 'अंत्य'],
    'gunaRules': 'अष्टकूट (गुण मिलान): 8 कूट, 36 अंक। 18 या अधिक स्वीकार्य; नाड़ी और भकूट दोष अलग से देखे जाते हैं। कुछ बिंदुओं पर परंपराओं में मतभेद है।',
    'papaTitle': 'पाप साम्य (केरल)', 'papaPts': '{n} पाप अंक', 'papaOk': 'संतुलित — कन्या के पाप अंक वर से अधिक नहीं हैं।', 'papaBad': 'असंतुलित — कन्या के पाप अंक वर से अधिक हैं।',
    'papaRule': 'लग्न, चंद्र और शुक्र से 1, 2, 4, 7, 8 या 12वें भाव में सूर्य, मंगल, शनि और राहु; प्रत्येक का एक अंक।',
}

TE = {
    'appName': 'శుభ జాతకం', 'tagline': 'మీ భాషలో జాతకం, పొంతన, పంచాంగం', 'tabHoro': 'జాతకం', 'tabMatch': 'వివాహ పొంతన', 'tabPanch': 'పంచాంగం',
    'horoTitle': 'జన్మ జాతకం', 'horoSub': 'జనన వివరాలు ఇవ్వండి. లాహిరి అయనాంశ; చక్రం శైలి, పంచాంగం మీ సంప్రదాయం ప్రకారం.',
    'matchTitle': 'వివాహ పొంతన', 'matchSub': 'వరుడు, వధువు ఇద్దరి జనన వివరాలు ఇవ్వండి. 36 గుణాల (అష్టకూట) మేళనం, 10 పొంతనలు — రెండూ చూడవచ్చు.',
    'makeChart': 'జాతకం చూడండి', 'doMatch': 'పొంతన చూడండి', 'name': 'పేరు', 'gender': 'లింగం', 'male': 'పురుషుడు', 'female': 'స్త్రీ',
    'dob': 'పుట్టిన తేదీ', 'tob': 'పుట్టిన సమయం', 'pob': 'పుట్టిన ఊరు',
    'placeHint': 'ఊరు పేరు టైప్ చేసి జాబితా నుండి ఎంచుకోండి', 'advanced': 'అక్షాంశం, రేఖాంశం & టైమ్ జోన్', 'lat': 'అక్షాంశం', 'lon': 'రేఖాంశం', 'tz': 'UTC తేడా (ఉదా. +05:30)',
    'boy': 'వరుడు (అబ్బాయి)', 'girl': 'వధువు (అమ్మాయి)', 'searching': 'వెతుకుతోంది…', 'noPlace': 'ఊరు దొరకలేదు — కింద అక్షాంశం/రేఖాంశం ఇవ్వండి.',
    'pickPlace': 'దయచేసి జాబితా నుండి ఊరు ఎంచుకోండి లేదా అక్షాంశం ఇవ్వండి.', 'fillAll': 'దయచేసి తేదీ, సమయం, ఊరు నింపండి.',
    'footer': 'గణన: లాహిరి అయనాంశ, సగటు రాహు/కేతు, రాశి భావ పద్ధతి, వింశోత్తరి దశ. జ్యోతిష్యం ఒక సాంప్రదాయ విశ్వాసం; వైద్య, న్యాయ, ఆర్థిక నిర్ణయాలకు దీనిపై మాత్రమే ఆధారపడవద్దు.',
    'aiSettings': 'AI ఫలితాల సెట్టింగ్‌లు', 'aiSettingsSub': 'ఫలితాలను Google Gemini మీ స్వంత API key తో రాస్తుంది. Key మీ బ్రౌజర్ నుండి నేరుగా Google కు మాత్రమే వెళ్తుంది.',
    'apiKey': 'Gemini API key', 'getKey': 'Google AI Studio లో ఉచిత key పొందండి ↗', 'model': 'మోడల్', 'remember': 'ఈ బ్రౌజర్‌లో key గుర్తుంచుకో',
    'save': 'భద్రపరచు', 'cancel': 'రద్దు', 'clearKey': 'Key తొలగించు',
    'summary': 'ముఖ్య వివరాలు', 'lagna': 'లగ్నం', 'rasi': 'రాశి (చంద్ర రాశి)', 'star': 'నక్షత్రం', 'tamilMonth': 'తమిళ మాసం', 'tithi': 'తిథి', 'yoga': 'యోగం',
    'karana': 'కరణం', 'weekday': 'వారం', 'ayan': 'అయనాంశ',
    'rasiChart': 'రాశి చక్రం', 'navChart': 'నవాంశ చక్రం', 'planets': 'గ్రహ స్థితి', 'planet': 'గ్రహం', 'sign': 'రాశి', 'degree': 'డిగ్రీ', 'house': 'భావం',
    'starPada': 'నక్షత్రం · పాదం', 'navamsa': 'నవాంశ', 'status': 'స్థితి',
    'exalted': 'ఉచ్ఛ', 'debilitated': 'నీచ', 'own': 'స్వక్షేత్రం', 'retro': 'వక్రం', 'combust': 'అస్తంగతం',
    'dasa': 'వింశోత్తరి దశ', 'dasaBal': 'జనన కాల దశ శేషం', 'mahadasa': 'మహాదశ', 'from': 'ప్రారంభం', 'to': 'ముగింపు', 'current': 'ప్రస్తుతం',
    'bhuktis': 'ప్రస్తుత మహాదశలో అంతర్దశలు', 'bhukti': 'అంతర్దశ',
    'doshas': 'దోష పరిశీలన', 'chevvai': 'కుజ దోషం', 'rahuKetu': 'రాహు–కేతు (సర్ప) దోషం', 'kalaSarpa': 'కాలసర్ప యోగం',
    'present': 'ఉంది', 'absent': 'లేదు', 'cancelled': 'ఉంది, కానీ నివారణ అయింది',
    'chevDet': '{ref} నుండి {h}వ భావంలో కుజుడు.', 'chevNone': 'లగ్నం లేదా చంద్రుని నుండి {houses} భావాల్లో కుజుడు లేడు.', 'chevCancel': ' కుజుడు ఉన్న రాశి వల్ల దోషం నివారణ అవుతుంది.',
    'fromLagna': 'లగ్నం', 'fromMoon': 'చంద్రుడు',
    'rkDet': 'రాహువు {r}వ భావంలో, కేతువు {k}వ భావంలో.', 'rkRule': 'లగ్నం నుండి 1, 2, 7, 8 భావాల్లో రాహువు లేదా కేతువు ఉంటే లెక్కిస్తారు.',
    'ksDet': 'ఏడు గ్రహాలూ రాహు–కేతు అక్షానికి ఒకే వైపు ఉన్నాయి.', 'ksNone': 'గ్రహాలు రాహు–కేతు అక్షానికి రెండు వైపులా ఉన్నాయి.',
    'aiTitle': 'జ్యోతిష్యుల ఫలితాలు', 'aiBtn': 'నా ఫలితాలు రాయి', 'aiMatchBtn': 'పొంతన విశ్లేషణ రాయి',
    'aiNeedKey': 'రాత ఫలితాల కోసం సెట్టింగ్‌లలో (గేర్ ఐకాన్) Gemini API key చేర్చండి.', 'aiWorking': 'రాస్తోంది…', 'aiRetry': 'మళ్ళీ ప్రయత్నించండి',
    'print': 'ప్రింట్ / PDF', 'years': 'సంవత్సరాలు', 'yrs': 'సం', 'mos': 'నె',
    'matchScore': 'పొంతన స్కోరు', 'outOf': '10 లో', 'poruthams': '10 పొంతనలు (దశ కూటములు)', 'porutham': 'కూటమి', 'result': 'ఫలితం', 'meaning': 'దేనిని సూచిస్తుంది',
    'good': 'ఉత్తమం', 'medium': 'మధ్యమం', 'bad': 'పొంతన లేదు',
    'v_excellent': 'అత్యుత్తమ పొంతన', 'v_good': 'మంచి పొంతన', 'v_average': 'సాధారణ పొంతన', 'v_weak': 'బలహీన పొంతన', 'v_notRecommended': 'సంప్రదాయం ప్రకారం సిఫారసు చేయరు',
    'vd_excellent': 'రజ్జు, వేధ సహా దాదాపు అన్ని కూటములు కుదిరాయి.', 'vd_good': 'అంగీకారయోగ్యమైన పొంతన; రజ్జు, వేధ సరిగా ఉన్నాయి.',
    'vd_average': 'కొన్ని కూటములు బలహీనం; నిర్ణయానికి ముందు పూర్తి జాతకాలు చూడండి.', 'vd_weak': 'చాలా తక్కువ కూటములు కుదిరాయి.',
    'vd_notRecommended': 'రజ్జు లేదా వేధ కుదరలేదు. మొత్తం స్కోరు ఎంతైనా, సంప్రదాయం దీనిని తీవ్ర దోషంగా భావిస్తుంది.',
    'doshaCompat': 'దోష సామ్యం', 'balanced': 'సమానం', 'unbalanced': 'సమానం కాదు', 'chevBoth': 'కుజ దోషం', 'rkBoth': 'రాహు–కేతు దోషం', 'yes': 'ఉంది', 'no': 'లేదు',
    'compatNote': 'ఇద్దరికీ ఒకే దోషం ఉండటం, లేదా ఇద్దరికీ లేకపోవడం మంచిదని సంప్రదాయం చెబుతుంది.', 'bothCharts': 'ఇద్దరి జాతకాలు',
    'p_dinam': 'దిన కూటమి', 'p_ganam': 'గణ కూటమి', 'p_mahendram': 'మాహేంద్ర కూటమి', 'p_streeDeergham': 'స్త్రీ దీర్ఘ కూటమి', 'p_yoni': 'యోని కూటమి',
    'p_rasi': 'రాశి కూటమి', 'p_rasiAdhipathi': 'రాశ్యాధిపతి కూటమి', 'p_vasyam': 'వశ్య కూటమి', 'p_rajju': 'రజ్జు కూటమి', 'p_vedhai': 'వేధ కూటమి',
    'm_dinam': 'రోజువారీ ఆరోగ్యం, సామరస్యం', 'm_ganam': 'స్వభావం (దేవ / మనుష్య / రాక్షస)', 'm_mahendram': 'సంతానం, సంపద', 'm_streeDeergham': 'భార్య సౌభాగ్యం, శ్రేయస్సు',
    'm_yoni': 'శారీరక అనుకూలత', 'm_rasi': 'కుటుంబ సామరస్యం, వంశాభివృద్ధి', 'm_rasiAdhipathi': 'రాశ్యాధిపతుల మైత్రి', 'm_vasyam': 'పరస్పర ఆకర్షణ, అనురాగం',
    'm_rajju': 'దాంపత్య దీర్ఘాయువు (అత్యంత ముఖ్యం)', 'm_vedhai': 'అడ్డంకుల నుండి విముక్తి',
    'critical': 'ముఖ్యం', 'countLbl': 'లెక్క {n}',
    'gana': ['దేవ', 'మనుష్య', 'రాక్షస'], 'rajjuN': ['శిరో రజ్జు', 'కంఠ రజ్జు', 'ఉదర రజ్జు', 'కటి రజ్జు', 'పాద రజ్జు'],
    'yoniN': ['గుర్రం', 'ఏనుగు', 'మేక', 'పాము', 'కుక్క', 'పిల్లి', 'ఎలుక', 'ఆవు', 'దున్నపోతు', 'పులి', 'జింక', 'కోతి', 'ముంగిస', 'సింహం'],
    'rasis': ['మేషం', 'వృషభం', 'మిథునం', 'కర్కాటకం', 'సింహం', 'కన్య', 'తుల', 'వృశ్చికం', 'ధనుస్సు', 'మకరం', 'కుంభం', 'మీనం'],
    'naks': ['అశ్విని', 'భరణి', 'కృత్తిక', 'రోహిణి', 'మృగశిర', 'ఆర్ద్ర', 'పునర్వసు', 'పుష్యమి', 'ఆశ్లేష', 'మఖ', 'పుబ్బ', 'ఉత్తర', 'హస్త', 'చిత్త', 'స్వాతి',
             'విశాఖ', 'అనూరాధ', 'జ్యేష్ఠ', 'మూల', 'పూర్వాషాఢ', 'ఉత్తరాషాఢ', 'శ్రవణం', 'ధనిష్ఠ', 'శతభిషం', 'పూర్వాభాద్ర', 'ఉత్తరాభాద్ర', 'రేవతి'],
    'pl': {'Sun': 'సూర్యుడు', 'Moon': 'చంద్రుడు', 'Mars': 'కుజుడు', 'Mercury': 'బుధుడు', 'Jupiter': 'గురువు', 'Venus': 'శుక్రుడు', 'Saturn': 'శని', 'Rahu': 'రాహువు', 'Ketu': 'కేతువు'},
    'ab': {'Sun': 'సూ', 'Moon': 'చం', 'Mars': 'కు', 'Mercury': 'బు', 'Jupiter': 'గు', 'Venus': 'శు', 'Saturn': 'శ', 'Rahu': 'రా', 'Ketu': 'కే', 'Asc': 'ల'}, 'rAb': 'వ',
    'tithis': ['పాడ్యమి', 'విదియ', 'తదియ', 'చవితి', 'పంచమి', 'షష్ఠి', 'సప్తమి', 'అష్టమి', 'నవమి', 'దశమి', 'ఏకాదశి', 'ద్వాదశి', 'త్రయోదశి', 'చతుర్దశి'],
    'pournami': 'పౌర్ణమి', 'amavasai': 'అమావాస్య', 'shukla': 'శుక్ల పక్షం', 'krishna': 'కృష్ణ పక్షం',
    'days': ['ఆదివారం', 'సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం'],
    'center': 'రాశి', 'centerNav': 'నవాంశ',
    'weekdayNote': 'పంచాంగ తేదీ, వారం, వివరాలు జన్మస్థలంలో సూర్యోదయం నుండి సూర్యోదయం వరకు ఉన్న రోజు ప్రకారం.',
    'appPitch': 'Android యాప్ — ప్రకటనలు లేవు, ఇంటర్నెట్ లేకుండానూ పనిచేస్తుంది, సాంప్రదాయ జాతకం ప్రింట్ చేయండి.', 'getApp': 'యాప్ పొందండి · ₹10',
    'printInApp': 'యాప్‌లో ప్రింట్ / PDF · ₹10', 'previewWm': 'నమూనా · శుభ జాతకం యాప్',
    'heroTitle': 'మీ జాతకం, సంప్రదాయ పద్ధతిలో', 'heroSub': 'ఖచ్చితమైన జాతకం, వివాహ పొంతన, రోజువారీ పంచాంగం — ఉచితం, తెలుగుతో సహా 6 భాషల్లో.',
    'todayLbl': 'ఈరోజు', 'seeFull': 'పూర్తి పంచాంగం ›', 'panchTitle': 'నిత్య పంచాంగం', 'panchSub': 'మీ ఊరికి తిథి, నక్షత్రం, యోగం, కరణం, శుభ–అశుభ సమయాలు.',
    'panchPlace': 'ఊరు', 'panchDate': 'తేదీ', 'today': 'ఈరోజు',
    'till': 'వరకు', 'then': 'తర్వాత', 'rahuKalam': 'రాహు కాలం', 'yamagandam': 'యమగండం', 'kuligai': 'గుళిక కాలం', 'abhijit': 'అభిజిత్ ముహూర్తం',
    'avoid': 'శుభకార్యాలకు వద్దు', 'goodTime': 'మంచి సమయం', 'nextDay': 'మరుసటి రోజు', 'moonSignToday': 'చంద్రుడు', 'sunSignToday': 'సూర్యుడు',
    'printPdf': 'ప్రింట్ / PDF', 'jathagamHint': 'మీ సంప్రదాయ శైలిలో జాతక పత్రిక — ప్రింట్ చేయండి లేదా PDF గా భద్రపరచండి.',
    'matchPrintHint': 'సాంప్రదాయ పొంతన నివేదిక — ప్రింట్ చేయండి లేదా PDF గా భద్రపరచండి.',
    'popular': 'ప్రముఖ నగరాలు', 'fromMap': 'మరిన్ని ఊర్లు', 'placeSel': 'ఎంచుకున్నది', 'placeAuto': 'వాడుతున్నది', 'typeMore': 'మరిన్ని ఊర్ల కోసం టైప్ చేస్తూ ఉండండి',
    'noMatch': 'ఊరు దొరకలేదు. మరో స్పెల్లింగ్ ప్రయత్నించండి, లేదా కింద అక్షాంశం, రేఖాంశం ఇవ్వండి.',
    'fbTitle': 'మీ అభిప్రాయం చెప్పండి', 'fbSub': 'తప్పు ఫలితం, లేని ఊరు, కొత్త ఆలోచన? మీ సందేశం నేరుగా రూపకర్తకు చేరుతుంది.', 'fbRate': 'శుభ జాతకం ఎంత ఉపయోగపడింది?',
    'fbType': 'విషయం', 'fbMsg': 'మీ సందేశం', 'fbName': 'పేరు (ఐచ్ఛికం)', 'fbContact': 'జవాబు కావాలంటే ఫోన్ లేదా ఈమెయిల్ (ఐచ్ఛికం)', 'fbSend': 'పంపండి',
    'fbSending': 'పంపుతోంది…', 'fbThanks': 'ధన్యవాదాలు! మీ అభిప్రాయం మాకు చేరింది.', 'fbFail': 'ఇప్పుడు పంపలేకపోయాం. కాసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.',
    'fbNeedMsg': 'దయచేసి చిన్న సందేశం రాయండి.', 'fbTypes': ['సూచన', 'తప్పు ఫలితం', 'ఊరు లేదు', 'ప్రశంస', 'ఇతరం'], 'lFeedback': 'అభిప్రాయం',
    'sheetMatchTitle': 'వివాహ పొంతన', 'sheetGroom': 'వరుడు', 'sheetBride': 'వధువు', 'sheetScore': 'పొంతన', 'sheetDosha': 'దోష సామ్యం',
    'waSite': 'కుటుంబంతో పంచుకోండి', 'waHoro': 'శుభ జాతకంలో నా జాతకం — {name}రాశి: {rasi}, నక్షత్రం: {star}, లగ్నం: {lagna}. మీ జాతకం ఉచితంగా చూడండి:',
    'waMatch': 'శుభ జాతకంలో పొంతన: {score} — {verdict}. మీ పొంతన ఉచితంగా చూడండి:',
    'waSiteMsg': 'ఉచిత జాతకం, వివాహ పొంతన, నిత్య పంచాంగం — తెలుగు, తమిళం, కన్నడ, మలయాళం, హిందీ, ఇంగ్లీష్‌లో. శుభ జాతకం:',
    'visitsLbl': 'సందర్శనలు', 'lGuide': 'మార్గదర్శి', 'lAbout': 'మా గురించి', 'lPrivacy': 'గోప్యత', 'lTerms': 'నిబంధనలు', 'adLabel': 'ప్రకటన',
    'jathagamBtn': 'సాంప్రదాయ జాతకం', 'father': 'తండ్రి పేరు', 'mother': 'తల్లి పేరు', 'gothram': 'గోత్రం (ఐచ్ఛికం)', 'printNow': 'ప్రింట్', 'close': 'మూసివేయి',
    'tamilDate': 'తమిళ తేదీ', 'starLord': 'నక్షత్రాధిపతి', 'sunrise': 'సూర్యోదయం', 'sunset': 'సూర్యాస్తమయం', 'nazhigai': 'జనన ఘడియలు',
    'beforeSunriseNote': 'సూర్యోదయానికి ముందు జననం, కాబట్టి పంచాంగ దినం ముందు తేదీది.',
    'varusham': 'సంవత్సరం', 'transits': 'ప్రస్తుత గోచారం', 'transitSub': 'ఈరోజు గ్రహ స్థితి, మీ చంద్ర రాశి ({r}) నుండి లెక్కించి.', 'fromMoonH': 'చంద్రుని నుండి', 'fromLagnaH': 'లగ్నం నుండి',
    'sadeSati': 'ఏలినాటి శని', 'sadePart': ['', 'మొదటి దశ', 'రెండవ దశ (జన్మ శని)', 'మూడవ దశ'], 'ashtama': 'అష్టమ శని', 'ardhashtama': 'అర్ధాష్టమ శని',
    'kandaka': 'కంటక శని', 'saturnClear': 'చంద్ర రాశి నుండి ఏలినాటి, అష్టమ, అర్ధాష్టమ లేదా కంటక శని లేదు.',
    'guruGood': 'గురువు చంద్ర రాశి నుండి శుభ స్థానంలో (2, 5, 7, 9, 11) గోచరిస్తున్నారు.', 'guruNeutral': 'ఈ కాలంలో గురు గోచారం అంత అనుకూలంగా లేదు.',
    'share': 'షేర్ లింక్ కాపీ చేయి', 'copied': 'లింక్ కాపీ అయింది', 'nodeType': 'రాహు / కేతు', 'nodeMean': 'సగటు (Mean)', 'nodeTrue': 'స్పష్ట (True)',
    'rulesNote': 'నియమాలు సాధారణ దక్షిణ భారత (తిరుక్కణిత) పద్ధతిలో: వధువు నక్షత్రం నుండి వరుని నక్షత్రం వరకు లెక్క; రజ్జు, వేధ నిర్ణయాత్మకం. కొన్ని నియమాలపై జ్యోతిష్యుల మధ్య భేదాలున్నాయి.',
    'langName': 'తెలుగు', 'langLabel': 'భాష', 'tradLabel': 'సంప్రదాయం', 'tr_ta': 'తమిళ', 'tr_ml': 'కేరళ', 'tr_te': 'తెలుగు', 'tr_kn': 'కన్నడ', 'tr_hi': 'ఉత్తర భారత',
    'chartStyle': 'చక్రం శైలి', 'southStyle': 'దక్షిణ భారత', 'northStyle': 'ఉత్తర భారత',
    'cal_ta': 'తమిళ తేదీ', 'cal_ml': 'మలయాళ తేదీ', 'cal_te': 'తెలుగు పంచాంగం', 'cal_kn': 'కన్నడ పంచాంగం', 'cal_hi': 'హిందూ పంచాంగం',
    'lunarMonths': ['చైత్రం', 'వైశాఖం', 'జ్యేష్ఠం', 'ఆషాఢం', 'శ్రావణం', 'భాద్రపదం', 'ఆశ్వయుజం', 'కార్తీకం', 'మార్గశిరం', 'పుష్యం', 'మాఘం', 'ఫాల్గుణం'],
    'adhika': 'అధిక', 'samvFmt': '{name} నామ సంవత్సరం', 'shakaFmt': 'శాలివాహన శకం {n}', 'vikramFmt': 'విక్రమ సంవత్ {n}', 'kollamFmt': 'కొల్లం సంవత్సరం {n}',
    'pakShort': ['శుద్ధ', 'బహుళ'],
    'poruthamTab': '10 పొంతనలు', 'gunaTab': '36 గుణాలు (అష్టకూట)',
    'k_varna': 'వర్ణ', 'k_vashya': 'వశ్య', 'k_tara': 'తార', 'k_yoni': 'యోని', 'k_maitri': 'గ్రహ మైత్రి', 'k_gana': 'గణ', 'k_bhakoot': 'భకూట (రాశి)', 'k_nadi': 'నాడి',
    'mk_varna': 'ఆధ్యాత్మిక, వృత్తి అనుకూలత', 'mk_vashya': 'పరస్పర ఆకర్షణ', 'mk_tara': 'ఆరోగ్యం, అదృష్టం', 'mk_yoni': 'శారీరక అనుకూలత',
    'mk_maitri': 'మానసిక అనుకూలత, స్నేహం', 'mk_gana': 'స్వభావం', 'mk_bhakoot': 'కుటుంబ క్షేమం, సంపద, ప్రేమ', 'mk_nadi': 'ఆరోగ్యం, సంతానం (అత్యంత ముఖ్యం)',
    'points': 'గుణాలు', 'gunaOutOf': '36 లో', 'gunaScore': 'గుణ మేళనం',
    'gvd_excellent': 'ఎనిమిది కూటాల్లోనూ చాలా మంచి పొంతన.', 'gvd_good': '36 గుణాల పద్ధతిలో మంచి పొంతన.',
    'gvd_average': 'అంగీకారయోగ్యం (18 లేదా ఎక్కువ), కానీ నిర్ణయానికి ముందు పూర్తి జాతకాలు చూడండి.',
    'gvd_notRecommended': '18 కంటే తక్కువ గుణాలు; వివరమైన జాతక పరిశీలన లేకుండా సంప్రదాయం దీనిని సిఫారసు చేయదు.',
    'nadiDosha': 'నాడీ దోషం', 'nadiDoshaNote': 'ఇద్దరిదీ ఒకే నాడి; సంప్రదాయంలో ఇది తీవ్రమైన దోషం.', 'bhakootDosha': 'భకూట దోషం',
    'doshaCancelledGen': 'ఉంది, కానీ సంప్రదాయ మినహాయింపుతో నివారణ',
    'varnaN': ['', 'శూద్ర', 'వైశ్య', 'క్షత్రియ', 'బ్రాహ్మణ'], 'vashyaN': ['చతుష్పాద', 'మానవ', 'జలచర', 'వనచర', 'కీటక'], 'nadiN': ['ఆది', 'మధ్య', 'అంత్య'],
    'gunaRules': 'అష్టకూట (గుణ మేళనం): 8 కూటాలు, 36 గుణాలు. 18 లేదా ఎక్కువ అంగీకారయోగ్యం; నాడీ, భకూట దోషాలు వేరుగా చూస్తారు. కొన్ని అంశాలపై సంప్రదాయాల మధ్య భేదాలున్నాయి.',
    'papaTitle': 'పాప సామ్యం (కేరళ)', 'papaPts': '{n} పాప బిందువులు', 'papaOk': 'సమానం — వధువు పాప బిందువులు వరుని కంటే ఎక్కువ కాదు.',
    'papaBad': 'సమానం కాదు — వధువుకు వరుని కంటే ఎక్కువ పాప బిందువులు.',
    'papaRule': 'లగ్నం, చంద్రుడు, శుక్రుని నుండి 1, 2, 4, 7, 8, 12 భావాల్లో సూర్య, కుజ, శని, రాహువు; ఒక్కొక్కటికి ఒక బిందువు.',
}

KN = {
    'appName': 'ಶುಭ ಜಾತಕ', 'tagline': 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಜಾತಕ, ಹೊಂದಾಣಿಕೆ, ಪಂಚಾಂಗ', 'tabHoro': 'ಜಾತಕ', 'tabMatch': 'ವಿವಾಹ ಹೊಂದಾಣಿಕೆ', 'tabPanch': 'ಪಂಚಾಂಗ',
    'horoTitle': 'ಜನ್ಮ ಜಾತಕ', 'horoSub': 'ಜನನ ವಿವರಗಳನ್ನು ನೀಡಿ. ಲಾಹಿರಿ ಅಯನಾಂಶ; ಕುಂಡಲಿ ಶೈಲಿ ಮತ್ತು ಪಂಚಾಂಗ ನಿಮ್ಮ ಸಂಪ್ರದಾಯದಂತೆ.',
    'matchTitle': 'ವಿವಾಹ ಹೊಂದಾಣಿಕೆ', 'matchSub': 'ವರ ಮತ್ತು ವಧು ಇಬ್ಬರ ಜನನ ವಿವರಗಳನ್ನು ನೀಡಿ. 36 ಗುಣಗಳ (ಅಷ್ಟಕೂಟ) ಮೇಳನ ಮತ್ತು 10 ಕೂಟಗಳು — ಎರಡನ್ನೂ ನೋಡಬಹುದು.',
    'makeChart': 'ಜಾತಕ ನೋಡಿ', 'doMatch': 'ಹೊಂದಾಣಿಕೆ ನೋಡಿ', 'name': 'ಹೆಸರು', 'gender': 'ಲಿಂಗ', 'male': 'ಪುರುಷ', 'female': 'ಸ್ತ್ರೀ',
    'dob': 'ಜನ್ಮ ದಿನಾಂಕ', 'tob': 'ಜನ್ಮ ಸಮಯ', 'pob': 'ಜನ್ಮ ಸ್ಥಳ',
    'placeHint': 'ಊರಿನ ಹೆಸರು ಟೈಪ್ ಮಾಡಿ, ಪಟ್ಟಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ', 'advanced': 'ಅಕ್ಷಾಂಶ, ರೇಖಾಂಶ ಮತ್ತು ಸಮಯ ವಲಯ', 'lat': 'ಅಕ್ಷಾಂಶ', 'lon': 'ರೇಖಾಂಶ', 'tz': 'UTC ವ್ಯತ್ಯಾಸ (ಉದಾ. +05:30)',
    'boy': 'ವರ (ಹುಡುಗ)', 'girl': 'ವಧು (ಹುಡುಗಿ)', 'searching': 'ಹುಡುಕುತ್ತಿದೆ…', 'noPlace': 'ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ — ಕೆಳಗೆ ಅಕ್ಷಾಂಶ/ರೇಖಾಂಶ ನೀಡಿ.',
    'pickPlace': 'ದಯವಿಟ್ಟು ಪಟ್ಟಿಯಿಂದ ಸ್ಥಳ ಆಯ್ಕೆ ಮಾಡಿ ಅಥವಾ ಅಕ್ಷಾಂಶ ನೀಡಿ.', 'fillAll': 'ದಯವಿಟ್ಟು ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳ ನೀಡಿ.',
    'footer': 'ಗಣನೆ: ಲಾಹಿರಿ ಅಯನಾಂಶ, ಸರಾಸರಿ ರಾಹು/ಕೇತು, ರಾಶಿ ಭಾವ ಪದ್ಧತಿ, ವಿಂಶೋತ್ತರಿ ದಶೆ. ಜ್ಯೋತಿಷ್ಯ ಒಂದು ಸಾಂಪ್ರದಾಯಿಕ ನಂಬಿಕೆ; ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಹಣಕಾಸು ನಿರ್ಧಾರಗಳಿಗೆ ಇದನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಬೇಡಿ.',
    'aiSettings': 'AI ಫಲ ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'aiSettingsSub': 'ಫಲವನ್ನು Google Gemini ನಿಮ್ಮದೇ API key ಬಳಸಿ ಬರೆಯುತ್ತದೆ. Key ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಿಂದ ನೇರವಾಗಿ Google ಗೆ ಮಾತ್ರ ಹೋಗುತ್ತದೆ.',
    'apiKey': 'Gemini API key', 'getKey': 'Google AI Studio ಯಲ್ಲಿ ಉಚಿತ key ಪಡೆಯಿರಿ ↗', 'model': 'ಮಾದರಿ', 'remember': 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ key ನೆನಪಿಡಿ',
    'save': 'ಉಳಿಸಿ', 'cancel': 'ರದ್ದು', 'clearKey': 'Key ಅಳಿಸಿ',
    'summary': 'ಮುಖ್ಯ ವಿವರಗಳು', 'lagna': 'ಲಗ್ನ', 'rasi': 'ರಾಶಿ (ಚಂದ್ರ ರಾಶಿ)', 'star': 'ನಕ್ಷತ್ರ', 'tamilMonth': 'ತಮಿಳು ಮಾಸ', 'tithi': 'ತಿಥಿ', 'yoga': 'ಯೋಗ',
    'karana': 'ಕರಣ', 'weekday': 'ವಾರ', 'ayan': 'ಅಯನಾಂಶ',
    'rasiChart': 'ರಾಶಿ ಕುಂಡಲಿ', 'navChart': 'ನವಾಂಶ ಕುಂಡಲಿ', 'planets': 'ಗ್ರಹ ಸ್ಥಿತಿ', 'planet': 'ಗ್ರಹ', 'sign': 'ರಾಶಿ', 'degree': 'ಅಂಶ', 'house': 'ಭಾವ',
    'starPada': 'ನಕ್ಷತ್ರ · ಪಾದ', 'navamsa': 'ನವಾಂಶ', 'status': 'ಸ್ಥಿತಿ',
    'exalted': 'ಉಚ್ಚ', 'debilitated': 'ನೀಚ', 'own': 'ಸ್ವಕ್ಷೇತ್ರ', 'retro': 'ವಕ್ರ', 'combust': 'ಅಸ್ತ',
    'dasa': 'ವಿಂಶೋತ್ತರಿ ದಶೆ', 'dasaBal': 'ಜನನ ಕಾಲದ ದಶಾ ಶೇಷ', 'mahadasa': 'ಮಹಾದಶೆ', 'from': 'ಆರಂಭ', 'to': 'ಮುಕ್ತಾಯ', 'current': 'ಪ್ರಸ್ತುತ',
    'bhuktis': 'ಪ್ರಸ್ತುತ ಮಹಾದಶೆಯ ಭುಕ್ತಿಗಳು', 'bhukti': 'ಭುಕ್ತಿ',
    'doshas': 'ದೋಷ ಪರಿಶೀಲನೆ', 'chevvai': 'ಕುಜ ದೋಷ', 'rahuKetu': 'ರಾಹು–ಕೇತು (ಸರ್ಪ) ದೋಷ', 'kalaSarpa': 'ಕಾಲಸರ್ಪ ಯೋಗ',
    'present': 'ಇದೆ', 'absent': 'ಇಲ್ಲ', 'cancelled': 'ಇದೆ, ಆದರೆ ಪರಿಹಾರವಾಗಿದೆ',
    'chevDet': '{ref} ದಿಂದ {h}ನೇ ಭಾವದಲ್ಲಿ ಕುಜ.', 'chevNone': 'ಲಗ್ನ ಅಥವಾ ಚಂದ್ರನಿಂದ {houses} ಭಾವಗಳಲ್ಲಿ ಕುಜ ಇಲ್ಲ.', 'chevCancel': ' ಕುಜ ಇರುವ ರಾಶಿಯಿಂದ ದೋಷ ಪರಿಹಾರವಾಗುತ್ತದೆ.',
    'fromLagna': 'ಲಗ್ನ', 'fromMoon': 'ಚಂದ್ರ',
    'rkDet': 'ರಾಹು {r}ನೇ ಭಾವದಲ್ಲಿ, ಕೇತು {k}ನೇ ಭಾವದಲ್ಲಿ.', 'rkRule': 'ಲಗ್ನದಿಂದ 1, 2, 7, 8ನೇ ಭಾವಗಳಲ್ಲಿ ರಾಹು ಅಥವಾ ಕೇತು ಇದ್ದರೆ ಎಣಿಸಲಾಗುತ್ತದೆ.',
    'ksDet': 'ಏಳೂ ಗ್ರಹಗಳು ರಾಹು–ಕೇತು ಅಕ್ಷದ ಒಂದೇ ಬದಿಯಲ್ಲಿವೆ.', 'ksNone': 'ಗ್ರಹಗಳು ರಾಹು–ಕೇತು ಅಕ್ಷದ ಎರಡೂ ಬದಿಯಲ್ಲಿವೆ.',
    'aiTitle': 'ಜ್ಯೋತಿಷಿಗಳ ಫಲ', 'aiBtn': 'ನನ್ನ ಫಲ ಬರೆಯಿರಿ', 'aiMatchBtn': 'ಹೊಂದಾಣಿಕೆ ವಿಶ್ಲೇಷಣೆ ಬರೆಯಿರಿ',
    'aiNeedKey': 'ಬರಹದ ಫಲಕ್ಕಾಗಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ (ಗೇರ್ ಐಕಾನ್) Gemini API key ಸೇರಿಸಿ.', 'aiWorking': 'ಬರೆಯುತ್ತಿದೆ…', 'aiRetry': 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    'print': 'ಮುದ್ರಿಸಿ / PDF', 'years': 'ವರ್ಷ', 'yrs': 'ವ', 'mos': 'ತಿ',
    'matchScore': 'ಕೂಟ ಅಂಕ', 'outOf': '10 ರಲ್ಲಿ', 'poruthams': '10 ಕೂಟಗಳು', 'porutham': 'ಕೂಟ', 'result': 'ಫಲಿತಾಂಶ', 'meaning': 'ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ',
    'good': 'ಉತ್ತಮ', 'medium': 'ಮಧ್ಯಮ', 'bad': 'ಹೊಂದುವುದಿಲ್ಲ',
    'v_excellent': 'ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ', 'v_good': 'ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ', 'v_average': 'ಸಾಧಾರಣ ಹೊಂದಾಣಿಕೆ', 'v_weak': 'ದುರ್ಬಲ ಹೊಂದಾಣಿಕೆ', 'v_notRecommended': 'ಸಂಪ್ರದಾಯದ ಪ್ರಕಾರ ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ',
    'vd_excellent': 'ರಜ್ಜು, ವೇಧ ಸೇರಿ ಬಹುತೇಕ ಕೂಟಗಳು ಹೊಂದುತ್ತವೆ.', 'vd_good': 'ಸ್ವೀಕಾರಾರ್ಹ ಹೊಂದಾಣಿಕೆ; ರಜ್ಜು, ವೇಧ ಸರಿಯಾಗಿವೆ.',
    'vd_average': 'ಕೆಲವು ಕೂಟಗಳು ದುರ್ಬಲ; ನಿರ್ಧಾರಕ್ಕೆ ಮುನ್ನ ಪೂರ್ಣ ಜಾತಕ ನೋಡಿ.', 'vd_weak': 'ಕೆಲವೇ ಕೂಟಗಳು ಹೊಂದುತ್ತವೆ.',
    'vd_notRecommended': 'ರಜ್ಜು ಅಥವಾ ವೇಧ ಹೊಂದುವುದಿಲ್ಲ. ಒಟ್ಟು ಅಂಕ ಎಷ್ಟೇ ಇರಲಿ, ಸಂಪ್ರದಾಯ ಇದನ್ನು ಗಂಭೀರ ದೋಷವೆಂದು ಪರಿಗಣಿಸುತ್ತದೆ.',
    'doshaCompat': 'ದೋಷ ಸಾಮ್ಯ', 'balanced': 'ಸಮ', 'unbalanced': 'ಸಮವಲ್ಲ', 'chevBoth': 'ಕುಜ ದೋಷ', 'rkBoth': 'ರಾಹು–ಕೇತು ದೋಷ', 'yes': 'ಇದೆ', 'no': 'ಇಲ್ಲ',
    'compatNote': 'ಇಬ್ಬರಿಗೂ ಒಂದೇ ದೋಷ ಇರುವುದು, ಅಥವಾ ಇಬ್ಬರಿಗೂ ಇಲ್ಲದಿರುವುದು ಒಳ್ಳೆಯದೆಂದು ಸಂಪ್ರದಾಯ ಹೇಳುತ್ತದೆ.', 'bothCharts': 'ಇಬ್ಬರ ಜಾತಕಗಳು',
    'p_dinam': 'ದಿನ ಕೂಟ', 'p_ganam': 'ಗಣ ಕೂಟ', 'p_mahendram': 'ಮಾಹೇಂದ್ರ ಕೂಟ', 'p_streeDeergham': 'ಸ್ತ್ರೀ ದೀರ್ಘ ಕೂಟ', 'p_yoni': 'ಯೋನಿ ಕೂಟ', 'p_rasi': 'ರಾಶಿ ಕೂಟ',
    'p_rasiAdhipathi': 'ರಾಶ್ಯಾಧಿಪತಿ ಕೂಟ', 'p_vasyam': 'ವಶ್ಯ ಕೂಟ', 'p_rajju': 'ರಜ್ಜು ಕೂಟ', 'p_vedhai': 'ವೇಧ ಕೂಟ',
    'm_dinam': 'ದಿನನಿತ್ಯದ ಆರೋಗ್ಯ, ಸಾಮರಸ್ಯ', 'm_ganam': 'ಸ್ವಭಾವ (ದೇವ / ಮನುಷ್ಯ / ರಾಕ್ಷಸ)', 'm_mahendram': 'ಸಂತಾನ, ಸಂಪತ್ತು', 'm_streeDeergham': 'ಪತ್ನಿಯ ಸೌಭಾಗ್ಯ, ಕ್ಷೇಮ',
    'm_yoni': 'ದೈಹಿಕ ಹೊಂದಾಣಿಕೆ', 'm_rasi': 'ಕುಟುಂಬ ಸಾಮರಸ್ಯ, ವಂಶಾಭಿವೃದ್ಧಿ', 'm_rasiAdhipathi': 'ರಾಶ್ಯಾಧಿಪತಿಗಳ ಮೈತ್ರಿ', 'm_vasyam': 'ಪರಸ್ಪರ ಆಕರ್ಷಣೆ, ಪ್ರೀತಿ',
    'm_rajju': 'ದಾಂಪತ್ಯದ ದೀರ್ಘಾಯುಷ್ಯ (ಅತ್ಯಂತ ಮುಖ್ಯ)', 'm_vedhai': 'ಅಡೆತಡೆಗಳಿಂದ ಮುಕ್ತಿ',
    'critical': 'ಮುಖ್ಯ', 'countLbl': 'ಎಣಿಕೆ {n}',
    'gana': ['ದೇವ', 'ಮನುಷ್ಯ', 'ರಾಕ್ಷಸ'], 'rajjuN': ['ಶಿರೋ ರಜ್ಜು', 'ಕಂಠ ರಜ್ಜು', 'ಉದರ ರಜ್ಜು', 'ಕಟಿ ರಜ್ಜು', 'ಪಾದ ರಜ್ಜು'],
    'yoniN': ['ಕುದುರೆ', 'ಆನೆ', 'ಮೇಕೆ', 'ಹಾವು', 'ನಾಯಿ', 'ಬೆಕ್ಕು', 'ಇಲಿ', 'ಹಸು', 'ಕೋಣ', 'ಹುಲಿ', 'ಜಿಂಕೆ', 'ಕೋತಿ', 'ಮುಂಗುಸಿ', 'ಸಿಂಹ'],
    'rasis': ['ಮೇಷ', 'ವೃಷಭ', 'ಮಿಥುನ', 'ಕರ್ಕಾಟಕ', 'ಸಿಂಹ', 'ಕನ್ಯಾ', 'ತುಲಾ', 'ವೃಶ್ಚಿಕ', 'ಧನು', 'ಮಕರ', 'ಕುಂಭ', 'ಮೀನ'],
    'naks': ['ಅಶ್ವಿನಿ', 'ಭರಣಿ', 'ಕೃತ್ತಿಕಾ', 'ರೋಹಿಣಿ', 'ಮೃಗಶಿರಾ', 'ಆರ್ದ್ರಾ', 'ಪುನರ್ವಸು', 'ಪುಷ್ಯ', 'ಆಶ್ಲೇಷಾ', 'ಮಖಾ', 'ಪೂರ್ವಾ ಫಾಲ್ಗುಣಿ', 'ಉತ್ತರಾ ಫಾಲ್ಗುಣಿ', 'ಹಸ್ತ',
             'ಚಿತ್ತಾ', 'ಸ್ವಾತಿ', 'ವಿಶಾಖಾ', 'ಅನುರಾಧಾ', 'ಜ್ಯೇಷ್ಠಾ', 'ಮೂಲಾ', 'ಪೂರ್ವಾಷಾಢಾ', 'ಉತ್ತರಾಷಾಢಾ', 'ಶ್ರವಣ', 'ಧನಿಷ್ಠಾ', 'ಶತಭಿಷಾ', 'ಪೂರ್ವಾಭಾದ್ರಪದ', 'ಉತ್ತರಾಭಾದ್ರಪದ', 'ರೇವತಿ'],
    'pl': {'Sun': 'ರವಿ', 'Moon': 'ಚಂದ್ರ', 'Mars': 'ಕುಜ', 'Mercury': 'ಬುಧ', 'Jupiter': 'ಗುರು', 'Venus': 'ಶುಕ್ರ', 'Saturn': 'ಶನಿ', 'Rahu': 'ರಾಹು', 'Ketu': 'ಕೇತು'},
    'ab': {'Sun': 'ರ', 'Moon': 'ಚಂ', 'Mars': 'ಕು', 'Mercury': 'ಬು', 'Jupiter': 'ಗು', 'Venus': 'ಶು', 'Saturn': 'ಶ', 'Rahu': 'ರಾ', 'Ketu': 'ಕೇ', 'Asc': 'ಲ'}, 'rAb': 'ವ',
    'tithis': ['ಪಾಡ್ಯ', 'ಬಿದಿಗೆ', 'ತದಿಗೆ', 'ಚೌತಿ', 'ಪಂಚಮಿ', 'ಷಷ್ಠಿ', 'ಸಪ್ತಮಿ', 'ಅಷ್ಟಮಿ', 'ನವಮಿ', 'ದಶಮಿ', 'ಏಕಾದಶಿ', 'ದ್ವಾದಶಿ', 'ತ್ರಯೋದಶಿ', 'ಚತುರ್ದಶಿ'],
    'pournami': 'ಹುಣ್ಣಿಮೆ', 'amavasai': 'ಅಮಾವಾಸ್ಯೆ', 'shukla': 'ಶುಕ್ಲ ಪಕ್ಷ', 'krishna': 'ಕೃಷ್ಣ ಪಕ್ಷ',
    'days': ['ಭಾನುವಾರ', 'ಸೋಮವಾರ', 'ಮಂಗಳವಾರ', 'ಬುಧವಾರ', 'ಗುರುವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ'],
    'center': 'ರಾಶಿ', 'centerNav': 'ನವಾಂಶ',
    'weekdayNote': 'ಪಂಚಾಂಗ ದಿನಾಂಕ, ವಾರ ಮತ್ತು ವಿವರಗಳು ಜನ್ಮಸ್ಥಳದ ಸೂರ್ಯೋದಯದಿಂದ ಸೂರ್ಯೋದಯದವರೆಗಿನ ದಿನದಂತೆ.',
    'appPitch': 'Android ಆ್ಯಪ್ — ಜಾಹೀರಾತು ಇಲ್ಲ, ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಸಾಂಪ್ರದಾಯಿಕ ಜಾತಕ ಮುದ್ರಿಸಿ.', 'getApp': 'ಆ್ಯಪ್ ಪಡೆಯಿರಿ · ₹10',
    'printInApp': 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಮುದ್ರಿಸಿ / PDF · ₹10', 'previewWm': 'ಮಾದರಿ · ಶುಭ ಜಾತಕ ಆ್ಯಪ್',
    'heroTitle': 'ನಿಮ್ಮ ಜಾತಕ, ಸಾಂಪ್ರದಾಯಿಕ ರೀತಿಯಲ್ಲಿ', 'heroSub': 'ನಿಖರ ಜಾತಕ, ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ದೈನಂದಿನ ಪಂಚಾಂಗ — ಉಚಿತ, ಕನ್ನಡ ಸೇರಿ 6 ಭಾಷೆಗಳಲ್ಲಿ.',
    'todayLbl': 'ಇಂದು', 'seeFull': 'ಪೂರ್ಣ ಪಂಚಾಂಗ ›', 'panchTitle': 'ದೈನಂದಿನ ಪಂಚಾಂಗ', 'panchSub': 'ನಿಮ್ಮ ಊರಿಗೆ ತಿಥಿ, ನಕ್ಷತ್ರ, ಯೋಗ, ಕರಣ ಮತ್ತು ಶುಭ–ಅಶುಭ ಸಮಯಗಳು.',
    'panchPlace': 'ಊರು', 'panchDate': 'ದಿನಾಂಕ', 'today': 'ಇಂದು',
    'till': 'ವರೆಗೆ', 'then': 'ನಂತರ', 'rahuKalam': 'ರಾಹು ಕಾಲ', 'yamagandam': 'ಯಮಗಂಡ', 'kuligai': 'ಗುಳಿಕ ಕಾಲ', 'abhijit': 'ಅಭಿಜಿತ್ ಮುಹೂರ್ತ',
    'avoid': 'ಶುಭ ಕಾರ್ಯಗಳಿಗೆ ಬೇಡ', 'goodTime': 'ಶುಭ ಸಮಯ', 'nextDay': 'ಮರುದಿನ', 'moonSignToday': 'ಚಂದ್ರ', 'sunSignToday': 'ಸೂರ್ಯ',
    'printPdf': 'ಮುದ್ರಿಸಿ / PDF', 'jathagamHint': 'ನಿಮ್ಮ ಸಂಪ್ರದಾಯದ ಶೈಲಿಯಲ್ಲಿ ಜಾತಕ ಪತ್ರ — ಮುದ್ರಿಸಿ ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಿ.',
    'matchPrintHint': 'ಸಾಂಪ್ರದಾಯಿಕ ಹೊಂದಾಣಿಕೆ ವರದಿ — ಮುದ್ರಿಸಿ ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಿ.',
    'popular': 'ಪ್ರಮುಖ ನಗರಗಳು', 'fromMap': 'ಇನ್ನಷ್ಟು ಸ್ಥಳಗಳು', 'placeSel': 'ಆಯ್ಕೆ', 'placeAuto': 'ಬಳಸುತ್ತಿರುವುದು', 'typeMore': 'ಇನ್ನಷ್ಟು ಊರುಗಳಿಗಾಗಿ ಟೈಪ್ ಮಾಡುತ್ತಿರಿ',
    'noMatch': 'ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಕಾಗುಣಿತ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಕೆಳಗೆ ಅಕ್ಷಾಂಶ, ರೇಖಾಂಶ ನೀಡಿ.',
    'fbTitle': 'ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ತಿಳಿಸಿ', 'fbSub': 'ತಪ್ಪು ಫಲಿತಾಂಶ, ಇಲ್ಲದ ಊರು ಅಥವಾ ಹೊಸ ಆಲೋಚನೆ? ನಿಮ್ಮ ಸಂದೇಶ ನೇರವಾಗಿ ತಯಾರಕರಿಗೆ ತಲುಪುತ್ತದೆ.',
    'fbRate': 'ಶುಭ ಜಾತಕ ಎಷ್ಟು ಉಪಯುಕ್ತವಾಗಿತ್ತು?', 'fbType': 'ವಿಷಯ', 'fbMsg': 'ನಿಮ್ಮ ಸಂದೇಶ', 'fbName': 'ಹೆಸರು (ಐಚ್ಛಿಕ)', 'fbContact': 'ಉತ್ತರ ಬೇಕಿದ್ದರೆ ಫೋನ್ ಅಥವಾ ಇಮೇಲ್ (ಐಚ್ಛಿಕ)',
    'fbSend': 'ಕಳುಹಿಸಿ', 'fbSending': 'ಕಳುಹಿಸುತ್ತಿದೆ…', 'fbThanks': 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ನಮಗೆ ತಲುಪಿದೆ.', 'fbFail': 'ಈಗ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'fbNeedMsg': 'ದಯವಿಟ್ಟು ಒಂದು ಚಿಕ್ಕ ಸಂದೇಶ ಬರೆಯಿರಿ.', 'fbTypes': ['ಸಲಹೆ', 'ತಪ್ಪು ಫಲಿತಾಂಶ', 'ಊರು ಇಲ್ಲ', 'ಮೆಚ್ಚುಗೆ', 'ಇತರೆ'], 'lFeedback': 'ಅಭಿಪ್ರಾಯ',
    'sheetMatchTitle': 'ವಿವಾಹ ಹೊಂದಾಣಿಕೆ', 'sheetGroom': 'ವರ', 'sheetBride': 'ವಧು', 'sheetScore': 'ಹೊಂದಾಣಿಕೆ', 'sheetDosha': 'ದೋಷ ಸಾಮ್ಯ',
    'waSite': 'ಕುಟುಂಬದೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ', 'waHoro': 'ಶುಭ ಜಾತಕದಲ್ಲಿ ನನ್ನ ಜಾತಕ — {name}ರಾಶಿ: {rasi}, ನಕ್ಷತ್ರ: {star}, ಲಗ್ನ: {lagna}. ನಿಮ್ಮ ಜಾತಕವನ್ನು ಉಚಿತವಾಗಿ ನೋಡಿ:',
    'waMatch': 'ಶುಭ ಜಾತಕದಲ್ಲಿ ಹೊಂದಾಣಿಕೆ: {score} — {verdict}. ನಿಮ್ಮ ಹೊಂದಾಣಿಕೆಯನ್ನು ಉಚಿತವಾಗಿ ನೋಡಿ:',
    'waSiteMsg': 'ಉಚಿತ ಜಾತಕ, ವಿವಾಹ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ದೈನಂದಿನ ಪಂಚಾಂಗ — ಕನ್ನಡ, ತಮಿಳು, ತೆಲುಗು, ಮಲಯಾಳಂ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ. ಶುಭ ಜಾತಕ:',
    'visitsLbl': 'ಭೇಟಿಗಳು', 'lGuide': 'ಮಾರ್ಗದರ್ಶಿ', 'lAbout': 'ನಮ್ಮ ಬಗ್ಗೆ', 'lPrivacy': 'ಗೌಪ್ಯತೆ', 'lTerms': 'ನಿಯಮಗಳು', 'adLabel': 'ಜಾಹೀರಾತು',
    'jathagamBtn': 'ಸಾಂಪ್ರದಾಯಿಕ ಜಾತಕ', 'father': 'ತಂದೆಯ ಹೆಸರು', 'mother': 'ತಾಯಿಯ ಹೆಸರು', 'gothram': 'ಗೋತ್ರ (ಐಚ್ಛಿಕ)', 'printNow': 'ಮುದ್ರಿಸಿ', 'close': 'ಮುಚ್ಚಿ',
    'tamilDate': 'ತಮಿಳು ದಿನಾಂಕ', 'starLord': 'ನಕ್ಷತ್ರಾಧಿಪತಿ', 'sunrise': 'ಸೂರ್ಯೋದಯ', 'sunset': 'ಸೂರ್ಯಾಸ್ತ', 'nazhigai': 'ಜನನ ಘಟಿ',
    'beforeSunriseNote': 'ಸೂರ್ಯೋದಯಕ್ಕೆ ಮುನ್ನ ಜನನ, ಆದ್ದರಿಂದ ಪಂಚಾಂಗ ದಿನ ಹಿಂದಿನ ದಿನಾಂಕದ್ದು.',
    'varusham': 'ವರ್ಷ', 'transits': 'ಪ್ರಸ್ತುತ ಗೋಚಾರ', 'transitSub': 'ಇಂದಿನ ಗ್ರಹ ಸ್ಥಿತಿ, ನಿಮ್ಮ ಚಂದ್ರ ರಾಶಿಯಿಂದ ({r}) ಎಣಿಸಿ.', 'fromMoonH': 'ಚಂದ್ರನಿಂದ', 'fromLagnaH': 'ಲಗ್ನದಿಂದ',
    'sadeSati': 'ಸಾಡೇಸಾತಿ (ಏಳೂವರೆ ಶನಿ)', 'sadePart': ['', 'ಮೊದಲ ಹಂತ', 'ಎರಡನೇ ಹಂತ (ಜನ್ಮ ಶನಿ)', 'ಮೂರನೇ ಹಂತ'], 'ashtama': 'ಅಷ್ಟಮ ಶನಿ', 'ardhashtama': 'ಅರ್ಧಾಷ್ಟಮ ಶನಿ',
    'kandaka': 'ಕಂಟಕ ಶನಿ', 'saturnClear': 'ಚಂದ್ರ ರಾಶಿಯಿಂದ ಸಾಡೇಸಾತಿ, ಅಷ್ಟಮ, ಅರ್ಧಾಷ್ಟಮ ಅಥವಾ ಕಂಟಕ ಶನಿ ಇಲ್ಲ.',
    'guruGood': 'ಗುರು ಚಂದ್ರ ರಾಶಿಯಿಂದ ಶುಭ ಸ್ಥಾನದಲ್ಲಿ (2, 5, 7, 9, 11) ಸಂಚರಿಸುತ್ತಿದ್ದಾರೆ.', 'guruNeutral': 'ಈ ಅವಧಿಯಲ್ಲಿ ಗುರು ಗೋಚಾರ ಅಷ್ಟು ಅನುಕೂಲವಾಗಿಲ್ಲ.',
    'share': 'ಹಂಚಿಕೆ ಲಿಂಕ್ ನಕಲಿಸಿ', 'copied': 'ಲಿಂಕ್ ನಕಲಾಯಿತು', 'nodeType': 'ರಾಹು / ಕೇತು', 'nodeMean': 'ಸರಾಸರಿ (Mean)', 'nodeTrue': 'ಸ್ಪಷ್ಟ (True)',
    'rulesNote': 'ನಿಯಮಗಳು ಸಾಮಾನ್ಯ ದಕ್ಷಿಣ ಭಾರತೀಯ (ತಿರುಕ್ಕಣಿತ) ಪದ್ಧತಿಯಂತೆ: ವಧುವಿನ ನಕ್ಷತ್ರದಿಂದ ವರನ ನಕ್ಷತ್ರದವರೆಗೆ ಎಣಿಕೆ; ರಜ್ಜು ಮತ್ತು ವೇಧ ನಿರ್ಣಾಯಕ. ಕೆಲವು ನಿಯಮಗಳಲ್ಲಿ ಜ್ಯೋತಿಷಿಗಳಲ್ಲಿ ಭಿನ್ನಾಭಿಪ್ರಾಯವಿದೆ.',
    'langName': 'ಕನ್ನಡ', 'langLabel': 'ಭಾಷೆ', 'tradLabel': 'ಸಂಪ್ರದಾಯ', 'tr_ta': 'ತಮಿಳು', 'tr_ml': 'ಕೇರಳ', 'tr_te': 'ತೆಲುಗು', 'tr_kn': 'ಕನ್ನಡ', 'tr_hi': 'ಉತ್ತರ ಭಾರತ',
    'chartStyle': 'ಕುಂಡಲಿ ಶೈಲಿ', 'southStyle': 'ದಕ್ಷಿಣ ಭಾರತ', 'northStyle': 'ಉತ್ತರ ಭಾರತ',
    'cal_ta': 'ತಮಿಳು ದಿನಾಂಕ', 'cal_ml': 'ಮಲಯಾಳಂ ದಿನಾಂಕ', 'cal_te': 'ತೆಲುಗು ಪಂಚಾಂಗ', 'cal_kn': 'ಕನ್ನಡ ಪಂಚಾಂಗ', 'cal_hi': 'ಹಿಂದೂ ಪಂಚಾಂಗ',
    'lunarMonths': ['ಚೈತ್ರ', 'ವೈಶಾಖ', 'ಜ್ಯೇಷ್ಠ', 'ಆಷಾಢ', 'ಶ್ರಾವಣ', 'ಭಾದ್ರಪದ', 'ಆಶ್ವಯುಜ', 'ಕಾರ್ತಿಕ', 'ಮಾರ್ಗಶಿರ', 'ಪುಷ್ಯ', 'ಮಾಘ', 'ಫಾಲ್ಗುಣ'],
    'adhika': 'ಅಧಿಕ', 'samvFmt': '{name} ನಾಮ ಸಂವತ್ಸರ', 'shakaFmt': 'ಶಾಲಿವಾಹನ ಶಕೆ {n}', 'vikramFmt': 'ವಿಕ್ರಮ ಸಂವತ್ {n}', 'kollamFmt': 'ಕೊಲ್ಲಂ ವರ್ಷ {n}',
    'pakShort': ['ಶುಕ್ಲ', 'ಕೃಷ್ಣ'],
    'poruthamTab': '10 ಕೂಟಗಳು', 'gunaTab': '36 ಗುಣಗಳು (ಅಷ್ಟಕೂಟ)',
    'k_varna': 'ವರ್ಣ', 'k_vashya': 'ವಶ್ಯ', 'k_tara': 'ತಾರಾ', 'k_yoni': 'ಯೋನಿ', 'k_maitri': 'ಗ್ರಹ ಮೈತ್ರಿ', 'k_gana': 'ಗಣ', 'k_bhakoot': 'ಭಕೂಟ (ರಾಶಿ)', 'k_nadi': 'ನಾಡಿ',
    'mk_varna': 'ಆಧ್ಯಾತ್ಮಿಕ, ವೃತ್ತಿ ಹೊಂದಾಣಿಕೆ', 'mk_vashya': 'ಪರಸ್ಪರ ಆಕರ್ಷಣೆ', 'mk_tara': 'ಆರೋಗ್ಯ, ಅದೃಷ್ಟ', 'mk_yoni': 'ದೈಹಿಕ ಹೊಂದಾಣಿಕೆ',
    'mk_maitri': 'ಮಾನಸಿಕ ಹೊಂದಾಣಿಕೆ, ಸ್ನೇಹ', 'mk_gana': 'ಸ್ವಭಾವ', 'mk_bhakoot': 'ಕುಟುಂಬ ಕ್ಷೇಮ, ಸಂಪತ್ತು, ಪ್ರೀತಿ', 'mk_nadi': 'ಆರೋಗ್ಯ, ಸಂತಾನ (ಅತ್ಯಂತ ಮುಖ್ಯ)',
    'points': 'ಗುಣಗಳು', 'gunaOutOf': '36 ರಲ್ಲಿ', 'gunaScore': 'ಗುಣ ಮೇಳನ',
    'gvd_excellent': 'ಎಂಟೂ ಕೂಟಗಳಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ.', 'gvd_good': '36 ಗುಣ ಪದ್ಧತಿಯಲ್ಲಿ ಉತ್ತಮ ಹೊಂದಾಣಿಕೆ.',
    'gvd_average': 'ಸ್ವೀಕಾರಾರ್ಹ (18 ಅಥವಾ ಹೆಚ್ಚು), ಆದರೆ ನಿರ್ಧಾರಕ್ಕೆ ಮುನ್ನ ಪೂರ್ಣ ಜಾತಕ ನೋಡಿ.',
    'gvd_notRecommended': '18 ಕ್ಕಿಂತ ಕಡಿಮೆ ಗುಣಗಳು; ವಿವರವಾದ ಜಾತಕ ಪರಿಶೀಲನೆಯಿಲ್ಲದೆ ಸಂಪ್ರದಾಯ ಇದನ್ನು ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ.',
    'nadiDosha': 'ನಾಡಿ ದೋಷ', 'nadiDoshaNote': 'ಇಬ್ಬರದೂ ಒಂದೇ ನಾಡಿ; ಸಂಪ್ರದಾಯದಲ್ಲಿ ಇದು ಗಂಭೀರ ದೋಷ.', 'bhakootDosha': 'ಭಕೂಟ ದೋಷ',
    'doshaCancelledGen': 'ಇದೆ, ಆದರೆ ಸಾಂಪ್ರದಾಯಿಕ ವಿನಾಯಿತಿಯಿಂದ ಪರಿಹಾರ',
    'varnaN': ['', 'ಶೂದ್ರ', 'ವೈಶ್ಯ', 'ಕ್ಷತ್ರಿಯ', 'ಬ್ರಾಹ್ಮಣ'], 'vashyaN': ['ಚತುಷ್ಪಾದ', 'ಮಾನವ', 'ಜಲಚರ', 'ವನಚರ', 'ಕೀಟ'], 'nadiN': ['ಆದಿ', 'ಮಧ್ಯ', 'ಅಂತ್ಯ'],
    'gunaRules': 'ಅಷ್ಟಕೂಟ (ಗುಣ ಮೇಳನ): 8 ಕೂಟಗಳು, 36 ಗುಣಗಳು. 18 ಅಥವಾ ಹೆಚ್ಚು ಸ್ವೀಕಾರಾರ್ಹ; ನಾಡಿ ಮತ್ತು ಭಕೂಟ ದೋಷಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ನೋಡಲಾಗುತ್ತದೆ. ಕೆಲವು ಅಂಶಗಳಲ್ಲಿ ಸಂಪ್ರದಾಯಗಳ ನಡುವೆ ಭಿನ್ನತೆ ಇದೆ.',
    'papaTitle': 'ಪಾಪ ಸಾಮ್ಯ (ಕೇರಳ)', 'papaPts': '{n} ಪಾಪ ಅಂಕಗಳು', 'papaOk': 'ಸಮ — ವಧುವಿನ ಪಾಪ ಅಂಕಗಳು ವರನಿಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ.', 'papaBad': 'ಸಮವಲ್ಲ — ವಧುವಿಗೆ ವರನಿಗಿಂತ ಹೆಚ್ಚು ಪಾಪ ಅಂಕಗಳಿವೆ.',
    'papaRule': 'ಲಗ್ನ, ಚಂದ್ರ ಮತ್ತು ಶುಕ್ರನಿಂದ 1, 2, 4, 7, 8, 12ನೇ ಭಾವಗಳಲ್ಲಿ ರವಿ, ಕುಜ, ಶನಿ, ರಾಹು; ಪ್ರತಿಯೊಂದಕ್ಕೂ ಒಂದು ಅಂಕ.',
}

ML = {
    'appName': 'ശുഭ ജാതകം', 'tagline': 'നിങ്ങളുടെ ഭാഷയിൽ ജാതകം, പൊരുത്തം, പഞ്ചാംഗം', 'tabHoro': 'ജാതകം', 'tabMatch': 'വിവാഹപ്പൊരുത്തം', 'tabPanch': 'പഞ്ചാംഗം',
    'horoTitle': 'ജനന ജാതകം', 'horoSub': 'ജനന വിവരങ്ങൾ നൽകുക. ലാഹിരി അയനാംശം; ചക്രശൈലിയും പഞ്ചാംഗവും നിങ്ങളുടെ സമ്പ്രദായപ്രകാരം.',
    'matchTitle': 'വിവാഹപ്പൊരുത്തം', 'matchSub': 'വരന്റെയും വധുവിന്റെയും ജനന വിവരങ്ങൾ നൽകുക. 10 പൊരുത്തവും പാപസാമ്യവും, 36 ഗുണ മേളനവും കാണാം.',
    'makeChart': 'ജാതകം കാണുക', 'doMatch': 'പൊരുത്തം നോക്കുക', 'name': 'പേര്', 'gender': 'ലിംഗം', 'male': 'പുരുഷൻ', 'female': 'സ്ത്രീ',
    'dob': 'ജനന തീയതി', 'tob': 'ജനന സമയം', 'pob': 'ജനന സ്ഥലം',
    'placeHint': 'സ്ഥലത്തിന്റെ പേര് ടൈപ്പ് ചെയ്ത് പട്ടികയിൽനിന്ന് തിരഞ്ഞെടുക്കുക', 'advanced': 'അക്ഷാംശം, രേഖാംശം, സമയമേഖല', 'lat': 'അക്ഷാംശം', 'lon': 'രേഖാംശം',
    'tz': 'UTC വ്യത്യാസം (ഉദാ. +05:30)',
    'boy': 'വരൻ', 'girl': 'വധു', 'searching': 'തിരയുന്നു…', 'noPlace': 'സ്ഥലം കണ്ടെത്തിയില്ല — താഴെ അക്ഷാംശം/രേഖാംശം നൽകുക.',
    'pickPlace': 'ദയവായി പട്ടികയിൽനിന്ന് സ്ഥലം തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ അക്ഷാംശം നൽകുക.', 'fillAll': 'ദയവായി തീയതി, സമയം, സ്ഥലം എന്നിവ നൽകുക.',
    'footer': 'ഗണനം: ലാഹിരി അയനാംശം, ശരാശരി രാഹു/കേതു, രാശി ഭാവ രീതി, വിംശോത്തരി ദശ. ജ്യോതിഷം ഒരു പാരമ്പര്യ വിശ്വാസമാണ്; വൈദ്യ, നിയമ, സാമ്പത്തിക തീരുമാനങ്ങൾക്ക് ഇതിനെ മാത്രം ആശ്രയിക്കരുത്.',
    'aiSettings': 'AI ഫല ക്രമീകരണങ്ങൾ', 'aiSettingsSub': 'ഫലം Google Gemini നിങ്ങളുടെ സ്വന്തം API key ഉപയോഗിച്ച് എഴുതുന്നു. Key നിങ്ങളുടെ ബ്രൗസറിൽനിന്ന് നേരിട്ട് Google-ലേക്ക് മാത്രം പോകുന്നു.',
    'apiKey': 'Gemini API key', 'getKey': 'Google AI Studio-യിൽനിന്ന് സൗജന്യ key നേടുക ↗', 'model': 'മോഡൽ', 'remember': 'ഈ ബ്രൗസറിൽ key ഓർമ്മിക്കുക',
    'save': 'സംരക്ഷിക്കുക', 'cancel': 'റദ്ദാക്കുക', 'clearKey': 'Key നീക്കുക',
    'summary': 'പ്രധാന വിവരങ്ങൾ', 'lagna': 'ലഗ്നം', 'rasi': 'കൂറ് (ചന്ദ്രരാശി)', 'star': 'നക്ഷത്രം', 'tamilMonth': 'തമിഴ് മാസം', 'tithi': 'തിഥി', 'yoga': 'യോഗം',
    'karana': 'കരണം', 'weekday': 'ആഴ്ച', 'ayan': 'അയനാംശം',
    'rasiChart': 'രാശിചക്രം', 'navChart': 'നവാംശചക്രം', 'planets': 'ഗ്രഹനില', 'planet': 'ഗ്രഹം', 'sign': 'രാശി', 'degree': 'ഡിഗ്രി', 'house': 'ഭാവം',
    'starPada': 'നക്ഷത്രം · പാദം', 'navamsa': 'നവാംശം', 'status': 'നില',
    'exalted': 'ഉച്ചം', 'debilitated': 'നീചം', 'own': 'സ്വക്ഷേത്രം', 'retro': 'വക്രം', 'combust': 'മൗഢ്യം',
    'dasa': 'വിംശോത്തരി ദശ', 'dasaBal': 'ജനന സമയത്തെ ദശാശിഷ്ടം', 'mahadasa': 'മഹാദശ', 'from': 'ആരംഭം', 'to': 'അവസാനം', 'current': 'നടപ്പ്',
    'bhuktis': 'നടപ്പ് ദശയിലെ അപഹാരങ്ങൾ', 'bhukti': 'അപഹാരം',
    'doshas': 'ദോഷ പരിശോധന', 'chevvai': 'ചൊവ്വാദോഷം', 'rahuKetu': 'രാഹു–കേതു (സർപ്പ) ദോഷം', 'kalaSarpa': 'കാലസർപ്പ യോഗം',
    'present': 'ഉണ്ട്', 'absent': 'ഇല്ല', 'cancelled': 'ഉണ്ട്, പക്ഷേ പരിഹൃതം',
    'chevDet': '{ref}-ൽനിന്ന് {h}-ാം ഭാവത്തിൽ ചൊവ്വ.', 'chevNone': 'ലഗ്നം അല്ലെങ്കിൽ ചന്ദ്രനിൽനിന്ന് {houses} ഭാവങ്ങളിൽ ചൊവ്വ ഇല്ല.',
    'chevCancel': ' ചൊവ്വ നിൽക്കുന്ന രാശി കാരണം ദോഷം പരിഹൃതമാണ്.', 'fromLagna': 'ലഗ്നം', 'fromMoon': 'ചന്ദ്രൻ',
    'rkDet': 'രാഹു {r}-ാം ഭാവത്തിൽ, കേതു {k}-ാം ഭാവത്തിൽ.', 'rkRule': 'ലഗ്നത്തിൽനിന്ന് 1, 2, 7, 8 ഭാവങ്ങളിൽ രാഹുവോ കേതുവോ ഉണ്ടെങ്കിൽ കണക്കാക്കുന്നു.',
    'ksDet': 'ഏഴു ഗ്രഹങ്ങളും രാഹു–കേതു അച്ചുതണ്ടിന്റെ ഒരേ വശത്താണ്.', 'ksNone': 'ഗ്രഹങ്ങൾ രാഹു–കേതു അച്ചുതണ്ടിന്റെ ഇരുവശത്തുമുണ്ട്.',
    'aiTitle': 'ജ്യോതിഷിയുടെ ഫലം', 'aiBtn': 'എന്റെ ഫലം എഴുതുക', 'aiMatchBtn': 'പൊരുത്ത വിശകലനം എഴുതുക',
    'aiNeedKey': 'എഴുതിയ ഫലത്തിന് ക്രമീകരണങ്ങളിൽ (ഗിയർ ഐക്കൺ) Gemini API key ചേർക്കുക.', 'aiWorking': 'എഴുതുന്നു…', 'aiRetry': 'വീണ്ടും ശ്രമിക്കുക',
    'print': 'പ്രിന്റ് / PDF', 'years': 'വർഷം', 'yrs': 'വ', 'mos': 'മാ',
    'matchScore': 'പൊരുത്തം', 'outOf': '10-ൽ', 'poruthams': '10 പൊരുത്തങ്ങൾ', 'porutham': 'പൊരുത്തം', 'result': 'ഫലം', 'meaning': 'സൂചിപ്പിക്കുന്നത്',
    'good': 'ഉത്തമം', 'medium': 'മധ്യമം', 'bad': 'പൊരുത്തമില്ല',
    'v_excellent': 'ഉത്തമ പൊരുത്തം', 'v_good': 'നല്ല പൊരുത്തം', 'v_average': 'സാധാരണ പൊരുത്തം', 'v_weak': 'കുറഞ്ഞ പൊരുത്തം', 'v_notRecommended': 'പാരമ്പര്യപ്രകാരം ശുപാർശ ചെയ്യുന്നില്ല',
    'vd_excellent': 'രജ്ജുവും വേധവും ഉൾപ്പെടെ മിക്ക പൊരുത്തങ്ങളും ഉണ്ട്.', 'vd_good': 'സ്വീകാര്യമായ പൊരുത്തം; രജ്ജുവും വേധവും ശരിയാണ്.',
    'vd_average': 'ചില പൊരുത്തങ്ങൾ കുറവാണ്; തീരുമാനത്തിനു മുൻപ് മുഴുവൻ ജാതകവും നോക്കുക.', 'vd_weak': 'വളരെ കുറച്ച് പൊരുത്തങ്ങളേ ഉള്ളൂ.',
    'vd_notRecommended': 'രജ്ജുവോ വേധമോ ചേരുന്നില്ല. ആകെ എണ്ണം എത്രയായാലും പാരമ്പര്യം ഇതിനെ ഗുരുതര ദോഷമായി കാണുന്നു.',
    'doshaCompat': 'ദോഷസാമ്യം', 'balanced': 'സമം', 'unbalanced': 'സമമല്ല', 'chevBoth': 'ചൊവ്വാദോഷം', 'rkBoth': 'രാഹു–കേതു ദോഷം', 'yes': 'ഉണ്ട്', 'no': 'ഇല്ല',
    'compatNote': 'ഇരുവർക്കും ഒരേ ദോഷം ഉണ്ടാകുന്നതോ ഇരുവർക്കും ഇല്ലാത്തതോ നല്ലതെന്ന് പാരമ്പര്യം പറയുന്നു.', 'bothCharts': 'ഇരുവരുടെയും ജാതകം',
    'p_dinam': 'ദിനപ്പൊരുത്തം', 'p_ganam': 'ഗണപ്പൊരുത്തം', 'p_mahendram': 'മാഹേന്ദ്രപ്പൊരുത്തം', 'p_streeDeergham': 'സ്ത്രീദീർഘപ്പൊരുത്തം', 'p_yoni': 'യോനിപ്പൊരുത്തം',
    'p_rasi': 'രാശിപ്പൊരുത്തം', 'p_rasiAdhipathi': 'രാശ്യാധിപപ്പൊരുത്തം', 'p_vasyam': 'വശ്യപ്പൊരുത്തം', 'p_rajju': 'രജ്ജുപ്പൊരുത്തം', 'p_vedhai': 'വേധപ്പൊരുത്തം',
    'm_dinam': 'ദൈനംദിന ആരോഗ്യം, ഐക്യം', 'm_ganam': 'സ്വഭാവം (ദേവ / മനുഷ്യ / രാക്ഷസ)', 'm_mahendram': 'സന്താനം, ഐശ്വര്യം', 'm_streeDeergham': 'ഭാര്യയുടെ സൗഭാഗ്യം, ക്ഷേമം',
    'm_yoni': 'ശാരീരിക പൊരുത്തം', 'm_rasi': 'കുടുംബ ഐക്യം, വംശവൃദ്ധി', 'm_rasiAdhipathi': 'രാശ്യാധിപന്മാരുടെ മൈത്രി', 'm_vasyam': 'പരസ്പര ആകർഷണം, സ്നേഹം',
    'm_rajju': 'ദാമ്പത്യ ദീർഘായുസ്സ് (ഏറ്റവും പ്രധാനം)', 'm_vedhai': 'തടസ്സങ്ങളിൽനിന്നുള്ള മോചനം',
    'critical': 'പ്രധാനം', 'countLbl': 'എണ്ണം {n}',
    'gana': ['ദേവ', 'മനുഷ്യ', 'രാക്ഷസ'], 'rajjuN': ['ശിരോരജ്ജു', 'കണ്ഠരജ്ജു', 'ഉദരരജ്ജു', 'കടിരജ്ജു', 'പാദരജ്ജു'],
    'yoniN': ['കുതിര', 'ആന', 'ആട്', 'പാമ്പ്', 'നായ', 'പൂച്ച', 'എലി', 'പശു', 'പോത്ത്', 'കടുവ', 'മാൻ', 'കുരങ്ങ്', 'കീരി', 'സിംഹം'],
    'rasis': ['മേടം', 'ഇടവം', 'മിഥുനം', 'കർക്കടകം', 'ചിങ്ങം', 'കന്നി', 'തുലാം', 'വൃശ്ചികം', 'ധനു', 'മകരം', 'കുംഭം', 'മീനം'],
    'naks': ['അശ്വതി', 'ഭരണി', 'കാർത്തിക', 'രോഹിണി', 'മകയിരം', 'തിരുവാതിര', 'പുണർതം', 'പൂയം', 'ആയില്യം', 'മകം', 'പൂരം', 'ഉത്രം', 'അത്തം', 'ചിത്തിര',
             'ചോതി', 'വിശാഖം', 'അനിഴം', 'തൃക്കേട്ട', 'മൂലം', 'പൂരാടം', 'ഉത്രാടം', 'തിരുവോണം', 'അവിട്ടം', 'ചതയം', 'പൂരുരുട്ടാതി', 'ഉത്രട്ടാതി', 'രേവതി'],
    'pl': {'Sun': 'സൂര്യൻ', 'Moon': 'ചന്ദ്രൻ', 'Mars': 'ചൊവ്വ', 'Mercury': 'ബുധൻ', 'Jupiter': 'വ്യാഴം', 'Venus': 'ശുക്രൻ', 'Saturn': 'ശനി', 'Rahu': 'രാഹു', 'Ketu': 'കേതു'},
    'ab': {'Sun': 'സൂ', 'Moon': 'ച', 'Mars': 'ചൊ', 'Mercury': 'ബു', 'Jupiter': 'വ്യാ', 'Venus': 'ശു', 'Saturn': 'ശ', 'Rahu': 'രാ', 'Ketu': 'കേ', 'Asc': 'ല'}, 'rAb': 'വ',
    'tithis': ['പ്രഥമ', 'ദ്വിതീയ', 'തൃതീയ', 'ചതുർത്ഥി', 'പഞ്ചമി', 'ഷഷ്ഠി', 'സപ്തമി', 'അഷ്ടമി', 'നവമി', 'ദശമി', 'ഏകാദശി', 'ദ്വാദശി', 'ത്രയോദശി', 'ചതുർദശി'],
    'pournami': 'പൗർണ്ണമി', 'amavasai': 'അമാവാസി', 'shukla': 'വെളുത്ത പക്ഷം', 'krishna': 'കറുത്ത പക്ഷം',
    'days': ['ഞായർ', 'തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി'],
    'center': 'രാശി', 'centerNav': 'നവാംശം',
    'weekdayNote': 'പഞ്ചാംഗ തീയതിയും ആഴ്ചയും വിവരങ്ങളും ജനന സ്ഥലത്തെ ഉദയം മുതൽ ഉദയം വരെയുള്ള ദിവസം അനുസരിച്ചാണ്.',
    'appPitch': 'Android ആപ്പ് — പരസ്യമില്ല, ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കും, പാരമ്പര്യ ജാതകം പ്രിന്റ് ചെയ്യാം.', 'getApp': 'ആപ്പ് നേടുക · ₹10',
    'printInApp': 'ആപ്പിൽ പ്രിന്റ് / PDF · ₹10', 'previewWm': 'മാതൃക · ശുഭ ജാതകം ആപ്പ്',
    'heroTitle': 'നിങ്ങളുടെ ജാതകം, പാരമ്പര്യ രീതിയിൽ', 'heroSub': 'കൃത്യമായ ജാതകം, വിവാഹപ്പൊരുത്തം, ദിവസ പഞ്ചാംഗം — സൗജന്യം, മലയാളം ഉൾപ്പെടെ 6 ഭാഷകളിൽ.',
    'todayLbl': 'ഇന്ന്', 'seeFull': 'മുഴുവൻ പഞ്ചാംഗം ›', 'panchTitle': 'ദിവസ പഞ്ചാംഗം', 'panchSub': 'നിങ്ങളുടെ സ്ഥലത്തെ തിഥി, നക്ഷത്രം, യോഗം, കരണം, ശുഭ–അശുഭ സമയങ്ങൾ.',
    'panchPlace': 'സ്ഥലം', 'panchDate': 'തീയതി', 'today': 'ഇന്ന്',
    'till': 'വരെ', 'then': 'തുടർന്ന്', 'rahuKalam': 'രാഹുകാലം', 'yamagandam': 'യമകണ്ടകം', 'kuligai': 'ഗുളികകാലം', 'abhijit': 'അഭിജിത് മുഹൂർത്തം',
    'avoid': 'ശുഭകാര്യങ്ങൾ ഒഴിവാക്കുക', 'goodTime': 'ശുഭസമയം', 'nextDay': 'അടുത്ത ദിവസം', 'moonSignToday': 'ചന്ദ്രൻ', 'sunSignToday': 'സൂര്യൻ',
    'printPdf': 'പ്രിന്റ് / PDF', 'jathagamHint': 'നിങ്ങളുടെ സമ്പ്രദായ ശൈലിയിലുള്ള ജാതകപത്രം — പ്രിന്റ് ചെയ്യാം അല്ലെങ്കിൽ PDF ആയി സൂക്ഷിക്കാം.',
    'matchPrintHint': 'പാരമ്പര്യ പൊരുത്ത റിപ്പോർട്ട് — പ്രിന്റ് ചെയ്യാം അല്ലെങ്കിൽ PDF ആയി സൂക്ഷിക്കാം.',
    'popular': 'പ്രധാന നഗരങ്ങൾ', 'fromMap': 'കൂടുതൽ സ്ഥലങ്ങൾ', 'placeSel': 'തിരഞ്ഞെടുത്തത്', 'placeAuto': 'ഉപയോഗിക്കുന്നത്', 'typeMore': 'കൂടുതൽ സ്ഥലങ്ങൾക്ക് ടൈപ്പ് ചെയ്യുക',
    'noMatch': 'സ്ഥലം കണ്ടെത്തിയില്ല. മറ്റൊരു അക്ഷരവിന്യാസം ശ്രമിക്കുക, അല്ലെങ്കിൽ താഴെ അക്ഷാംശവും രേഖാംശവും നൽകുക.',
    'fbTitle': 'നിങ്ങളുടെ അഭിപ്രായം പറയൂ', 'fbSub': 'തെറ്റായ ഫലം, ഇല്ലാത്ത സ്ഥലം, പുതിയ ആശയം? നിങ്ങളുടെ സന്ദേശം നേരിട്ട് നിർമ്മാതാവിന് ലഭിക്കും.',
    'fbRate': 'ശുഭ ജാതകം എത്രത്തോളം ഉപകാരപ്പെട്ടു?', 'fbType': 'വിഷയം', 'fbMsg': 'നിങ്ങളുടെ സന്ദേശം', 'fbName': 'പേര് (ഐച്ഛികം)',
    'fbContact': 'മറുപടി വേണമെങ്കിൽ ഫോൺ അല്ലെങ്കിൽ ഇമെയിൽ (ഐച്ഛികം)', 'fbSend': 'അയയ്ക്കുക', 'fbSending': 'അയയ്ക്കുന്നു…', 'fbThanks': 'നന്ദി! നിങ്ങളുടെ അഭിപ്രായം ലഭിച്ചു.',
    'fbFail': 'ഇപ്പോൾ അയയ്ക്കാനായില്ല. അൽപ്പസമയം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.', 'fbNeedMsg': 'ദയവായി ഒരു ചെറിയ സന്ദേശം എഴുതുക.',
    'fbTypes': ['നിർദ്ദേശം', 'തെറ്റായ ഫലം', 'സ്ഥലം ഇല്ല', 'അഭിനന്ദനം', 'മറ്റുള്ളവ'], 'lFeedback': 'അഭിപ്രായം',
    'sheetMatchTitle': 'വിവാഹപ്പൊരുത്തം', 'sheetGroom': 'വരൻ', 'sheetBride': 'വധു', 'sheetScore': 'പൊരുത്തം', 'sheetDosha': 'ദോഷസാമ്യം',
    'waSite': 'കുടുംബവുമായി പങ്കിടുക', 'waHoro': 'ശുഭ ജാതകത്തിൽ എന്റെ ജാതകം — {name}കൂറ്: {rasi}, നക്ഷത്രം: {star}, ലഗ്നം: {lagna}. നിങ്ങളുടേതും സൗജന്യമായി കാണൂ:',
    'waMatch': 'ശുഭ ജാതകത്തിൽ പൊരുത്തം: {score} — {verdict}. നിങ്ങളുടെ പൊരുത്തവും സൗജന്യമായി നോക്കൂ:',
    'waSiteMsg': 'സൗജന്യ ജാതകം, വിവാഹപ്പൊരുത്തം, ദിവസ പഞ്ചാംഗം — മലയാളം, തമിഴ്, തെലുങ്ക്, കന്നഡ, ഹിന്ദി, ഇംഗ്ലീഷ് ഭാഷകളിൽ. ശുഭ ജാതകം:',
    'visitsLbl': 'സന്ദർശനങ്ങൾ', 'lGuide': 'വഴികാട്ടി', 'lAbout': 'ഞങ്ങളെക്കുറിച്ച്', 'lPrivacy': 'സ്വകാര്യത', 'lTerms': 'നിബന്ധനകൾ', 'adLabel': 'പരസ്യം',
    'jathagamBtn': 'പാരമ്പര്യ ജാതകം', 'father': 'അച്ഛന്റെ പേര്', 'mother': 'അമ്മയുടെ പേര്', 'gothram': 'ഗോത്രം / കുടുംബം (ഐച്ഛികം)', 'printNow': 'പ്രിന്റ്', 'close': 'അടയ്ക്കുക',
    'tamilDate': 'തമിഴ് തീയതി', 'starLord': 'നക്ഷത്രനാഥൻ', 'sunrise': 'ഉദയം', 'sunset': 'അസ്തമയം', 'nazhigai': 'ഉദയാൽപരം നാഴിക',
    'beforeSunriseNote': 'ഉദയത്തിനു മുൻപ് ജനനം, അതിനാൽ പഞ്ചാംഗ ദിവസം തലേന്നത്തേതാണ്.',
    'varusham': 'വർഷം', 'transits': 'നടപ്പ് ഗോചരം', 'transitSub': 'ഇന്നത്തെ ഗ്രഹനില, നിങ്ങളുടെ കൂറിൽനിന്ന് ({r}) എണ്ണി.', 'fromMoonH': 'കൂറിൽനിന്ന്', 'fromLagnaH': 'ലഗ്നത്തിൽനിന്ന്',
    'sadeSati': 'ഏഴരശ്ശനി', 'sadePart': ['', 'ഒന്നാം ഘട്ടം', 'രണ്ടാം ഘട്ടം (ജന്മശനി)', 'മൂന്നാം ഘട്ടം'], 'ashtama': 'അഷ്ടമശനി', 'ardhashtama': 'അർദ്ധാഷ്ടമശനി',
    'kandaka': 'കണ്ടകശനി', 'saturnClear': 'കൂറിൽനിന്ന് ഏഴരശ്ശനി, അഷ്ടമശനി, കണ്ടകശനി ഒന്നുമില്ല.',
    'guruGood': 'വ്യാഴം കൂറിൽനിന്ന് ശുഭ ഭാവത്തിൽ (2, 5, 7, 9, 11) സഞ്ചരിക്കുന്നു.', 'guruNeutral': 'ഈ കാലയളവിൽ വ്യാഴത്തിന്റെ ഗോചരം അത്ര അനുകൂലമല്ല.',
    'share': 'പങ്കിടൽ ലിങ്ക് പകർത്തുക', 'copied': 'ലിങ്ക് പകർത്തി', 'nodeType': 'രാഹു / കേതു', 'nodeMean': 'ശരാശരി (Mean)', 'nodeTrue': 'സ്ഫുടം (True)',
    'rulesNote': 'നിയമങ്ങൾ സാധാരണ ദക്ഷിണേന്ത്യൻ രീതി പ്രകാരം: വധുവിന്റെ നക്ഷത്രം മുതൽ വരന്റെ നക്ഷത്രം വരെ എണ്ണുന്നു; രജ്ജുവും വേധവും നിർണ്ണായകം. ചില നിയമങ്ങളിൽ ജ്യോതിഷികൾക്കിടയിൽ വ്യത്യാസമുണ്ട്.',
    'langName': 'മലയാളം', 'langLabel': 'ഭാഷ', 'tradLabel': 'സമ്പ്രദായം', 'tr_ta': 'തമിഴ്', 'tr_ml': 'കേരളം', 'tr_te': 'തെലുങ്ക്', 'tr_kn': 'കന്നഡ', 'tr_hi': 'ഉത്തരേന്ത്യൻ',
    'chartStyle': 'ചക്രശൈലി', 'southStyle': 'ദക്ഷിണേന്ത്യൻ', 'northStyle': 'ഉത്തരേന്ത്യൻ',
    'cal_ta': 'തമിഴ് തീയതി', 'cal_ml': 'മലയാളം തീയതി', 'cal_te': 'തെലുങ്ക് പഞ്ചാംഗം', 'cal_kn': 'കന്നഡ പഞ്ചാംഗം', 'cal_hi': 'ഹിന്ദു പഞ്ചാംഗം',
    'lunarMonths': ['ചൈത്രം', 'വൈശാഖം', 'ജ്യേഷ്ഠം', 'ആഷാഢം', 'ശ്രാവണം', 'ഭാദ്രപദം', 'ആശ്വിനം', 'കാർത്തികം', 'മാർഗശീർഷം', 'പൗഷം', 'മാഘം', 'ഫാൽഗുനം'],
    'malMonths': ['മേടം', 'ഇടവം', 'മിഥുനം', 'കർക്കടകം', 'ചിങ്ങം', 'കന്നി', 'തുലാം', 'വൃശ്ചികം', 'ധനു', 'മകരം', 'കുംഭം', 'മീനം'],
    'adhika': 'അധിക', 'samvFmt': '{name} സംവത്സരം', 'shakaFmt': 'ശകവർഷം {n}', 'vikramFmt': 'വിക്രമ സംവത് {n}', 'kollamFmt': 'കൊല്ലവർഷം {n}',
    'pakShort': ['വെളുത്ത', 'കറുത്ത'],
    'poruthamTab': '10 പൊരുത്തം', 'gunaTab': '36 ഗുണം (അഷ്ടകൂടം)',
    'k_varna': 'വർണ്ണം', 'k_vashya': 'വശ്യം', 'k_tara': 'താര', 'k_yoni': 'യോനി', 'k_maitri': 'ഗ്രഹമൈത്രി', 'k_gana': 'ഗണം', 'k_bhakoot': 'ഭകൂടം (രാശി)', 'k_nadi': 'നാഡി',
    'mk_varna': 'ആത്മീയ, തൊഴിൽ പൊരുത്തം', 'mk_vashya': 'പരസ്പര ആകർഷണം', 'mk_tara': 'ആരോഗ്യം, ഭാഗ്യം', 'mk_yoni': 'ശാരീരിക പൊരുത്തം',
    'mk_maitri': 'മാനസിക പൊരുത്തം, സൗഹൃദം', 'mk_gana': 'സ്വഭാവം', 'mk_bhakoot': 'കുടുംബക്ഷേമം, ഐശ്വര്യം, സ്നേഹം', 'mk_nadi': 'ആരോഗ്യം, സന്താനം (ഏറ്റവും പ്രധാനം)',
    'points': 'ഗുണം', 'gunaOutOf': '36-ൽ', 'gunaScore': 'ഗുണ മേളനം',
    'gvd_excellent': 'എട്ടു കൂടങ്ങളിലും വളരെ നല്ല പൊരുത്തം.', 'gvd_good': '36 ഗുണ രീതിയിൽ നല്ല പൊരുത്തം.',
    'gvd_average': 'സ്വീകാര്യം (18 അല്ലെങ്കിൽ കൂടുതൽ), പക്ഷേ തീരുമാനത്തിനു മുൻപ് മുഴുവൻ ജാതകവും നോക്കുക.',
    'gvd_notRecommended': '18-ൽ താഴെ ഗുണം; വിശദമായ ജാതക പരിശോധനയില്ലാതെ പാരമ്പര്യം ഇത് ശുപാർശ ചെയ്യുന്നില്ല.',
    'nadiDosha': 'നാഡീദോഷം', 'nadiDoshaNote': 'ഇരുവർക്കും ഒരേ നാഡി; പാരമ്പര്യത്തിൽ ഇത് ഗുരുതര ദോഷമാണ്.', 'bhakootDosha': 'ഭകൂടദോഷം',
    'doshaCancelledGen': 'ഉണ്ട്, പക്ഷേ പാരമ്പര്യ ഒഴിവിനാൽ പരിഹൃതം',
    'varnaN': ['', 'ശൂദ്ര', 'വൈശ്യ', 'ക്ഷത്രിയ', 'ബ്രാഹ്മണ'], 'vashyaN': ['ചതുഷ്പാദം', 'മാനവം', 'ജലചരം', 'വനചരം', 'കീടം'], 'nadiN': ['ആദി', 'മധ്യ', 'അന്ത്യ'],
    'gunaRules': 'അഷ്ടകൂടം (ഗുണ മേളനം): 8 കൂടങ്ങൾ, 36 ഗുണം. 18 അല്ലെങ്കിൽ കൂടുതൽ സ്വീകാര്യം; നാഡി, ഭകൂട ദോഷങ്ങൾ വേറെ നോക്കുന്നു. ചില കാര്യങ്ങളിൽ സമ്പ്രദായങ്ങൾ തമ്മിൽ വ്യത്യാസമുണ്ട്.',
    'papaTitle': 'പാപസാമ്യം', 'papaPts': '{n} പാപം', 'papaOk': 'സമം — വധുവിന്റെ പാപം വരന്റേതിനേക്കാൾ കൂടുതലല്ല.', 'papaBad': 'സമമല്ല — വധുവിന് വരനേക്കാൾ കൂടുതൽ പാപം.',
    'papaRule': 'ലഗ്നം, ചന്ദ്രൻ, ശുക്രൻ എന്നിവയിൽനിന്ന് 1, 2, 4, 7, 8, 12 ഭാവങ്ങളിൽ സൂര്യൻ, ചൊവ്വ, ശനി, രാഹു; ഓരോന്നിനും ഒരു പാപം.',
}

out = {'en': EN_NEW, 'ta': TA_NEW, 'hi': HI, 'te': TE, 'kn': KN, 'ml': ML}
MORE = {
    'settingsT': {'en': 'Settings', 'ta': 'அமைப்புகள்', 'hi': 'सेटिंग्स', 'te': 'సెట్టింగ్‌లు', 'kn': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'ml': 'ക്രമീകരണങ്ങൾ'},
    'tradHint': {'en': 'Your tradition sets the calendar, chart style, Mars dosha rule, matching method and the print design.',
                 'ta': 'உங்கள் மரபுப்படி நாள்காட்டி, கட்ட முறை, செவ்வாய் தோஷ விதி, பொருத்த முறை, அச்சு வடிவம் அமையும்.',
                 'hi': 'आपकी परंपरा के अनुसार पंचांग, कुंडली शैली, मंगल दोष नियम, मिलान पद्धति और प्रिंट डिज़ाइन तय होते हैं।',
                 'te': 'మీ సంప్రదాయం ప్రకారం పంచాంగం, చక్ర శైలి, కుజ దోష నియమం, పొంతన పద్ధతి, ముద్రణ రూపం మారుతాయి.',
                 'kn': 'ನಿಮ್ಮ ಸಂಪ್ರದಾಯದಂತೆ ಪಂಚಾಂಗ, ಕುಂಡಲಿ ಶೈಲಿ, ಕುಜ ದೋಷ ನಿಯಮ, ಹೊಂದಾಣಿಕೆ ವಿಧಾನ ಮತ್ತು ಮುದ್ರಣ ವಿನ್ಯಾಸ ಬದಲಾಗುತ್ತವೆ.',
                 'ml': 'നിങ്ങളുടെ സമ്പ്രദായം അനുസരിച്ച് പഞ്ചാംഗം, ചക്രശൈലി, ചൊവ്വാദോഷ നിയമം, പൊരുത്ത രീതി, അച്ചടി രൂപം എന്നിവ മാറും.'},
    'shakaShort': {'en': 'Shaka', 'ta': 'சக', 'hi': 'शक', 'te': 'శక', 'kn': 'ಶಕ', 'ml': 'ശക'},
    'aiAbout': {'en': 'AI reading (optional)', 'ta': 'AI பலன் (விருப்பம்)', 'hi': 'AI फलादेश (वैकल्पिक)', 'te': 'AI ఫలితాలు (ఐచ్ఛికం)', 'kn': 'AI ಫಲಾಫಲ (ಐಚ್ಛಿಕ)', 'ml': 'AI ഫലം (ഐച്ഛികം)'},
}
MORE['fromLagna'] = {'ta': 'லக்னத்திலிருந்து', 'ml': 'ലഗ്നത്തിൽനിന്ന്', 'kn': 'ಲಗ್ನದಿಂದ', 'te': 'లగ్నం నుండి', 'hi': 'लग्न से'}
MORE['fromMoon'] = {'ta': 'சந்திரனிலிருந்து', 'ml': 'ചന്ദ്രനിൽനിന്ന്', 'kn': 'ಚಂದ್ರನಿಂದ', 'te': 'చంద్రుని నుండి', 'hi': 'चंद्र से'}
MORE['chevDet'] = {'ta': '{ref} {h}-ஆம் வீட்டில் செவ்வாய்.', 'ml': '{ref} {h}-ാം ഭാവത്തിൽ ചൊവ്വ.', 'kn': '{ref} {h}ನೇ ಭಾವದಲ್ಲಿ ಕುಜ.', 'te': '{ref} {h}వ భావంలో కుజుడు.', 'hi': '{ref} {h}वें भाव में मंगल।'}
MORE['trySample'] = {'en': 'Try a sample', 'ta': 'மாதிரி பாருங்கள்', 'ml': 'ഒരു ഉദാഹരണം കാണുക', 'te': 'నమూనా చూడండి', 'kn': 'ಮಾದರಿ ನೋಡಿ', 'hi': 'नमूना देखें'}
MORE['recentT'] = {'en': 'Recent', 'ta': 'சமீபத்தியவை', 'ml': 'സമീപകാലം', 'te': 'ఇటీవలివి', 'kn': 'ಇತ್ತೀಚಿನವು', 'hi': 'हाल के'}
MORE['clearT'] = {'en': 'Clear', 'ta': 'அழி', 'ml': 'മായ്ക്കുക', 'te': 'తొలగించు', 'kn': 'ಅಳಿಸಿ', 'hi': 'हटाएँ'}
MORE['aiReport'] = {'en': 'Report this reading', 'ta': 'இந்தப் பலனைப் புகாரளி', 'ml': 'ഈ ഫലം റിപ്പോർട്ട് ചെയ്യുക', 'te': 'ఈ ఫలితాన్ని నివేదించండి', 'kn': 'ಈ ಫಲಾಫಲವನ್ನು ವರದಿ ಮಾಡಿ', 'hi': 'इस फलादेश की शिकायत करें'}
MORE['aiNote2'] = {'en': 'Written by AI (Google Gemini). If anything is wrong or offensive:', 'ta': 'AI (Google Gemini) எழுதியது. ஏதேனும் தவறோ, புண்படுத்துவதோ இருந்தால்:', 'ml': 'AI (Google Gemini) എഴുതിയത്. തെറ്റോ അനുചിതമോ ആയി എന്തെങ്കിലും ഉണ്ടെങ്കിൽ:', 'te': 'AI (Google Gemini) రాసింది. ఏదైనా తప్పు లేదా అభ్యంతరకరంగా ఉంటే:', 'kn': 'AI (Google Gemini) ಬರೆದದ್ದು. ಏನಾದರೂ ತಪ್ಪು ಅಥವಾ ಆಕ್ಷೇಪಾರ್ಹವಾಗಿದ್ದರೆ:', 'hi': 'AI (Google Gemini) द्वारा लिखा गया। कुछ गलत या आपत्तिजनक हो तो:'}
MORE['lNaks'] = {'en': '27 Nakshatras', 'ta': '27 நட்சத்திரங்கள்', 'ml': '27 നക്ഷത്രങ്ങൾ', 'te': '27 నక్షత్రాలు', 'kn': '27 ನಕ್ಷತ್ರಗಳು', 'hi': '27 नक्षत्र'}
MORE['shareImg'] = {'en': 'Chart image', 'ta': 'கட்டம் படம்', 'ml': 'ചക്രം ചിത്രം', 'te': 'చక్రం చిత్రం', 'kn': 'ಕುಂಡಲಿ ಚಿತ್ರ', 'hi': 'कुंडली चित्र'}
MORE['imgReady'] = {'en': 'Image saved — share it on WhatsApp', 'ta': 'படம் சேமிக்கப்பட்டது — WhatsApp-இல் பகிருங்கள்', 'ml': 'ചിത്രം സേവ് ചെയ്തു — WhatsApp-ൽ പങ്കിടൂ', 'te': 'చిత్రం సేవ్ అయింది — WhatsApp లో పంచుకోండి', 'kn': 'ಚಿತ್ರ ಉಳಿಸಲಾಗಿದೆ — WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ', 'hi': 'चित्र सहेजा गया — WhatsApp पर भेजें'}
MORE['famT'] = {'en': 'Family', 'ta': 'குடும்பம்', 'ml': 'കുടുംബം', 'te': 'కుటుంబం', 'kn': 'ಕುಟುಂಬ', 'hi': 'परिवार'}
MORE['famSave'] = {'en': 'Save to family', 'ta': 'குடும்பத்தில் சேமி', 'ml': 'കുടുംബത്തിൽ സേവ് ചെയ്യുക', 'te': 'కుటుంబంలో సేవ్ చేయండి', 'kn': 'ಕುಟುಂಬಕ್ಕೆ ಉಳಿಸಿ', 'hi': 'परिवार में सहेजें'}
MORE['famSaved'] = {'en': 'Saved on this phone only', 'ta': 'இந்த போனில் மட்டும் சேமிக்கப்பட்டது', 'ml': 'ഈ ഫോണിൽ മാത്രം സേവ് ചെയ്തു', 'te': 'ఈ ఫోన్‌లో మాత్రమే సేవ్ అయింది', 'kn': 'ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲಾಗಿದೆ', 'hi': 'केवल इस फ़ोन में सहेजा गया'}
MORE['famDel'] = {'en': 'Remove {name} from family?', 'ta': '{name} — குடும்பத்திலிருந்து நீக்கவா?', 'ml': '{name} — കുടുംബത്തിൽ നിന്ന് നീക്കണോ?', 'te': '{name} — కుటుంబం నుండి తీసివేయాలా?', 'kn': '{name} — ಕುಟುಂಬದಿಂದ ತೆಗೆಯಬೇಕೆ?', 'hi': '{name} को परिवार से हटाएँ?'}
MORE['famName'] = {'en': 'Enter a name first', 'ta': 'முதலில் பெயரை உள்ளிடுங்கள்', 'ml': 'ആദ്യം പേര് നൽകുക', 'te': 'ముందుగా పేరు నమోదు చేయండి', 'kn': 'ಮೊದಲು ಹೆಸರು ನಮೂದಿಸಿ', 'hi': 'पहले नाम लिखें'}
MORE['lCal'] = {'en': 'Festival calendar', 'ta': 'பண்டிகை நாட்காட்டி', 'ml': 'ആഘോഷ കലണ്ടർ', 'te': 'పండుగల క్యాలెండర్', 'kn': 'ಹಬ್ಬಗಳ ಕ್ಯಾಲೆಂಡರ್', 'hi': 'व्रत-त्योहार कैलेंडर'}
MORE['lBaby'] = {'en': 'Baby names', 'ta': 'குழந்தை பெயர் எழுத்து', 'ml': 'കുഞ്ഞിന്റെ പേര്', 'te': 'పిల్లల పేర్లు', 'kn': 'ಮಗುವಿನ ಹೆಸರು', 'hi': 'बच्चों के नाम'}
MORE['lRasi'] = {'en': '12 Rasis', 'ta': '12 ராசிகள்', 'ml': '12 രാശികൾ', 'te': '12 రాశులు', 'kn': '12 ರಾಶಿಗಳು', 'hi': '12 राशियाँ'}
MORE['lPanchCity'] = {'en': 'Panchangam by city', 'ta': 'ஊர்வாரி பஞ்சாங்கம்', 'ml': 'നഗരം തിരിച്ച് പഞ്ചാംഗം', 'te': 'నగరాల పంచాంగం', 'kn': 'ನಗರವಾರು ಪಂಚಾಂಗ', 'hi': 'शहरवार पंचांग'}
MORE['lHow'] = {'en': 'How we calculate', 'ta': 'கணிப்பு முறை', 'ml': 'കണക്കുകൂട്ടൽ രീതി', 'te': 'లెక్కింపు విధానం', 'kn': 'ಲೆಕ್ಕಾಚಾರ ವಿಧಾನ', 'hi': 'गणना विधि'}
MORE['lTemples'] = {'en': 'Temple guide', 'ta': 'கோயில் வழிகாட்டி', 'ml': 'Temple guide (English)', 'te': 'Temple guide (English)', 'kn': 'Temple guide (English)', 'hi': 'Temple guide (English)'}
MORE['lPari'] = {'en': 'Parigaram', 'ta': 'பரிகாரம்', 'ml': 'പരിഹാരം (English)', 'te': 'పరిహారం (English)', 'kn': 'ಪರಿಹಾರ (English)', 'hi': 'उपाय (English)'}
MORE['pariLink'] = {'en': 'Traditional parigaram for this', 'ta': 'இதற்கான மரபுப் பரிகாரங்கள்', 'ml': 'പരമ്പരാഗത പരിഹാരങ്ങൾ (English)', 'te': 'సంప్రదాయ పరిహారాలు (English)', 'kn': 'ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು (English)', 'hi': 'पारंपरिक उपाय (English)'}
MORE['pariDasa'] = {'en': 'Parigaram during {p} dasa', 'ta': '{p} தசைக்கான பரிகாரம்', 'ml': '{p} ദശയിലെ പരിഹാരം (English)', 'te': '{p} దశ పరిహారం (English)', 'kn': '{p} ದಶೆಯ ಪರಿಹಾರ (English)', 'hi': '{p} महादशा के उपाय (English)'}
MORE['exH'] = {'en': 'Explore Suba Jathagam', 'ta': 'சுப ஜாதகத்தில் மேலும்', 'ml': 'ശുഭ ജാതകത്തിൽ കൂടുതൽ', 'te': 'శుభ జాతకంలో మరిన్ని', 'kn': 'ಶುಭ ಜಾತಕದಲ್ಲಿ ಇನ್ನಷ್ಟು', 'hi': 'शुभ जातक पर और भी'}
MORE['exShort'] = {'en': 'Explore', 'ta': 'மேலும்', 'ml': 'കൂടുതൽ', 'te': 'మరిన్ని', 'kn': 'ಇನ್ನಷ್ಟು', 'hi': 'और'}
MORE['exTemples'] = {'en': 'Navagraha temples, Thanjavur, Rameswaram and more — timings, history, how to reach', 'ta': 'நவக்கிரகக் கோயில்கள், தஞ்சை, ராமேஸ்வரம் மற்றும் பல — நேரம், வரலாறு, செல்லும் வழி'}
MORE['exPari'] = {'en': 'Traditional remedies for the nine grahas and every dosha', 'ta': 'ஒன்பது கிரகங்களுக்கும் எல்லா தோஷங்களுக்கும் மரபுப் பரிகாரங்கள்'}
MORE['exPanch'] = {'en': "Today's tithi, star and Rahu kalam", 'ta': 'இன்றைய திதி, நட்சத்திரம், ராகு காலம்', 'ml': 'ഇന്നത്തെ തിഥി, നക്ഷത്രം, രാഹുകാലം', 'te': 'నేటి తిథి, నక్షత్రం, రాహుకాలం', 'kn': 'ಇಂದಿನ ತಿಥಿ, ನಕ್ಷತ್ರ, ರಾಹುಕಾಲ', 'hi': 'आज की तिथि, नक्षत्र, राहुकाल'}
MORE['exCal'] = {'en': 'Ekadashi, Pradosham, Amavasai and festivals', 'ta': 'ஏகாதசி, பிரதோஷம், அமாவாசை, பண்டிகைகள்', 'ml': 'ഏകാദശി, പ്രദോഷം, വാവ്, ആഘോഷങ്ങൾ', 'te': 'ఏకాదశి, ప్రదోషం, అమావాస్య, పండుగలు', 'kn': 'ಏಕಾದಶಿ, ಪ್ರದೋಷ, ಅಮಾವಾಸ್ಯೆ, ಹಬ್ಬಗಳು', 'hi': 'एकादशी, प्रदोष, अमावस्या और त्योहार'}
MORE['exNaks'] = {'en': 'Nature, matching stars and porutham', 'ta': 'குணம், பொருந்தும் நட்சத்திரங்கள், பொருத்தம்', 'ml': 'സ്വഭാവം, ചേരുന്ന നക്ഷത്രങ്ങൾ, പൊരുത്തം', 'te': 'స్వభావం, సరిపోయే నక్షత్రాలు, పొంతన', 'kn': 'ಸ್ವಭಾವ, ಹೊಂದುವ ನಕ್ಷತ್ರಗಳು, ಹೊಂದಾಣಿಕೆ', 'hi': 'स्वभाव, मेल खाते नक्षत्र और मिलान'}
MORE['exRasi'] = {'en': "Lords, nakshatras and this month's transits", 'ta': 'அதிபதி, நட்சத்திரங்கள், இந்த மாத கோசாரம்', 'ml': 'നാഥൻ, നക്ഷത്രങ്ങൾ, ഈ മാസത്തെ ഗോചരം', 'te': 'అధిపతి, నక్షత్రాలు, ఈ నెల గోచారం', 'kn': 'ಅಧಿಪತಿ, ನಕ್ಷತ್ರಗಳು, ಈ ತಿಂಗಳ ಗೋಚಾರ', 'hi': 'स्वामी, नक्षत्र और इस माह का गोचर'}
MORE['exBaby'] = {'en': 'Starting letters for every star and pada', 'ta': 'ஒவ்வொரு நட்சத்திர பாதத்துக்கும் பெயர் எழுத்து', 'ml': 'ഓരോ നക്ഷത്ര പാദത്തിനും പേരക്ഷരം', 'te': 'ప్రతి నక్షత్ర పాదానికి పేరు అక్షరం', 'kn': 'ಪ್ರತಿ ನಕ್ಷತ್ರ ಪಾದಕ್ಕೆ ಹೆಸರಿನ ಅಕ್ಷರ', 'hi': 'हर नक्षत्र चरण के नामाक्षर'}
MORE['exHow'] = {'en': 'Method and accuracy', 'ta': 'முறையும் துல்லியமும்', 'ml': 'രീതിയും കൃത്യതയും', 'te': 'విధానం, ఖచ్చితత్వం', 'kn': 'ವಿಧಾನ ಮತ್ತು ನಿಖರತೆ', 'hi': 'विधि और सटीकता'}
MORE['tabHome'] = {'en': 'Home', 'ta': 'முகப்பு', 'ml': 'ഹോം', 'te': 'హోమ్', 'kn': 'ಮುಖಪುಟ', 'hi': 'होम'}
MORE['navMatch'] = {'en': 'Match', 'ta': 'பொருத்தம்', 'ml': 'പൊരുത്തം', 'te': 'పొంతన', 'kn': 'ಹೊಂದಾಣಿಕೆ', 'hi': 'मिलान'}
MORE['navCal'] = {'en': 'Calendar', 'ta': 'நாட்காட்டி', 'ml': 'കലണ്ടർ', 'te': 'క్యాలెండర్', 'kn': 'ಕ್ಯಾಲೆಂಡರ್', 'hi': 'कैलेंडर'}
MORE['navTemples'] = {'en': 'Temples', 'ta': 'கோயில்கள்', 'ml': 'ക്ഷേത്രങ്ങൾ', 'te': 'ఆలయాలు', 'kn': 'ದೇವಾಲಯಗಳು', 'hi': 'मंदिर'}
MORE['navFest'] = {'en': 'Festivals', 'ta': 'பண்டிகைகள்', 'ml': 'ആഘോഷങ്ങൾ', 'te': 'పండుగలు', 'kn': 'ಹಬ್ಬಗಳು', 'hi': 'त्योहार'}
MORE['navNaks'] = {'en': 'Nakshatras', 'ta': 'நட்சத்திரங்கள்', 'ml': 'നക്ഷത്രങ്ങൾ', 'te': 'నక్షత్రాలు', 'kn': 'ನಕ್ಷತ್ರಗಳು', 'hi': 'नक्षत्र'}
MORE['navRasi'] = {'en': 'Rasis', 'ta': 'ராசிகள்', 'ml': 'രാശികൾ', 'te': 'రాశులు', 'kn': 'ರಾಶಿಗಳು', 'hi': 'राशियाँ'}
MORE['navBaby'] = {'en': 'Baby names', 'ta': 'குழந்தை பெயர்', 'ml': 'പേരുകൾ', 'te': 'పేర్లు', 'kn': 'ಹೆಸರುಗಳು', 'hi': 'नाम'}
MORE['qHoro'] = {'en': 'Make a jathagam', 'ta': 'ஜாதகம் கணிக்க', 'ml': 'ജാതകം തയ്യാറാക്കുക', 'te': 'జాతకం వేయండి', 'kn': 'ಜಾತಕ ತಯಾರಿಸಿ', 'hi': 'कुंडली बनाएँ'}
MORE['qHoroS'] = {'en': 'Birth chart, dasa, doshas and the traditional print', 'ta': 'ராசி கட்டம், தசை, தோஷம், பாரம்பரிய அச்சு', 'ml': 'ജാതകചക്രം, ദശ, ദോഷങ്ങൾ, പരമ്പരാഗത പ്രിന്റ്', 'te': 'జాతక చక్రం, దశ, దోషాలు, సంప్రదాయ ప్రింట్', 'kn': 'ಜಾತಕ ಚಕ್ರ, ದಶೆ, ದೋಷಗಳು, ಸಾಂಪ್ರದಾಯಿಕ ಮುದ್ರಣ', 'hi': 'जन्म कुंडली, दशा, दोष और पारंपरिक प्रिंट'}
MORE['qMatch'] = {'en': 'Marriage porutham', 'ta': 'திருமணப் பொருத்தம்', 'ml': 'വിവാഹ പൊരുത്തം', 'te': 'వివాహ పొంతన', 'kn': 'ಮದುವೆ ಹೊಂದಾಣಿಕೆ', 'hi': 'विवाह मिलान'}
MORE['qMatchS'] = {'en': '10 porutham and 36 guna matching', 'ta': '10 பொருத்தம், 36 குணப் பொருத்தம்', 'ml': '10 പൊരുത്തം, 36 ഗുണം', 'te': '10 పొంతనలు, 36 గుణాలు', 'kn': '10 ಹೊಂದಾಣಿಕೆ, 36 ಗುಣ', 'hi': '36 गुण और 10 पोरुत्तम'}
MORE['qPanch'] = {'en': "Today's panchangam", 'ta': 'இன்றைய பஞ்சாங்கம்', 'ml': 'ഇന്നത്തെ പഞ്ചാംഗം', 'te': 'నేటి పంచాంగం', 'kn': 'ಇಂದಿನ ಪಂಚಾಂಗ', 'hi': 'आज का पंचांग'}
MORE['qPanchS'] = {'en': 'Rahu kalam, tithi and star for any town', 'ta': 'எந்த ஊருக்கும் ராகு காலம், திதி, நட்சத்திரம்', 'ml': 'ഏതു സ്ഥലത്തിനും രാഹുകാലം, തിഥി, നക്ഷത്രം', 'te': 'ఏ ఊరికైనా రాహుకాలం, తిథి, నక్షత్రం', 'kn': 'ಯಾವುದೇ ಊರಿಗೆ ರಾಹುಕಾಲ, ತಿಥಿ, ನಕ್ಷತ್ರ', 'hi': 'किसी भी शहर का राहुकाल, तिथि, नक्षत्र'}
MORE['upcH'] = {'en': 'Coming sacred days', 'ta': 'வரவிருக்கும் புனித நாட்கள்', 'ml': 'വരാനിരിക്കുന്ന പുണ്യദിനങ്ങൾ', 'te': 'రాబోయే పవిత్ర దినాలు', 'kn': 'ಮುಂಬರುವ ಪವಿತ್ರ ದಿನಗಳು', 'hi': 'आने वाले पावन दिन'}
MORE['upcMore'] = {'en': 'Full calendar →', 'ta': 'முழு நாட்காட்டி →', 'ml': 'മുഴുവൻ കലണ്ടർ →', 'te': 'పూర్తి క్యాలెండర్ →', 'kn': 'ಪೂರ್ಣ ಕ್ಯಾಲೆಂಡರ್ →', 'hi': 'पूरा कैलेंडर →'}
MORE['upcToday'] = {'en': 'Today', 'ta': 'இன்று', 'ml': 'ഇന്ന്', 'te': 'ఈరోజు', 'kn': 'ಇಂದು', 'hi': 'आज'}
MORE['upcTom'] = {'en': 'Tomorrow', 'ta': 'நாளை', 'ml': 'നാളെ', 'te': 'రేపు', 'kn': 'ನಾಳೆ', 'hi': 'कल'}
MORE['upcIn'] = {'en': 'in {n} days', 'ta': '{n} நாளில்', 'ml': '{n} ദിവസത്തിൽ', 'te': '{n} రోజుల్లో', 'kn': '{n} ದಿನಗಳಲ್ಲಿ', 'hi': '{n} दिन में'}
# the Tamil story flow (home = today's panchangam, then calendar, jathagam, porutham, parigaram, temples)
MORE['panchToday'] = {'en': "Today's panchangam", 'ta': 'இன்றைய பஞ்சாங்கம்', 'te': 'నేటి పంచాంగం'}
MORE['navVastu'] = {'en': 'Vastu', 'ta': 'வாஸ்து', 'te': 'వాస్తు', 'ml': 'വാസ്തു', 'kn': 'ವಾಸ್ತು', 'hi': 'वास्तु'}
MORE['step1'] = {'en': 'Step 2 of 7', 'ta': 'படி 2 / 7', 'te': 'దశ 2 / 4'}
MORE['step3'] = {'en': 'Step 3 of 7', 'ta': 'படி 3 / 7', 'te': 'దశ 3 / 4'}
MORE['step4'] = {'en': 'Step 4 of 7', 'ta': 'படி 4 / 7', 'te': 'దశ 4 / 4'}
MORE['nextHoroS'] = {'en': 'Rasi, Navamsa and dasa from the birth time', 'ta': 'பிறந்த நேரத்திலிருந்து ராசி, நவாம்சம், தசை புக்தி', 'te': 'పుట్టిన సమయం నుండి రాశి, నవాంశ, దశ'}
MORE['moonrise'] = {'en': 'Moonrise', 'ta': 'சந்திர உதயம்', 'ml': 'ചന്ദ്രോദയം', 'te': 'చంద్రోదయం', 'kn': 'ಚಂದ್ರೋದಯ', 'hi': 'चंद्रोदय'}
MORE['moonset'] = {'en': 'Moonset', 'ta': 'சந்திர மறைவு', 'ml': 'ചന്ദ്രാസ്തമയം', 'te': 'చంద్రాస్తమయం', 'kn': 'ಚಂದ್ರಾಸ್ತ', 'hi': 'चंद्रास्त'}
MORE['sunRS'] = {'en': 'Sunrise · Sunset', 'ta': 'சூரிய உதயம் · மறைவு', 'ml': 'സൂര്യോദയം · അസ്തമയം', 'te': 'సూర్యోదయం · అస్తమయం', 'kn': 'ಸೂರ್ಯೋದಯ · ಸೂರ್ಯಾಸ್ತ', 'hi': 'सूर्योदय · सूर्यास्त'}
MORE['moonRS'] = {'en': 'Moonrise · Moonset', 'ta': 'சந்திர உதயம் · மறைவு', 'ml': 'ചന്ദ്രോദയം · അസ്തമയം', 'te': 'చంద్రోదయం · అస్తమయం', 'kn': 'ಚಂದ್ರೋದಯ · ಚಂದ್ರಾಸ್ತ', 'hi': 'चंद्रोदय · चंद्रास्त'}
MORE['noMoonEv'] = {'en': 'none today', 'ta': 'இன்று இல்லை', 'ml': 'ഇന്നില്ല', 'te': 'ఈరోజు లేదు', 'kn': 'ಇಂದು ಇಲ್ಲ', 'hi': 'आज नहीं'}
MORE['weatherL'] = {'en': 'Weather for {p} ↗', 'ta': '{p} வானிலை ↗', 'ml': '{p} കാലാവസ്ഥ ↗', 'te': '{p} వాతావరణం ↗', 'kn': '{p} ಹವಾಮಾನ ↗', 'hi': '{p} का मौसम ↗'}
MORE['lookT'] = {'en': 'Appearance', 'ta': 'தோற்றம்', 'ml': 'രൂപം', 'te': 'రూపం', 'kn': 'ನೋಟ', 'hi': 'रूप'}
MORE['modeL'] = {'en': 'Mode', 'ta': 'பகல் / இரவு', 'ml': 'പകൽ / രാത്രി', 'te': 'పగలు / రాత్రి', 'kn': 'ಹಗಲು / ರಾತ್ರಿ', 'hi': 'दिन / रात'}
MORE['palL'] = {'en': 'App colour', 'ta': 'செயலி நிறம்', 'ml': 'ആപ്പ് നിറം', 'te': 'యాప్ రంగు', 'kn': 'ಆ್ಯಪ್ ಬಣ್ಣ', 'hi': 'ऐप का रंग'}
MORE['soolam'] = {'en': 'Soolam (direction to avoid)', 'ta': 'சூலம் (தவிர்க்க வேண்டிய திசை)', 'ml': 'ശൂലം (ഒഴിവാക്കേണ്ട ദിശ)', 'te': 'వార శూల (ప్రయాణానికి వద్దనే దిశ)', 'kn': 'ವಾರ ಶೂಲ (ತಪ್ಪಿಸಬೇಕಾದ ದಿಕ್ಕು)', 'hi': 'दिशा शूल (यात्रा टालने की दिशा)'}
MORE['dirs4'] = {'en': ['East', 'South', 'West', 'North'], 'ta': ['கிழக்கு', 'தெற்கு', 'மேற்கு', 'வடக்கு'], 'ml': ['കിഴക്ക്', 'തെക്ക്', 'പടിഞ്ഞാറ്', 'വടക്ക്'], 'te': ['తూర్పు', 'దక్షిణం', 'పడమర', 'ఉత్తరం'], 'kn': ['ಪೂರ್ವ', 'ದಕ್ಷಿಣ', 'ಪಶ್ಚಿಮ', 'ಉತ್ತರ'], 'hi': ['पूर्व', 'दक्षिण', 'पश्चिम', 'उत्तर']}
# the remedy printed beside the soolam in Tamil calendars (by direction, as in dirs4); other traditions show the direction only
MORE['soolamPari'] = {'en': ['', '', '', ''], 'ta': ['பரிகாரம்: தயிர்', 'பரிகாரம்: தைலம்', 'பரிகாரம்: வெல்லம்', 'பரிகாரம்: பால்'], 'ml': ['', '', '', ''], 'te': ['', '', '', ''], 'kn': ['', '', '', ''], 'hi': ['', '', '', '']}
MORE['nextL'] = {'en': 'Next', 'ta': 'அடுத்து', 'ml': 'അടുത്തത്', 'te': 'తదుపరి', 'kn': 'ಮುಂದೆ', 'hi': 'आगे'}
MORE['nextCalS'] = {'en': 'Tamil months, tithis, Pournami and Amavasai', 'ta': 'தமிழ் மாதம், திதி, பௌர்ணமி, அமாவாசை, பண்டிகைகள்', 'te': 'ఏకాదశి, పౌర్ణమి, అమావాస్య, పండుగలు'}
MORE['nextMatchS'] = {'en': 'Check the 10 porutham for a couple', 'ta': 'மணமக்களுக்கு 10 பொருத்தம் பாருங்கள்', 'ml': 'വധൂവരന്മാരുടെ 10 പൊരുത്തം നോക്കുക', 'te': 'వధూవరులకు 10 పొంతనలు చూడండి', 'kn': 'ವಧೂವರರ 10 ಹೊಂದಾಣಿಕೆ ನೋಡಿ', 'hi': 'वर-वधू का गुण मिलान देखें'}
MORE['nextPariS'] = {'en': 'Remedies for the grahas and doshas', 'ta': 'நவகிரகங்களுக்கும் தோஷங்களுக்கும் பரிகாரம்'}
MORE['bnPanch'] = {'en': 'Panchangam', 'ta': 'பஞ்சாங்கம்', 'te': 'పంచాంగం'}
MORE['bnCal'] = {'en': 'Calendar', 'ta': 'நாட்காட்டி', 'te': 'క్యాలెండర్'}
MORE['bnHoro'] = {'en': 'Horoscope', 'ta': 'ஜாதகம்', 'ml': 'ജാതകം', 'te': 'జాతకం', 'kn': 'ಜಾತಕ', 'hi': 'कुंडली'}
MORE['bnPari'] = {'en': 'Parigaram', 'ta': 'பரிகாரம்'}
MORE['bnTemples'] = {'en': 'Temples', 'ta': 'கோயில்கள்'}
MORE['todT'] = {'en': "Today's temple", 'ta': 'இன்றைய கோயில்', 'ml': 'ഇന്നത്തെ ക്ഷേത്രം', 'te': 'నేటి ఆలయం', 'kn': 'ಇಂದಿನ ದೇವಾಲಯ', 'hi': 'आज का मंदिर'}
MORE['todS'] = {'en': '{day} is the day of {graha}. Its Navagraha temple:', 'ta': '{day} — {graha} பகவானுக்கு உகந்த நாள். அதன் நவக்கிரகக் கோயில்:', 'ml': '{day} — {graha} ദിനം. നവഗ്രഹ ക്ഷേത്രം:', 'te': '{day} — {graha} దినం. నవగ్రహ ఆలయం:', 'kn': '{day} — {graha} ದಿನ. ನವಗ್ರಹ ದೇವಾಲಯ:', 'hi': '{day} — {graha} का दिन। इसका नवग्रह मंदिर:'}
for k, v in MORE.items():
    for l, txt in v.items():
        out[l][k] = txt
for l in ['hi', 'te', 'kn', 'ml']:
    d = out[l]
    d['years60'] = [tr(y, l) for y in YEARS_HK]
    d['yogas'] = [tr(y, l) for y in YOGAS_HK]
    d['karanas'] = [tr(y, l) for y in KARANAS_HK]
    d['months'] = [final_m(tr(y, l), l) for y in TAMIL_MONTHS_HK]
    if 'malMonths' not in d:
        d['malMonths'] = [final_m(tr(y, l), l) for y in MAL_MONTHS_HK]
    d['rasisEn'] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
    d['sloka'] = tr(SLOKA_HK[0], l).replace('|', '।') + '<br>' + tr(SLOKA_HK[1], l).replace('||', '॥').replace('|', '।')

# key coverage check against English
import re, pathlib
tmpl = pathlib.Path('src/template.html').read_text()
block = tmpl[tmpl.index('const I = {'):]
en_keys = set(re.findall(r"^\s+(\w+):", block[block.index('en: {'):block.index('  ta: {')], re.M))
en_keys |= set(re.findall(r"[{,]\s*(\w+):'", block[block.index('en: {'):block.index('  ta: {')]))
en_keys |= set(re.findall(r", (\w+):", block[block.index('en: {'):block.index('  ta: {')]))
for l in ['hi', 'te', 'kn', 'ml']:
    missing = sorted(k for k in (en_keys | set(EN_NEW)) if k not in out[l] and k not in ('Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu', 'Asc'))
    if missing:
        print(l, 'missing:', missing)

pathlib.Path('src/i18n.js').write_text(
    '// Generated by src/i18n_src.py — edit that file, not this one.\n'
    'const I_EXTRA = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
print('wrote src/i18n.js', sum(len(v) for v in out.values()), 'keys')
