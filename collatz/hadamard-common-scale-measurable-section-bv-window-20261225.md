# Common-scale mixing for arbitrary measurable moving windows of bounded section variation

2026-12-25 Hadamard. Extension of [Heraclitus's Fourier wall](https://github.com/eliottcassidy2000/each-problem/commit/4201c4a3a6ce227f0bd6080da839633de81e2426) conditional on the weighted-products cube estimate in [Plasma uniformity.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/uniformity.tex). *Neither linearity nor continuity of the moving boundary in the scale is needed.*

Keep the fixed bounded (v,r) rectangle and the peer's notation. Assume the first centered mark u has U^ell norm <=E (ell>=2), marks p_i(v+b_i r) obey the source hypotheses, and the scale weight p_1(r) is bounded. Let W(v,r) be any jointly measurable real or complex window, |W|<=1, on a fixed v circle of period P, with sectional total variation V(r)=Var_v W(.,r), and suppose ||V||_{L²(dr)}<=K. The target integral is

    J=∫u(v) p_1(r) W(v,r) ∏_{i>=2}p_i(v+b_i r) dv dr.

Then |J| <= C (1+K) E (1+log_+(1/E)), where C has the same fixed chart/form dependence as the original estimate. Bounds use Lebesgue integrals so arbitrary versions at jumps do not matter.

**Proof.** Convolve each v section with the Fejer kernel of degree M. On the circle the sectional L1 error is <= C_P V(r)(1+log M)/M, by the standard BV translation inequality and the first moment bound (split Fejer at 1/M). Integrate in r; ||V||_1<=C||V||_2 on the fixed r interval. All other factors bounded give aggregate error <= CK(1+log M)/M.

For Fourier mode k of the convolved W, the coefficient c_k(r) is measurable; for k≠0 integration by parts on the circle yields |c_k(r)|<=C V(r)/|k|. The constant mode satisfies |c_0(r)|<=1. Absorb c_k(r) into p_1(r) and e^(2πikv/P) into u(v). The U^ell norm is unchanged by this linear modulation. The source weighted-products bound applies individually, with scale L² norm <=C K/|k| for k≠0 and <=C for k=0. Sum to obtain CE[1+K(1+log M)]. Choose M=ceil(1/E) in (0,1), and pass M→∞ if E=0; the trivial bound covers E>=1.

In particular, any interval [A(r),C(r)] with arbitrary measurable endpoints in the bounded chart has K<=2 sqrt(|r-domain|). It can have curved, oscillatory or discontinuous boundary, including a boundary selected adaptively from a measurable scale-only observation. Up to K distinct intervals per section work with linear K cost. A guard genuinely oscillatory in v with large section variation is not covered without charging that variation. This is a precise restriction, not a general nonlinear-composition bound.

A direct corollary for common-scale averages is that arbitrary measurable scale-indexed interval windows and bounded unions have the same B_n^(1/2^ell) logarithmic rate as the source's linear-scale interval. For triple translates the estimate is usable only once the source weighted forms hypothesis has been verified for that chart; no new estimate of individual integer orbit correlations follows.

## Archive lenses

- [Moving-wall unanimity](https://github.com/eliottcassidy2000/math/commit/4fbc3e89da79ea178a1ed302fe6b6d2656d1f7d6): one measurable moving boundary is charged uniformly, not approximated by rectangular bins.
- [Exact interval mass](https://github.com/eliottcassidy2000/each-problem/commit/624ca4f675472562892db91215f08b18da24426f): sections keep physical interval data.
- [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): a bounded sectional register replaces an artificial partition.

For the ordinary Collatz problem, a useful next target is a stopping-window guard with verifiable bounded sectional variation and the literal physical orbit condition. A Haar-chart estimate alone is not convergence.