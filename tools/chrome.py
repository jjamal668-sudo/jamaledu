#!/usr/bin/env python3
"""يحدّث الإطار المشترك (الرأس، شريط التنقل، الشريط السفلي، التذييل) في صفحات الهوية الجديدة.
الاستخدام: python3 tools/chrome.py  (من جذر المستودع)
كل صفحة تحدد قسمها في <body data-page="...">: home, lessons, quiz, skills, games, contact
"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ['index.html', 'lessons.html', 'skills.html', 'games.html', 'quiz.html', 'contact.html', 'offline.html', '404.html', 'skills/rulers_tree.html', 'games/tf.html', 'progress.html']

LINKS = [('lessons', 'lessons.html', 'الدروس'), ('quiz', 'quiz.html', 'اختبر نفسك'),
         ('skills', 'skills.html', 'المهارات'), ('games', 'games.html', 'الألعاب'), ('ask', 'ask.html', 'اسأل الكتاب'), ('progress', 'progress.html', 'تقدمي')]

ICONS = {
 'home': '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/>',
 'lessons': '<path d="M12 6.5C9.5 5 6.5 4.8 3.5 5.5v12c3-.7 6-.5 8.5 1 2.5-1.5 5.5-1.7 8.5-1v-12c-3-.7-6-.5-8.5 1z"/><path d="M12 6.5v12"/>',
 'quiz': '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 17h.01"/>',
 'skills': '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 'ask': '<path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5h-2.5z"/><path d="M9.8 9a2.2 2.2 0 1 1 3.1 2c-.6.3-.9.7-.9 1.3M12 14h.01"/>',
 'games': '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
}
TABS = [('home', 'index.html', 'الرئيسية'), ('lessons', 'lessons.html', 'الدروس'), ('quiz', 'quiz.html', 'اختبر'),
        ('skills', 'skills.html', 'المهارات'), ('games', 'games.html', 'الألعاب'), ('ask', 'ask.html', 'اسأل')]

HEAD = '''<meta name="theme-color" content="#06222B">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="img/icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="منصة جمال">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<script>(function(){var t;try{t=localStorage.getItem("jamalTheme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');})();</script>
<link rel="preload" href="fonts/rakkas-ar.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/plex-ar-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/plex-ar-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/v2.css">
<link rel="stylesheet" href="css/sea.css">
<script src="js/search.js" defer></script>
<script src="js/hit.js" defer></script>'''

SUN = '<svg class="su" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>'
MOON = '<svg class="mo" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>'


def nav(cur):
    links = ''.join('<a href="%s"%s>%s</a>' % (h, ' aria-current="page"' if k == cur else '', t) for k, h, t in LINKS)
    return ('<header class="nav" id="nav"><div class="nav-in">'
            '<a class="nav-logo" href="index.html" aria-label="منصة جمال التعليمية — الرئيسية"><i>ج</i><span>منصة جمال التعليمية</span></a>'
            '<nav class="nav-links" aria-label="الأقسام">%s</nav>'
            '<button type="button" class="tbtn" id="tbtn" aria-label="تبديل الوضع">%s%s</button>'
            '</div></header>') % (links, SUN, MOON)


def tabs(cur):
    a = ''.join('<a href="%s"%s><svg viewBox="0 0 24 24" aria-hidden="true">%s</svg>%s</a>' % (h, ' aria-current="page"' if k == cur else '', ICONS[k], t) for k, h, t in TABS)
    return '<nav class="tabbar" aria-label="أقسام المنصة">%s</nav>' % a


FOOT = ('<footer class="ft"><div class="ft-in">'
        '<div class="ft-brand"><a class="ft-logo" href="index.html"><i>ج</i><span>منصة جمال التعليمية</span></a>'
        '<p>عروض تفاعلية واختبارات ومهارات وألعاب في مكان واحد.<br>المنصة وسيلة للتعلّم ولا تغني عن الكتاب المدرسي.</p></div>'
        '<div class="ft-links"><button type="button" class="shr" id="shr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>مشاركة المنصة</button><a href="progress.html">تقدمي</a><a href="contact.html">اقتراح أو شكوى</a><a href="mailto:jamaledu.kw@gmail.com" dir="ltr">jamaledu.kw@gmail.com</a></div>'
        '<div class="ft-copy">© ٢٠٢٦ إعداد أ. جمال بدر جمال</div>'
        '</div></footer>')


def put(t, tag, html):
    pat = re.compile(r'<!--%s-->.*?<!--/%s-->' % (tag, tag), re.S)
    if not pat.search(t):
        raise SystemExit('marker %s missing' % tag)
    return pat.sub(lambda m: '<!--%s-->%s<!--/%s-->' % (tag, html, tag), t)


def pre(html, px):
    if not px:
        return html
    html = re.sub(r'(href|src)="(?!https?:|mailto:|#|data:)([^"]+)"', lambda m: '%s="%s%s"' % (m.group(1), px, m.group(2)), html)
    return html


def og(text):
    t = re.search(r'<title>([^<]*)</title>', text); d = re.search(r'<meta name="description" content="([^"]*)"', text)
    t = t.group(1) if t else 'منصة جمال التعليمية'; d = d.group(1) if d else 'عروض تفاعلية واختبارات ومهارات وألعاب في مكان واحد'
    return ('\n<meta property="og:type" content="website"><meta property="og:locale" content="ar_AR"><meta property="og:site_name" content="منصة جمال التعليمية">'
            '<meta property="og:title" content="%s"><meta property="og:description" content="%s">'
            '<meta property="og:image" content="https://jamaledu.com/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
            '<meta name="twitter:card" content="summary_large_image">') % (t, d)


def apply(text, cur, px=''):
    head = pre(HEAD, px) + ('' if 'og:image' in re.sub(r'<!--HEAD-->.*?<!--/HEAD-->', '', text, flags=re.S) else og(text))
    text = put(text, 'HEAD', head)
    text = put(text, 'NAV', pre(nav(cur), px))
    text = put(text, 'TABS', pre(tabs(cur), px))
    text = put(text, 'FT', pre(FOOT, px))
    return text


if __name__ == '__main__':
    for p in PAGES:
        f = ROOT / p
        t = f.read_text(encoding='utf-8')
        cur = re.search(r'<body[^>]*data-page="([a-z]+)"', t).group(1)
        f.write_text(apply(t, cur, '/' if p == '404.html' else '../' * p.count('/')), encoding='utf-8')
        print('ok', p)

# ختم ملفات css/js ببصمة المحتوى
import subprocess as _sp, sys as _sys
_sp.run([_sys.executable, __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), 'stamp.py')])
