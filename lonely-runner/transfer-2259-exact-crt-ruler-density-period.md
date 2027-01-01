# Transfer 2259: the finite CRT ruler has a different exact limiting density

Source [mac-mini June18 S2f, HYP-2589](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/05-knowledge/hypotheses/HYP-2589-lrc14-angleF-crt-placement.md), especially T4. Its residue-covering reduction for a *given* modulus is correct, but the claimed convergence to the via-max density ρ* and equivalence to its uniform positive floor are not. The grid mark has a different observable, and even eventual positivity and uniform positive density are logically different. Here is an exact finite-count replacement.

## 1. Fiber compiler

Fix disjoint-size founder data P of positive integer speeds and E of nonnegative offsets including zero. For N>max(P)+max(E) the physical set is S_N=P∪{N−e:e∈E}; N is its largest speed. Fix any positive integer m, use denominator mN, and write every numerator uniquely a=mb+j, 0≤b<N, 0≤j<m. Then
t=a/(mN)=(b+j/m)/N,  Nt≡j/m mod1,
(N−e)t≡j/m−et mod1.
Set H_j=G_P∩{t:||j/m−et||≥1/14 for every e∈E}. This is literally a fixed closed finite union of rational arcs and isolated points. The safe numerator count is exactly
A_m(N)=sum_j #{0≤b<N:(b+j/m)/N∈H_j}.
There is no boundary approximation or CRT coprimality requirement.

Let L=lcm(m,14) lcm(P∪(E\{0})), with empty lcm=1. Every boundary of H_j is a multiple of 1/L. For a component [l,r] in [0,1), its contribution is floor(Nr−j/m)−ceil(Nl−j/m)+1, clipped to [0,N−1]. Isolated points use l=r; split circle arcs at 0 and count the endpoint 1 only as its copy 0. For arcs meeting 1, treat the upper endpoint as excluded and use ceil(N−j/m)−1 instead of the inclusive floor. Then each component contributes exactly L(r−l) additional sites under N↦N+L: integer translations of floor and ceiling preserve the offsets, the possible endpoint clipping is handled by the half-open circle convention, and isolated point eligibility is periodic. Therefore
A_m(N+L)−A_m(N)=L sum_j meas(H_j),
A_m(N)/(mN)=D_m+O(1/N), D_m=(1/m)sum_j meas(H_j).
In particular A_m(N) is an affine quasi-polynomial on the whole valid N-range. One period determines every later exact count. If D_m>0, all sufficiently large N have a grid witness. If D_m=0, counts are bounded periodic and any witnesses arise from isolated points. Neither statement presupposes unrestricted LRC.

## 2. The correct density and gap projection

At fixed t∈G_P, let g_i(t) be its named circular gaps among E phases. A free mark y avoids all cluster dangers iff y belongs to a union of closed trimmed gaps: each g_i≥1/7 contributes one arc of length g_i−1/7 (a singleton when equality holds). Its Lebesgue length is sum_i (g_i−1/7)_+, whereas the discrete read counts j/m in those closed arcs. Each arc's equally spaced grid count differs from m times its length by at most one, including degenerate points. There are at most |E| gaps, so
|D_m − integral_(G_P) sum_i(g_i−1/7)_+ dt| ≤ |E| meas(G_P)/m.
This explicit two-scale limit concerns the **width-weighted global safe fiber**, not the indicator 1[maxgap>2/7] nor even 1[maxgap>1/7]. If maxgap>1/7+1/m at a t in the interior of G_P, the available interval has length>1/m, contains a strict grid mark, and persists over a positive-length t interval. For m=14, a gap>3/14 suffices. The converse need not hold. The exact finite count also records every equality case.

## 3. Strict counterexample to the claimed equivalence in the source

Use the strong-gap-zero shape from [THM-530](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-530-lrc-gp-intersection-global-witness-floor.md):
P={1,2,3,6,12,13}, E={0,2,3,4,5,6,8}.
Exact combined phase replay (116 cells, pair-order and pair-gap thresholds with P safety boundaries) gives meas(G_P)=515/1092, pure μ_(2/7)=13/35, and strong joint ρ*=0.

In contrast m=14, L=21840 gives these individual fiber masses and numbers of positive arcs and isolated points (j=8,…,13 by reflection):

|j|meas H_j|positive arcs|isolated points|
|---|---|---|---|
|0|0/1|0|0|
|1|75/364|13|3|
|2|2363/21840|12|2|
|3|517/10920|5|11|
|4|121/1040|11|1|
|5|163/1820|10|8|
|6|407/5460|8|1|
|7|43/546|6|10|

Hence sum_j meas(H_j)=29764/21840 and the actual **CRT grid density limit is 1063/10920 >0**, despite ρ*=0. Moreover A_14(N+21840)=A_14(N)+29764 exactly. Exhausting a full period N=22,…,21861 gives no zeros, minimum count 24 at N=22, and exact periodic error A_14(N)−(29764/21840)N in [−5008/195,6677/260]. An independent merged closed-fiber engine checked every residue against N+L, reproduced the extrema (at N=9304 and 9303 respectively), and checked the zero strong joint mass on a second 130-cell partition. Even without full-period positivity check, H_1 contains the closed interval [5/56,1/8] of length 1/28, so every N≥28 has a grid witness by the interval length, and N=22,…,27 can be checked directly. Concrete q-covering examples N=22,30,36 have respectively 24,36,46 actual safe numerators; N=22 is the primitive 13-set {1,2,3,6,12,13,14,16,17,18,19,20,22}, with a multiple of each q=2,…,14. This is a literal source equivalence counterexample, not an LRC counterexample.

Replay: mark all H_j boundaries (14r±1)/(14p) for positive p∈P and (14r+j±1)/(14e) for positive e∈E in [0,1]. On each open cell midpoint, all literal safety predicates are fixed. Merge consecutive safe cells (closed predicates imply the shared endpoints are safe), inspect remaining endpoints for isolated points, then use the exact floor count above. For the strong gap test also include all (7r)/(7d),(7r±2)/(7d) for positive differences d=e'−e, i.e. phase order and 2/7 thresholds. All tests and floor counts use integer arithmetic.

The uniform positivity of particular fixed-shape CRT rulers is thus much weaker than a claimed uniform strong joint floor, known false. A uniform result over arbitrary changing P,E still needs actual geometry or a quantitative uniform estimate. Compare [full projected scaling cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0c98901f79a005a5909cb4c47e8c148042be39f3), [sharp residue span](https://github.com/eliottcassidy2000/each-problem/commit/c8f3aa81f074652498402df070fd4fed706f603f), and [one stranger periodic affine count](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047). 
