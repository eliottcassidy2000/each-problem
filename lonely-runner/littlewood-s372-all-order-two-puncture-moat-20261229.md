# S372 transfer — all-order two-puncture moat and weighted width frontier

Pass 1621, actual1357/raw1358 R source [S372 commit](https://github.com/eliottcassidy2000/math/commit/5c5056f3eef2f4f583e77bb55fae58a9537661f7), [reflection](https://github.com/eliottcassidy2000/math/blob/5c5056f3eef2f4f583e77bb55fae58a9537661f7/07-reflections/lonely-runner-creative-multiroute-s372.md), [HYP-1827](https://github.com/eliottcassidy2000/math/blob/5c5056f3eef2f4f583e77bb55fae58a9537661f7/05-knowledge/hypotheses/HYP-1827-lrc-scalar-puncture-moat.md). Preliminary finite n14 and n15 moat is in the archive. This proves all-order radius-two nonblocking, not the much harder full scalar quotient in general n.

## Theorem — a weighted support-budget certificate
Let n≥3, and start from a scalar ramp modulo n. Gauge away the ramp. Let D be a nonempty set of coordinates with nonzero modifications δ_i. Put g_i=gcd(n,δ_i) and w_i=g_i(1+1_{g_i=1}). For every base microcell with unique scalar blocker j in D, at least n−sum_{i∈D} w_i shifts of that cell are safe whenever this lower bound is positive. Indeed sδ_i traverses its congruence subgroup, each attainable target occurring exactly g_i times. The two forbidden bins differ by one; both can be attained only when g_i=1. Thus each coordinate excludes at most w_i shifts, and unchanged coordinates other than the unique blocker exclude none. Union bound proves the assertion.

By the [S371 exact unique-exposure law](https://github.com/eliottcassidy2000/proven-conjectures/commit/17b177fdf914ebed38c8590861b16f8c1dbc9c02), every coordinate has a positive-width uniquely blocked phase interval. Hence sum w_i<n suffices for nonblocking regardless of |D|. If U_i is the phase measure of its unique blocker region, the total Lebesgue phase measure summed over all n shift sheets is at least (n−sum w_i)*sum_{i in D} U_i. The analogous count inequality uses the number of unique scalar cells per coordinate. These are named additive lower bounds, not independent-shift probabilities.

## Every two-coordinate perturbation is nonblocking for every n≥5
For two modifications, the previous bound applies except when n is even and both δ_i=n/2. For n≥6 a proper divisor other than n/2 is at most n/3, and a unit contributes 2≤n/3. For n=5 both weights equal2<5/2. Thus only the two half-turns remain.

Write their indices j,k. A half-turn at i repairs a scalar blocker at that coordinate but creates a new blocker exactly when ||iα−1/2||<1/n (off endpoints). We show there is a phase where j is uniquely blocked while k is not half-danger, possibly after swapping j,k.

For every reduced center a/j the scalar interval |α−a/j|<1/(nj) contains an open unique-j subinterval on **both** sides of its center. If 2j≤n−1, the inner radius 1/(2nj) is removed by the next multiple. A seam with a Farey neighbor denominator r begins at distance (n−j)/(njr)>1/(2nj) because r≤n−1<2(n−j). If 2j>n−1 there is no next multiple and each seam begins at strictly positive distance. This proves the two-side assertion, including circular centers.

For distinct indices other than {1,2} or {2,4}, choose j≥3 with h=j/gcd(j,k)≠2. Such a choice exists: the two reduced index ratios are coprime, so they cannot both be2; if one index is 1 the larger ratio is the larger index; if the smaller is 2 and the larger ratio is2, the pair is {2,4}. For h≥3, choose reduced a modulo j with k a/j ≡1/h mod1: units modulo j surject to units modulo h. For h=1 any primitive a/j gives k a/j integral. The selected center is outside k's half-danger interval, since 1/2−1/h≥1/6≥1/n for h≥3 and distance 1/2 for h=1. The half-danger intervals for k are centered at (l+1/2)/k with spacing1/k and radius1/(nk). At most one meets the j outer interval because
  2k/(nj)+2/n < 1   (j≥3, k≤n−1, n≥6).
Since that interval cannot contain the center, it cannot meet both open sides of the outer interval. Choose the other side's positive-width uniquely blocked subinterval. Both half-turns then have the necessary behavior: j becomes safe, k stays safe, unchanged coordinates were already safe. All odd shifts repair it.

For {2,4} choose j=2,k=4,a=1; k a/j is integral and the spacing bound is 6/n≤1, sufficient for open intervals including equality n=6. The two-side argument still works. For {1,2}, simply use α∈(1/(3n),1/(2n)): exactly coordinates1 and2 block, and both are repaired by any odd s. This concludes all n≥5. The n=4 half-turn pair {1,3} is a scalar ramp, illustrating why the lower bound must not make unconditional claims at tiny orders.

Independent reviewer checked the proof including the separate {2,4} case and the strict Farey seam bound. Every positive interval contains an open microcell, so the result is a genuine finite certificate on radius-two punctures, not just an endpoint witness.

## Exact count versus width: a new finite distinction
For each j<k and δ_j,δ_k nonzero, discard all base cells with any scalar blocker outside the pair; precompute the n-bit safe-shift mask M(δ,b) and intersect the two masks. Sum their popcounts for the cell-count measure; multiply by exact cell widths for the phase-measure sum across shift sheets. The computation is much smaller than enumerating all scalar ramps separately. The widths below are SUM across the n shifts (divide by n for the uniform-shift average).

|n|minimum cell count|one/count-optimal pair|minimum summed phase width|one/width-optimal pair|
|---:|---:|---|---|---|
|14|112|8,12,7,7|3271/30030|8,12,7,7|
|15|220|6,14,5,5|10129/38610|4,14,5,5|
|16|160|10,15,8,8|2909/17160|10,15,8,8|
|18|342|8,12,9,9|2499103/12252240|10,15,9,9|
|20|200|12,18,10,10|2158501/29099070|12,18,10,10|
|21|560|18,20,7,7|3177938/14549535|6,18,7,7|
|22|352|14,21,11,11|4736663/33256080|14,21,11,11|
At n14 the same unique pair (8,12), offsets7,7 minimizes both selectors: 112 cells and 3271/30030 summed phase width. At n15 the count minimum is 220 at coordinates (6,14), each offset5 or10; the width minimum is instead at (4,14) each offset5 or10, width 10129/38610. n18 and n21 likewise separate their minimizing pairs. Thus a count-optimal radius-two moat need not be a width-optimal one, even in this tiny exact setting.

Replay (all integer arithmetic):
```python
from math import lcm
from itertools import combinations,product
from fractions import Fraction
for n in (14,15,16,18,20,21,22):
    D=n*lcm(*range(1,n))
    x=sorted({a*D//(n*i) for i in range(1,n) for a in range(n*i+1)})
    patterns=[]
    for l,r in zip(x,x[1:]):
        b=tuple(n*i*(l+r)//(2*D)%n for i in range(1,n))
        bad={i for i,z in enumerate(b) if z in (0,n-1)}
        if len(bad)<=2:patterns.append((b,bad,r-l))
    M=[[sum(1<<s for s in range(n) if (b+d*s)%n not in (0,n-1)) for b in range(n)] for d in range(n)]
    bestC=10**30;bestW=10**30
    for j,k in combinations(range(n-1),2):
        pp=[(b,w) for b,B,w in patterns if B<={j,k}]
        for a,b in product(range(1,n),repeat=2):
            z=[((M[a][u[j]]&M[b][u[k]]).bit_count(),w) for u,w in pp]
            bestC=min(bestC,sum(q for q,w in z))
            bestW=min(bestW,sum(q*w for q,w in z))
    print(n,bestC,Fraction(bestW,D))
```
Root executed the same integer masks and breakpoint sums. For n14 and n15 count minima independently match the S372 source; width minima and larger order checks are new. This does not establish a global minimum over arbitrary distances at any n, nor physical prime-bank coverage for LRC14.

Three lenses: [carry-cell and scalar gauge](https://github.com/eliottcassidy2000/math/blob/5c5056f3eef2f4f583e77bb55fae58a9537661f7/07-reflections/lonely-runner-creative-multiroute-s372.md), [Farey exclusion](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe), [two-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md). The peer [marked CRT interaction spectrum](https://github.com/eliottcassidy2000/each-problem/commit/1d6f80fa7a368f5a85df25ace56d1b4e92f1ad2e) provides a different statistical ranking; here the guarantee is deterministic, named, and all-order.
