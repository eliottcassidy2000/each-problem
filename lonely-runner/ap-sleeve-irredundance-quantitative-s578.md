# Every AP sleeve has positive private measure, at every order and in every peeling order (S578)

Actual [S578 source](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) uses the fixed threshold h=1/n for n−1 positive speeds and observes that the ordered AP 1,...,n−1 first measure-saturates at its final sleeve. The displayed recursion has a sign/meaning error: its Phi is the surviving measure, so |G_j|=Phi_{v_j}(G_{j−1}), while the amount removed is |G_{j−1}|−Phi. Also measure-zero safe set can be empty, so the measure-only statement must not assume surviving points unless LRC is already proved for that input.

Here is a quantitative all-order strengthening of the AP observation, including deletion of an arbitrary internal speed m. Let n≥3, 1≤m<n, and E_m={t:||j t||>1/n for every j in [1,n−1] except m}. Then, writing r=(n−m)/(nm(n−1)) and φ for Euler totient (φ(1)=1),

```
|E_m| ≥ 2 φ(m) [r − 1_{2m<n}/(2nm)] > 0.
```

In particular every one of the n−1 sleeves owns a strictly positive private interval; any proper subfamily fails even measure saturation. The order of removal is immaterial.

## Proof

Fix any reduced fraction a/m on the circle. For each distinct rational center b/j (j<n, j≠m), the circular distance from a/m is at least 1/(mj) by its nonzero integer cross determinant. The distance from a/m to that center's open danger sleeve of radius 1/(nj) is therefore at least (n−m)/(nmj)≥r. Consequently every t at circular distance less than r from a/m avoids every distinct center. The only other sleeves with this SAME center have speeds j multiple of m. If 2m≥n there are none. If 2m<n the largest competing radius is 1/(2nm). In that case
```
r−1/(2nm) = (n+1−2m)/(2nm(n−1)) >0.
```
Thus the open two-sided collars with displacement between that inner radius (zero if no competitor) and r remain safe for every speed except m. They lie inside the m sleeve because r≤1/(nm). Distinct reduced fractions of denominator m are separated by at least 1/m; the collars are disjoint because 2r≤2/(nm)<1/m. Sum their lengths over φ(m) centers. The m=1 center on the circle is handled in exactly the same calculation.

The complete AP has M=1/n: pigeonhole the n phases 0,t,...,(n−1)t on the circle, whose least consecutive gap is at most 1/n and corresponds to one of these speeds; t=1/n attains equality. Its positive-measure safe set is empty because equality forces every consecutive gap to equal 1/n, so the only safe points are t=a/n with gcd(a,n)=1. Thus the sleeves are an irredundant measure-saturating family (and never point-saturating), not just in the ascending deletion order observed in S578.

## Exact checks

299 literal deletion configurations for n=3,...,25 checked using the actual pinned source's exact rational interval measure routine; every one satisfies the displayed strictly positive lower bound. This is a proof in all n, with finite replay only a check.

```python
from fractions import Fraction as F
from math import gcd
# safe_measure imported from the pinned S578 source.
for n in range(3,26):
 for m in range(1,n):
  v=[j for j in range(1,n) if j!=m]
  ph=sum(gcd(j,m)==1 for j in range(m))
  r=F(n-m,n*m*(n-1))
  lo=2*ph*(r-(F(1,2*n*m) if 2*m<n else 0))
  assert safe_measure(v,F(1,n))>=lo>0
```

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [bounded prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). The [numerator-marked 13-net](https://github.com/eliottcassidy2000/each-problem/commit/86ddeac7a00c25890ac21a6f8da173a360d1f314) is a complementary construction: it preserves actual named rational-center ownership while this AP proof extracts literal private intervals. No classification of every tight set or arbitrary LRC proof is claimed.
