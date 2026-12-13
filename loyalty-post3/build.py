# fix the user's hand+card photo: real card face on the card (thumb kept on top), old text/logo removed -> base.png
import cv2,numpy as np
im=cv2.imread('src.png');f=im.astype(np.float32);B,G,R=f[...,0],f[...,1],f[...,2];H,W=im.shape[:2]
# 1) clear old logo/text from the flat background
zones=[(520,60,920,210),(780,230,1160,420),(80,1290,600,1460),(90,1555,1350,1585),(520,1620,920,1690)]
lum=f.mean(2);bgl=cv2.medianBlur(im,51).astype(np.float32).mean(2)
tm=np.zeros((H,W),np.uint8)
for x0,y0,x1,y1 in zones:
  z=(lum[y0:y1,x0:x1]>bgl[y0:y1,x0:x1]+12).astype(np.uint8);tm[y0:y1,x0:x1]=z
tm=cv2.dilate(tm,np.ones((9,9),np.uint8))*255
im=cv2.inpaint(im,tm,9,cv2.INPAINT_TELEA);f=im.astype(np.float32)
# 2) real card face
Q=np.float32([[383.1,633.3],[1208.7,478.6],[1291.9,982.2],[472.1,1120.4]])
c0=Q.mean(0);Q=(Q-c0)*1.006+c0
face=cv2.imread('card-back.png').astype(np.float32);h,w=face.shape[:2]
M=cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),Q)
fw=cv2.warpPerspective(face,M,(W,H),flags=cv2.INTER_CUBIC)
rr=np.zeros((h,w),np.float32);r=int(w*.035)
cv2.rectangle(rr,(r,0),(w-r,h),1,-1);cv2.rectangle(rr,(0,r),(w,h-r),1,-1)
for cx,cy in [(r,r),(w-r,r),(r,h-r),(w-r,h-r)]:cv2.circle(rr,(cx,cy),r,1,-1)
rq=cv2.warpPerspective(rr,M,(W,H))
skin=(((G-B)>2)&((R-G)>22)&(R>110)).astype(np.uint8)
skin=cv2.morphologyEx(skin,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
skin=cv2.morphologyEx(skin,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31)))
n,l,st,_=cv2.connectedComponentsWithStats(skin);k=1+np.argmax(st[1:,4]);skin=(l==k).astype(np.float32)
# lighting: large-scale luminance of the original card relative to its mean
inside=((rq>.5)&(skin<.5)).astype(np.float32)
L0=cv2.GaussianBlur(f.mean(2)*inside,(0,0),40)/(cv2.GaussianBlur(inside,(0,0),40)+1e-4)
shade=np.clip(L0/np.median(L0[inside>0]),0.88,1.1)[...,None]
sk2=cv2.GaussianBlur(skin,(0,0),2.2);a=cv2.GaussianBlur(rq,(5,5),1.2)*(1-sk2);a=a[...,None]
out=f*(1-a)+fw*shade*a
cv2.imwrite('base.png',np.clip(out,0,255).astype(np.uint8))
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/b3.png',cv2.resize(np.clip(out,0,255).astype(np.uint8),(576,720)))
