# put the card face on the blank card in the cream hand photo
# -> assets/hand-cream-comp.png (full photo) + assets/card-layer.png (card only, RGBA, for layering over the headline)
import cv2,numpy as np
im=cv2.imread('assets/hand-cream.png').astype(np.float32);B,G,R=im[...,0],im[...,1],im[...,2];H,W=im.shape[:2]
Q=np.float32([[522.0,670.6],[1281.1,705.5],[1264.7,1192.4],[511.1,1149.8]])
c0=Q.mean(0);Q=(Q-c0)*np.float32([1.008,1.012])+c0
face=cv2.imread('assets/face-land.png').astype(np.float32);h,w=face.shape[:2]
M=cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),Q)
fw=cv2.warpPerspective(face,M,(W,H),flags=cv2.INTER_CUBIC)
rr=np.zeros((h,w),np.float32);r=int(w*.03)
cv2.rectangle(rr,(r,0),(w-r,h),1,-1);cv2.rectangle(rr,(0,r),(w,h-r),1,-1)
for cx,cy in [(r,r),(w-r,r),(r,h-r),(w-r,h-r)]:cv2.circle(rr,(cx,cy),r,1,-1)
rq=cv2.warpPerspective(rr,M,(W,H))
skin=(((R-B)>45)|((R>200)&((R-B)>18)&((R-G)>14))).astype(np.uint8)
skin=cv2.morphologyEx(skin,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
skin=cv2.morphologyEx(skin,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(skin);k=1+np.argmax(st[1:,4]);skin=(l==k).astype(np.float32)
skin=cv2.erode(skin,np.ones((3,3),np.uint8))
lum=np.clip((R*.3+G*.59+B*.11)/232.0,0,1.06)[...,None]
a=cv2.GaussianBlur(rq*(1-skin),(5,5),1.1)[...,None]
out=im*(1-a)+fw*lum*a
cv2.imwrite('assets/hand-cream-comp.png',np.clip(out,0,255).astype(np.uint8))
cl=np.dstack([np.clip(fw*lum,0,255),a[...,0]*255]).astype(np.uint8);cv2.imwrite('assets/card-layer.png',cl)
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/c2.png',np.clip(out,0,255).astype(np.uint8)[600:1350,420:1380])
