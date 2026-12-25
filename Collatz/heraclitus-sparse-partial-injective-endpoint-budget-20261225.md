# Sparse values: sharp logarithmic total reciprocal budget with many open endpoints

Read [sparse_values.tex L1–620](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex#L1-L620). Actual source gives a sharp signed remainder estimate, entropy bound for one exceptional endpoint, parity-walk reciprocal estimate, coefficient stopping-time equivalence for escape, simultaneous periodic/escaping injective union, computed product estimates and signed cycle-gap rounding. L619 onward begins the below-entropy pair-moment route. This extension handles arbitrary numbers of endpoints, not only closed injective histories.

Let S'⊂S⊂positive integers, T:S'→S injective, and |S−S'|≤B, B≥1. (If no endpoints take B=1 harmlessly.) Put h=H₂(log₃2)=1−η≈.9499555272. There are absolute constants C such that for X≥B,
  |S∩[1,X]| ≤ C B^η X^h / sqrt(1+ln(X/B)),
  Σ_{x∈S,x≥X} 1/x ≤ C (B/X)^η / sqrt(1+ln(X/B)).
In particular, as B→∞, the **maximum total reciprocal mass** over all such partial-injective sets is ln B+O(1). The leading coefficient is optimal, since S={1,...,B}, S' empty has harmonic mass ln B+O(1). No assertion that this extremal set consists of one orbit.

Proof. Fix X≥4B and t=floor(log₂(X/B))≥2. Injectivity on S' means at most Bt starts hit an endpoint in the first t departures. The others have mutually distinct images in S after t steps. Use each parity word on starts x in [1,X] at most ceil(X/2^t) times (parity bijection). Write x=y+2^t q with 1≤y≤2^t and q≥0. Everett's affine identity and the source signed remainder bound give exactly
    T^t x = T^t y+3^{J_t(y)}q ≤3^{J_t(y)}(q+1).
Since 2^t≤X, q+1≤X/2^t+1≤2X/2^t. A departure word with 3^J≤2^{t−2} therefore has image ≤X/2. There are E_t=O(2^{ht}/√t) heavy words with 3^J>2^{t−2}: the ratio of successive binomial coefficients in the upper tail is bounded away from one for large t, and Stirling at J=λt+O(1), λ=log₃2, gives the prefactor. The finite small t cases are absorbed in C. Thus, writing A(X)=|S∩[1,X]|,
    A(X)≤A(X/2)+Bt+ceil(X/2^t) E_t
        ≤A(X/2)+C B^η X^h / sqrt(1+ln(X/B)).
Here Bt has the asserted upper bound because u^h/(1+ln u)^(3/2) has a positive infimum for u≥4. Iterate down to X<4B, where A(X)≤4B. The resulting geometric sum of u^h/sqrt(1+ln u) is at most a constant times its last term: split at half the logarithmic range, using denominator comparability on the upper half and exponential smallness of the lower half. This proves the count, including B≤X<4B by enlarging the constant.

Integrate the count over u≥X with weight u^(-2). Since ln(u/B) is increasing, the denominator can be bounded below by its value at X; ∫_X^∞ u^(−1−η)du=X^(-η)/η. Nonnegative sum-integral exchange gives the tail estimate. For the full mass, take X=B; the contribution of values below B is ≤H_B and the tail is O(1). All constants are effective and independent of B and the actual endpoint locations. For fixed B this also supplies the binomial-tail sqrt-log prefactor.

A distinct useful bound at fixed X follows by using t=floor(log₂X) instead and iterating with one dyadic shrink:
     A(X) ≪ X^h/sqrt(1+ln X)+B(1+ln X)^2.
Take the smaller of these two estimates. They cover different regimes: the first gives uniform harmonic cost for a large bank of physically injective segments, the second retains better absolute density when B is small.

The source's one-endpoint and closed-set exact reciprocal constants (<4 and <2/3 under their hypotheses) are stronger for their specific cases; the logarithmic result is a many-endpoint extension. It complements Hadamard's physical duration/entrance rectangle and Euclid's capacity matching: even if U candidate histories are not closed under T but have B genuinely distinct open outlets, disjointness gives a joint tail bound with B rather than paying a separate reciprocal constant for every collision pair. It also complements Lagrange's injective-history charge estimates, which required a fully invariant carrier. A fixed terminal repeated by multiple histories is not an injective bank; no freshness or descent inference follows.
