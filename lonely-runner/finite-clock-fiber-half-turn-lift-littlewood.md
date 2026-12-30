# Any finite rational clock ledger has primitive lifts arbitrarily close to the half-turn maximum (S574)

Source [S574/HYP-2090](https://github.com/eliottcassidy2000/math/commit/70e7729f4082c794a282d2169e4a73c8bcee1c48) models the full D/U/N incidence hypergraph and its private pivots. It notes that continuum geometry is discarded. Here is a quantitative all-fibers theorem measuring exactly how much can be discarded.

Let V=(v_1,...,v_k) be any labelled tuple of distinct positive integers with gcd 1. Fix *any finite collection of rational clock times*, or more generally a modulus L_0 such that the given finite observation depends only on v_i mod L_0. It may include every original S574 private D/U/N obligation, all counts and labelled incidence, any finite mark at rational times, and arbitrary functions thereof. Put L=lcm(L_0,v_1). For every 0<epsilon<1/2, there is a primitive tuple of distinct positive speeds W=(w_1,...,w_k) with w_i≡v_i mod L, w_1=v_1, and

    M(W)>1/2−epsilon.

Thus the supremum of actual maximin in *every* primitive finite-clock incidence fiber equals 1/2, even after one speed is held fixed.

Proof (nested phase approximation). Start w_1=v_1 and t_1=1/(2w_1). Let R=1+1/(2epsilon)>2. Recursively take w_j the least positive integer ≥R w_{j−1} congruent to v_j mod L. It is strictly larger than w_{j−1}, with w_j<R w_{j−1}+L. Choose t_j to be a closest half-integer antipode of w_j to t_{j−1}, so |t_j−t_{j−1}|≤1/(2w_j) on the real line and ||w_j t_j||=1/2. For each i<k, the function distance to an integer is 1-Lipschitz, hence

    ||w_i t_k|| ≥ 1/2−sum_{j=i+1}^k w_i/(2w_j)
               ≥ 1/2−(1/2)sum_{h=1}^{k−i}R^{−h}
               > 1/2−epsilon.

The last speed is exactly at half. Reduce t_k modulo1 without changing any phases. Congruences preserve every specified time phase exactly. Primitivity follows because gcd(w_1,...,w_k)=gcd(v_1,w_2,...,w_k)=gcd(v_1,...,v_k)=1, as L is a multiple of v_1. Finally

    w_k < R^{k−1}v_1 + L (R^{k−1}−1)/(R−1)

for k≥2, by the recursive upper bound. This is an explicit rational-lift construction, not a generic density argument. For k=1 the conclusion is immediate with w_1=v_1=1.

**Single-port version.** If all speeds but one are retained as S and the final speed b varies within a prescribed residue class, then

    M(S)−max(S)/(2b) ≤ M(S∪{b}) ≤ M(S).

Choose the nearest b-antipode to an S-optimal point and apply Lipschitz continuity as above; upper bound is monotonic under adding a constraint. Therefore any residue-preserving lift along one port tends to the exact deleted-port maximum. With b sufficiently large, a full-cover ledger cell can cross the archive's second edge whenever that deleted-port maximum exceeds it. Neither a private pivot nor its entire finite incidence profile detects this change.

Example: for AP 1,...,n−1, the ledger modulus lcm(1,...,n,2n−1) preserves every archived D/U/N obligation and owner, yet the lifted tuples above approach M=1/2 instead of original 1/n. More generally any fixed finite bank of rational samples has exactly the same blindness, even retaining actual phase values rather than only good/bad bits. A height cap or a speed-dependent adaptive continuous certificate is indispensable if one wishes to infer a nontrivial upper bound from the observations. This does not preclude the ledger's use for lower bounds or necessary conditions; it shows that finite fixed rational information alone cannot classify the continuous maximin strata.

Connections: [three-clock ledger compression](https://github.com/eliottcassidy2000/proven-conjectures/commit/e56c351d001c4ed1d6fbd993f811b282a7e77016), [AP wall and weighted time marks](https://github.com/eliottcassidy2000/proven-conjectures/commit/830708767d726a7612e72e697c3788d36dfb12b9), [physical Collatz owner receipt](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d2ec34f3a39c991697f23ed855b128de50d53d4). The finite register is preserved literally while the true continuous observable escapes on increasing geometric heights; analogous to the repo's broader resource-bound warning about discarded scale. This is a sharp supremum for each finite observation fiber, not an unrestricted Lonely Runner proof.

Independent Fermat audit: all exact geometric inequalities and primitive preservation pass. 168 labelled primitive tuples (k=2..7, ε=1/7,1/10,1/31,1/100) and 2,268 rational phase checks passed using BigInt. Example V=(2,1,11,13,15), L0=lcm(5,9,14), ε=.1 gives W=(2,631,3791,23323,140505), witness 70165/281010. For a single-port lift to preserve primitivity as well, include gcd(S) in the congruence modulus (automatic if a fixed v1 remains and L contains v1). Fixed finite observations only; adaptive time denominators remain outside the statement.
