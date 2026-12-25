# Sharp fixed-mean envelope for the Plasma profile distance

2026-12-25. The pinned [endpoints chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L1401-L1438) bounds the mean-normalized profile's L¹ distance to the jump kernel by the mean-mark defect, uniformly in clock. We sharpen the bounds and identify exactly which mark laws can attain them. Atomic test laws below are synthetic, not genuine first-visit laws.

Fix P>0, Q=2^P, and 1/Q<m<1. Let μ be a probability on [m,1], with mean e in [m,1]. Put f(z)=P ln(2)·2^[z]_P/(Q−1), Ω(z)=E f(z+log₂ U) for U∼μ, and D=(2P)⁻¹∫|Ω−f|. The formula for f uses the residue [z]_P in [0,P). Then
```
(1−e)(Q−1/m)/(Q−1) ≤ D ≤ (1−e)(Q−1/e)/(Q−1).
```
The lower bound is attained by the endpoint mixture with mass (1−e)/(1−m) at m. The upper bound is attained only by the point mass at e. In fact
```
(1−e)(Q−1/e)/(Q−1) − D ≥ Var(U)/(Q−1).
```

**One crossing and the lower bound.** For 0≤z<P the unwrap gives Ω(z)/f(z)=e+(Q−1)E[U 1_{U<2^(−z)}], apart from immaterial boundary values. The weighted tail on the right is nonincreasing in z, so the negative part of Ω−f starts at a single threshold, with a possible zero interval before it. In particular on [-log₂ m,P) we have Ω=e f. Both profiles have equal mean, so D is the integral of the negative part divided by P. Integrating on that final interval gives the lower bound. If e<1, equality holds precisely when μ({m})≥(1−e)/(m(Q−1)): the whole final weighted tail just before −log₂ m tends to m μ({m}), and it is monotone. This includes the displayed binary mixture since Qm>1. For a nontrivial atomless law the lower bound is strict.

**Upper bound and stability.** The mean-normalized distance for a single mark u is g(u)=(1−u)(Q−1/u)/(Q−1): integrate its negative part on [−log₂ u,P). The triangle inequality gives D≤E g(U). Here g''(u)=−2/((Q−1)u³)≤−2/(Q−1), so Jensen applied to g(u)+u²/(Q−1) proves the variance refinement. This proves uniqueness for the upper extremizer and makes the deficit an explicit concentration test. Every intermediate value is attainable among general probabilities: interpolate between the two attaining laws at fixed mean and use continuity in the mixture parameter. Both endpoints are limits of atomless law values if m<e<1: replace atoms by narrow intervals inside [m,1], adjust weights to preserve the mean, and use L¹ continuity of translations of f. This does not show that actual Collatz targets approximate the extremizers.

The source's support cutoff and phase profile already give e from a single late sample. What a whole-distance measurement adds is this variance bound, or the weighted quantile locating the sign change. In contrast, [Heraclitus's third-phase bank](https://github.com/eliottcassidy2000/each-problem/commit/e19bca0e271da939b70a27d629faf9cdaa2c5489) keeps named joint shifts and can recover a law, not just constrain an extremizing family.

Three archive parallels: [half-mass Legendre fence](https://github.com/eliottcassidy2000/math/commit/1d0fece4d6f4ccd2cc00d302745e52c774ccf728) gains by pricing where mass can sit; here a variance charge detects its spread. [Unequal Andrica boxes](https://github.com/eliottcassidy2000/math/commit/45eccac60a5787a9bcf6e043e8518466380c5e45) distinguish physical positive mixtures from the tariff of observing them; the two endpoint laws here have the same mean and different tariffs. [Finite Riesz resummation](https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394) turns an apparently complicated sign sum into a bounded scalar criterion; the unwrapped weighted tail here likewise determines the sign on an entire period.
