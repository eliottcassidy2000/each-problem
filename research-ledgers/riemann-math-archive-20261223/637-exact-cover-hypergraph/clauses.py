from fractions import Fraction as F
from itertools import combinations
from math import gcd
import sys
q,H=map(int,sys.argv[1:3])
D=F(1,q)
T=sorted({F(0),F(1,2)}|{x for v in range(1,H+1) for k in range(v//2+1) for x in (F(k,v)+D/v,F(k,v)-D/v) if 0<x<F(1,2)})
A={sum(1<<(v-1) for v in range(1,H+1) if not D<=v*t%1<=1-D) for t in T}
A|={sum(1<<(v-1) for v in range(d,H+1,d)) for d in range(2,q+2)}
# Inclusion-minimal clauses: removal of a superset preserves satisfaction.
B=[]
for a in sorted(A,key=lambda x:(x.bit_count(),x)):
 if not any(b&a==b for b in B):B.append(a)
print(q,H,len(T),len(A),len(B),file=sys.stderr)
print(q,H,len(B))
print(*B,sep='\n')
