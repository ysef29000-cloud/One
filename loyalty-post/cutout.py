# cut the hand + card out of the burgundy photo -> assets/hand-cut.png (RGBA)
import cv2,numpy as np
im=cv2.imread('assets/hand-card.jpg');f=im.astype(np.float32);B,G,R=f[...,0],f[...,1],f[...,2]
H,W=im.shape[:2]
fg=((R>140)&(G>80))           # skin + card
fg=cv2.morphologyEx(fg.astype(np.uint8),cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(fg);k=1+np.argmax(st[1:,4]);fg=(l==k).astype(np.uint8)
near=cv2.dilate(fg,np.ones((121,121),np.uint8))
m=np.full((H,W),cv2.GC_BGD,np.uint8)
m[near>0]=cv2.GC_PR_BGD
m[cv2.dilate(fg,np.ones((25,25),np.uint8))>0]=cv2.GC_PR_FGD
m[cv2.erode(fg,np.ones((9,9),np.uint8))>0]=cv2.GC_FGD
# sleeve at bottom right: keep as foreground (probable)
sleeve=np.zeros((H,W),np.uint8);cv2.rectangle(sleeve,(780,2050),(W,H),1,-1)
m[(sleeve>0)&(m!=cv2.GC_FGD)]=cv2.GC_PR_FGD
bg=np.zeros((1,65),np.float64);fgm=np.zeros((1,65),np.float64)
cv2.grabCut(im,m,None,bg,fgm,6,cv2.GC_INIT_WITH_MASK)
a=np.where((m==cv2.GC_FGD)|(m==cv2.GC_PR_FGD),255,0).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(a);k=1+np.argmax(st[1:,4]);a=((l==k)*255).astype(np.uint8)
a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
a=cv2.GaussianBlur(a,(5,5),1.3)
out=np.dstack([im,a]);cv2.imwrite('assets/hand-cut.png',out)
prev=f*(a[...,None]/255.)+np.float32([200,215,230])*(1-a[...,None]/255.)
cv2.imwrite('/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/cut.png',cv2.resize(prev.astype(np.uint8),(456,570)))
