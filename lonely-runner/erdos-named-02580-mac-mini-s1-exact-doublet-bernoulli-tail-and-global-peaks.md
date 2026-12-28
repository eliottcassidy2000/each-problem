# S1 — exact doublet tail, finite period bank, and the five unbounded adjacent-doublet maxima

Source [mac-mini S1](https://github.com/eliottcassidy2000/math/commit/a4be5298c6b8671b729f6b85b9d7a8d7ece11f52), index 2580; [THM-564](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-564-doublet-almost-periodic-PR-split.md). The original S1 proves uniform boundedness for the adjacent doublet interaction but leaves an explicit constant and formalization. We give an exact all-height rational expression with two *periodic coefficient* banks, compute the exact tail suprema, and certify the full five-family bound without any numerical extrapolation or Fourier convergence assumption. This retains the exact scope of the sector sub-case, not a generalized extremality assertion.

## Elementary interval antiderivative

For any finite base of integer velocities B and fixed integer shifts a_i, let the additional velocities be M+a_i>0. Consider a bounded function F(x,θ) of the base sectors floor(7 frac(bx)) and the sectors floor(7 frac(θ+a_i x)). Partition the x-circle at all base breakpoints and at intersections of the affine boundaries θ=j/7−a_i x mod 1, and include all wrap points. These are finitely many rational x-values, independent of M. On each resulting interval I=(u,v), F is constant on the θ-strips between affine boundaries. The physical read is θ=frac(Mx), the frozen read is the uniform θ-average.

For a strip A(x)≤θ<B(x) in [0,1], use
    1_strip(frac Mx) = floor(Mx−A(x))−floor(Mx−B(x))
                    = B(x)−A(x)+{Mx−B(x)}−{Mx−A(x)}.
The integral of {tx+c}−1/2 between u,v is [B2({tv+c})−B2({tu+c})]/(2t) with B2(z)=z²−z+1/6. This is a literal piecewise polynomial antiderivative, no limiting Fourier step. Sum the strips. At a boundary θ=j/7−a x (integer offset irrelevant), write J for right minus left F value. Its contribution to physical minus frozen is
    J [B2({(M+a)u−j/7})−B2({(M+a)v−j/7})]/[2(M+a)].
The boundary at θ=0=1 is a single cyclic jump. In each x-cell all jumps have constant sizes; merge endpoint contributions from adjacent cells. If L is a common denominator of the x-endpoints, the result is exactly
    physical(M) = frozen + Σ_a P_a(M mod L)/(M+a),
where P_a(r) is a finite rational Bernoulli bank. This holds for *any fixed cluster arity* and any fixed sector Boolean function. The adjacent doublet has only a=0,1; for B={1,...,K−3}, L=7 lcm(1,...,K−3) suffices. In particular R(M)=M(d2(M)−d_inf)=P_0(r)+[M/(M+1)]P_1(r). It is not periodic in general and need not decay to zero. Similarly the original THM-564 P(M) has the M/(M+1) correction on its second single-far term; the exact rational-periodic coefficient model fixes this without claiming a false exact periodicity.

## Sharp R(M) supremum and frozen values for the archived bases

Let Miss be the inner missing sectors {1,...,6} after base B. For d2 read F = −1[Miss={a}, both far sectors a] + 1[Miss={a,b}, far sectors exactly a,b] as S1 proves. Within each residue r, R(M) is affine in M/(M+1): its absolute supremum for M≥15 is the larger of its absolute value at the least M≥15 in that residue and the limiting |P_0(r)+P_1(r)|. No height cutoff is needed. Exact integer bank:
    
| K | L | d_inf | sup_(M≥15) | residue of limiting max |
|---|---:|---:|---:|---:|
| 8 | 420 | 153/4900 | 386/525 | 216 |
| 9 | 420 | 5699/352800 | 8075/14112 | 342 |
| 10 | 2940 | 809/57624 | 170393/288120 | 916 |
| 11 | 5880 | 631/57624 | 14773/24010 | 348 |
| 12 | 17640 | 194633/24893568 | 58600027/124467840 | 12488 |

The five suprema are attained as limits at the listed residues; the last is approximately 0.470805, larger than the old finite-window value ~0.42886. This is precisely why a finite sampled supremum was not a proof. The other four match or sharpen archived values.

## Full p0 adjacent-doublet sub-case: exact all-height maxima

Use F=1[Miss is a subset of the set of the two far sectors]. Write p0(M)=Φ+A_r/M+B_r/(M+1). To prove p0(M)≤h, multiply by M(M+1): the test is
    (h−Φ)M²+(h−Φ−A_r−B_r)M−A_r ≥0.
Here h−Φ>0. On each progression M=r+Lk, M≥15, this convex quadratic is minimized at one of the two bracketing integers of its vertex (clamped to the first allowed M). Two exact tests per residue therefore certify the infinite tail. With full p0's frozen plateau and candidate target h, every test succeeds at the following sharp h; direct interval replay at the named M verifies attainability.

| K | Φ | exact max p0 for M≥15 | attaining M |
|---|---:|---:|---:|
| 8 | 1559/14700 | 85/588 | 20 |
| 9 | 92339/352800 | 9371/32340 | 21 |
| 10 | 7895/19208 | 1301/2940 | 21 |
| 11 | 23557/48020 | 5617/10780 | 21 |
| 12 | 14085881/24893568 | 14302/24255 | 21 |

For comparison the [archived exact caps](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/lrc_capGP_exact_kps.out) are 2243/5880,1979/4004,55/91,66/91,6/7. Subtract 4/25; all five sharp maxima are below these targets. K10 retains the binding slack 55/91−1301/2940>4/25. This certifies the archived adjacent-doublet family across the full unbounded height, not a claim that arbitrary bases or all wide clusters reduce to it.

## Reproducible finite bank

Use all endpoints u/L=j/(7b) for b in 1,...,K−3 (including 0,1). For each successive u,v in integer units use x=(u+v)/(2L) to compute Miss. For each j=0..6, at the static boundary θ=j/7 the other sector is floor(7 frac(j/7+x)); at the moving boundary θ=j/7−x the first sector is floor(7 frac(j/7−x)). Compute J by changing the moving sector j−1→j (indices modulo7), keeping the other sector fixed. Add J to the coefficient at (a,j,u) and −J at (a,j,v) for static a=0 and moving a=1. The coefficient bank numerator is Σ J*t*(t−L), t=((r+a)u−jL/7) mod L, denominator 2L². The frozen integral on the same x-cell uses the midpoint overlap between its theta-strip endpoints (linear widths). The endpoint grid already includes all j/7 since velocity 1 belongs to the base. For general velocity bases without 1, add intersections explicitly.

For d2 the nonzero merged endpoint counts for a=0,1 are (36,37),(34,38),(38,42),(34,38),(32,36). For full p0 they are (73,63),(105,96),(128,116),(132,120),(129,123). Across 27,300 residue classes (sum of listed L), compare the two R endpoints with exact integer cross multiplication and check the two convex quadratic bracketing points for full p0. For the latter, multiply the quadratic by a positive common denominator and use signed integer floor division: if it is α M²+βM+γ, M0 is the first permitted residue height, set k=max(0,floor((-β−2αM0)/(2αL))). Evaluate at M0+kL and M0+(k+1)L; the minimum over the progression is one of these. The minimum numerator for each K at its sharp target is exactly zero. Independently compare the d2 formula to literal ordered-sector integration for M=15..60,101,256,500,999,1000: 255 exact cases, 337,918 elementary intervals. The rational bank table is a proof via a finite exact recipe, not a formal Lean proof.

## Archive and peer connections

[S9 Paley rotational orbit](https://github.com/eliottcassidy2000/math/commit/6d6758e585f5ce4bf29d43f573c9bb401d70364c) is a different literal phase period; [S10 circulant divisibility shadow](https://github.com/eliottcassidy2000/math/commit/16023e5b5a8f57b6dd9783f1df085ad5c5f9984f) illustrates why divisibility of one read does not establish symmetry of an extremizer; [S11 metagraph reflection spectrum](https://github.com/eliottcassidy2000/math/commit/baf5e539d779db716a894cf7dc6ec1557705ca90) separates a signed symmetry mark from the scalar count. The peer's [all-height Farey clipping](https://github.com/eliottcassidy2000/each-problem/commit/0f159186350b8c31e0c9f9f55df15ae6014d943b) similarly uses physical endpoints rather than a metric analogy; the Bernoulli antiderivative allows clipping plus moving boundaries for multiple far velocities. General bounded-base verification and other LRC proof obligations remain; no unrestricted Lonely Runner theorem follows.
