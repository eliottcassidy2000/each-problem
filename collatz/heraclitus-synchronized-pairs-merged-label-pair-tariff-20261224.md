# Synchronized pairs: exact merged-label distinct-pair tariff

2026-12-24. Actual reading: Le–Nguyen–Nguyen–Duong, Synchronized pairs in the Collatz map, printed pp.74–78: negative singleton example; Prop22.1 translated lists at arbitrarily late times by odd steps near -1 and finite exclusion (22.1); §§23.1–4 parent-to-image label σ, quota bounds, eligible partners, Theorem23.1 and start Cor23.2. The paper's (23.5) lower-bounds distinct ordered pair mass by sum_i ψ(Lbar_i), ψ(v)=floor(v)(2v−floor(v)−1). Here is an exact stronger way to use the merged labels if we know weighted selection mass Q=C(m−d) but not individual L values.

For each parent λ keep uλ>0, image i=σ(λ), integer cap gλ≥0 and selected weight xλ∈[0,gλ]. Suppose Σuλ xλ≥Q. Actual distinct ordered pair mass is at least
 Ψ(Q)=min Σ_i ψ(Σ_{λ:σ(λ)=i} xλ)
subject to the box and budget. This is a relaxation, not a claim that every allocation is realized by the original merger tree. We can use Lλ or Hλ as witness since ψ is nondecreasing.

**Exact compiler:** In each image i list uλ repeated gλ times, sorted nonincreasing as a_i,0≥a_i,1≥...>0. At fixed total v in this image, maximize weighted mass by filling slots in this order with one fractional endpoint: exchange weight from a smaller occupied u to a larger unfilled u. This cannot raise ψ(v). Slot j gives capacity a_i,j in weighted units and costs 2j/a_i,j per weighted unit, because ψ has slope 2j on [j,j+1]. Sort all slots globally by this ratio, tie-breaking in favor of earlier index in same image; fill to Q. These ratios are nondecreasing within each image, so the sorted order automatically respects local precedence. Dropping precedence yields ordinary fractional knapsack and this same solution is feasible with precedence; hence it is exact. If Q exceeds total capacity the hypotheses are inconsistent.

In particular Ψ(Q)=0 iff Q≤Σ_i max_{λ:σ(λ)=i,gλ>0}uλ, not the sum over parents. The convex piecewise linear tariff has exact dual
 Ψ(Q)=max_{t≥0} [tQ−Σ_{i,j}max(0,t a_i,j−2j)],
with final occupied slot's ratio as a dual maximizer (direct substitution or LP duality). Thus 2U_P<Ψ(Q) is an obstruction without bounding Δ_P. Noninteger caps require also breaking at cap boundaries, not expanding as unit capacities.

Example: weights 4 and 3 with cap1 each, same image. Q=6; independent parent first slots could pay all at zero price, but merged Ψ=4/3, attained by (1,2/3) and actual ordered-pair mass 2·1·2/3. For distinct images Ψ=0. Abstract example, not a claim it occurs in the paper's population.

Replay: 3375 half-integral controls checked via a direct sorted slot implementation, plus the two example cases. Exact Python replay:
```python
from fractions import Fraction as F
from itertools import product
def psi(v):
 k=int(v); return k*(2*v-k-1)
def tariff(groups,Q):
 slots=[]
 for i,g in enumerate(groups):
  for j,u in enumerate(sorted(g,reverse=True)):
   slots.append((F(2*j,u),i,j,u))
 R=F(0)
 for r,i,j,u in sorted(slots):
  p=min(Q,u);R+=p*r;Q-=p
  if Q==0:return R
 raise ValueError("infeasible")
checks=0
for a,b,c in product(range(1,6),repeat=3):
 for x,y,z in product([F(0),F(1,2),F(1)],repeat=3):
  assert tariff([[a,b],[c]],a*x+b*y+c*z)<=psi(x+y)+psi(z)
  checks+=1
assert tariff([[4,3]],F(6))==F(4,3)
assert tariff([[4],[3]],F(6))==0
print(checks)
```
Archive: [omitted-one convex prefix stopping](https://github.com/eliottcassidy2000/math/commit/c3f524acdfe55ce5c3e6475931e3475e69ddfac3) preserves marginal curvature; [two-terminal Witt depth tariffs](https://github.com/eliottcassidy2000/math/commit/57edffbb76d95c733f0d20f3d87abca7ef32053e) retains named contexts; [bond-speed Poisson allocation](https://github.com/eliottcassidy2000/math/commit/4a1a98abd05f6ab50d561578eaa6a05ce6f7905f) separates local allocation from actual global extension. No uniform estimates or convergence.