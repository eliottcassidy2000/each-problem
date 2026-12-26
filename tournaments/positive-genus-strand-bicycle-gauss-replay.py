import gzip,re,json,collections,time
def rank(V):
 B={}
 for x in V:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return len(B)
def dot(a,b):return (a&b).bit_count()&1
def gs(V):
 V=list(V);re,im=1,0;rad=0;zero=False
 while V:
  j=next((j for j,x in enumerate(V) if dot(x,x)),None)
  if j is not None:
   a=V.pop(j);z=1 if a.bit_count()%4==1 else -1
   re,im=re-z*im,im+z*re
   V=[x^a if dot(x,a) else x for x in V]
   continue
  ij=next(((i,j) for i,a in enumerate(V) for j in range(i+1,len(V)) if dot(a,V[j])),None)
  if ij is None:
   rad=len(V)
   zero=any(a.bit_count()%4 for a in V)
   if zero:return rad,0,0
   return rad,re<<rad,im<<rad
  i,j=ij;b=V.pop(j);a=V.pop(i)
  v=-2 if a.bit_count()%4==2 and b.bit_count()%4==2 else 2
  re*=v;im*=v
  V=[x^(a if dot(x,b) else 0)^(b if dot(x,a) else 0) for x in V]
 return rad,re,im
def analyze(F):
 n=max(max(f) for f in F);f=len(F);E=collections.defaultdict(list)
 for j,face in enumerate(F):
  for a in range(3):
   u,v=face[a],face[(a+1)%3];E[tuple(sorted((u,v)))].append(j)
 assert all(len(v)==2 for v in E.values())
 e=len(E);cutsP=[0]*(n+1);cutsD=[0]*f;D=[[] for _ in F]
 corner={(j,v):3*j+i for j,face in enumerate(F) for i,v in enumerate(face)}
 parent=list(range(3*f))
 def find(a):
  while a!=parent[a]:parent[a]=parent[parent[a]];a=parent[a]
  return a
 def union(a,b):parent[find(a)]=find(b)
 for i,((a,b),(j,k)) in enumerate(E.items()):
  bit=1<<i;cutsP[a]^=bit;cutsP[b]^=bit;cutsD[j]^=bit;cutsD[k]^=bit
  D[j].append((k,bit));D[k].append((j,bit))
  union(corner[j,a],corner[k,b]);union(corner[j,b],corner[k,a])
 s=len({find(a) for a in range(3*f)})
 zeroBoth=n-1+f-1-rank(cutsP[1:]+cutsD)
 # cycle basis in dual from tree paths
 paths=[None]*f;paths[0]=0;tree=set();q=[0]
 for a in q:
  for b,e in D[a]:
   if paths[b] is None:paths[b]=paths[a]^e;tree.add(e);q.append(b)
 assert len(q)==f
 C=[]
 for a in range(f):
  for b,e in D[a]:
   if a<b and e not in tree:C.append(paths[a]^paths[b]^e)
 r,I,J=gs(C)
 # Independent graph-Laplacian radical dimension.
 L=[0]*f
 for a in range(f):
  for b,e in D[a]:L[a]^=(1<<a)|(1<<b)
 assert r==f-rank(L)-1
 assert len(C)==len(E)-f+1
 if I or J:assert I*I+J*J==1<<(len(C)+r)
 return (s,r,zeroBoth,s-1-zeroBoth,r-zeroBoth,I,J)
for fn in ('maps2.txt','maps.gz'):
 s=(gzip.open(fn,'rt') if fn.endswith('.gz') else open(fn)).read()
 maps=re.findall(r'#(\d+)=(\[\[.*?\]\])',s,re.S)
 hist=collections.Counter();phase=collections.Counter();first=[]
 for i,x in maps:
  out=analyze(json.loads(x));hist[out[:5]]+=1;phase[out[5:]]+=1
  if fn=='maps2.txt':first.append((i,out))
 print(fn,'count',len(maps),'first',first,'hist',sorted(hist.items()),'gauss',sorted(phase.items()),flush=True)
