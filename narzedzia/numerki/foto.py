#!/usr/bin/env python3
# Zdjęcie -> dane "Koloruj po numerkach" (realistyczne). Użycie: foto.py wyj.json zdjecie.jpg "Tytuł" [kolory]
import sys, json, base64
import numpy as np, cv2
N=900; MIN_AREA=140
import os as _o; LV=int(_o.environ.get("LV","3")); SP,SR,MED={1:(22,40,15),2:(14,28,9),3:(10,22,7)}[LV]; MIN_AREA={1:2200,2:550,3:140}[LV]
src, title = sys.argv[2], sys.argv[3]; K=int(sys.argv[4]) if len(sys.argv)>4 else 24; K={1:min(K,10),2:min(K,16),3:K}[LV]; AX=float(sys.argv[5]) if len(sys.argv)>5 else .5; AY=float(sys.argv[6]) if len(sys.argv)>6 else .5
im=cv2.imread(src); h,w=im.shape[:2]; s=min(h,w)
y0=int((h-s)*AY);x0=int((w-s)*AX);im=im[y0:y0+s,x0:x0+s]; im=cv2.resize(im,(N,N),interpolation=cv2.INTER_AREA)
sm=cv2.pyrMeanShiftFiltering(im,SP,SR)
lab=cv2.cvtColor(sm,cv2.COLOR_BGR2LAB).reshape(-1,3).astype(np.float32)
_,lbl,cent=cv2.kmeans(lab,K,None,(cv2.TERM_CRITERIA_EPS+cv2.TERM_CRITERIA_MAX_ITER,30,0.5),3,cv2.KMEANS_PP_CENTERS)
ci=lbl.reshape(N,N).astype(np.uint8)
ci=cv2.medianBlur(ci,MED)
reg=np.zeros((N,N),np.int32); rc=[]; nid=0
for k in range(K):
    n,l=cv2.connectedComponents((ci==k).astype(np.uint8),connectivity=4)
    for j in range(1,n): reg[l==j]=nid; rc.append(k); nid+=1
# scalanie małych pól (szybkie, iteracyjne przez dylatację etykiet)
for it in range(200):
    areas=np.bincount(reg.ravel(),minlength=nid); small=areas[reg]<MIN_AREA
    if not small.any(): break
    big=np.where(small,-1,reg).astype(np.int32)
    # propaguj etykiety dużych pól do małych
    for _ in range(3):
        for dy,dx in((0,1),(1,0),(0,-1),(-1,0)):
            sh=np.roll(big,(dy,dx),(0,1)); m=(big<0)&(sh>=0); big[m]=sh[m]
    reg=np.where(big>=0,big,reg)
used=np.unique(reg); remap=np.zeros(reg.max()+1,np.int32); remap[used]=np.arange(len(used)); reg=remap[reg]
rcol=[rc[o] for o in used]
bgr=cv2.cvtColor(cent.reshape(1,-1,3).astype(np.uint8),cv2.COLOR_LAB2BGR)[0]
# kolejność palety: od jasnych do ciemnych
usedc=sorted(set(rcol),key=lambda k:-int(cent[k][0])); cmap={k:i for i,k in enumerate(usedc)}
pal=['#%02x%02x%02x'%(bgr[k][2],bgr[k][1],bgr[k][0]) for k in usedc]
labels=[]
for i in range(len(used)):
    m=cv2.copyMakeBorder((reg==i).astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT,0)
    dt=cv2.distanceTransform(m,cv2.DIST_L2,5); y,x=np.unravel_index(dt.argmax(),dt.shape)
    labels.append([int(x-1),int(y-1),round(float(dt.max()),1)])
flat=reg.ravel(); ch=np.flatnonzero(np.diff(flat))+1; st=np.r_[0,ch]; ln=np.diff(np.r_[st,len(flat)])
runs=[]
for a,l in zip(st,ln):
    v=int(flat[a])
    while l>65535: runs+=[v,65535]; l-=65535
    runs+=[v,int(l)]
import os
odir=sys.argv[1]; os.makedirs(odir,exist_ok=True)
key=os.path.basename(src).split(".")[0]; sfx="" if LV==3 else "_l%d"%LV
json.dump({"n":N,"pal":pal,"rc":[cmap[k] for k in rcol],"lab":labels,"rle":base64.b64encode(np.array(runs,np.uint16).tobytes()).decode(),"t":title,"foto":1},open(f"{odir}/{key}{sfx}.json","w"),separators=(",",":"))
ed=(np.diff(reg,axis=0,prepend=reg[:1])!=0)|(np.diff(reg,axis=1,prepend=reg[:,:1])!=0)
bg=np.array([[int(c[i:i+2],16) for i in (5,3,1)] for c in pal],np.float32)[np.array([cmap[k] for k in rcol])[reg]]
la=(bg*.55+255*.45);la[ed]=(110,105,100)
if LV==3: cv2.imwrite(f"{odir}/{key}.jpg",cv2.resize(la.astype(np.uint8),(300,300),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,80])
ip=f"{odir}/index.json"
if LV!=3: print(title,"L",LV,"kolory",len(pal),"pola",len(rcol)); sys.exit()
idx=json.load(open(ip)) if os.path.exists(ip) else []
idx=[x for x in idx if x["k"]!=key]+[{"k":key,"t":title}];json.dump(idx,open(ip,"w"),ensure_ascii=False)
print(title,"kolory",len(pal),"pola",len(rcol),"kB",len(runs)*2*4//3//1024)
