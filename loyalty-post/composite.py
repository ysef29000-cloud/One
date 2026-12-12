# composite the loyalty card face onto the front blank card, tint rear cards pink -> assets/model-cards-comp.png
import cv2,numpy as np,sys
im=cv2.imread('assets/model-cards.png').astype(np.float32)
B,G,R=im[...,0],im[...,1],im[...,2]
white=(((B-R)>=-6)&((R+G+B)/3>190)).astype(np.float32)
white=cv2.morphologyEx(white,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
# keep only the card cluster
n,l,st,_=cv2.connectedComponentsWithStats((white>0).astype(np.uint8));k=1+np.argmax(st[1:,4]);white=(l==k).astype(np.float32)
Q=np.float32(eval(sys.argv[1]) if len(sys.argv)>1 else [(1100,982),(1351,1137),(1123,1490),(881,1322)])  # TL TR BR BL
face=cv2.imread('assets/face.png').astype(np.float32);h,w=face.shape[:2]
M=cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),Q)
H,W=im.shape[:2]
fw=cv2.warpPerspective(face,M,(W,H),flags=cv2.INTER_CUBIC)
quad=np.zeros((H,W),np.float32);cv2.fillConvexPoly(quad,np.int32(Q),1.0)
quad=cv2.erode(quad,np.ones((3,3),np.uint8))
card=cv2.morphologyEx(white.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((31,31),np.uint8)).astype(np.float32)
skin=(((R-B)>45)|((R>200)&((R-B)>15)&((R-G)>12))).astype(np.uint8)
skin=cv2.morphologyEx(skin,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
skin=cv2.morphologyEx(skin,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8)).astype(np.float32)
skin=cv2.erode(skin,np.ones((3,3),np.uint8),iterations=2)
white=card*(1-skin)
lum=(R*.3+G*.59+B*.11)/238.0;lum=np.clip(lum,0,1.05)[...,None]
rr=np.zeros((h,w),np.float32);r=int(w*.07)
cv2.rectangle(rr,(r,0),(w-r,h),1,-1);cv2.rectangle(rr,(0,r),(w,h-r),1,-1)
for cx,cy in [(r,r),(w-r,r),(r,h-r),(w-r,h-r)]:cv2.circle(rr,(cx,cy),r,1,-1)
rq=cv2.warpPerspective(rr,M,(W,H))
a=cv2.GaussianBlur(rq*(1-skin),(5,5),1.2)[...,None]
out=im*(1-a)+fw*lum*a
# rear cards: pink multiply
rear=cv2.GaussianBlur(white*(1-cv2.dilate(rq,np.ones((7,7),np.uint8))),(5,5),1.2)[...,None]
pink=np.float32([169,137,246])  # BGR of #F689A9
pinkc=np.float32([196,172,250])
out=out*(1-rear)+(pinkc*lum)*rear
cv2.imwrite('assets/model-cards-comp.png',np.clip(out,0,255).astype(np.uint8))
c=np.clip(out,0,255).astype(np.uint8)[900:1540,620:1400];cv2.imwrite(sys.argv[2] if len(sys.argv)>2 else '/tmp/claude-0/-home-user-One/83a1e80e-dcfc-58fa-866c-f9c019b3af05/scratchpad/comp.png',c)
