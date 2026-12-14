# Composite the real loyalty card back onto the blank pink card -> base.png
import cv2,numpy as np
f=cv2.imread('src.jpg').astype(np.float32);H,W=f.shape[:2]
Q=np.float32([[186.2,788.2],[759.1,736.5],[747.1,1161.5],[145.0,1151.1]])
c=Q.mean(0);Q=(Q-c)*1.025+c
face=cv2.imread('card-back.png',cv2.IMREAD_UNCHANGED)
face=cv2.resize(face,(700,int(700*face.shape[0]/face.shape[1])),interpolation=cv2.INTER_AREA)
fh,fw=face.shape[:2]
rm=np.zeros((fh,fw),np.uint8);r=int(fw*0.045)
cv2.rectangle(rm,(r,0),(fw-r,fh),255,-1);cv2.rectangle(rm,(0,r),(fw,fh-r),255,-1)
for cx,cy in [(r,r),(fw-r,r),(r,fh-r),(fw-r,fh-r)]:cv2.circle(rm,(cx,cy),r,255,-1,cv2.LINE_AA)
if face.shape[2]==4: rm=np.minimum(rm,face[...,3])
M=cv2.getPerspectiveTransform(np.float32([[0,0],[fw,0],[fw,fh],[0,fh]]),Q)
wf=cv2.warpPerspective(face[...,:3],M,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32)
wa=cv2.warpPerspective(rm,M,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32)/255
wf=cv2.GaussianBlur(wf,(0,0),0.5)
# shading from the blank card's own light
hsv=cv2.cvtColor(f.astype(np.uint8),cv2.COLOR_BGR2HSV)
Hh,S,V=[hsv[...,i].astype(int) for i in range(3)]
pink=(((Hh>=160)|(Hh<=4))&(S>45)&(V>120)).astype(np.uint8)
L=cv2.cvtColor(f.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
inq=(wa>0.5).astype(np.uint8)
ref=np.median(L[(inq>0)&(pink>0)])
num=cv2.GaussianBlur(L*pink,(0,0),25);den=cv2.GaussianBlur(pink.astype(np.float32),(0,0),25)+1e-3
sh=np.clip((num/den)/ref,0.88,1.1)
wf=wf*sh[...,None]
wf+=np.random.normal(0,2.0,wf.shape).astype(np.float32)
# fingers in front of the card: non-pink pixels inside the card
fin=((inq>0)&(pink==0)).astype(np.uint8)*255
fin[:, 560:]=0;fin[860:]=0
fin=cv2.morphologyEx(fin,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
fin=cv2.morphologyEx(fin,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
fin=cv2.GaussianBlur(fin.astype(np.float32)/255,(0,0),2.4)
a=np.clip(wa,0,1)[...,None]
print('alpha',np.percentile(a[inq>0],[5,50,95]),'fin',fin[inq>0].mean(),'pink',pink[inq>0].mean())
# remove leftover rim of the old blank card outside the new one
near=cv2.dilate((wa>0.02).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
rim=((pink>0)&(near>0)).astype(np.uint8)
rim[:600]=0;rim[1300:]=0;rim[:,900:]=0
rim=cv2.morphologyEx(rim,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8));rim=cv2.dilate(rim,np.ones((17,17),np.uint8))*255;rim[fin>0.5]=0;rim[600:805,250:570]=0
f=cv2.inpaint(f.astype(np.uint8),rim,6,cv2.INPAINT_TELEA).astype(np.float32)
out=f*(1-a)+wf*a
cv2.imwrite('base.png',np.clip(out,0,255).astype(np.uint8))
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/z.jpg',np.clip(out,0,255).astype(np.uint8)[650:1250,80:850])
