# Complete half-skip boundary and gap spectrum at every odd order (S566)

Transfer 1864, [Codex S566](https://github.com/eliottcassidy2000/math/commit/937b90cda4c30699d23ecd6254c43a0bcee0d1d5). The archive asks for the closed form of the boundary count behind the irregular prime half-gate constants. It has a totient formula, and all component lengths can be read from the actual inverse residue.

Let n=2s+1≥5 be any odd integer, and W={1,…,2s} without s, at clearance δ=1/n. There are exactly 2φ(s) positive strict-safe intervals. Their lengths, indexed by all j∈{1,…,s−1} coprime to s, are
    L_j=(s+2−j)/(2ns(s+j)),
each occurring twice. The maximum is 1/[n(n−1)] at j=1, and the total measure is 2Σ_j L_j. The number of closed boundary witnesses (including isolated ones) is
    B=φ(n)+4φ(s)−2.
This holds at composite odd orders as well as primes.

## Complete annulus analysis

The full AP {1,…,2s} is closed-safe exactly at τ=a/n with a a unit modulo n. Indeed the n circle sites 0,τ,…,(n−1)τ have pairwise separation≥1/n and hence are equally spaced; conversely these rational times work. At any core closed-safe τ not in those AP points, ||sτ||<δ. Because 2s remains and δ<1/4, doubling this distance gives the clearance of 2s; it follows that ||sτ||≥δ/2.

Consider the positive annulus (including endpoints)
    τ=k/s+u/(ns),   1/2≤u≤1,
for k mod s; reflection accounts for the negative annuli. If k is not a unit modulo s, there exists j between 1 and s−1 with jk≡0 mod s. Its phase ju/(ns) is strictly below 1/n, impossible. Thus k must be a unit.

For each j=1,…,s−1 put r_j=jk mod s in {1,…,s−1}. The two retained speeds j and s+j have positive phases
    r_j/s + j u/(ns),    r_j/s + (s+j)u/(ns).
These never wrap because r_j/s≤(s−1)/s and the shift is less than 2/n<1/s. Their lower clearance is automatic since 1/s>1/n. The second phase has the stricter upper constraint, namely
    u≤[n(s−r_j)−s]/(s+j).
For r_j≤s−2 this bound exceeds 1; only r_j=s−1 matters, at the unique unit j=−k⁻¹ mod s. Its bound is (s+1)/(s+j), strictly above 1/2 and at most 1 with equality only when j=1. Speed 2s has phase 2u/n and imposes the lower endpoint u=1/2; it is safely below upper threshold because n≥5. Consequently the strict core-safe component in this annulus is exactly
    (k/s+1/(2ns), k/s+(s+1)/(ns(s+j))).
Its length is the claimed L_j. The annuli are pairwise disjoint, and all k units correspond bijectively to j units. Reflection duplicates the histogram. Every listed interval has positive length, and there are no further closed-safe non-AP singletons.

## Isolated AP points and conservation

All φ(n) full AP points are safe. Only two occur among interval endpoints: the positive j=1 endpoint where u=1 and its reflection. The rest are isolated (their two distinct binding speeds remain, since only when s is one of those binders can an adjacent safe interval occur). Thus count two boundary endpoints per positive gap, plus φ(n)−2 isolated points, giving B=φ(n)+4φ(s)−2.

For a prime p and breaker r=1 at q=p·2^h (or any positive multiple of p), the [frontier law](https://github.com/eliottcassidy2000/proven-conjectures/commit/d7433c77cb3b989cfc9e58dc70d710bb4b1037d8) and [prime longest-gap theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/97623201911df48a4838684222068558522d6470) imply
    boundary(q)=q(1−2/p)(p−3+4φ((p−1)/2)),
    normalized_gap(q)=1/[q(p−1)],
    product=(p−2)(p−3+4φ((p−1)/2))/(p(p−1)).
These formulas already include q=5: the frontier count proof does not require q≥7, and the longest-gap lift at p=5 is supplied by the prime theorem (or the strict drift bound for q≥5,n≥5). Every archived constant follows:
9/10,10/7,108/55,33/26,225/136,340/171,630/253 for p=5,7,11,13,17,19,23 respectively. They are totient echoes of the half-gate, not unexplained fluctuations.

For arbitrary odd n and r=1, all multiples q of n≥5 give the same formula replacing the prime's p−1 by φ(n) in the boundary expression, and product (n−2)[φ(n)+4φ(s)−2]/[n(n−1)]. Longest-gap lift follows from strict drift <1/q and midpoint clearance≥(q−1)/(2q), hence > (q−3)/(2q)≥1/n for q≥5.

The all-skip conservation portion of S566 is already resolved by S562 for all eligible integer scales; the present theorem adds the full half-skip spectrum and closed form, not a claimed closed form for every omitted s.

## Replay

```python
from fractions import Fraction as F
from math import gcd
def phi(n): return sum(gcd(j,n)==1 for j in range(1,n))
def norm(x): x=x%1; return min(x,1-x)
for n in range(5,102,2):
 s=(n-1)//2; W=[v for v in range(1,n) if v!=s]
 B={F(n*k+e,n*v)%1 for v in W for k in range(v) for e in [-1,1]}
 B={t for t in B if all(norm(v*t)>=F(1,n) for v in W)}
 assert len(B)==phi(n)+4*phi(s)-2
```
Root exact residue endpoint replay through 101: 171,696 candidate checks; all counts agree. Three links: [previous prime skip-half width](https://github.com/eliottcassidy2000/abstract-structures/commit/60abc9f0cbc3f7b0a74be35e9db5991b83dc94c8), [periodic frontier defect](https://github.com/eliottcassidy2000/abstract-structures/commit/80e199403400bfeb075bd1700fca8dea6d9ad6e5), [proper-divisor antipodal register](https://github.com/eliottcassidy2000/abstract-structures/commit/45363417e579ea4c23af3e3730771d2558ffe2a7). This is a complete structured family theorem, not unrestricted Lonely Runner.
