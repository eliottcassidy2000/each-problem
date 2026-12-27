from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
from collections import Counter
def sweep():
 counts={}
 for s in range(2,9):
  W=[w for w in range(1,25) if w%s]
  Z={F(0),F(1)}
  for w in W:
   for k in range(w+1):
    for sign in [-1,1]:
     t=F(s*(13*k+sign),13*w)%1
     Z.add(t)
  Z=sorted(Z);mid=[(a+b)/2 for a,b in zip(Z,Z[1:])];pts=Z[:-1]+mid
  # endpoints at tau modulo 1 suffice for all sheets, including exact equality
  masks={}
  for w in W:
   for j in range(s):
    m=0
    for i,t in enumerate(pts):
     r=w*(t+j)/s%1
     if min(r,1-r)<=F(1,13):m|=1<<i
    masks[w,j]=m
  p=e=z=0; typ=Counter()
  for r in [2,3]:
   for V in combinations(W,r):
    D=[s//gcd(w,s) for w in V]
    if sum(F(2*d//13+1,d) for d in D)<1 or gcd(s,*V)!=1:continue
    p+=1
    mm=(1<<len(pts))-1
    for j in range(s):
     m=0
     for w in V:m|=masks[w,j]
     mm&=m
    ds=sorted(D)
    allowed=(len(ds)==2 and ds==[2,2]) or (len(ds)==3 and (ds[:2]==[2,2] or ds in ([2,4,4],[3,3,3])))
    if mm:assert allowed,(s,V,D)
    if ds.count(2)>=2:
     mask2=0
     for a,b in combinations([w for w,d in zip(V,D) if d==2],2):
      ma=(1<<len(pts))-1
      for j in range(s):ma&=masks[a,j]|masks[b,j]
      mask2|=ma
     assert mm==mask2,(s,V,D)
    typ[tuple(ds),bool(mm)]+=1
    if not mm:e+=1
    elif not mm>>len(Z[:-1]):z+=1
  counts[s]=(p,e,z)
  print(s,counts[s],dict(typ),flush=True)
 print('totals',tuple(map(sum,zip(*counts.values()))),flush=True)
# Exact interval intersection for pair coverage on full t-circle.
def pair_formula(a,b,h):
 g=gcd(a,b);A=a//g;B=b//g;S=h/A+h/B
 lengths=[]
 for k in range(1,A*B,2):
  d=F(k,2*A*B)
  L=min(2*h/A,2*h/B,S-d)
  if L>0:lengths.extend([L,L])
 return (2*sum(lengths),g*len(lengths),2*max(lengths,default=0)/g)
def pair_exact(a,b,h):
 Z={F(0),F(1)}
 for w in (a,b):
  for j in range(2):
   for k in range(w+1):
    for sign in (-1,1):
     Z.add((F(2)*(k+sign*h)/w-j)%1)
 Z=sorted(Z);I=[]
 for l,r in zip(Z,Z[1:]):
  t=(l+r)/2
  if all(any(min(x:=w*(t+j)/2%1,1-x)<=h for w in (a,b)) for j in [0,1]):
   if I and I[-1][1]==l:I[-1]=(I[-1][0],r)
   else:I.append((l,r))
 lens=[r-l for l,r in I]
 if len(I)>1 and I[0][0]==0 and I[-1][1]==1:lens=[lens[0]+lens[-1]]+lens[1:-1]
 return sum(lens),len(lens),max(lens,default=0)
if __name__=='__main__':
 sweep()
 n=0
 for a,b in combinations(range(1,42,2),2):
  for h in (F(1,13),F(1,9),F(1,17),F(1,7)):
   assert pair_formula(a,b,h)==pair_exact(a,b,h),(a,b,h,pair_formula(a,b,h),pair_exact(a,b,h))
   n+=1
 print('pair controls',n,flush=True)
