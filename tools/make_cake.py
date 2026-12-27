# Editable source of the cake. Run from the project folder: python tools/make_cake.py
import math
W,H=56,54; O='#805E54'; PINK='#EDB6BB'; DOT='#D98E9B'; CREAM='#F5F1D8'; RED='#D95F69'; SEED='#F6D58E'
g={}
def shape(cells,fill):
    s=set(cells)
    for x,y in s:
        edge=any((x+a,y+b) not in s for a,b in((1,0),(-1,0),(0,1),(0,-1)))
        g[x,y]=O if edge else fill
def layer(x0,x1,top,bot,fill,wave=0):
    c=[]
    for x in range(x0,x1+1):
        e=min(x-x0,x1-x); r=max(0,3-e)
        b=bot+(round(wave*math.sin(x*.9)) if wave else 0)-r//2
        c+=[(x,y) for y in range(top+r,b+1)]
    shape(c,fill)
    if fill==PINK:
        for x in range(x0+3,x1-2,5):
            y=top+3+(x*3)%5
            if g.get((x,y))==PINK: g[x,y]=DOT
layer(13,48,38,52,CREAM)
layer(13,48,39,47,PINK)
for x in (17,26,35,43):
    for y,(a,b) in enumerate([(1,3),(0,4),(0,4),(0,4)]):
        for i in range(a,b+1): g[x+i,43+y]=CREAM if 1<i<4 and y>1 else RED
layer(12,49,35,41,CREAM,1)
layer(9,52,28,37,PINK,1)
layer(15,47,19,32,CREAM)
layer(11,50,9,21,PINK,2)
def berry(x,y):
    rows=[(3,4),(2,5),(1,6),(0,7),(0,7),(0,7),(1,6)]
    shape([(x+i,y+j) for j,(a,b) in enumerate(rows) for i in range(a,b+1)],RED)
    for a,b in((2,3),(5,2),(4,5)): g[x+a,y+b]=SEED
    g[x+2,y+2]='#F18D88'
for x,y in((11,23),(19,26),(28,26),(37,26),(44,23)): berry(x,y)
def rects(d): return ''.join(f'<rect x="{x}" y="{y}" width="1.02" height="1.02" fill="{c}"/>' for (x,y),c in d.items())
cake=rects(g)
# exactly 20 candles: 6 + 6 + 6 + 2
pos=[(x,3) for x in (18,23,28,33,38,43)]+[(x,8) for x in (14,19,24,29,34,39)]+[(x,13) for x in (18,23,28,33,38,43)]+[(x,17) for x in (21,33)]
cols=['#B5C98A','#B9A3C6','#E9CD84','#DC9FA9','#A9D3D0']
candles=''
for n,(x,y) in enumerate(pos):
    g={}
    shape([(x+i,y+j) for i in range(4) for j in range(6)],cols[(n*2)%5])
    for i in (1,2): g[x+i,y+1]='#FFFDF6'
    body=rects(g)
    flame=rects({(x+1,y-2):'#F2A65A',(x+1,y-1):'#FFE08A'})
    candles+=f'<g class="candle">{body}<g class="f" style="animation-delay:-{n*.13:.2f}s">{flame}</g></g>'
spark=''
for i,(x,y,big) in enumerate([(5,3,0),(1,8,0),(9,7,1),(4,11,1),(7,15,0),(51,5,0),(54,8,1),(49,11,1),(54,15,0)]):
    d={(x+a,y+b):DOT for a,b in (((0,0),(1,0),(-1,0),(0,1),(0,-1)) if big else ((0,0),))}
    spark+=f'<g class="s" style="animation-delay:-{i*.4}s">{rects(d)}</g>'
css='.f{animation:f .7s steps(2) infinite alternate}@keyframes f{to{transform:translateY(-.35px);opacity:.75}}.s{animation:s 2.4s steps(3) infinite alternate}@keyframes s{to{opacity:.25}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}'
open('assets/images/cake.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 0 58 54" width="580" height="540" shape-rendering="crispEdges"><style>{css}</style>{cake}{candles}{spark}</svg>')
