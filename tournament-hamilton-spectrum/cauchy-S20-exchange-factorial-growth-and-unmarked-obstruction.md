# S20 exchange growth is factorial, not a constant-coupling renormalization

Transfer 1467, [Opus S20](https://github.com/eliottcassidy2000/math/commit/12b9026f703129039dfb516d1ddf5ca77d734d4d). The archive fitted a≈0.16 to ΔH ≈ a·C·H+b·C+c·H+d for small orders, C the number of new directed triples, and extrapolated mean exchange ratio ≈2.5. We fix the sampling convention first: a labeled uniform m-vertex parent and independent fair apex orientations (child size n=m+1). We also treat uniform parent isomorphism classes with physical apex orientations, which is the natural alternative. No universal predictor conclusion is assumed.

## Exact mean obstruction

Write h_m=m!/2^(m−1), since every named permutation is a directed Hamilton path with probability 2^(−m+1). For every parent, E[C | T]=binom(m,2)/4=m(m−1)/8=μ. Therefore

E[C H]=μ h_m,
E[ΔH]=[(m−1)/2]h_m,
J(n):=E[ΔH]/E[C]=(n−2)!/2^(n−4).

This is the same constant as [the exact labeled population slope](https://github.com/eliottcassidy2000/each-problem/commit/fe668180445b3b7f414b4255b2526ccdd2f05f5a). Here it yields the *all-order macro growth*: J(n+1)/J(n)=(n−1)/2, unbounded. There is no asymptotic 2.5 growth ratio.

Moreover any mean-calibrated interaction predictor with coefficients a_m,b_m,c_m,d_m obeys the **exact** constraint

a_m μ+c_m+(b_m μ+d_m)/h_m=(m−1)/2.

If b_m,c_m,d_m are bounded then a_m=4/m+O(m⁻²). With four fixed constants the identity cannot even have relative error o(1) for the mean increment: for nonzero a the predicted increment/true increment diverges in magnitude, and for a=0 it tends to 0. This does not refute the archived small-order fit or tell us how large the actual least-square c_m becomes; it refutes the interpretation of that fit as a universal fixed four-parameter law.

For a regular *fixed* parent, the signed apex representation makes the next conditional slope especially transparent. Let σ_i=1 when apex→i, and s_i=outdeg(i)−indeg(i). Then 4(C−μ)=∑s_i σ_i−∑_{i<j}σ_iσ_j. The first sum vanishes for regularity, so Var C=M/16 for M=binom(m,2). Write K for the number of ordered pairs of nonempty directed paths partitioning the parent vertices. Every new Hamilton path either starts/ends at the apex or joins such a pair across it. For each interior pair with last u and first v, conditional E[(C−μ)1[σ_u=−1,σ_v=1]]=1/16; endpoint insertions contribute zero. Hence Cov(ΔH,C)=K/16 and slope K/M. It is the actual two-path-cover register, not a dimensionless c3 interaction or even the parent Hamilton count, that is being measured. This is a conditional specialization of the [named endpoint covariance](https://github.com/eliottcassidy2000/each-problem/commit/5a5ecd132079258d5d93eee1d34cb6738e92fe76).

## Transfer to uniform unmarked classes

For a uniform labeled tournament, let U=|Aut T|. Uniform isomorphism-class expectation of any invariant f equals E[Uf]/E[U], by orbit–stabilizer. We show E[U−1]=O(m³2^(−2m)) without assuming that rare symmetric boards have typical path counts.

A nonidentity automorphism has odd cycles only: an even cycle's half-power exchanges a pair, contradicting the orientation. If its moved support is s, every unordered edge involving this support is moved, and its edge orbits have length at least 3. Thus the probability that a fixed candidate permutation is an automorphism is at most 2^(−s(2m−s−1)/3). For s=3 this is exactly 2^(−2m+4). There are at most m^s candidate permutations of support s; s=4 is impossible. For 5≤s≤m/2 the exponent is at least s(3m/2−1)/3, giving a geometric tail O(m⁵2^(−5m/2+O(1))). For s>m/2 the exponent is Ω(m²), beating even m! candidates. This proves the estimate on the full automorphism excess, not only the probability of a nontrivial stabilizer.

As 0≤H≤m!, the class mean h'_m=h_m(1+O(m³2^(−m))). For independently fair apex orientations sampled above a uniform parent class, the child mean similarly equals h_{m+1}(1+O(m³2^(−m))): the reweighting uses U(parent) and the trivial bound (m+1)!. These are two distinct induced child measures; the latter does not assert that the child class is uniform. In either comparison (uniform class means at successive orders or actual physical extension of a uniform parent class), the mean increment is [(m−1)/2]h'_m(1+O(m³2^(−m))), since the leading child mean is (m+1)/2 times the parent mean. Also E[C | T]=μ for *every* parent class, so the formula for E[CH] remains exact. The mean-calibration restriction yields a_m=4/m+O(m⁻²) when the other three coefficients stay bounded, and J(n+1)/J(n)∼(n−1)/2 under this convention too.

This explicitly corrects the apparent exponential exchange law even after unmarked orbit reweighting. It does not imply that a small set of scalar invariants predicts individual Hamilton counts, and does not prove Chan–Pak.

## Three archive lenses

- [Dehn/scissors side channel and reciprocal-square packets](https://github.com/eliottcassidy2000/math/commit/0dd0b1773dbd403201c02fdb6ae03726ab69b1a8): an aggregate mean is not the marked invariant; the conditional K register is the missing side channel.
- [Order-three additive energy and nonperturbative variance cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/opus/inbox/MSG-1348-from-kind-pasteur-2026-07-08-kps-s85-derived-e3--order-3.md): small calibrated constants are not automatically uniform bounds.
- [Primegame's union-of-registers versus actual fibers](https://github.com/eliottcassidy2000/math/commit/6683553ba8d5b291dbaedc700134b2ff784106fb): class sampling and physical extension are deliberately distinguished; their agreement in the leading mean is proved by orbit weights.

Atlas: [local updates versus global reads](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) and [marked-lattice hidden directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). They select the marked endpoint formula and exact orbit reweighting over extrapolating a regression.
