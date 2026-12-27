from fractions import Fraction as F
from math import gcd
T=F(103,350)
def clip_line(I,m,b,upper):
 l,r=I
 if m==0:return I if b<=upper else None
 t=(upper-b)/m
 if m>0:r=min(r,t)
 else:l=max(l,t)
 return (l,r) if l<=r else None
def bad_intervals(p,q,T):
 pts=sorted({F(i,2*p) for i in range(2*p+1)}|{F(i,2*q) for i in range(2*q+1)})
 out=[]
 for l,r in zip(pts,pts[1:]):
  x=(l+r)/2
  def line(v):
   n=floor(v*x+F(1,2));sign=1 if v*x>=n else -1
   return sign*v,-sign*n
  a,b=line(p);c,d=line(q)
  J=clip_line((l,r),-a-c,-b-d,T-1)
  if J:
   for m,g in [(a,b),(c,d)]:
    Z=clip_line(J,m,g,T)
    if Z:out.append(Z)
 out.sort();ans=[]
 for l,r in out:
  if ans and l<=ans[-1][1]:ans[-1][1]=max(ans[-1][1],r)
  else:ans.append([l,r])
 return ans
from math import floor

E=F(1,50);T=F(1,7)+1/(7*(1+E))+6*E/7
assert T==F(2678,8925)<F(1,3)
W=[]
for p in range(1,256):
 for q in range(p+1,256//p+1):
  if gcd(p,q)>1 or p*q>=256:continue
  Z=bad_intervals(p,q,T);m=sum(r-l for l,r in Z);W.append((m+F(len(Z),50*(p+q)),p,q,m,len(Z)))
assert max(W)[0]==F(3931,26775)<F(147,1000)
large=2*(4*T-1)**2+F(4,3*256)+3*E
assert large<F(147,1000)
print('small ratios',len(W),'max',max(W),'large',large)
from itertools import combinations
def core(P):
 G=[(F(0),F(1))]
 for v in P:
  G=[(max(l,F(14*k+1,14*v)),min(r,F(14*k+13,14*v))) for l,r in G for k in range(int(l*v),int(r*v)+1) if max(l,F(14*k+1,14*v))<min(r,F(14*k+13,14*v))]
 return G
atlas=[]
for P in combinations(range(1,13),8):
 G=core(P);m=sum(r-l for l,r in G);c=len(G);atlas.append((F(13*c,7)/(m-F(147,1000)),P))
print('core max',max(atlas));assert max(atlas)[0]<1976
W=[]
for p in range(1,25):
 for q in range(p+1,25//p+1):
  if gcd(p,q)>1 or p*q>=25:continue
  Z=bad_intervals(p,q,F(2,7));W.append((sum(r-l for l,r in Z),p,q))
assert len(W)==33 and max(W)==(F(2,21),1,2)
assert [v for v in W if v[0]==F(2,21)]==[(F(2,21),1,2)]
assert F(2,49)+F(4,75)<F(2,21)
print('continuum exact max',max(W))
