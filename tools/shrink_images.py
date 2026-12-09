#!/usr/bin/env python3
"""يحوّل الصور المدموجة (PNG/JPEG) داخل ملفات العروض إلى WebP أخف، إذا وفّر ذلك ١٠٪ على الأقل."""
import re, sys, base64, io, glob
from PIL import Image
pat = re.compile(r'data:image/(png|jpe?g);base64,([A-Za-z0-9+/=]+)')
def conv(m):
    kind, b64 = m.group(1), m.group(2)
    try:
        raw = base64.b64decode(b64)
        im = Image.open(io.BytesIO(raw))
        im.load()
        if getattr(im, 'is_animated', False): return m.group(0)
        out = io.BytesIO()
        has_a = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
        im = im.convert('RGBA' if has_a else 'RGB')
        if kind == 'png' and not has_a and im.width * im.height < 40000:
            im.save(out, 'WEBP', lossless=True)
        else:
            im.save(out, 'WEBP', quality=82, method=6)
        nb = out.getvalue()
        if len(nb) < len(raw) * 0.9:
            return 'data:image/webp;base64,' + base64.b64encode(nb).decode()
    except Exception as e:
        pass
    return m.group(0)
tot0 = tot1 = 0
for f in sys.argv[1:]:
    t = open(f, encoding='utf-8').read()
    n = pat.sub(conv, t)
    tot0 += len(t); tot1 += len(n)
    if n != t:
        open(f, 'w', encoding='utf-8').write(n)
    print('%-34s %6d → %6d KB' % (f, len(t)//1024, len(n)//1024))
print('TOTAL', tot0//1024, '→', tot1//1024, 'KB')
