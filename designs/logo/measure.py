from PIL import Image; import json
im=Image.open('or.png').convert('L'); W,H=im.size; px=im.load()
L=W;R=0
for y in range(0,int(H*0.9),3):          # body of the letters, excluding the R's hairline tail at the foot
  row=[x for x in range(0,W,2) if px[x,y]<128]
  if row: L=min(L,row[0]);R=max(R,row[-1])
print('body',L,R,'axis',(L+R)/2)
json.dump({'cx':(L+R)/2,'L':L,'R':R},open('meas.json','w'))
