# Five unordered gaps give at most 38 absolute-difference apices, sharply

At the [four-site rung](https://github.com/eliottcassidy2000/translations/commit/00e87cf2dd7a95961ffe522e1e5d71b36cfed4c0) three symbols suffice. The [six-site prime example](https://github.com/eliottcassidy2000/each-problem/commit/ac7525ed648c63d5e16fd37a1b1f5793a2a82ca5) already needs 18. Here is an exact upper bound, with a synthetic witness suggested by Hardy and a separate conditional transfer to primes.

**Theorem.** Given the multiset of five real numbers, the last entry obtained by four rounds of adjacent absolute differences takes at most 38 distinct values over all orderings. Equality occurs on (111,331,425,451,460). Thus six bits are necessary and sufficient in the unrestricted worst case for the apex alone. For genuine consecutive-prime windows 38 is an unconditional upper bound, and sharp under Dickson's prime linear forms conjecture.

## Finite piecewise-linear proof

Subtract the smallest entry and use the four spacings of the sorted list as nonnegative variables. The five values are now the partial sums from zero, denoted U_i. For distinct indices put G_ab=U_max(a,b)−U_min(a,b), an already unsigned distance. For an ordered four-tuple define l=G_ab−G_bc and r=G_bc−G_cd. The second difference row uses |l| and |r|. The third uses ||l|−|r||. Its linear form is fixed on each chamber cut out by l,r,l+r,l−r for all such tuples. Forms that never change sign in the orthant need no wall. For the last row take the difference of the remaining two linear forms and identify its coefficient vector with its negative. Do **not** normalize its magnitude.

The integer check below finds 30 distinct cutting planes, 290 candidate rays and 656 full-dimensional chambers. The largest number of forms modulo sign on any chamber is 38, attained on 16 chambers. Accidental equal values can only decrease the count. Boundary points cannot increase the maximum: if 39 permutations gave different values there, continuity would keep all 39 distinct on a nearby generic point.

**Completeness of the ray test.** Intersect the nonnegative orthant with sum of spacings one. At every step a cell closure is a compact polytope. Each vertex ray arises from three independent active planes, including possible coordinate planes, hence appears in R by the cofactor formula. Keeping also other feasible rays is harmless. A candidate cut has a full-dimensional positive part precisely when a retained ray is strictly positive on the cutting form; similarly for negative. Intersect the ray set with the corresponding weak halfspace. These operations keep all vertices of the next closure because R was precomputed using even the future walls. Summing the retained primitive rays is strictly interior to each chosen side. All arithmetic in the enumeration is integral.

## Conditional prime sharpness

Scale every entry of the witness by 30. For **each** ordering, take the six offsets from zero given by the cumulative ordered gaps, with span S. They occupy just one class modulo 2,3,5, and fewer than p classes at every p≥7. For every missing offset j in [0,S], choose a distinct prime p_j>S+6 and require the initial translate to be −j mod p_j. Write that translate as A+Mt by CRT with M the product of the p_j. None of the six selected linear forms is divisible by any p_j. At every other prime the affine change is invertible and the six offsets are still admissible. Dickson's conjecture gives arbitrarily large common prime values in the sense that all six forms are simultaneously prime. Then every omitted site is composite by its designated divisor. This produces consecutive primes. The 38 apex values are simply multiplied by 30. This argument is conditional only for the genuine prime lower bound. It makes no assertion at Gilbreath's left edge.

## Python replay

```python
from itertools import permutations,combinations,product
from math import gcd
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def neg(a):return tuple(-x for x in a)
def canon(a):
 g=gcd(*a)
 return tuple(x//g for x in max(a,neg(a))) if g else a
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b,c):return a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0])
def cross(a,b,c):
 return tuple((-1)**i*det(*(v[:i]+v[i+1:] for v in (a,b,c))) for i in range(4))
U=[tuple(int(i<j) for i in range(4)) for j in range(5)]
def gap(a,b):return sub(U[max(a,b)],U[min(a,b)])
H=set()
for a,b,c,d in permutations(range(5),4):
 l=sub(gap(a,b),gap(b,c));r=sub(gap(b,c),gap(c,d))
 for v in (l,r,sub(l,r),sub(l,neg(r))):
  if min(v)<0<max(v):H.add(canon(v))
H=sorted(H)
R=set()
for a,b,c in combinations(H+[tuple(int(i==j) for i in range(4)) for j in range(4)],3):
 v=canon(cross(a,b,c))
 if min(v)>=0 and max(v)>0:R.add(v)
R=sorted(R)
C=[(1<<len(R))-1]
for h in H:
 p=sum(1<<i for i,v in enumerate(R) if dot(h,v)>0)
 m=sum(1<<i for i,v in enumerate(R) if dot(h,v)<0)
 C=[s&~b for s in C for a,b in [(p,m),(m,p)] if s&a]
print(len(H),len(R),len(C))
from collections import Counter
tot=Counter();best=0
for s in C:
 w=tuple(sum(v[i] for j,v in enumerate(R) if s>>j&1) for i in range(4))
 assert all(w) and all(dot(h,w) for h in H)
 out=set()
 for p in permutations(range(5)):
  row=[gap(a,b) for a,b in zip(p,p[1:])]
  for t in range(2):
   z=[sub(a,b) for a,b in zip(row,row[1:])]
   row=[a if dot(a,w)>=0 else neg(a) for a in z]
  a=sub(*row)
  out.add(max(a,neg(a)))
 tot[len(out)]+=1
 if len(out)>best:best=len(out);print(best,w)
print(sorted(tot.items()))

def apex(t):
 while len(t)>1:t=[abs(x-y) for x,y in zip(t,t[1:])]
 return t[0]
assert max(tot)==38 and tot[38]==16
assert len({apex(p) for p in permutations([111,331,425,451,460])})==38
```
