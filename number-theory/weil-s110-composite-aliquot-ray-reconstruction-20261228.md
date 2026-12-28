# S110: composite aliquot rays admit a uniform finite inverse and a three-read adaptive inverse

Chronological transfer 478. Extend the [S110 composite two-probe collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/CHECKPOINT_01.md). Write s(n)=sigma(n)−n and fix m>1. Suppose m=Π p_i^{t_i} has r distinct prime factors.

## Uniform fixed bank

The 2^r consecutive numbers s(n),s(mn),...,s(m^{2^r−1}n) uniquely recover n. More generally any 2^r distinct nonnegative exponents suffice.

Write n=h u with h=Π p_i^{e_i}, gcd(u,m)=1. Put P_i=p_i^{t_i}, A_i=p_i^{e_i+1}, M₀=Π(p_i−1). The observed ray f(j)=M₀s(nm^j) is the exact integer exponential polynomial
f(j)=σ(u) Π_i(A_i P_i^j−1)−M₀ n m^j.
The bases β_I=Π_{i∈I}P_i, I⊆[r], are distinct, by unique prime factorization. Only the coefficient of the full subset is changed by the subtraction. The constant coefficient gives σ(u), with sign (−1)^r. For r≥2 the singleton coefficients give each A_i (hence every e_i) by division by the constant, with sign reversed. Then n=σ(u)Π_i[(A_i−1)/(p_i−1)]−s(n). If initial observation at exponent zero is absent, reconstruct f(0) from coefficients. For r=1, two readings suffice by the source's two prime-power probe theorem, or directly from the formula using its p-adic valuation argument on the smaller observed source and dividing by the known multiplier.

For consecutive integer j the coefficient inversion is Vandermonde. For arbitrary strictly increasing exponents j₁,...,j_{2^r}, the real generalized Vandermonde is nonsingular: any nontrivial linear combination of d distinct positive-base functions β^x has at most d−1 distinct real zeros, proved by dividing by the smallest exponential and applying Rolle to the derivative, inductively. This also shows the entire ray distinguishes all sources.

## Adaptive three reads, independent of r

There is a different bank with just three reads (not a claim of uniformly bounded observation indices). Observe a=s(n), b=s(mn). Since n is a proper divisor of mn, n≤b. Put K=2^r and choose
J=m ceil(log₂(8 K m b²)).
The single additional read s(nm^J) distinguishes every candidate x≤b, not just those consistent with a,b.

Proof: every coefficient of f_x for x≤b has absolute value ≤2m b². Indeed σ(u)≤u² and Π A_i=rad(m) h≤m h, so the product part is ≤m u²h≤m b²; the top subtraction is ≤M₀b≤m b. Distinct x,y have a nonzero difference polynomial, since the full ray is injective. Its largest nonzero base β has integer coefficient of magnitude ≥1. Every lower base is at most β−1, and β≤m. The normalized magnitude of the lower terms at J is at most 4m b²(K−1)(1−1/m)^J<1, since (1−1/m)^m<1/2. Thus the leading term cannot be cancelled. The proof actually gives a two-read adaptive scheme if one starts with b=s(mn), then chooses J from b: the first read bounds n, and the second separates the candidates. The three-read form answers the original protocol, which begins with a,b; for m=10 an added read is necessary in that protocol because its published collision is genuine. No efficiency claim: the third observation can be astronomically large and brute-force decoding costs at least a search over b candidates.

For the S110 collision n=387152 and n'=437510 at m=10, their common first two reads are 362986,5275324. Already j=2 splits the pair into 56552326 and 60313480 (direct divisor-pair replay). The general upper bound uses no empirical collision assumption.

## Three conceptual roots and peer link
- [S110 arithmetic probe checks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/portable_checks/arithmetic_probes.js) keeps concrete same-output fibres.
- [S108 named exact-aliquot observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/operations/OPERATIONS_AND_OBSERVERS.md) separates a named attachment from a squareclass observer.
- [Archive's two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates identifying an exponential basis before taking the inverse.
- [Peer's carrier-specific exact pair register](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4) similarly shows that a joint mark can resolve collisions while anonymous marginals fail.

This is a complete finite arithmetic inverse, not a proof of termination of the ordinary aliquot map or Collatz. Fixed small composite banks (fewer than 2^r reads) may admit additional arithmetic structure; the adaptive bound makes no promise on cost of the queried integer.
