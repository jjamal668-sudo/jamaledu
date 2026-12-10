"""يضيف ?v=<بصمة المحتوى> لكل ملف css/js محلي في صفحات الموقع.
بهذا يقدّم عامل الخدمة الملفات من الذاكرة فورًا، وتصل النسخة الجديدة تلقائيًا بعد أي تعديل.
يُشغَّل قبل كل رفع (ويشغّله chrome.py تلقائيًا)."""
import hashlib, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RX = re.compile(r'((?:href|src)=["\'])((?!https?:|//|data:)[^"\'?#]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(["\'])')
_h = {}
def h(path):
    if path not in _h:
        with open(path, 'rb') as f: _h[path] = hashlib.md5(f.read()).hexdigest()[:8]
    return _h[path]
def main():
    changed = 0
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if not x.startswith('.') and x not in ('node_modules', 'netlify', 'tools')]
        for fn in files:
            if not fn.endswith('.html'): continue
            p = os.path.join(d, fn); s = open(p, encoding='utf-8').read()
            def rep(m):
                ref = m.group(2)
                tgt = os.path.join(ROOT, ref.lstrip('/')) if ref.startswith('/') else os.path.normpath(os.path.join(d, ref))
                if not os.path.isfile(tgt): return m.group(0)
                return f'{m.group(1)}{ref}?v={h(tgt)}{m.group(3)}'
            n = RX.sub(rep, s)
            if n != s:
                open(p, 'w', encoding='utf-8').write(n); changed += 1
    print('stamp: updated', changed, 'pages')
if __name__ == '__main__': main()
