from fractions import Fraction as F
from math import ceil
D=388080
def lengths(mask,g):
 G=[(0,D)]
 for i in range(1,13):
  if mask>>(i-1)&1:
   v=i//g;H=[]
   for l,r in G:
    for k in range(l*v//D,r*v//D+1):
     a=max(l,(14*k+1)*(D//(14*v)));b=min(r,(14*k+13)*(D//(14*v)))
     if a<b:H.append((a,b))
   G=H
 out=[]
 for l,r in G:
  if l<D//2<r:out.extend([D//2-l,r-D//2])
  else:out.append(r-l)
 return out
rows=[]
for line in open('r617forest.out'):
 mask,h,g,S,M,c,L0,delta0,A,b,C,tariff,tA,tB,tC,*caps=map(int,line.split())
 m=F(M,D);U=ceil(F(3*S,14));W=ceil(F(6*S,7));ls=lengths(mask,g);assert len(ls)==c and sum(ls)==M
 f=m/49-F(5*c,54*4096);assert f>0
 opts=[]
 for j,cap in enumerate(caps+([caps[-1]]*44 if g==2 else [])):
  Q=1750+250*j
  d=f-F(8*g,Q+1)
  if d<=0:continue
  a=F(1,14)-F(2,Q+1)
  other=max(F(4*c)/m,F(392*W)/m,F(cap),F(28*g*c+1+U)/d)
  lo=ceil(other)+1
  hi=max(lo,ceil(max((F(28*U*28)+31*c)/m,*((F(28*U)/(a-F(1,q))+c*(q+3))/m for q in (29,Q))))+1)
  def check(R):
   assert R>0
   z=[R*l for l in ls]
   if sum(max(0,t-31*D) for t in z)<=28*U*28*D:return False
   def chk(n,d):
    mass=sum(max(0,t*d-D*(n+3*d)) for t in z)
    return ((Q-27)*n-14*(Q+1)*d)*mass>28*U*14*(Q+1)*n*D*d
   if not chk(29,1) or not chk(Q,1):return False
   for t in z:
    n=t-3*D
    if 29*D<n<Q*D and not chk(n,D):return False
   return True
  if not check(hi):raise Exception('bad hi',mask,Q,hi)
  while lo<hi:
   k=(lo+hi)//2
   if check(k):hi=k
   else:lo=k+1
  R=lo
  assert check(R)
  assert F(28*g*c+1+U,R)+F(8*g,Q+1)<f and R>cap
  opts.append((ceil(F(R,h)),Q,R,cap))
 B0,Q,R,cap=min(opts);rows.append((B0,mask,h,g,S,m,c,Q,R,cap))
print('N',len(rows),'max',max(rows),'core',tuple(i for i in range(1,13) if max(rows)[1]>>(i-1)&1))
