# Stokes source audit: sharp two-valued provider amplitude and a Cassidy-calibrated δ₁ target

Owner's linked repository [attack-on-stokes](https://github.com/randogelist/attack-on-stokes), pinned source 91716ef0be65e74ab86e71660d6e0554633f8111. Read the actual [MURHEquivalence receiver](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/OZDI_asym/OZDI_asym/ODD_ZETA_IRRATIONALITY_DENSITY/M_URH_EQUIVALENCE/main.lean), [Fixed density README](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Fixed/README.md), [Shell.lean](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Fixed/Spine/Shell.lean), [Positivity](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Cylinder/Paper/Positivity.md), [prime transfer frontier](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md) and central README. Distinguish conditional paper arithmetic, reported native evidence at exact revisions, and the unproved optimization δ₁→1. No fresh Lean build claimed.

## 1. The −2000 arithmetic universality has a smaller exact threshold

The actual receiver defines denominator(L,m)=2^(ceil(log₂ m)+L), signedPrefix(h,L,j,r)=−Σ_(2≤m≤r) h(j,m)/(200 denominator(L,m)), digit=floor(signedPrefix), cubicSum=Σ_(0≤r<k²) digit, Pass iff cubicSum≤k³, k≥2; SpecNonhalt iff AllPass. For every computable Boolean predicate P, set h(j,2)=0 if P(j−1)=1, −A otherwise, all other columns zero. L=0, A a nonnegative integer.

For a failed row, digit=0 for r<2 and floor(A/400) otherwise. Thus cubicSum=(k²−2)floor(A/400). Rejection exists iff floor(A/400)≥4: if it is at most 3 then 3(k²−2)≤k³ for k≥3 and 6≤8 at k=2. At value 4, k=3 gives 28>27, whereas k=2 gives 8=8. The screenshot's A=2000 gives value5 and earlier k=2 rejection (10>8). Therefore **1600, not 2000, is the exact minimum one-column alphabet amplitude** at L=0. At general L, the threshold is 1600·2^L. The stage encoding changes the first rejection from 2^(j−1) to 3·2^(j−1). This is a precise amplitude/latency tradeoff. Since the receiver's theorem permits general computable providers, this is still universality for an externally supplied predicate, not evidence of Collatz universality.

An even smaller amplitude is possible when a row may use several columns, but still only two values. Set h(j,m)=−A on all 2≤m≤24 if P(j−1)=0; otherwise zero. Then the exact least integer A is **712=8·89**. More strongly, even permitting every column m≥2 cannot lower it. To prove minimality, the all-negative row maximizes every digit at given amplitude. Put S_r=Σ_(2≤m≤r)2^(-ceil(log₂m)). Each complete dyadic shell contributes 1/2, hence S_r≤ceil(log₂r)/2. For k≥16, r<k² gives
 cubicSum ≤ k²·(711/400)(2log₂k+1) < k³,
 since at k=16 the right-hand multiplier is 6399/400=15.9975<16 and its derivative 711/(200k ln2)<1 thereafter (ln2≥1/2). For 2≤k≤15 direct integer summation with denominator 256 at A=711 gives
 [3,22,61,124,213,330,476,650,859,1098,1374,1674,2025,2402],
 all ≤k³. At A=712,k=5 the sum is 127>125 (only m≤24 used), proving both necessity and sufficiency. The k=5 stage costs 7·2^(j−1). This identifies a literal 24-column, 7-clock perturbation, not an analogy based purely on matching numerals.

The user's earlier level-scale pair 80 and 2000 has ratio 25; the sharp one-column replacement is 1600=20·80. The 24-column minimum 712=8·89 is a separate arithmetic address. The [earlier 80/2000 elliptic 3-isogeny work](https://github.com/eliottcassidy2000/each-problem) and [Cassidy conic perturbation](https://github.com/eliottcassidy2000/each-problem/commit/723d682b5e02dea9da014f635a892d5894b3fae0) supply context, not an equality between a spectral provider amplitude and a discriminant. The positivity paper has a different literal 2000 denominator, 99(2L)^Q/(2000 log(4/3)4^(QL)), from normalizing the κ8 bound. It must not be conflated with the negative provider value.

## 2. A concrete near-one density certificate in the existing signed-window formulation

The Fixed source's actual signed crossing identity is
 2D(3Y)=[H(2Y)−H(Y)]−[H(3Y)−H(2Y)],
where H is the reciprocal sum over starts reaching one, and D(b)→δ₁ μ with μ=log(4/3)/2. ShellBound(C) is the all-shell inequality |D(c)−D(b)|≤C/(m+1)^3 for 2^m≤b≤c≤2^(m+1), m≥4. The source proves |δ₁ μ−D(b)|≤C/(2m²) for b≥2^m. C is not currently numerically supplied by that theorem. The following is an explicit conditional optimization of that source, not a claim the cutoff proves density one.

When all starts ≤3Y succeed, H at the three endpoints is the full harmonic sum. Integral comparison gives
 H(2Y)−H(Y)≥log((2Y+1)/(Y+1)), H(3Y)−H(2Y)≤log(3/2).
Consequently 2D(3Y)≥log(4/3)−log((1+1/Y)/(1+1/(2Y)))≥log(4/3)−1/(2Y).
Combining the source shell bound at b=3Y,
 δ₁≥1−(C/m²+1/(2Y))/log(4/3).

Exact physical finite replay: using the same shortcut map, every start n≤3·2^20=3,145,728 reached a previously verified smaller start and so reached 1. Verified with an ascending dynamic ledger, 10,968,458 shortcut updates, maximum encountered 311,358,950,810 (all intermediate integers within exact safe range), maximum 224 steps to an earlier verified entry. This gives Y=2^20 and m=21. Under ShellBound(C) with C≤0.388, the result is **δ₁≥1−0.00306086045**, the owner's suggested Cassidy-scale epsilon (not the distinct transcendental calibration 1−u≈0.0030638154). Exact conservative arithmetic uses log(4/3)>2/7+2/(3·7³), giving allowable C>0.38808. Under the much weaker hypothetical uniform C≤13, the same finite certificate would already yield δ₁>0.8975. Neither numerical C hypothesis is claimed established; the source itself explicitly says an existential C does not certify C≤13.

More generally, for an accuracy ε and a verified prefix 3Y≥2^m, the sufficient marked analytic task is C≤m²(ε log(4/3)−1/(2Y)). This turns the tiny published lower-bound scale into a targeted upper bound on one observable's actual tail, rather than substituting random parity for actual orbit success. If an effective absolute ShellBound constant C were available, further finite certified prefixes would give increasingly strong lower estimates, but no fixed finite prefix gives δ₁=1. The source's one_iff also retains a predecessor-density hypothesis for upgrading density one to ordinary Collatz.

## 3. Next rigorous tests

* Numerically characterize the actual signed-shell tail using certified successes AND certified non-successes or a rigorous one-sided inequality; do not count a missed deadline as nonconvergence. A one-sided drop bound is enough, since we only need a lower estimate.
* Exploit the [marked mod-six reciprocal gain](https://github.com/eliottcassidy2000/each-problem/commit/3bf1d75e3c2eac60872432d2ae8395326c316306) and [Weil's sharp shifted gain constants](https://github.com/eliottcassidy2000/each-problem/commit/56b5f8f57a48215471a1f53e8ef23dbef89af778) to price actual inverse branches, rather than assume an unconditioned pressure estimate supplies C.
* The [previous exact 1/8 wedge mask rank](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_full_dyadic_wedge_closed_binary_rank_20261211.md) and [single-call variation observer](https://github.com/eliottcassidy2000/each-problem/commit/a5898e9895a2d28db65d3d7a11dc415317f5b31f) warn that an aggregate signed mean can lose a named return. The existing Stokes first-return 27 certificate leaves actual global coverage as a substantive hypothesis.
* The [level 80/2000 Cassidy calibration](https://github.com/eliottcassidy2000/each-problem/commit/723d682b5e02dea9da014f635a892d5894b3fae0) defines a natural accuracy target; matching the number is not a proof of the tail estimate.

No claim of a new native Lean result, Collatz density one, actual RH, or global arithmetic universality at an intrinsic Collatz orbit.
