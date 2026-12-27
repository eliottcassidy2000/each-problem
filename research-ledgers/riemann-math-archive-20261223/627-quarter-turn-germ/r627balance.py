from fractions import Fraction as F
from math import gcd
from itertools import combinations,permutations

def mass(a,b,c,T):
 d=(0,a,b,c)
 P=sorted({F(j,p) for p in {y-x for x,y in combinations(d,2)} for j in range(p+1)})
 z=F(0)
 for l,r in zip(P,P[1:]):
  m=(l+r)/2;w=sorted((v*m%1,v,int(v*m)) for v in d)
  W=[(v,-n) for _,v,n in w]+[(0,1)]
  for A,B in zip(W,W[1:]):
   s=B[0]-A[0];t=B[1]-A[1]
   if s>0:r=min(r,(T-t)/s)
   elif s<0:l=max(l,(T-t)/s)
   elif t>T:l=r
  if l<r:z+=r-l
 return z

def profile(D):
 g=gcd(gcd(*D[:2]),D[2])
 D=tuple(d//g for d in D)
 if {d%4 for d in D}!={1,2,3}:return F(0)
 u,v,w=sorted(D,key=lambda d:d%4)
 E=(u,v-u,w-v,-w)
 return 2*(F(1,max(E))+F(1,-min(E)))

n=0;best=F(0);nextbest=F(0);equal=[]
for D in combinations(range(1,25),3):
 if gcd(gcd(*D[:2]),D[2])>1:continue
 e=F(1,25*D[-1]);z=profile(D)
 assert mass(*D,F(1,4)+e)==e*z,D
 n+=1
 best=max(best,z)
 if D!=(1,2,3):
  if z>nextbest:nextbest=z;equal=[D]
  elif z==nextbest:equal.append(D)
print('primitive exact gap-bank',n,'sharp slope',best,'second slope',nextbest,'ties',equal)
assert best==F(8,3) and nextbest==F(16,15)
assert set(equal)=={(1,3,6),(2,3,5),(3,5,6)}
# all possible equality walks with P=5,Q=3 and positive partial sums
W=set()
for a,b,c,d in set(permutations((5,1,-3,-3))):
 if min(a,a+b,a+b+c)>0:W.add(tuple(sorted((a,a+b,a+b+c))))
assert W==set(equal)
# Non-AP approximate named ratio counterexample at x=3/4; persists by continuity.
assert tuple((-d*F(3,4))%1 for d in (1,2,7))==(F(1,4),F(1,2),F(3,4))
print('exact equality walks',sorted(W),'named ratio counterexample',(1,2,7))
