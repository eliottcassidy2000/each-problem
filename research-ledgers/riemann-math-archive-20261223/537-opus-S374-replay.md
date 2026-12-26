# Transfer 537 exact replays

```python
from math import gcd,lcm
def mk(p,j):
 m=2
 while j%m==0:m+=1
 L=lcm(*(d for d in range(1,m*p+1) if d%p))
 assert gcd(L,p)==1
 N=L*(j*pow(L,-1,p)%p+p)
 A=list(range(N+1-j,N+14-j))
 assert reduce_gcd(A)==1
 return A,m*p,m
def reduce_gcd(A):
 from functools import reduce
 return reduce(gcd,A)
def works(A,q):
 for u in range(1,q):
  if gcd(u,q)>1:continue
  if all(14*min((a*u)%q,q-(a*u)%q)>=q for a in A):return True
 return False
C=0
for p in range(23,150):
 if any(p%d==0 for d in range(2,int(p**.5)+1)):continue
 for j in range(1,14):
  A,q,m=mk(p,j)
  assert all(any(a%d==0 for a in A) for d in range(1,p))
  assert all(a%p for a in A)
  for d in range(p,q):
   if d%p:assert any(a%d==0 for a in A)
   else:assert not works(A,d)
  assert works(A,q)
  C+=1
print('exact excess cards',C)
V=[29,146,179,182,191,209,216,264,299,307,361,391,400]
q0=next(q for q in range(1,100) if all(v%q for v in V))
q=next(q for q in range(2,100) if works(V,q))
assert (q0,q)==(15,34)
print('archive replay',q0,q)
```

```python
from fractions import Fraction as F
from itertools import product
from math import gcd
def masks(t,strict=True):
 ch=[]
 for i in range(1,14):
  A=[]
  for p in (0,1):
   r=(i*t+F(p,2))%1
   if (min(r,1-r)>F(1,14) if strict else min(r,1-r)>=F(1,14)):A.append(p)
  ch.append(A)
 for P in product(*ch):yield sum(b<<i for i,b in enumerate(P))
E={F(0),F(1)}
for i in range(1,14):
 for j in range(i+1):
  for e in (-1,1):
   for p in (0,1):
    x=F(14*j+e-7*p,14*i)
    if 0<x<1:E.add(x)
E=sorted(E)
start={};best={}
# merge consecutive good slabs; f continuous and min inequalities non-strict,
# isolated equality endpoints may touch, so merged open slabs are safe closed interval.
for a,b in zip(E,E[1:]):
 S=set(masks((a+b)/2))
 for m in set(start)-S:
  best[m]=max(best.get(m,0),a-start.pop(m))
 for m in S:start.setdefault(m,a)
for m,a in start.items():best[m]=max(best.get(m,0),1-a)
print('strict tight masks',sorted(set(range(8192))-set(best)))
mi=min(best.values());print('minimum max closed interval',mi,[m for m in best if best[m]==mi])
cut=int(1/min(best.values()))+1
print('all primes guaranteed at',cut)
C=[]
for p in range(17,cut):
 if any(p%d==0 for d in range(2,int(p**.5)+1)):continue
 got=set()
 for a in range(1,p):
  choices=[]
  for i in range(1,14):
   opts=[]
   for b in (0,1):
    z=(2*i*a+b*p)%(2*p)
    if 14*min(z,2*p-z)>=2*p:opts.append(b<<(i-1))
   choices.append(opts)
  got.update(sum(x) for x in product(*choices))
 missing=8192-len(got)
 if missing>2:C.append((p,missing))
print('exception primes and total masks blocked',C)
```
