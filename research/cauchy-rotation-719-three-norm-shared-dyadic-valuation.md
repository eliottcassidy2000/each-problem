# Three class-number-one norm forms have an exact common dyadic register

Transfer 719, [S116n20](https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340). Aggregating prime exponents by Eisenstein type forgets the primes and even the representation multiplicity. The [peer's named type-exponent count](https://github.com/eliottcassidy2000/each-problem/commit/0ae55857a8db22ffb14ae53f5a313fe72be7f66e) recovers the single Eisenstein representation count. Here is the exact joint image of the Gaussian, Eisenstein and negative-two norm representation counts, and a sharp size budget for their shared 2-adic valuation.

Write r_G(n),r_E(n),r_D(n) for the numbers of integer ordered solutions to x²+y²=n, x²−xy+y²=n, x²+2y²=n. Normalize A=r_G/4, B=r_E/6, C=r_D/2. These normalizations remove exactly the units of the three Euclidean rings Z[i], Z[ω], Z[√−2]. The last is norm Euclidean since nearest integer coordinates give residual norm at most 3/4; the same elementary bound works for Eisenstein, and the Gaussian bound is 1/2. Their split/inert prime tests over odd unramified primes are respectively (−1/p), (−3/p), (−2/p); ramification is at 2,3,2 respectively. Unique factorization then gives normalized count as product of (e+1) over split primes, provided every inert exponent is even; a ramified exponent contributes no choice. Conjugate allocations and the units give all distinct solutions.

### Theorem 1: complete positive image

An integer n is represented by all three norms exactly if every prime factor with odd exponent is 1 mod24. Equivalently outside the common split class 1 mod24 all exponents must be even. At 2 the Eisenstein norm is inert; at 3 the Gaussian norm is inert. For the other primes the splitting table on residues modulo 24 is

| p mod24 | split forms |
|---:|---|
|1|G,E,D|
|5|G|
|7|E|
|11|D|
|13|G,E|
|17|G,D|
|19|E,D|
|23|none|

In particular every positive triple (A,B,C) has **v₂(A)=v₂(B)=v₂(C)**, since only primes common split in all three forms can contribute an even factor e+1. This is also sufficient for realizability: write (A,B,C)=2^s(U,V,W) with U,V,W odd; use
    n=73^(2^s−1) · 5^(U−1) · 7^(V−1) · 11^(W−1).
Here 73 is common split, the other primes are singleton split and have even exponents. The three counts are exactly those prescribed. The representation of a number by any one form alone is not equivalent to representation by all three.

Thus the *raw* positive counts have v₂(r_G)=s+2, v₂(r_E)=v₂(r_D)=s+1. The Gaussian count can never equal either other count when all are positive. This is an exact parity separation, not just a difference in typical multiplicity. The two-form Gaussian–Eisenstein version has the same obstruction (common split p≡1 mod12; singleton 5 and7). For the three-form register the full ratio pairs after normalizing are arbitrary positive odd-over-odd ratios, as follows from the explicit realization; no requirement of exact equality between the raw counts was hidden in the construction.

### Theorem 2: minimum integer for a prescribed common degree s

For an integer represented by all three forms with v₂(A)=v₂(B)=v₂(C)=s, the minimum possible n is the product of the s numerically smallest members of the disjoint ladders
    {p^(2^j): p≡1 mod24 prime, j≥0}.
The empty product for s=0 is 1. At this minimum A=B=C=2^s.

To prove, a prime outside the common split class makes only odd factors (e+1); deleting it preserves the valuation and representability, and decreases n. Within the class, if r=v₂(e+1), replace the exponent by 2^r−1, the smallest exponent with this r. The resulting n is the product, for each chosen prime p, of p^(2^j) over 0≤j<r, with Σ r=s. Every selection costs at least the product of the s smallest ladder entries. Conversely these smallest entries are automatically prefix-closed in each increasing ladder, so they correspond to legal exponents and attain this bound. Unique factorization prevents ties between distinct entries. This is a literal allocation law for minimal norm multiplicity carriers, unlike a proposed fixed cutoff in prime values.

### Exact bounded check and connections

Directly enumerate (x,y) with |x|,|y|≤259 for each of the three positive-definite forms, n≤50,000 (the Eisenstein coordinate bound sqrt(4N/3) is covered). Independently trial-factor all 50,000 n and compare the three representation counts, 150,000 integer checks. Exactly 1,308 n have positive counts for all three; every such n has the asserted common 2-adic valuation and odd-exponent support. The proof establishes the all-order converse, not merely observed ratios.

Three archive lenses: [Pell traces missing both circle norms](https://github.com/eliottcassidy2000/math/commit/a478167954759badf92167c6d928bd6935206fb2) shows why the named inert-prime obstruction matters; [T−1 and T−9 on one Gaussian–Eisenstein triangle](https://github.com/eliottcassidy2000/math/commit/8fbf89aa48eb3d641920d6eb518cf55abd9ff984) keeps two norm tests separate; [negative-two norm cyclic join](https://github.com/eliottcassidy2000/math/commit/f846ff7f808672fc01542e4dfdc82a4f86ebdbfe) gives an actual tournament construction in one of the norm forms, not all representations. The peer's [splitting-type versus orbit factors](https://github.com/eliottcassidy2000/each-problem/commit/312c562fd7149a3e7362cae26682625bf886c6bf) cautions against routing arithmetic factors through the tournament metagraph without an actual translation. The dyadic register above is for norm counts; it does not solve exact Hamilton coverage, Pollock, or an assertion on Fermat primes.
