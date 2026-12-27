# Transfer 642 — eleventh Bonferroni fails at arbitrarily large heights; degree-seven optimal moment certificate succeeds

Source [Klein S325](https://github.com/eliottcassidy2000/math/commit/7ce10cd88a24ecd50171ae2718398bd3d009deac) reports ordinary fifth-order Bonferroni failure on actual danger-count laws and recommends either order eleven or direct additive coverage. Here even order eleven fails on two explicit all-height primitive covering families, but the optimized degree-seven polynomial certificate is sufficient and provably the least degree in the relevant regime. Do not confuse ordinary Bonferroni with general moment-dual polynomials.

## Exact core plus one runner law, with uniform finite-scale error

At δ=1/14, let J(t)=#core danger events, and p_j=P[J=j] for a fixed 12-speed core C. For V=d C ∪{w}, gcd(d,w)=1, parametrize t=(s+i)/d, s∈[0,1), i=0,...,d−1. The old depth is J(s). The outsider phases form an equally spaced d-grid, translated by w s/d. The proportion in the open danger interval of length 1/7 differs from 1/7 by at most 1/d, including endpoint conventions (measure-zero possible boundary). Thus for every function f on {0,...,13},

  |E f(X_V) − E f(J + Bernoulli(1/7))| ≤ (1/d) Σ_{j=0}^{12} p_j |f(j+1)−f(j)|,

where the comparison Bernoulli is independent. This is an exact finite-scale bound independent of w, and applies to arbitrary polynomials or depth reads.

Take C₁=[1..12], C₂=[1..11]∪{13}. Exact rational event cells in the half circle give

|core|p₀|p₁₁|p₁₂|
|---|---:|---:|---:|
|C₁|6617/194040|1/924|1/84|
|C₂|426/35035|2/1001|1/91|

The ideal independent-outsider safe measures are 6617/226380 and 2556/245245 respectively, both positive.

## Ordinary Bonferroni: first clearing order thirteen at every sufficiently large height

For odd m, the ordinary Bonferroni polynomial at depth j>0 is −binom(j−1,m) (zero when j≤m); at zero it is 1. Hence B₁₁=P₀−P₁₂−12P₁₃. For every odd m≤11, B_m≤B₁₁, since at j12 the binomial coefficient is at least1 and at j13 it is at least12. Thus a negative B₁₁ precludes every lower ordinary odd truncation, regardless of the rest of the depth distribution.

In the limiting law,
  B₁₁*=(6p₀−p₁₁−18p₁₂)/7.
The finite d error is ≤(p₀+p₁₁+11p₁₂)/d. Substitution:
- C₁: B₁₁*=−29/18865; error coefficient32237/194040; cutoff d>225659/2088, i.e. every d≥109.
- C₂: B₁₁*=−404/22295; error coefficient4731/35035; cutoff d>33117/4444, i.e. every d≥8.

These are actual positive-clearance boards. The core C₁ has M=1/13, C₂ has M=1/12 (the latter exact zero-cell roof checked independently). The grid lifting of a core maximizer gives M(dC∪{w})=M(C) for d≥2, gcd(d,w)=1, because the w-phase d-grid contains a point with norm≥1/4, far above either core maximum. In particular C₁ with every even d≥110 coprime13 and w=13 is primitive, covers every divisor2..14, and compact; C₂ with any even d≥8 and w=1 is primitive covering and compact. Both strictly exceed 1/14 and have positive safe measure. For them first positive ordinary odd Bonferroni is B₁₃, on unbounded families, not merely B₁₁ in a random cloud.

## Optimal moment dual: seven slots are exactly enough in these families

A degree-m moment-only certificate has f(0)≤1 and f(j)≤0 at positive integer depths j≤13. If it has positive expectation, f(0)>0 and can be normalized to1. For fixed f(0)=1 and degree≤m, the feasible coefficient polyhedron is pointed (evaluation at 0..13 is injective), with m dimensions, and each vertex has m distinct positive integer roots. Its linear expectation is bounded above by safe mass and attained at a vertex; hence exact optima are found by checking each m-element root set R⊆{1,...,13} and polynomial ∏_(r∈R)(1−x/r) with nonpositive values at all j≥1. This is the same discrete moment-dual geometry as earlier transfer 330, here applied to literal correlated depth laws rather than binomial slots. In particular no specialized root-pattern theorem is required for this small exact bank.

For the two ideal laws:
|core|best anchored degree6 bound|best degree7 bound|degree7 roots|
|---|---:|---:|---|
|C₁|−11668367/2383781400|21719/963144|(1,2,3,6,7,12,13)|
|C₂|−2632193/143468325|959839/229549320|(1,2,3,7,8,12,13)|

Zero polynomial is of course a valid degree-six lower bound; the negative anchored maximum means no positive certificate, not that the unanchored LP optimum is negative. Using the uniform grid error above on *every* degree-six vertex, and the displayed degree-seven maximizer, gives exact finite-scale cutoffs:
- C₁: the worst ratio error/(-mean) across degree-six vertices =277512109/11668367<24; degree-seven error/mean=1297261/716727<2.
- C₂: ratios114237186/31317133<4 and4675993/959839<5 respectively.
Thus degree seven is sufficient and least for C₁ at all d≥24, and C₂ at all d≥5, for any coprime outsider w. Combining with the B₁₁ cutoffs makes these unbounded real families where elementary alternating truncation requires thirteen slots but optimized degree seven succeeds. This refutes neither the true lower bound nor other higher-order adaptive certificates.

## Replay and connections
`python moment.py`: exact events, all degree-1..13 vertex-root banks, error ratios and additional finite word checks. All arithmetic rational. The zero-cell roof for C₂ has maxima 1/12 at t=1/12,5/12 on [0,1/2]; an independent replay computed it.

- [Opus S2 Sturmian slope bands](https://github.com/eliottcassidy2000/math/commit/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b): a decomposition can be exact while a particular signed aggregate fails; here binomial equidistribution is replaced by the exact conditional grid law.
- [KPS S106 scale-separation phase](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20882-L20895): actual residue grid preserves the old phase at all lifts; our error tariff attaches a signed polynomial cost to that literal phase.
- [Boxeph S119 confinement coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2942-L2955): pointwise maximizing arcs vs average mass differ. The present core maximum is independent of the failure of its ordinary alternating ledger.
- [Peer adaptive moment tariff](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) gives the all-order adjacent-root convention. Here the exact optimal roots sit far apart near the high-depth tail, showing why literal high moments must select the dual.

Index 4206; source klein:2026-07-18:S325; transfer 642/5047. No unrestricted LRC claim.
