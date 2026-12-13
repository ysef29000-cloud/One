# fix the user's cream satin hand+card photo -> base.png
# 1) remove old logo/text  2) make the see-through thumb pad solid skin  3) real card face under the thumb
import cv2,numpy as np
im=cv2.imread('src.png');H,W=im.shape[:2]
f=im.astype(np.float32);lum=f.mean(2);bgl=cv2.medianBlur(im,41).astype(np.float32).mean(2)
zones=[(420,55,700,155),(620,185,890,320),(70,1010,440,1130),(70,1208,1050,1235),(420,1262,700,1302)]
tm=np.zeros((H,W),np.uint8)
for x0,y0,x1,y1 in zones: tm[y0:y1,x0:x1]=(lum[y0:y1,x0:x1]<bgl[y0:y1,x0:x1]-10)
tm=cv2.dilate(tm,np.ones((7,7),np.uint8))*255
im=cv2.inpaint(im,tm,7,cv2.INPAINT_TELEA);f=im.astype(np.float32);B,G,R=f[...,0],f[...,1],f[...,2]
Q=np.float32([[297.6,492.0],[945.2,370.2],[1012.6,763.2],[366.9,872.6]])
quad=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(quad,np.int32(Q),1)
# thumb pad region: inside card, left of the thumb's outer edge line
p0,p1=np.float32([418,652]),np.float32([340,772])
yy,xx=np.mgrid[0:H,0:W];side=(p1[0]-p0[0])*(yy-p0[1])-(p1[1]-p0[1])*(xx-p0[0])
pad=(quad>0)&(side>0)&(yy>668)&(yy<800)&(xx<430)&(B>G-4)
pad=cv2.morphologyEx(pad.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8)).astype(np.float32)
skinref=f[690:720,250:280].reshape(-1,3).mean(0)
L=f.mean(2,keepdims=True);Ls=skinref.mean()
Lb=cv2.GaussianBlur(L[...,0],(0,0),6)[...,None]
rec=skinref*np.clip(Lb/np.median(Lb[pad>0])*1.0,0.75,1.15)
pa=cv2.GaussianBlur(pad,(0,0),2.5)[...,None]
f=f*(1-pa)+rec*pa;B,G,R=f[...,0],f[...,1],f[...,2]
# card face
c0=Q.mean(0);Q=(Q-c0)*1.014+c0
face=cv2.imread('card-back.png');face=cv2.resize(face,(860,int(860*face.shape[0]/face.shape[1])),interpolation=cv2.INTER_AREA).astype(np.float32);h,w=face.shape[:2]
M=cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),Q)
fw=cv2.warpPerspective(face,M,(W,H),flags=cv2.INTER_CUBIC)
rr=np.zeros((h,w),np.float32);r=int(w*.035)
cv2.rectangle(rr,(r,0),(w-r,h),1,-1);cv2.rectangle(rr,(0,r),(w,h-r),1,-1)
for cx,cy in [(r,r),(w-r,r),(r,h-r),(w-r,h-r)]:cv2.circle(rr,(cx,cy),r,1,-1)
rq=cv2.warpPerspective(rr,M,(W,H))
skin=(((G-B)>2)&((R-G)>18)&(R>110)).astype(np.uint8)
skin=cv2.morphologyEx(skin,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
skin=cv2.morphologyEx(skin,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
n,l,st,_=cv2.connectedComponentsWithStats(skin);k=1+np.argmax(st[1:,4]);skin=(l==k).astype(np.float32)
inside=((rq>.5)&(skin<.5)).astype(np.float32)
L0=cv2.GaussianBlur(f.mean(2)*inside,(0,0),30)/(cv2.GaussianBlur(inside,(0,0),30)+1e-4)
shade=np.clip(L0/np.median(L0[inside>0]),0.9,1.08)[...,None]
skin=cv2.erode(skin,np.ones((3,3),np.uint8));sk2=cv2.GaussianBlur(skin,(0,0),2.6);a=(cv2.GaussianBlur(rq,(5,5),1.2)*(1-sk2))[...,None]
fw=cv2.GaussianBlur(fw,(0,0),0.55)
rng=np.random.default_rng(3);fw=fw+rng.normal(0,2.2,fw.shape[:2])[...,None]
out=f*(1-a)+fw*shade*a
cv2.imwrite('base.png',np.clip(out,0,255).astype(np.uint8))
o=np.clip(out,0,255).astype(np.uint8)
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/b5.png',cv2.resize(o,(561,701)))
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/b6.png',cv2.resize(o[580:900,200:520],None,fx=1.4,fy=1.4))
