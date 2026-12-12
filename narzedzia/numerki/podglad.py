import json,base64,sys,numpy as np,cv2
d=json.load(open(sys.argv[1]));p=list(d.values())[-1];n=p["n"]
u=np.frombuffer(base64.b64decode(p["rle"]),np.uint16);reg=np.repeat(u[0::2],u[1::2]).reshape(n,n)
rgb=np.array([[int(c[i:i+2],16) for i in (5,3,1)] for c in p["pal"]],np.uint8)
col=rgb[np.array(p["rc"])[reg]]
ed=(np.diff(reg,axis=0,prepend=reg[:1])!=0)|(np.diff(reg,axis=1,prepend=reg[:,:1])!=0)
la=np.full_like(col,255);la[ed]=(140,124,120)
for (x,y,dd),c in zip(p["lab"],p["rc"]):
  if dd>5: cv2.putText(la,str(c+1),(x-5,y+4),cv2.FONT_HERSHEY_SIMPLEX,0.3,(90,90,90),1)
cv2.imwrite(sys.argv[2],np.hstack([la,col]))
