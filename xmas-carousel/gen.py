import random, math, sys
W,H=4320,1350
def flake(id_):
    # one arm with side branches, repeated 6x
    arm='<g><line x1="0" y1="0" x2="0" y2="-50"/><line x1="0" y1="-18" x2="-12" y2="-30"/><line x1="0" y1="-18" x2="12" y2="-30"/><line x1="0" y1="-32" x2="-9" y2="-41"/><line x1="0" y1="-32" x2="9" y2="-41"/><line x1="0" y1="-8" x2="-6" y2="-14"/><line x1="0" y1="-8" x2="6" y2="-14"/></g>'
    arms=''.join(f'<g transform="rotate({a})">{arm}</g>' for a in range(0,360,60))
    return f'<symbol id="{id_}" viewBox="-55 -55 110 110"><g stroke="currentColor" stroke-width="3.2" stroke-linecap="round" fill="none">{arms}<circle r="4" fill="currentColor" stroke="none"/></g></symbol>'
def flake2(id_):
    arm='<g><line x1="0" y1="0" x2="0" y2="-50"/><path d="M-10 -36 L0 -26 L10 -36" /><path d="M-14 -20 L0 -8 L14 -20"/></g>'
    arms=''.join(f'<g transform="rotate({a})">{arm}</g>' for a in range(0,360,60))
    return f'<symbol id="{id_}" viewBox="-55 -55 110 110"><g stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none">{arms}</g></symbol>'
def build(bg, fl, dot, K=1, seed=7):
    r=random.Random(seed); els=[]
    # big soft flakes
    placed=[]
    def ok(x,y,s):
        return all(math.hypot(x-a,y-b)>(s+t)*0.6 for a,b,t in placed)
    tries=0
    while len(placed)<78 and tries<5000:
        tries+=1
        s=r.choice([70,90,120,150,200,260,340]) if r.random()<.5 else r.uniform(40,120)
        x=r.uniform(-60,W+60); y=r.uniform(-60,H+60)
        if not ok(x,y,s): continue
        placed.append((x,y,s))
        op = (r.uniform(.20,.34) if s<150 else r.uniform(.13,.22))*K
        blur = 0 if r.random()<.65 else r.uniform(1.5,5)
        sym=r.choice(['f1','f2'])
        els.append(f'<use href="#{sym}" x="{x-s/2:.0f}" y="{y-s/2:.0f}" width="{s:.0f}" height="{s:.0f}" color="{fl}" opacity="{op:.2f}" transform="rotate({r.uniform(0,60):.0f} {x:.0f} {y:.0f})" {"filter=\"url(#b%d)\"" % (1 if blur<3 else 2) if blur else ""}/>')
    # bokeh dots
    for _ in range(170):
        x=r.uniform(0,W); y=r.uniform(0,H); s=r.choice([3,4,5,6,8,10,14,22])
        op=(r.uniform(.18,.45) if s<10 else r.uniform(.08,.18))*K
        f=' filter="url(#b2)"' if s>=14 else (' filter="url(#b1)"' if r.random()<.4 else '')
        els.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{s/2:.1f}" fill="{dot}" opacity="{op:.2f}"{f}/>')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>{flake("f1")}{flake2("f2")}
<filter id="b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
<radialGradient id="vg" cx="50%" cy="50%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".10"/></radialGradient></defs>
<rect width="{W}" height="{H}" fill="{bg}"/>
{"".join(els)}
</svg>'''
themes={'A-rose':('#E05A86','#FFE3EC','#FFFFFF',1),'B-pink':('#FC82A7','#FFFFFF','#FFFFFF',1.1),'C-black':('#151515','#FC82A7','#FC82A7',1.25)}
for k,(bg,fl,dot,K) in themes.items():
    open(f'bg-{k}.svg','w').write(build(bg,fl,dot,K))
