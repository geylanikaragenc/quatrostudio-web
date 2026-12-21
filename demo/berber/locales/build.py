"""Regenerate committed EN/DE HTML from the maintained TR pages with standard Python."""
from pathlib import Path
import re

SOURCE = Path(__file__).resolve().parent
BASE = SOURCE.parent
ORIGIN = "https://quatrostudios.com"
LANGS = ("tr", "en", "de")
CURRENCIES = ("tr-TR", "en-GB", "de-DE")
NAMES = ("Türkçe", "English", "Deutsch")
FILES = ("index.html", "musteri.html", "panel.html", "ortak.js")
START = "<!-- qb-locales:start -->"
END = "<!-- qb-locales:end -->"
HEAD_START = "<!-- qb-language-head:start -->"
HEAD_END = "<!-- qb-language-head:end -->"
LANG_STYLE = '<link rel="stylesheet" href="/demo/berber/locales/languages.css">'
STARTUP_LABELS = ("Dil", "Language", "Sprache")
LEAD_META = {
    'musteri.html': ('QuaTro Studios demo projesi: berber dükkanı için online randevu, giriş, randevu kodu ve demo ödeme.',
    'QuaTro Studios demo: book online, sign in, use booking codes and try a simulated payment.',
    'QuaTro-Studios-Demo: online buchen, anmelden, Buchungscodes nutzen und eine simulierte Zahlung ausprobieren.'),
    'panel.html': ('QuaTro Studios demo projesi: müşteri randevularını görme, kodla eşleştirme, iptal, iade ve tahsilat.',
    'QuaTro Studios demo: view appointments, match by booking code, cancel, refund and record payments.',
    'QuaTro-Studios-Demo: Termine ansehen, per Code zuordnen, stornieren, erstatten und Zahlungen erfassen.'),
}

def catalog(*files):
    messages = {}
    for name in files:
        for row in (SOURCE / f"locale-{name}.tsv").read_text().splitlines():
            if not row:
                continue
            tr, en, de = (value.replace("[space]", " ") for value in row.split("|"))
            messages[tr] = (en, de)
    return messages

def translate(content, messages, index):
    # Match phrases once, longest first. Lowercase machine keys are not translated.
    keys = sorted(messages, key=len, reverse=True)
    def expr(key):
        return (r'(?<![\w-])' if key[0].isalnum() else '') + re.escape(key) + (r'(?![\w-])' if key[-1].isalnum() else '')
    pattern = re.compile("|".join(expr(k) for k in keys))
    return pattern.sub(lambda m: messages[m[0]][index-1], content)

def url(lang, name):
    return "/demo/berber/" + (lang + "/" if lang != "tr" else "") + (name if name != "index.html" else "")

def strip_blocks(source):
    for start, end in ((START, END),(HEAD_START,HEAD_END)):
        source = re.sub(r'^[ \t]*' + re.escape(start) + r'.*?' + re.escape(end) + r'\n?', "", source, flags=re.S | re.M)
    return source

def languages(index, name):
    anchors = ['<a href="%s" hreflang="%s" lang="%s"%s>%s</a>' %
        (url(lang, name), lang, lang, ' aria-current="page"' if i == index else '', NAMES[i])
        for i, lang in enumerate(LANGS)]
    return START + '<div class="qb-language" role="navigation" aria-label="' + STARTUP_LABELS[index] + '">' + ''.join(anchors) + '</div>' + END + '\n'

def localized_head(index, name):
    markup = [LANG_STYLE]
    if name == "index.html":
        markup += ['<link rel="alternate" hreflang="%s" href="%s%s">' % (lang, ORIGIN, url(lang, name)) for lang in LANGS]
        markup += ['<link rel="alternate" hreflang="x-default" href="%s%s">' % (ORIGIN, url("tr", name))]
    return HEAD_START + '\n' + '\n'.join(markup) + '\n' + HEAD_END + '\n'

def run():
    for name in FILES:
        path = BASE / name
        original = strip_blocks(path.read_text())
        original = re.sub(r'<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\n','',original)
        if name.endswith(".html"):
            # Captions translate a video captured in the Turkish screens.
            if name=="index.html":
                original = re.sub(r'(<track kind="captions" srclang="tr" label="Türkçe" src="tur-tr.vtt" default>)\n   (?:<track[^\n]+>\n   )*',r'\1\n   ',original)
                original = original.replace('src="tur-tr.vtt" default>','src="tur-tr.vtt" default>\n   <track kind="captions" srclang="en" label="English" src="tur-en.vtt">\n   <track kind="captions" srclang="de" label="Deutsch" src="tur-de.vtt">')
            if name=="panel.html":
                slot='<body>'
            else:
                slot='</header>'
            if name in LEAD_META:
                original=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="'+LEAD_META[name][0]+'">',original,count=1)
            for i, lang in enumerate(LANGS):
                content=original
                if i:
                    messages=catalog('common','index','customer','panel') if name != "index.html" else catalog('common','index')
                    content=translate(content,messages,i)
                    minutes=(' min',' Min.')[i-1]
                    hours=(' h',' Std.')[i-1]
                    content=re.sub(r"(?<=[}']) dk(?![\w-])",minutes,content)
                    content=re.sub(r"(?<=[}']) sa(?![\w-])",hours,content)
                    if name=='panel.html':
                        content=content.replace("kpi(cx,'iptal')", "kpi(cx,'"+('cancellations','Stornierungen')[i-1]+"')")
                    content=content.replace('<html lang="tr">',f'<html lang="{lang}">')
                    content=content.replace("toLocaleDateString('tr-TR'", f"toLocaleDateString('{CURRENCIES[i]}'").replace("toLocaleString('tr-TR'",f"toLocaleString('{CURRENCIES[i]}'")
                    content=content.replace('href="fonts.css','href="../fonts.css').replace('src="img/','src="../img/').replace('url(img/','url(../img/').replace('src="tur-','src="../tur-').replace('poster="img/','poster="../img/').replace('src="tur.mp4','src="../tur.mp4').replace('href="tur.mp4','href="../tur.mp4')
                    content=content.replace("add('three.min.js","add('../three.min.js").replace("add('scene.js","add('../scene.js")
                    content=content.replace('href="https://quatrostudios.com/"',f'href="https://quatrostudios.com/{lang}/"')
                    content=re.sub(r'<meta name="claude:search"[^\n]+>\n','',content)
                    if name in LEAD_META:
                        content=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="'+LEAD_META[name][i]+'">',content,count=1)
                    if name=="index.html":
                        content=content.replace('https://quatrostudios.com/demo/berber/"',f'https://quatrostudios.com/demo/berber/{lang}/"')
                        content=content.replace('img/paylasim.jpg',f'img/paylasim-{lang}.jpg')
                        content=content.replace('content="tr_TR"',f'content="{("en_GB","de_DE")[i-1]}"')
                        content=content.replace('tur-tr.vtt" default','tur-tr.vtt"').replace(f'tur-{lang}.vtt">',f'tur-{lang}.vtt" default>')
                        content=content.replace('<p>See a sample appointment','<p>The original interface in the video is in Turkish. See a sample appointment').replace('<p>Verfolge einen Beispieltermin','<p>Die Benutzeroberfläche im Video ist auf Türkisch. Verfolge einen Beispieltermin')
                pos=content.find(slot)
                if pos<0: raise ValueError((name, slot))
                if name == 'panel.html':
                    # The PIN and logged-in dashboard share one persistent language selector.
                    content=re.sub(re.escape(slot) + r'\n+', lambda _: slot+'\n'+languages(i,name), content, count=1)
                else:
                    content=re.sub(re.escape(slot) + r'\n+', lambda _: slot+'\n'+languages(i,name), content, count=1)
                content=content.replace('</head>',localized_head(i,name)+'</head>',1)
                target=BASE/(lang if i else '')/name
                target.parent.mkdir(exist_ok=True)
                target.write_text(content)
        else:
            for i, lang in enumerate(LANGS[1:],1):
                content=translate(original,catalog('common','index','customer','panel'),i)
                content=content.replace("toLocaleDateString('tr-TR'",f"toLocaleDateString('{CURRENCIES[i]}'").replace("toLocaleString('tr-TR'",f"toLocaleString('{CURRENCIES[i]}'")
                # Keep locale-independent name comparisons stable across demo tabs.
                (BASE/lang/name).write_text(content)

if __name__=="__main__":
    run()
