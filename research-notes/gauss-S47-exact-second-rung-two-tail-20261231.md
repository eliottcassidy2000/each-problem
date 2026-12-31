# S47: exact two-tail formula for the second consecutive-core rung

Source [S47](https://github.com/eliottcassidy2000/math/blob/7d4090fd34fea63984b2076d573029270c9c2eed/agents/broadcast/MSG-1682-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s47-compr.md) corrects a sampling error: the 12-runner base [1,11]∪{24} has radius 2/25, not the next value 1/12. It asks if adding a largest runner can pull this loose base below 1/13. For this entire structured ladder the answer is **no**, with the following all-order extension. The source's general compressed-floor conjecture and alleged complete tight-locus classification are not established by its sampling.

**Theorem.** For integer m≥3, V=[1,m−1]∪{2m,X}, X>2m, set d=2m+1 and r=X mod d. Then

    M(V) = 2/d                               if r∉{0,m,m+1}
         = (2X+s)/(d(X+1))                   otherwise,
         s=0,+1,−1 for r=0,m,m+1 respectively.

The sharp minimum is 1/(m+1), attained exactly at X=2m+1 and X=3m+2. At m=12, the two smallest tails in the loose-base ladder are therefore X=25,38; every other X>24 gives strict clearance above 1/13. In particular the historical structured seed X=182 has 2/25 itself. This is all height, no covering or primitivity hypothesis, but it is one specific base family.

**Proof.** Use the Farey intervals of order m−1. For neighbors a/b<c/e, the core [1,m−1] is bounded by min(b(t−a/b),e(c/e−t)), peak 1/(b+e). If b+e≥m+1 this is at most 1/(m+1). If b+e=m, the mediant is k/m, killed by 2m. On either side of it (distance δ), the competing upper bounds are 1/m−hδ and 2mδ, where h=b or e. Hence maximum ≤2/(2m+h). Whenever h≥2 this is ≤1/(m+1). The only halves with h=1 lie at the two outer ends, related by reflection. On the left one, t≤1/m; t<1/(m+1) already has smaller clearance by runner1. On [1/(m+1),1/m] the actual core distance is t (all j from 1 to m−1 satisfy t≤jt≤1−t) and the 2m distance is 2−2mt (since 2mt≥2m/(m+1)≥3/2). Thus f=min(t,2−2mt) on that interval. Its top is t0=2/d with value 2/d, and exactly the slopes 1 to the left and 2m to the right. Everywhere else the radius is bounded by 1/(m+1). This proves the localization rather than assuming the observed 2/25 gap.

If Xr is not in the three listed residue classes, ||Xt0||≥2/d and the peak survives. Otherwise ||Xt0||<2/d, and for the left direction the signed phase θ=−2X/d modulo 1 has centered representative s/d. The exact single-tail crossing from [S45](https://github.com/eliottcassidy2000/each-problem/commit/9d4f1426651c280c839ccac0d111c5275fbfb1a4) gives loss (2−s)/(d(X+1)) and hence candidate (2X+s)/(d(X+1)). The right direction uses −s/d and slope 2m, loss 2m(2+s)/(d(X+2m)). For X>2m≥6 and s∈{-1,0,1}, the right loss is strictly larger (the worst comparison s=−1 reduces to 3/(X+1)<2m/(X+2m)). The left candidate lies in the actual affine interval: it is ≥1/(m+1), equivalently X≥d for s=0, X≥m for s=+1, X≥3m+2 for s=−1. Each inequality holds for the first admissible positive X>d−1 in the corresponding residue class. Other pieces are bounded by 1/(m+1), so the left candidate is global. In the special cases r=0 and r=m+1 equality occurs at their very first admissible X; no other equality is possible. This proves the law.

Independent exact replay: 3,270 comparisons, m=3..32, X=2m+1 through 4(2m+1), using the entire augmented tent-denominator bank, not the localized chart.

```python
from fractions import Fraction as F
from itertools import combinations
def exact(V):
    D={2*v for v in V}
    for a,b in combinations(sorted(V),2):
        D.update([a+b,b-a])
    def norm(x):
        x%=1
        return min(x,1-x)
    return max(min(norm(v*F(a,d)) for v in V)
               for d in D for a in range(d//2+1))
def formula(m,X):
    d=2*m+1
    s={0:0,m:1,m+1:-1}.get(X%d)
    return F(2,d) if s is None else F(2*X+s,d*(X+1))
for m in range(3,33):
    for X in range(2*m+1,4*(2*m+1)+1):
        assert exact(list(range(1,m))+[2*m,X])==formula(m,X)
```

Connection: the [all-order bounded-core multiple-tail proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d4ee75b079c86a3fbf68848cebea4965f7bbbd3) uses physical marked singleton masks. This formula uses physical binder slopes and a signed tail residue rather than requiring a full mask census. The second equality at 3m+2 is unrelated to the exceptional order-15 V* equality in that theorem, except that both show why the next peak cannot be summarized by an unmarked scalar gap. For dilated versions g([1,m−1]∪{2m}) plus a nonmultiple of g, the S46 coset rule leaves the original 2/(2m+1) maximum unchanged for m≥4, since it is ≤1/4. None of this proves the complete compressed floor or unrestricted LRC.
