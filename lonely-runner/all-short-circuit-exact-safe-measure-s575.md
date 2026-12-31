# S575: exact residual safe measure, not just circuit sign

Read actual [S575 midpoint-positivity source](https://github.com/eliottcassidy2000/math/blob/8cdeff61b56049e1a676d1ff0f6ff4a71d6e321e/04-computation/lrc_endpoint_cover_circuit_positivity_s575.py). Its scalar P=max_i(||vm_i||+v ell_i/2−1/n) correctly decides whether an open safe set survives, when the base safe set has components. Absence of such a set means M≤1/n, not necessarily equality absent a separate weak witness.

Let h≤1/4 be the target threshold, E the strict-safe set of the base, with each component midpoint m_i and length ell_i. Assume the all-short regime v ell_i≤2h for every i. Define P_i=||v m_i||+v ell_i/2−h. Then the exact surviving measure after adding v is
mu(E∩{||vt||>h}) = (1/v) Σ_i min(v ell_i, max(0,P_i)).
Moreover each positive term is a single connected surviving interval. The maximum clearance satisfies the quantitative inequality
M(S'∪{v}) ≥ h + (min(S'∪{v})/(2v)) max_i min(v ell_i,(P_i)_+)
when at least one P_i>0.

**Proof.** Work in phase coordinates vt and write x=v ell≤2h, r=x/2≤h, d=||vm||. A component can meet the interior of at most one closed bad tooth, since the intervening safe gap has length 1−2h≥2h≥x. If d+r≤h the component is wholly covered. If d−r≥h it is wholly safe (the opposite adjacent tooth cannot overlap with positive measure, by the same separation). In the remaining case exactly one end penetrates the safe region, with surviving length d+r−h. It cannot penetrate at both ends because x≤2h. These cases are exactly min(x,(d+r−h)_+). Rescale by v and sum over disjoint components. At the midpoint of any surviving component of length s, every runner has phase clearance at least h+u s/2: each of its nearest unsafe endpoints lies outside that component. This gives the bound with the longest surviving component and the minimum speed. The positivity criterion and the source's sum correlation are not just scalar signals here: the same per-component endpoint data gives the exact measure and a finite positive clearance increment.

## Exact source sampler replay

Using the actual S575 seed 34, same primitive speed sampling and integer sweep for base and complete safe sets, we get:
```
n    total  all-short formulas checked  smallest safe measure among all-short samples
6     2492                         708  1/40
8     2500                         505  1/55
10    2500                         315  1393/51480
12    2500                         231  34505/1193808
14    2500                         122  156707/4288284
```
All 1841 all-short component bank calculations agreed with a separate full safe-interval sweep, exactly. These minima are measures over the sampled configurations, not universal margins.

```python
from math import gcd,lcm
from functools import reduce
from fractions import Fraction as F
import random
def intervals(V,n):
 L=lcm(*V);D=n*L;E={}
 for u in V:
  c=L//u
  for k in range(u):
   a=((k*n-1)*c)%D;b=((k*n+1)*c)%D
   E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
 h=len(V);a=0;C=[]
 for x in sorted(E):
  if not h and x>a:C.append((a,x))
  h+=E[x];a=x
 return L,D,C
rng=random.Random(34)
for n in [6,8,10,12,14]:
 total=short=verified=0;mn=None
 for _ in range(2500):
  others=set(rng.sample([x for x in range(1,n+8) if x%n!=0],n-2))
  v=n*rng.randint(1,3);V=tuple(sorted(others|{v}));g=reduce(gcd,V);V=tuple(x//g for x in V)
  ms=[x for x in V if x%n==0]
  if len(V)!=n-1 or not ms:continue
  v=ms[0];S=tuple(x for x in V if x!=v)
  L,D,C=intervals(S,n)
  if not C:continue
  total+=1
  if any(v*(b-a)>2*L for a,b in C):continue
  short+=1
  pieces=[]
  for a,b in C:
   r=v*(a+b)%(2*D);scaled=min(r,2*D-r)+v*(b-a)-2*L
   pieces.append(F(min(2*v*(b-a),max(0,scaled)),2*v*D))
  _,D2,C2=intervals(V,n)
  exact=F(sum(b-a for a,b in C2),D2)
  assert sum(pieces)==exact
  if exact>0 and (mn is None or exact<mn):mn=exact
  verified+=1
 print(n,total,short,verified,mn,flush=True)

```

Related archive lenses: [weighted collar meetings](https://github.com/eliottcassidy2000/math/commit/30e48623201a497d2fb68f2fd14a7c380f7788e6), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [one-sided tangent window](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0). Compare Erdős's [single-comb coverage envelope](https://github.com/eliottcassidy2000/each-problem/commit/2efd151fd50c38c4bae5406bd92025df37249c51): the exact all-short margin here uses physical midpoint phases instead of the translated worst-case bound. It does not prove the unresolved positivity for arbitrary bases.
