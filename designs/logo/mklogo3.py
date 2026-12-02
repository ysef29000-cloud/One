import os
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.filterPen import FilterPen
class TailPen(FilterPen):
    # shortens the R's curled foot: points low on the glyph and right of the bowl are pulled in
    X0=540; F=float(os.environ.get("TAILF","0.62")); Y=150
    def _t(self,pts): return [((self.X0+(x-self.X0)*self.F) if (x>self.X0 and y<self.Y) else x, y) for x,y in pts]
    def moveTo(self,p): self._outPen.moveTo(self._t([p])[0])
    def lineTo(self,p): self._outPen.lineTo(self._t([p])[0])
    def curveTo(self,*p): self._outPen.curveTo(*self._t(p))
    def qCurveTo(self,*p): self._outPen.qCurveTo(*self._t([q for q in p if q is not None]) + ([None] if p and p[-1] is None else []))

def load(p):
    f=TTFont(p); return f.getGlyphSet(), f.getBestCmap(), f['OS/2'].sCapHeight
F4=load(sys.argv[1]); F5=load(sys.argv[2]); out=sys.argv[3]; mode=sys.argv[4] if len(sys.argv)>4 else 'full'
def width(F,s,capheight,track):
    gs,cmap,cap=F; k=capheight/cap
    return sum(gs[cmap[ord(c)]].width*k for c in s)+track*(len(s)-1)
def inkbounds(F,s,capheight,track,x0,base):
    gs,cmap,cap=F; k=capheight/cap; x=x0; L=1e9; R=-1e9
    for c in s:
        b=BoundsPen(gs); gs[cmap[ord(c)]].draw(b)
        if b.bounds: L=min(L,x+b.bounds[0]*k); R=max(R,x+b.bounds[2]*k)
        x+=gs[cmap[ord(c)]].width*k+track
    return L,R
def text(F,s,cx,base,capheight,track=0,x_left=None,tail=False):
    gs,cmap,cap=F; k=capheight/cap
    if x_left is None:
        # optical centring on ink, not advance widths
        L,R=inkbounds(F,s,capheight,track,0,base); x=cx-(L+R)/2
    else: x=x_left
    d=[]
    for c in s:
        n=cmap[ord(c)]; p=SVGPathPen(gs); tp=TransformPen(p,(k,0,0,-k,x,base)); gs[n].draw(TailPen(tp) if tail else tp)
        d.append(p.getCommands()); x+=gs[n].width*k+track
    return ' '.join(d)
def gb(F,c,k):
    gs,cmap,cap=F; b=BoundsPen(gs); gs[cmap[ord(c)]].draw(b); return [v*k for v in b.bounds]
U=10; INK='#1C1C1C'; PINK='#FD82A7'
gs,cmap,cap=F4
import json,os
br1=gb(F4,'R',1); Rh=204*U; kR=Rh/(br1[3]-br1[1]); H=cap*kR
br=gb(F4,'R',kR); base=br[3]
bo1=gb(F4,'O',1); kO=Rh/(bo1[3]-bo1[1])           # O ink height == R ink height
bo=gb(F4,"O",kO); HO=cap*kO
baseO = base + (bo[1]) - (br[1])
xo=-bo[0]; xr=xo+bo[2]-br[0]-22*U
O=text(F4,'O',0,baseO,HO,x_left=xo); R=text(F4,'R',0,base,H,x_left=xr,tail=True)
left=0; right=xr+(TailPen.X0+(br[2]/kR-TailPen.X0)*TailPen.F)*kR
top=base-br[3]
M=json.load(open('meas.json')) if os.path.exists('meas.json') and mode!='measure' else None
cx = M['cx'] if M else (xr+br[2])/2
gap=4*U                          # white gap where shapes cross
pad=14*U
barh=44*U; bary=top+Rh/2-barh/2+6*U
half=(max(cx-M['L'],M['R']-cx) if M else (right-left)/2)+pad
bar=(cx-half, bary, 2*half, barh)
one=text(F5,'ONE ROSE', cx, bary+barh/2+8.5*U, 17*U, track=13*U)
bcy=base+52*U; bch=20*U
L0,R0=inkbounds(F5,'BEAUTY CLINIC',bch,0,0,0); span=(M['R']-M['L']) if M else (right-left)
bct=(span*0.94-(R0-L0))/12
bc=text(F5,'BEAUTY CLINIC', cx, bcy, bch, track=bct)
L,Rr=inkbounds(F5,'BEAUTY CLINIC',bch,bct,0,0); bw=Rr-L
ly=bcy-bch/2; lgap=26*U; llen=(right-left-bw)/2-lgap-4*U
lines=f'<rect x="{cx-bw/2-lgap-llen:.1f}" y="{ly-U:.1f}" width="{llen:.1f}" height="{2*U}" fill="{PINK}"/><rect x="{cx+bw/2+lgap:.1f}" y="{ly-U:.1f}" width="{llen:.1f}" height="{2*U}" fill="{PINK}"/>'
m=60*U
if mode=='measure':
    open(out,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {right:.0f} {base-br[1]:.0f}" width="{right/U:.0f}" height="{(base-br[1])/U:.0f}"><path d="{O}"/><path d="{R}"/></svg>'); json.dump({'by0':bary-gap,'by1':bary+barh+gap,'U':U},open('mparams.json','w')); sys.exit()
if mode=='mark':   # compact monogram for small avatars: OR + bar only
    bottom=base
    vx=bar[0]-m; vy=top-m; W=bar[2]+2*m; Hh=bottom-top+2*m
    extra=''
else:
    vx=bar[0]-m; vy=top-m; W=bar[2]+2*m; Hh=bcy+m-vy
    extra=f'<path fill="{INK}" d="{bc}"/>'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.0f} {vy:.0f} {W:.0f} {Hh:.0f}" width="{W/U:.0f}" height="{Hh/U:.0f}">
<defs>
<mask id="mO" maskUnits="userSpaceOnUse" x="{vx:.0f}" y="{vy:.0f}" width="{W:.0f}" height="{Hh:.0f}">
<rect x="{vx:.0f}" y="{vy:.0f}" width="{W:.0f}" height="{Hh:.0f}" fill="#fff"/>
<path d="{R}" fill="#000" stroke="#000" stroke-width="{2*gap}" stroke-linejoin="round"/>
<rect x="{bar[0]-gap:.1f}" y="{bar[1]-gap:.1f}" width="{bar[2]+2*gap:.1f}" height="{bar[3]+2*gap:.1f}" rx="{bar[3]/2+gap:.1f}" fill="#000"/>
</mask>
<mask id="mR" maskUnits="userSpaceOnUse" x="{vx:.0f}" y="{vy:.0f}" width="{W:.0f}" height="{Hh:.0f}">
<rect x="{vx:.0f}" y="{vy:.0f}" width="{W:.0f}" height="{Hh:.0f}" fill="#fff"/>
<rect x="{bar[0]-gap:.1f}" y="{bar[1]-gap:.1f}" width="{bar[2]+2*gap:.1f}" height="{bar[3]+2*gap:.1f}" rx="{bar[3]/2+gap:.1f}" fill="#000"/>
</mask>
</defs>
<path fill="{INK}" d="{O}" mask="url(#mO)"/>
<path fill="{INK}" d="{R}" mask="url(#mR)"/>
<rect x="{bar[0]:.1f}" y="{bar[1]:.1f}" width="{bar[2]:.1f}" height="{bar[3]:.1f}" rx="{bar[3]/2:.1f}" fill="{PINK}"/>
<path fill="{INK}" d="{one}"/>
{extra}
</svg>'''
open(out,'w').write(svg)
