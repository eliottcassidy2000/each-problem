# Transfer 1520 — exact nested and crossing Zeckendorf tile formulas; sharp product bound

Source [Oracle May10 S1](https://github.com/eliottcassidy2000/math/commit/e73911e330efe8fffe2c3d3635998a272b649927): experimentally observed strict-interior shift invariance, and partial-overlap formula left open. We simplify the previous [all-overlap OCF](https://github.com/eliottcassidy2000/each-problem/commit/498a34f867c0c8b5664c92ec03ce76e13e05b3a3) to closed scalar expressions and prove the sharp two-tile product bound. Set h(r)=1+2^(r−1), for physical tile r≥2, extend the expression to r=1 only as numerical notation.

1. For disjoint or endpoint-touching half-open windows of ranges r,R, H=h(r)h(R) by the exact chain theorem.
2. For outer [0,R] and inner [s,s+r] with 2≤r<R, D=R−r:
   - at boundary s=0 or s=D, H=h(R)+h(r)−h(D) if D≥2; at D=1 subtract one further unit (H=2^(R−1)+2^(r−1)−1).
   - strict interior 1≤s≤D−1: H=h(R)+h(r)−h(D)+2^(D−1)3^(r−1), independent of s.
3. Crossing windows [b,a], [c,d] with b<c<a<d, define p=c−b, q=d−a, L=a−c (all positive). Then
**H=1+2^(p+L−1)+2^(q+L−1)+2^(p+q−1)3^(L−1)−1[p=1]2^(q−1)−1[q=1]2^(p−1).**
Consequently for every pair of distinct tiles H≤h(r)h(R), with equality precisely for windows with disjoint half-open interiors (including touching endpoints). Strict overlap is always a loss relative to the multiplicative proxy, even if a combined cycle adds new alpha_1 contributions.

## Derivation from named odd-cycle pack counts

Boundary nesting: the single outer-arc cycle count is 2^(R−2)−O(D−1,0), where O(m,ε) counts subsets with parity ε. The extra reversed arc removes ascending paths using the inner endpoint step. The single inner-arc count is 2^(r−2). The shared endpoint prohibits both a two-arc cycle and a pair of disjoint cycles. For D≥2, O(D−1,0)=2^(D−2); at D=1 it is 1, giving the extra subtraction.

Strict interior: write e=D−2 and t=r−1. The two named single-arc contributions count 2^(R−2)−O(e,1) and 2^(r−2). The two-arc cycle count is [2^e 3^t−1[e=0](−1)^t]/2; the disjoint-pair count is [2^e 3^t−1[e=0]−2^e+1[e=0](−1)^t]/4. These follow from the two-path allocation polynomial (1+x)^e(1+x+y)^t; both candidate margin totals and the shared interior size depend on R,r alone, not s. Multiplying the first count by2 and second by4 gives 2^(e+1)3^t−2^e−1[e=0]. Combined with the subtracted single-cycle term 2O(e,1), the total subtraction is always 2^(e+1)=2^(D−1): for e=0, it is simply 1+1. This proves the interior formula including the minimal-margin case D=2.

Crossing: neither individual arc loses a cycle because neither full window contains the other. Their single-arc counts are 2^(p+L−2), 2^(q+L−2). Set e=p+q−2, t=L−1. A combined odd cycle has [2^e3^t−1[e=0](−1)^t]/2 possible interior assignments. The disjoint pair count is [2^e3^t−1[p=1]2^(q−1)−1[q=1]2^(p−1)+1[e=0](−1)^t]/4. Their alternating signs cancel at fugacity2; adding all contributions yields the formula.

For strict overlap at a boundary the value is at most 1+2^(r−1)+2^(R−1), strictly below the product. In the strict interior, the positive joint term above that same baseline is 2^(D−1)(3^(r−1)−1), which is strictly smaller than 2^(R+r−2)=2^(D−1)·2^(2r−1). In crossing, the positive joint term is at most 2^(p+q−1)3^(L−1), strictly below the product cross term 2^(p+q+2L−2), since 2·3^(L−1)<4^L. Equality for nonoverlap holds from the earlier chain proof. This exhausts all distinct tile placements.

## Scope

Boundary adjacent-range exception D=1 matters: the common formula needs a correction there; it arises from a zero-sized parity register. No formula for arbitrarily many overlapping tiles or universal product inequality for arbitrary tile families is asserted.

Three archive lenses: [S1 two-tile experiments](https://github.com/eliottcassidy2000/math/commit/e73911e330efe8fffe2c3d3635998a272b649927), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Peer [even-graph half-square quadratic jump](https://github.com/eliottcassidy2000/each-problem/commit/56096345f99f2a66d2858e3ab6580f6dfaf647bf) also shows why a numerical or coarse tile projection misses physical relative geometry. No Collatz or Chan–Pak proof asserted.
