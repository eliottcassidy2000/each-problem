from fractions import Fraction as F
from math import gcd,floor,ceil
from itertools import combinations
T=F(2,7)
def count(l,r):return max(0,ceil(r)-floor(l)-1)
def P(a,b):
 g=gcd(a,b);a//=g;b//=g
 return count(F(3*b-7*a,14),F(2*b-3*a,7))+count(F(3*b-2*a,7),F(4*b-2*a,7))
def literal(a,b):
 c=a+b;ds={a,b,c,b-a}
 pts=sorted({F(j,d) for d in ds for j in range(d+1)})
 A=[]
 for l,r in zip(pts,pts[1:]):
  m=(l+r)/2
  G=sorted((v*m%1,v,-int(v*m)) for v in (0,a,b,c))
  W=[(v,n) for _,v,n in G]+[(0,1)]
  for (u,i),(v,j) in zip(W,W[1:]):
   s=v-u;t=j-i
   if s>0:r=min(r,(T-t)/s)
   elif s<0:l=max(l,(T-t)/s)
   elif t>T:l=r
  if l<r:A.append((l,r))
 B=[]
 for l,r in A:
  if B and l<=B[-1][1]:B[-1]=(B[-1][0],max(r,B[-1][1]))
  else:B.append((l,r))
 return len(B)
R=[]
for a,b in combinations(range(1,51),2):
 if gcd(a,b)>1:continue
 assert literal(a,b)==2*P(a,b),(a,b,P(a,b),literal(a,b))
 if a+b<17:R.append((a,b,P(a,b)))
 assert 3*P(a,b)<=a+b
print('finite bank',len(R),'tight',[(a,b,p) for a,b,p in R if 3*p==a+b])
print('one slow sequence',[(b+1,P(1,b)) for b in range(2,30)])
assert [(a,b,p) for a,b,p in R if 3*p==a+b]==[(1,2,1)]
assert 3*(F(3*17,14)+2)<17
print('all literal rectangle controls passed')
