from fractions import Fraction as F
from itertools import product,combinations
from math import gcd
from functools import reduce
import sys
H=int(sys.argv[1]) if len(sys.argv)>1 else 32
D=F(1,8)
S=sorted({F(0),F(1,2)}|{x for v in range(1,H+1) for k in range(v//2+1) for x in (F(k,v)+D/v,F(k,v)-D/v) if 0<x<F(1,2)})
T=sorted(S+[(l+r)/2 for l,r in zip(S,S[1:])])
M={v:sum(1<<i for i,t in enumerate(T) if D<=v*t%1<=1-D) for v in range(1,H+1)}
G=[list(range(q,H+1,q)) for q in (5,7,8,9)]
R=set();n=0;block=0
for x in product(*G):
 # disjoint at H<=32
 assert len(set(x))==4
 m=M[x[0]]&M[x[1]]&M[x[2]]&M[x[3]]
 E=[v for v in range(1,H+1) if v not in x]
 for y in combinations(E,4):
  n+=1
  if m&M[y[0]]&M[y[1]]&M[y[2]]&M[y[3]]:continue
  block+=1
  V=tuple(sorted(x+y))
  if not any(v%6==0 for v in V) or reduce(gcd,V)>1:continue
  if V[-1]>=8*V[-2]:continue
  R.add(V)
print('H',H,'raw assignments',n,'blocked',block,'compact primitive covering below floor',sorted(R),flush=True)
if H==32:
 assert R=={(1,3,4,5,7,11,18,32)}
 # exact independent zero-cell roof certificate
 def roof(V):
  Z=sorted({F(i,v) for v in V for i in range(v//2+1)}|{F(1,2)})
  best=F(0);w=[]
  for l,r in zip(Z,Z[1:]):
   A=[int(v*(l+r)/2) for v in V]
   z,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(V,A)) for j,(u,b) in enumerate(zip(V,A)))
   t=F(A[i]+A[j]+1,V[i]+V[j]);t=max(l,min(r,t))
   val=min(min(v*t%1,1-v*t%1) for v in V)
   if val>best:best=val;w=[t]
   elif val==best:w.append(t)
  return best,w
 V=next(iter(R));assert roof(V)[0]==F(4,33)
 assert min(min(v*F(4,33)%1,1-v*F(4,33)%1) for v in V)==F(4,33)
 print('exact witness roof',roof(V))
if H==32:
 for P in [(1,2,3,4,5,7,12),(1,4,5,6,7,11,13)]:
  cuts=sorted({F(i,v) for v in P for i in range(v+1)})
  rows=[]
  for l,r in zip(cuts,cuts[1:]):
   A=[int(v*(l+r)/2) for v in P]
   val,i,j=min((F(v*(b+1)-u*a,v+u),i,j) for i,(v,a) in enumerate(zip(P,A)) for j,(u,b) in enumerate(zip(P,A)))
   t=F(A[i]+A[j]+1,P[i]+P[j]);assert l<t<r
   rows.append((val,t))
  assert sorted(t for m,t in rows if m==F(1,8))==[F(1,8),F(3,8),F(5,8),F(7,8)]
  assert max(m for m,t in rows if m!=F(1,8))==F(2,17)
  print('tight nonAP roof',P,len(rows),'second 2/17')
