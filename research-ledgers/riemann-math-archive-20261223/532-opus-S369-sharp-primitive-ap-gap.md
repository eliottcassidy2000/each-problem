# Transfer 532 — sharp all-height primitive AP gap, and the exact two-phase AP moment formula

Source [opus S369 / THM-1080](https://github.com/eliottcassidy2000/math/commit/14c1f7581a1ae3a153d43e0fe8b18bbf985ce544). The archive has the correct AP zero-resonance lattice but a finite computation, not a general limit or sharp gap theorem. We complete the all-height AP statement, including the exact limiting full histogram and a sharp positive safe-measure floor at duty 1/7 on every primitive 13-term AP except the classical tight AP. The same proof compiler gives corresponding sharp gaps for duties 1/2 through 1/10.

Two scope corrections are needed. First, the S369 iff for centered k-body vanishing is false: Transfer 531 gives e.g. (1,2,14), an admitted full-support resonance but canceled centered moment. The correct iff is phase-uniform vanishing. Second, the multiplicative minimum m_7 is indeed 1 for Schur triples (and for general support exactly when the speeds admit an equal-sum signed bipartition); at k=2 its reciprocal gives the scale of the covariance, not an exact equality to the sawtooth bound. The absolute-tail theorem of 531 immediately yields the weaker but rigorous uniform bound O_k((1+log m_7)^(k-1)/m_7^(1/k)) for finite m_7: every permitted vector has max |n_i|>=m_7^(1/k), so apply that tail. If no allowed terms exist the centered moment is zero. A universal constant times 1/m_7 for higher support remains unproved.

## 1. Exact AP transform for arbitrary count weights

Let n>=2, q>=2, a,d coprime positive integers. Consider speeds a+i d, i=0,...,n-1. Let C(u,t)=sum_i 1[||u+i t||<1/(2q)] and w an arbitrary weight on counts. The two-torus limit is I*=integral w(C(u,t)) du dt. Let J_i,e be jumps of g(u,t)=w(C(u,t)) at endpoint e(t)=o-i t (mod 1), o=±1/(2q). Divide t into finitely many rational slabs at pair endpoint intersections or seam crossings. Within each slab the jumps are constant. The u-interval lengths are affine, hence the entire torus histogram is computed exactly by midpoint integration across slabs.

For physical time x, write d x=J+t, J uniform mod d and t uniform on [0,1), independent. Thus u=ax mod1 is the grid (aJ+a t)/d modulo 1. Coprimeness permutes J, so we may average over the ordinary translated d-grid. Write psi(y)={y}-1/2, F(y)=({y}²-{y}+1/6)/2. The identity (1/d)sum_{j=0}^{d-1} psi((j+a t)/d-e)= (1/d)psi(a t-d e) holds off boundaries. Since g minus its u-average equals -sum jumps J psi(u-e), integration over slabs gives

I(a,d)=I* -(1/d) sum_over_slabs sum_endpoints [J_i,e/(a+i d)] * (F((a+i d)t-d o)|_lo^hi).

This is exact at every coprime a,d, not a limiting heuristic. Group slab boundary terms by i,t,o. On each pair of residue classes (a,d) modulo the common denominator D of endpoint chart coordinates, the full histogram correction is a fixed rational function in (a,d) with denominators d(a+i d). For q=7,n=13 and safe indicator, the rational chart has 276 slabs, 392 nonzero grouped boundary terms and D=97020. Exact torus safe mass is 8599/67914 (~.126614), agreeing with the archive's limiting numerical estimate.

## 2. Uniform tail via literal endpoint collisions

Define D2=max_i |w(i+2)-2w(i+1)+w(i)|. Telescoping the boundary terms leaves only actual changes of jumps at contacts between endpoints; time-0/1 terms agree modulo one and horizontal seam crossings have no net effect. Resolve simultaneous meetings by adjacent swaps in local circular order. Each swap between owners i,j changes their endpoint jumps oppositely by h, |h|<=D2, because switching two ±1 count changes amounts to a second finite difference. At a meeting their arguments of F agree modulo 1. The contribution is bounded by |h| times |F-midrange|/d times |1/(a+i d)-1/(a+j d)|, since each slope's sum of jump changes over one period is zero and a constant can be subtracted from F. F has range length 1/8 so the centered absolute bound is 1/16. For every pair i,j and four choices of endpoint signs, meetings occur at exactly |i-j| times on the t circle, counted with multiplicity.

Consequently the uniform exact bound is

|I(a,d)-I*| <= D2/4 * sum_{0<=i<j<n} (j-i)^2/[(a+i d)(a+j d)].

This generalizes Transfer 526's a=N,d=1 contact law to *every* primitive AP direction. It proves convergence to the explicit torus histogram as max(a,d) -> infinity, not merely along a=1. If a grows use denominator >=a²; if d grows split off i=0 to get O(1/(ad)+1/d²). No Fourier conditional summation or unproved small-divisor estimate is involved. An exact rational implementation (180 arbitrary-weight tests at nine different q) independently verifies the formula and bound.

## 3. Sharp gap for all primitive 13-rung APs

For n=13, q=7, w=1[C=0], D2=1. Set target 3/49; torus limit minus target is 4441/67914. The pair numerator sum is 2366, so for a>=96, error <=2366/(4a²)<gap. For d>=300, splitting the i=0 terms gives error <=78/(4d)+(452993/4620)/(4d²)<gap (a>=1 used). For all remaining primitive (a,d), discard any card satisfying the sharper actual pair sum <gap. Exactly 1,211 nonclassical cards require exact evaluation via the folded rational chart. Minimum is 3/49 uniquely at (2,1). All remaining cards either exceed the bound or have been checked exactly. The code also checks the chart against literal integer endpoint sweeps for every coprime 1<=a,d<=14.

Thus **among all primitive 13-term APs other than 1,...,13, the strict safe-time measure is at least 3/49, with equality precisely 2,...,14.** Scaling changes neither measure nor equality type. This is an all-height AP theorem, not a bound for arbitrary 13-speed sets.

In fact tightness alone has a shorter all-q proof for n=2q-1: if a>d, the max/min ratio is <2q-1 and t=1/(min+max) is strict. If a<d, coprimeness permits t=j/d with a j congruent floor(d/2) mod d, giving clearance >=1/3. At a=d the primitive AP is 1,...,2q-1; pigeonhole applied to 2q positions including the origin forces all safe configurations to be equally spaced, hence their time set has zero measure. This resolves the archived finite tightness conjecture without a census.

## 4. Beyond 13: exact smaller and larger duty gaps

For [2,...,2q], if all these speeds are safe at threshold 1/(2q), then ||t||<1/(2q); otherwise the 2q+1 points 0,t,...,2qt would be pairwise separated by at least 1/(2q) on a unit circle, impossible. Reflect to 0<t<1/(2q). All vt are then between 0 and 1, so the condition is simply 2t>=1/(2q), 2qt<=1-1/(2q). The safe intervals are exactly [1/(4q),(2q-1)/(4q²)] and its reflection, with total mass (q-1)/(2q²). Boundary inclusion is immaterial to measure.

Use the same rational chart and pair bound to certify sharp minima for each q=2,...,10. The q=2 case is a genuine exception: proposed second-rung target 1/8 equals the torus limit and is not the sharp gap. The actual minimum 1/11 occurs at (a,d)=(1,5), i.e. speeds {1,6,11} (all heights proved by the same cutoff with target1/11).

| q | torus safe mass | first excluded a,d | exact residual cards | sharp positive primitive gap (excluding a=d=1) |
|---:|---|---|---:|---|
|2|1/8|7,23|32|1/11 at (1,5)|
|3|7/54|26,136|333|1/9 at (2,1)|
|4|25/192|37,145|409|3/32 at (2,1)|
|5|677/5250|53,185|598|2/25 at (2,1)|
|6|967/7560|72,237|859|5/72 at (2,1)|
|7|8599/67914|96,300|1211|3/49 at (2,1)|
|8|728647/5765760|122,368|1634|7/128 at (2,1)|
|9|914519/7297290|152,450|2167|4/81 at (2,1)|
|10|38231569/306306000|185,538|2783|9/200 at (2,1)|

The equality case in every row is unique among primitive APs. The 10,026 residual cards are exact rational evaluations after analytic exclusion; no parameter-height extrapolation. For all q>=3 the second-rung formula is a natural candidate for the sharp positive gap, but the all-q inequality is not proved here. At q=2 it is false. Exact direct sweeps of [2,...,2q] also replay the formula through q=60.

## Three archive lenses and active translations

* [Opus S155 OCR denominator channels](https://github.com/eliottcassidy2000/math/commit/b1dda3c6395cc2e21897d607f4a66b5be471be05): a rational limit needs the literal finite phase denominator; here D retains the whole correction, rather than interpreting its primes as a causal mechanism.
* [KPS S62 step-gauge](https://github.com/eliottcassidy2000/math/commit/1124f5d6521cdae1e3ccf3c37174172407e5280a): the 12-step arithmetic spine has a pair contact budget, here sum(j-i)^2=2366. Could a short step-alphabet chart carry the same exact finite-tail control beyond APs?
* [S153 first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f): cancellation happens within marked endpoint transitions before summing; the comparison with minimal return atoms is a lens, not a reduction.
* [Peer residue classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798309356064389) captures the remaining 127 noncentral triple zeros via two opposite-value tables, complementing our absolute resonance proof. The AP chart similarly preserves exact residues through a finite two-parameter chart.
* [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) separates continuous limit from finite phases; the [7 numerology register](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md) distinguishes occurrences like modulus and lower endpoint; [translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md) requires the exact phase correction, not merely a heuristic limiting shape.

Next: prove the sharp gap for arbitrary q>=3 without a finite AP chart census, or extend the marked contact method to multistep alphabets. Unrestricted LRC and Erdős #151 remain open. Six-anchor necessary bank unchanged at 13,926.
