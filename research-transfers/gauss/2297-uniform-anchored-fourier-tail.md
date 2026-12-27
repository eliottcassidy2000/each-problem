# Transfer 2297 — An anchored Fourier tail uniform in all integer offsets

Source https://github.com/eliottcassidy2000/math/commit/ec1af55f9041debaa488dad73248449780493af4 (HYP-2606). Write a=(e_1,...,e_{k−1}) positive offsets, e_0=0. For an allowed-sector indicator f_T with Fourier coefficients bounded by min(1,6/(π|n|)) for n≠0, the anchored integral is a sum over a·n=0. The all-support absolute tail is uniformly O_k((log R)^{k−2}/R), regardless of primitive covolume.

Proof: in a fixed nonempty support S of size s, on a dyadic shell M≤max|n|<2M choose an index i attaining the max (at most s choices). Once every other coordinate is selected, n_i is uniquely determined because a_i≠0. Its reciprocal is ≤1/M; each other harmonic sum is ≤2H_{2M}. Thus each shell contributes ≤s(2H_{2M})^{s−1}/M to the reciprocal-product sum, times (6/π)^s, and summing supports and 64 inclusion-exclusion terms gives the claimed bound. This argument does not need a bound on ratios of offsets. Finite Fejér approximants converge almost everywhere and are bounded; termwise convergence follows by the uniform absolute tail. Hence the signed finite lattice sum has a uniform certified error, not merely empirical convergence. In particular if every nonzero relation has max norm≥R, the correction is uniformly small with explicit R, no dependence on speed height. This repairs the all-support high-height certificate but does not close short resonances.

**Covolume cannot make the correction small by itself.** E_m={0,1,2,3,4,5,6,m}, m>6, has primitive one-row lattice covolume diverging. Its first seven phase sites stay a fixed correlated core. By interval equidistribution the last site becomes independent uniform in the limit m→∞: for each interval I of the core's sector-histogram partition, the measure of x∈I with mx in any chosen union of sectors differs from |I| times that union's length by O(1/m). On the base 7-site AP the exact missing-sector mass vector is (62,144,81,58,39,26,10)/420 (partition endpoints all in the 1/420 circle grid). A uniform extra site repairs the cover with probability 1 when N=0, 1/7 when N=1, otherwise 0. Thus
[
\lim_{m\to\infty}C_7(E_m)=62/420+(144/420)/7=289/1470.
]
This exceeds the pinned iid main term M_7(8)=20160/7^7 (onto six nonzero sectors in seven draws, possibly one zero). The correction persists at unbounded primitive covolume. It is still well below cap_8. The signed block register, rather than volume or spread alone, is the necessary invariant. Exact limit via a one-dimensional finite core, not unrestricted LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f6a518035815818dc06236c7f3583731923054c4 — opus-2026-03-16-S90v: {3, 7, 11} = THE PALEY TRIPLE
- https://github.com/eliottcassidy2000/math/commit/70b345d054dfc8f66957c56f202c591b51c0236f — opus-2026-03-25-S350: session close — TIC Share web demo
- https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f — klein-2026-07-17-S313d: THM-1004 HAMMING-1 RIGIDITY OF THE AP, PROVED — replacing any one element of {1..12} by any w forces M>=2/25, equality iff {1..11,24}. Complete proof: exact
