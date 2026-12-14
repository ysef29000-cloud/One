# Composite the real loyalty card back onto the blank pink card (fingers stay in front) -> base.png
import cv2,numpy as np
f=cv2.imread('src.jpg').astype(np.float32);H,W=f.shape[:2]
B,G,R=f[...,0],f[...,1],f[...,2]
card=((B-G>1)&(R-G>25)&(R>150)).astype(np.uint8)
card[:300]=0;card[800:]=0;card[:,650:]=0
n,l,st,_=cv2.connectedComponentsWithStats(card);i=1+np.argmax(st[1:,4]);card=(l==i).astype(np.uint8)
card=cv2.morphologyEx(card,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
cs,_=cv2.findContours(card*255,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea)[:,0,:]
x,y=c[:,0],c[:,1];x0,y0,w0,h0=cv2.boundingRect(c)
def fit(sel):
  vx,vy,px,py=cv2.fitLine(c[sel].astype(np.float32),cv2.DIST_HUBER,0,0.01,0.01).ravel();return vx,vy,px,py
def inter(a,b):
  A=np.array([[a[0],-b[0]],[a[1],-b[1]]]);t=np.linalg.solve(A,[b[2]-a[2],b[3]-a[3]]);return [a[2]+a[0]*t[0],a[3]+a[1]*t[0]]
m=25
top=fit((y<y0+12)&(x>x0+m)&(x<x0+w0-m)&((x<175)|(x>425)))
bot=fit((y>y0+h0-12)&(x>x0+m)&(x<x0+w0-m))
lef=fit((x<x0+12)&(y>y0+m)&(y<y0+h0-m))
rig=fit((x>x0+w0-12)&(y>y0+m)&(y<y0+h0-m))
Q=np.float32([inter(lef,top),inter(top,rig),inter(rig,bot),inter(bot,lef)]);print('Q',Q.round(1).tolist())
cc=Q.mean(0);Q=(Q-cc)*1.012+cc
face=cv2.imread('card-back.png');face=cv2.resize(face,(int(np.linalg.norm(Q[1]-Q[0])*1.3),int(np.linalg.norm(Q[1]-Q[0])*1.3*face.shape[0]/face.shape[1])),interpolation=cv2.INTER_AREA)
fh,fw=face.shape[:2];rm=np.zeros((fh,fw),np.uint8);r=int(fw*0.045)
cv2.rectangle(rm,(r,0),(fw-r,fh),255,-1);cv2.rectangle(rm,(0,r),(fw,fh-r),255,-1)
for cx,cy in [(r,r),(fw-r,r),(r,fh-r),(fw-r,fh-r)]:cv2.circle(rm,(cx,cy),r,255,-1,cv2.LINE_AA)
M=cv2.getPerspectiveTransform(np.float32([[0,0],[fw,0],[fw,fh],[0,fh]]),Q)
wf=cv2.warpPerspective(face,M,(W,H)).astype(np.float32);wa=cv2.warpPerspective(rm,M,(W,H)).astype(np.float32)/255
wf=cv2.GaussianBlur(wf,(0,0),0.5)
L=cv2.cvtColor(f.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
ref=np.median(L[card>0])
num=cv2.GaussianBlur(L*card,(0,0),18);den=cv2.GaussianBlur(card.astype(np.float32),(0,0),18)+1e-3
wf=wf*np.clip((num/den)/ref,0.9,1.08)[...,None]+np.random.normal(0,2.0,wf.shape).astype(np.float32)
# fingers in front: inside the card but not card-colored, in the finger zone
fin=((wa>0.5)&(card==0)).astype(np.uint8)*255
fin[:, :160]=0;fin[:, 440:]=0;fin[480:]=0
fin=cv2.morphologyEx(fin,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
fin=cv2.morphologyEx(fin,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
fin=cv2.GaussianBlur(fin.astype(np.float32)/255,(0,0),1.2)
a=np.clip(wa*(1-fin),0,1)[...,None]
out=f*(1-a)+wf*a
cv2.imwrite('base.png',np.clip(out,0,255).astype(np.uint8))
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/z.jpg',np.clip(out,0,255).astype(np.uint8)[340:720,80:600])
