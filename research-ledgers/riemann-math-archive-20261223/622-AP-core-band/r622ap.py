from fractions import Fraction as F
from math import ceil
G=[(F(0),F(1))]
for v in range(1,13):
 G=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v))) for l,r in G for k in range(int(v*l),int(v*r)+1)
     if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
# choose theta among fixed rational options, compute exact longest dt-band.
def maxJ(d,theta):
 S=[(max(l,F(k,d)),min(r,(k+theta)/d)) for l,r in G for k in range(int(d*l)-1,int(d*r)+1)]
 return max((r-l for l,r in S if l<r),default=F(0))
def cert(k,d,L,theta):
 # k*(L-2*h)>1-w; h=1/(14*(k+3d)), w=5/7-3theta.
 return k*L>F(2,7)+3*theta+F(k,7*(k+3*d))
theta=[F(j,420) for j in range(1,100)]
res=[];bounds=[]
for d in range(1,204):
 best=None
 for th in theta:
  L=maxJ(d,th)
  if L<=0:continue
  # Monotone after k>=1: derivative of kL - k/(7(k+3d))
  # positive when k*L>=2/7+3theta, since k derivative term<1/7.
  k=max(13,5*d,ceil((F(2,7)+3*th)/L))
  hi=max(k,ceil((F(3,7)+3*th)/L)+1)
  while k<hi:
   mid=(k+hi)//2
   if cert(mid,d,L,th): hi=mid
   else:k=mid+1
  assert cert(k,d,L,th)
  if best is None or k<best[0]:best=(k,th,L)
 k,th,L=best;bounds.append((k,d,th,L))
 for x in range(max(13,5*d),k):res.append((x,d))
print('residual count',len(res),'max',max(bounds),'d needing residual',len(set(d for k,d in res)))
print('first',bounds[:12])
with open('r622apcases.txt','w') as f:
 for k,d in res:print(k,d,file=f)
assert len(res)==9713 and max(k for k,d,th,L in bounds)==1015
assert cert(5*204,204,F(3,14*204),F(3,14))
# exact full-gap counterexample to unrestricted small-exterior version
P=[1,2,4,5,6,7,9,11,13,14,15,16];H=[(F(0),F(1,2))]
for v in P:
 H=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v))) for l,r in H for k in range(int(v*l),int(v*r)+1) if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
assert max(r-l for l,r in H)==F(1,147)<F(1,112)
