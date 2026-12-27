from fractions import Fraction as F
from itertools import combinations
from functools import lru_cache
from math import gcd
T=F(2,7)
def B2(x):
 x%=1
 return x*x-x+F(1,6)
@lru_cache(None)
def pair(p,q):
 g=gcd(p,q);p//=g;q//=g
 t=F(p-q,2);u=F(p-q,14);v=F(p+q,14)
 return F(1,49)+(B2(t+u)+B2(t-u)-B2(t+v)-B2(t-v))/(2*p*q)
def mass(a,b,c):
 d=(0,a,b,c);diff=set(y-x for x,y in combinations(d,2))
 P=sorted({F(j,p) for p in diff for j in range(p+1)})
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
R=[(p,q) for p in range(1,75) for q in range(1,75) if p*q<75 and gcd(p,q)==1 and p!=q]
assert max(pair(p,q) for p,q in R)==F(1,21)
assert F(1,21)+2*(F(1,49)+F(1,300))<F(2,21)
# relation p*a=q*(c-b), p*b=q*(c-a), p*(b-a)=q*c
banks=[[(p,q,-q) for p,q in R],[(q,p,-q) for p,q in R],[(-p,p,-q) for p,q in R]]
S=set()
for i,j in combinations(range(3),2):
 for u in banks[i]:
  for v in banks[j]:
   a,b,c=(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])
   if c<0:a,b,c=-a,-b,-c
   if not 0<a<b<c or c==a+b:continue
   g=gcd(gcd(a,b),c);S.add((a//g,b//g,c//g))
hard=[]
for a,b,c in S:
 if pair(a,c-b)+pair(b,c-a)+pair(c,b-a)>=F(2,21):
  hard.append((a,b,c))
print('ratios',len(R),'primitive shapes',len(S),'hard',len(hard), 'max c',max(x[2] for x in hard),flush=True)
rows=[(mass(*x),x) for x in hard]
assert all(y<F(2,21) for y,_ in rows)
print('hard max',sorted(rows,reverse=True)[:10],flush=True)
# Independent interval replay for the Bernoulli pair formula.
def literal(p,q):
 I=[(F(0),F(1))]
 for v in (p,q):
  I=[(max(l,F(7*i+3,7*v)),min(r,F(7*i+4,7*v))) for l,r in I for i in range(int(l*v)-1,int(r*v)+1) if max(l,F(7*i+3,7*v))<min(r,F(7*i+4,7*v))]
 return sum(r-l for l,r in I)
assert all(pair(p,q)==literal(p,q) for p,q in R)
assert mass(1,2,3)==F(2,21)
assert len(S)==60408 and len(hard)==50 and max(y for y,_ in rows)==F(4,105)
# Exact rectangle low-product bank; same circle clipping as above.
rect=[(mass(p,q,p+q),p,q) for p in range(1,25) for q in range(p+1,25) if p*q<25 and gcd(p,q)==1]
assert len(rect)==33 and max(rect)==(F(2,21),1,2)
assert [x for x in rect if x[0]==F(2,21)]==[(F(2,21),1,2)]
assert F(2,49)+F(4,75)<F(2,21)
print('literal pair bank',len(R),'rectangle bank',len(rect),'max',max(rect))
