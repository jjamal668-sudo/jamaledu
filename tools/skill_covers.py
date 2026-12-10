#!/usr/bin/env python3
"""يركّب أغلفة المهارات: لقطة حقيقية من المهارة داخل إطار زجاجي فوق خلفية بلون مجموعتها."""
from PIL import Image, ImageDraw, ImageFilter
import math, sys
W, H = 1120, 700
G = {'m': ('#0E9F8A', '#2563EB'), 't': ('#F59E0B', '#E8436D'), 's': ('#3B82F6', '#8B5CF6'), 'q': ('#8B5CF6', '#E8436D')}
KIND = {'archaeo_map':'m','borders_map':'m','kuwait_map':'m','kuwait_map_grid':'m','landforms_3d':'m','migration_skill':'m','surface_map':'m','winds_map':'m',
        'atoub_film':'t','sources_archive':'t','timeline_order':'t','rulers_tree':'t','pie_bubiyan':'s','pie_population':'s','detective':'q'}
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/w/skc'
def hexc(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
def grad(c1, c2):
    a, b = hexc(c1), hexc(c2)
    xs = Image.linear_gradient('L').rotate(90).resize((W, H))
    ys = Image.linear_gradient('L').resize((W, H))
    t = Image.blend(xs, ys, 0.4)
    im = Image.composite(Image.new('RGB', (W, H), b), Image.new('RGB', (W, H), a), t)
    hl = Image.new('L', (W, H), 0); ImageDraw.Draw(hl).ellipse((W*.5, -H*.6, W*1.3, H*.6), fill=110)
    hl = hl.filter(ImageFilter.GaussianBlur(120))
    return Image.composite(Image.new('RGB', (W, H), (255, 255, 255)), im, hl.point(lambda v: int(v*.5)))
def rmask(size, r):
    m = Image.new('L', size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0]-1, size[1]-1), r, fill=255); return m
cache = {}
for k, g in KIND.items():
    if g not in cache: cache[g] = grad(*G[g])
    bg = cache[g].copy().convert('RGBA')
    shot = Image.open('%s/%s.png' % (SRC, k)).convert('RGB')
    ar = shot.width / shot.height
    if ar >= 1.15: cw, ch = 920, 575
    else: ch = 590; cw = int(min(920, max(520, ch*ar)))
    s = max(cw/shot.width, ch/shot.height)
    sh = shot.resize((math.ceil(shot.width*s), math.ceil(shot.height*s)), Image.LANCZOS)
    FOCUS = {'rulers_tree': 'right'}
    if k == 'timeline_order':
        s2 = min(cw/shot.width, ch/shot.height); fit = shot.resize((int(shot.width*s2), int(shot.height*s2)), Image.LANCZOS)
        sh = Image.new('RGB', (cw, ch), shot.getpixel((4, 4))); sh.paste(fit, ((cw-fit.width)//2, (ch-fit.height)//2))
    else:
        l = (sh.width-cw) if FOCUS.get(k) == 'right' else (sh.width-cw)//2; t = (sh.height-ch)//2; sh = sh.crop((l, t, l+cw, t+ch))
    bw = 14; fw, fh = cw+2*bw, ch+2*bw
    fx = (W-fw)//2; fy = (H-fh)//2 + 6
    shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle((fx+14, fy+36, fx+fw-14, fy+fh+28), 40, fill=(0, 0, 0, 120))
    bg.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(28)))
    glass = Image.new('RGBA', (fw, fh), (255, 255, 255, 95))
    bg.paste(glass, (fx, fy), rmask((fw, fh), 40))
    edge = Image.new('RGBA', (fw, fh), (0, 0, 0, 0)); ImageDraw.Draw(edge).rounded_rectangle((0, 0, fw-1, fh-1), 40, outline=(255, 255, 255, 180), width=2)
    bg.alpha_composite(edge, (fx, fy))
    bg.paste(sh, (fx+bw, fy+bw), rmask(sh.size, 28))
    bg.convert('RGB').resize((840, 525), Image.LANCZOS).save('img/th/%s.webp' % k, 'WEBP', quality=86)
print('ok', len(KIND))
