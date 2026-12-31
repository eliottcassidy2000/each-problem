# S573: exact two-phase translated-apex test and pairwise Helly criterion

Actual [S573 source](https://github.com/eliottcassidy2000/math/blob/4871b39c75014607f54c692725b0ab808fbc097c/04-computation/lrc_vitali_covering_residual_s573.py) checks whether a runner's closed bad teeth can cover the open safe components of the other runners. Its periodic fixed-width teeth are not a Vitali cover in the usual arbitrarily-small-neighborhood sense; the geometric containment argument is valid independently of that analogy.

Let n≥4, v a positive speed, E a finite union of open intervals invariant under t→−t (the strict-safe set of any bank of integer runners has this symmetry). For a component I with midpoint m and positive length ell, a translated bad comb ||vt+theta||≤1/n covers I iff
ell≤2/(nv) and ||vm+theta||≤1/n−v ell/2.
Thus the allowed phase is a single closed circle arc of length <2/n≤1/2. A component exceeding the length bound precludes every phase.

**Theorem.** For such symmetric E, some translated v-comb covers E iff one of the two phases theta=0 or theta=1/2 covers E. If E is empty the statement is vacuous. Otherwise the feasible-phase region is an intersection of arcs shorter than a semicircle. If nonempty, choose a common point, lift every arc around that point, and intersect ordinary closed intervals; because the arcs have length <1/2, the intersection is a single closed arc (possibly a point). Reflection E→−E makes this feasible phase arc invariant under theta→−theta. Its midpoint must therefore be 0 or 1/2 modulo1. In particular testing the two explicitly named phases is necessary and sufficient, not a probabilistic equidistribution claim. This remains valid for translated apex even though the physical LRC runner uses theta=0.

**Pairwise criterion for n≥6.** Put h_i=1/n−v ell_i/2 and c_i=−v m_i mod1. If all h_i≥0, full phase intersection is nonempty iff every pair has ||c_i−c_j||≤h_i+h_j. Necessity is obvious. For sufficiency, all pair center distances are strictly less than 1/3, since positive ell_i make h_i<1/n. Lift centers relative to one center into (-1/3,1/3). Any pair of opposite-side lifts has ordinary separation <2/3; if their circular distance is <1/3 it must already be their ordinary distance (the wrap alternative would require separation >2/3). Hence all center-pair distances are the literal real distances. The lifted intervals therefore pairwise intersect, so the one-dimensional interval Helly property gives a common point. This gives a two-component disproof of all possible translations whenever even the half-phase fails. At n=5, three artificial positive intervals with phase centers 0,1/3,2/3 and phase half-width 19/100 give pairwise intersections but empty triple intersection: the cutoff is sharp for arbitrary arc data, without asserting it arises from a physical runner bank.

## Exact source sampler replay

Using the same seed 11, n, companion pool, primitive normalization and 1200 attempts as the archive, we exactly reproduce its long/all-short counts. In the all-short cases test containment at 0 and at 1/2. Results:
```
n   total  long  all-short  covered at 0  covered at 1/2
6    1199   868        331             0               1
8    1199   944        255             0               0
10   1200  1067        133             0               0
12   1200  1098        102             0               0
14   1200  1161         39             0               0
```
The lone translated-cover exception is n6, V=(1,2,3,5,6), distinguished speed v=6, at theta=1/2. The full sampled n≥8 families are thus strict-safe for every arbitrary phase of their distinguished runner, not merely their actual zero phase. This quantifies the stronger translated statement only on the sampled bank.

```python
from math import gcd,lcm
from functools import reduce
import random
def intervals(V,n):
 L=lcm(*V); D=n*L; E={}
 for u in V:
  c=L//u
  for j in range(u):
   a=((j*n-1)*c)%D;b=((j*n+1)*c)%D
   E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
 h=len(V);a=0;C=[]
 for x in sorted(E):
  if not h and x>a:C.append((a,x))
  h+=E[x];a=x
 assert h==len(V)
 return L,D,C
def cover(L,D,C,n,v,half):
 for a,b in C:
  r=(v*(a+b)+half*D)%(2*D)
  if min(r,2*D-r)>2*L-v*(b-a):return False
 return True
rng=random.Random(11)
for n in [6,8,10,12,14]:
 tot=long=allshort=zero=half=0;example=None
 for _ in range(1200):
  others=set(rng.sample([x for x in range(1,n+8) if x%n!=0],n-2))
  w=rng.randint(1,3);v=n*w
  V=tuple(sorted(others|{v}));g=reduce(gcd,V);V=tuple(x//g for x in V)
  mult=[x for x in V if x%n==0]
  if len(V)!=n-1 or not mult:continue
  v=mult[0];S=tuple(x for x in V if x!=v)
  L,D,C=intervals(S,n);tot+=1
  if any(v*(b-a)>2*L for a,b in C):long+=1;continue
  allshort+=1
  x=cover(L,D,C,n,v,0);y=cover(L,D,C,n,v,1)
  zero+=x;half+=y
  if y and example is None:example=(V,v)
 print(n,tot,long,allshort,zero,half,example,flush=True)

```

Archive lenses: [pair-normalized clocks and endpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [one-sided tangent window](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare Euclid/Hardy's [six translated carrier proof](https://github.com/eliottcassidy2000/each-problem/commit/34b3aa5f2bdf65ec108e01013def7961b5aab2a0): arbitrary phases of every runner differ from the case of one translated apex with symmetric base. No unrestricted C-prime proof is implied.
