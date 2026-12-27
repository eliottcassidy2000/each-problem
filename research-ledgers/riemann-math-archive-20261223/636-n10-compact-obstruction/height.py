from fractions import Fraction as F
from itertools import product,combinations
from math import gcd
from functools import reduce
import sys
H=int(sys.argv[1]) if len(sys.argv)>1 else 30
D=F(1,9)
S=sorted({F(0),F(1,2)}|{x for v in range(1,H+1) for k in range(v//2+1) for x in (F(k,v)+D/v,F(k,v)-D/v) if 0<x<F(1,2)})
T=sorted(S+[(l+r)/2 for l,r in zip(S,S[1:])])
M={v:sum(1<<i for i,t in enumerate(T) if D<=v*t%1<=1-D) for v in range(1,H+1)}
G=[list(range(q,H+1,q)) for q in (7,8,9,10)]
R=set();n=0;block=0
for x in product(*G):
 # disjoint at H<=32
 assert len(set(x))==4
 m=M[x[0]]&M[x[1]]&M[x[2]]&M[x[3]]
 E=[v for v in range(1,H+1) if v not in x]
 for y in combinations(E,5):
  n+=1
  if m&M[y[0]]&M[y[1]]&M[y[2]]&M[y[3]]&M[y[4]]:continue
  block+=1
  V=tuple(sorted(x+y))
  if not any(v%6==0 for v in V) or reduce(gcd,V)>1:continue
  if V[-1]>=9*V[-2]:continue
  R.add(V)
print('H',H,'raw assignments',n,'blocked',block,'compact primitive covering below floor',sorted(R),flush=True)
assert R=={(1,2,3,5,6,7,8,9,30)}
