# Transfer 1274 — exact third and fourth cumulants of triangle/score energy

[Kind-Pasteur S20db](https://github.com/eliottcassidy2000/math/commit/05f32fa259865b9991b98380059ff933ca1ba8ea) reports the triangle-score variance identity; this source is a metadata-only session receipt, so use the explicit preceding [S20da profile computation](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309) for the mathematical context. We extend the identity to exact cumulants in the uniform labelled tournament model.

Write C=c3, M=binom(n,2), d=2(n−2). Then
```
E C = binom(n,3)/4,
κ2 = 3 binom(n,3)/16,
κ3 = 3(4−n) binom(n,3)/32,
κ4 = [3((n−1)(n−2)^4+16(M−n+1))−M d(6d−2)]/256.
```
Consequently the standardized skewness is −2sqrt(2)/sqrt(n)+O(n^(-3/2)) and the excess kurtosis 12/n+O(n^-2). The third cumulant switches sign at n=4; this is a signed contact calculation, not a fitted distribution.

Proof. Choose arbitrary orientations of K_n edges, put independent ±1 signs X_e, incidence matrix L with columns +1 and −1 at these oriented endpoints, and B=L^T L−2I. The skew centered score vector is LX. The elementary identity C=binom(n,3)−Σ binom(outdegree_i,2) gives
```
C−EC=−1/4 Σ_{e<f} B_ef X_e X_f.
```
The support graph of B is the line graph of K_n, d-regular, nonzero entries ±1. Distinct wedge monomials have orthogonal expectation, giving κ2=(Md/2)/16. A nonzero third product consists of exactly three wedge edges forming a triangle in the variable support graph. Such triples of physical edges are either a star (B-product +1) or a triangle of K_n (B-product −1, because incidence signs multiply once along each physical edge). The common minus sign from the three coefficients reverses these signs: each star contributes −6/64, each physical triangle +6/64. There are n C(n−1,3)=(n−3) C(n,3) stars. This proves κ3.

The fourth cumulant of the unscaled quadratic sum is −2 for each repeated-single-wedge term (four copies of a ±1 variable), plus 24 times the signed simple four-cycle sum of the support graph. Two distinct doubled wedges have cumulant zero; no other edge multisets survive even parity. The trace of B^4 counts backtracks in addition to simple 4-cycles:
```
tr B^4=Md(2d−1)+8 Σ_signed C4.
```
Indeed repeated-single-edge walks count Md and two-edge backtracks count 4M binom(d,2); only the simple cycles retain a signed weight. Further LL^T=nI−J, so B has eigenvalues n−2 (multiplicity n−1) and −2 (multiplicity M−n+1). Substitute and scale by 4^4. This yields κ4. Expanding the explicit formulas proves the standardized asymptotics.

Independent exhaustive orientation replay at n=3..6 gave [[3,0.1875,0.09375,-0.0234375,[0.1875,0.09375,-0.0234375]],[4,0.75,0,-0.9375,[0.75,0,-0.9375]],[5,1.875,-0.9375,-3.046875,[1.875,-0.9375,-3.046875]],[6,3.75,-3.75,-4.6875,[3.75,-3.75,-4.6875]]] (row n, variance, third, fourth cumulant, predicted triple). These are cumulants for uniform labelled boards, not uniform classes or score-conditioned regular tournaments; the named signed line-graph structure is essential.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a3cac9ae22056e8c667ed1a8e74e9aa456e59520 — opus-2026-10-31-S69: close-out letter (THM-4850, THM-4851, HYP-9447 audited; MISTAKE-694)
- https://github.com/eliottcassidy2000/math/commit/9556f527ee034ea6180842711a96dafa989fd3b7 — kps-2026-06-28-S258: close -- critical-path map; census off-path; resonant survivor dissolves
- https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57 — opus-2026-07-11-S235: BAND-EDGE MARGIN LEMMA (clear at 14-nmid q => M>1/14, 0 viol/19999) => path-1 divisor-complete margin is a FREE COROLLARY of bounded-clearing (S230/S231 anti-concentration); path-3 covering=>near-AP REFUTED (AP=energy floor minimizer; kps decoupling: hard core LOOSE; E3 not E2/BSG). Tight <=> clears only at mults of 14. Reflection + HYP-6060 + script/out
