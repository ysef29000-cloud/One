# match the hand photo's plastic background to the grid posts' tone (stats from the grid post's empty areas)
# -> assets/hand-grid.png, 1080x1350
import numpy as np,cv2
from PIL import Image
from rembg import remove, new_session
W,H=1080,1350
im=Image.open('assets/hand-cream-comp.png').convert('RGB').resize((W,H),Image.LANCZOS)
cut=remove(im,session=new_session('u2net'));a=np.asarray(cut)[...,3].astype(np.float32)/255
src=cv2.cvtColor(np.asarray(im),cv2.COLOR_RGB2LAB).astype(np.float32)
ref=cv2.cvtColor(np.asarray(Image.open('assets/ref-grid-bg.jpg').convert('RGB')),cv2.COLOR_RGB2LAB).astype(np.float32)
rm=np.zeros(ref.shape[:2],bool);rm[0:230,0:360]=1;rm[0:230,720:]=1;rm[300:820,0:200]=1;rm[300:820,900:]=1
sm=a<.05
out=src.copy()
for c in range(3):
  ms,ss=src[...,c][sm].mean(),src[...,c][sm].std();mr,sr=ref[...,c][rm].mean(),ref[...,c][rm].std()
  k=sr/ss if c==0 else 1.0
  out[...,c]=(src[...,c]-ms)*k+mr
rgb=cv2.cvtColor(np.clip(out,0,255).astype(np.uint8),cv2.COLOR_LAB2RGB).astype(np.float32)
A=cv2.GaussianBlur(a,(3,3),.8)[...,None]
res=rgb*(1-A)+np.asarray(im).astype(np.float32)*A
Image.fromarray(np.uint8(np.clip(res,0,255))).save('assets/hand-grid.png')
print([ (src[...,c][sm].mean(),ref[...,c][rm].mean()) for c in range(3)])
