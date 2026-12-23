#!/usr/bin/env python3
"""يبني js/ask-data.js من بنك الأجوبة (tools/ask/*.txt). كل جواب: @رقم_الدرس|الصفحة ثم ق: صيغ / صيغ ثم ج: الجواب"""
import re,json,glob,os,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'..','..')
def load():
    K=[]
    for f in ['u12','u2b','u3','u4','u5']:
        for b in re.split(r'\n(?=@)',open(f'{H}/{f}.txt',encoding='utf-8').read().strip()):
            m=re.match(r'@(\d+)\|(\d+)\nق: (.*)\nج: ([\s\S]*)$',b.strip()); assert m,b[:80]
            K.append({'l':int(m[1]),'p':int(m[2]),'q':[x.strip() for x in m[3].split(' / ')],'a':m[4].strip()})
    return K
if __name__=='__main__':
    K=load(); base=json.load(open(f'{H}/base.json',encoding='utf-8'))
    out='/* مولّد من tools/ask/build.py — لا تعدّله يدويًا */\nwindow.ASK='+json.dumps({'L':base['L'],'K':K,'Q':base['Q']},ensure_ascii=False,separators=(',',':'))+';\n'
    open(f'{R}/js/ask-data.js','w',encoding='utf-8').write(out); print(len(K),'جواب',len(base['Q']),'سؤال',len(out.encode())//1024,'KB')
