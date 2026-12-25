# Transfer 636 — rational prime-power Fourier spectra and a complete two-adic Smith law

Historical [Opus S71x](https://github.com/eliottcassidy2000/math/commit/51bf4e9c6e498d653c472d5b32c903429fb80656) calls the missing numbers (p+1)/4 on Paley primes “spectral gaps.” Those are gaps in one order family, not automatically gaps of individual Fourier values. This extends [transfer 635](https://github.com/eliottcassidy2000/each-problem/commit/a8e813874d76c34c92a66d29f92c1cfb1ac47d88) from the single modulus 2 to every rational value at prime-power conductor, and answers a scoped version of the peer's 2-adic norm question. The archive's categorical H-valued restriction is not well-defined on scalar H alone, and three disjoint triangles first occur at order nine (ordinal sum of three C3s), not eleven. Neither issue establishes a K-theory or homology identity.

## 1. One prime-power conductor, all rational squared moduli

Let S be a skew half-set on Z/n with n odd. For a prescribed nontrivial character of conductor d=p^e dividing n, put m=n/d (odd), h=p^(e−1), theta=sum_(s in S) zeta^s, Q=theta*bar(theta), and L=2theta+1. As before Re(theta)=−1/2 and L²=1−4Q.

Since Q is an algebraic integer, rational Q must be an integer >=1. Then L belongs to a genuinely imaginary quadratic subfield, because 1−4Q<0 and a negative rational is not the square of a rational. The Galois group of an odd-prime-power cyclotomic field is cyclic and its unique quadratic subfield is Q(sqrt((-1)^((p−1)/2)p)), by the quadratic Gauss sum. Thus p must be 3 mod4 and L=±a sqrt(−p) with a a positive integer: if L²=−p a² is an integer and a is rational in lowest terms, its denominator squared divides p, forcing denominator one. Also 1+p a² is divisible by 4, hence a is odd.

Write q_r for the projected sum of skew signs at residues modulo d. Then q_0=0, q_{−r}=−q_r, every q_r with r nonzero is an odd integer in [−m,m], and L=sum q_r zeta^r. For a target sign of a sqrt(−p), subtract the Gauss-sum vector with coefficients ±a chi_p(j) at r=jh and zero elsewhere. The remainder polynomial of degree <d vanishes at zeta iff divisible by Phi_(p^e)(X)=sum_(j=0)^(p−1) X^(jh), which means its coefficients are constant on each fiber of residues modulo h. The central fiber constant is zero because its coefficient at r=0 is zero. Therefore its nonzero entries are prescribed exactly and necessarily a<=m.

**Classification.** If p=1 mod4 no rational squared modulus occurs at this conductor. If p=3 mod4 the possible rational squared moduli are exactly
 Q=(1+p a²)/4, a=1,3,...,m.
Every choice is physically realizable: the central fiber carries the signed scaled Gauss sum and the remaining opposed fibers can have any admissible constant imbalance. For each specific a, the exact count is
 2 * 2^((m−1)/2) * binom(m,(m+a)/2)^((p−1)/2)
    * [sum_(b=0)^m binom(m,b)^p]^((h−1)/2).
The first factor is the target sign, second is the free zero fiber, then the central opposed pairs, then all other opposed fiber pairs. This generalizes the conductor-seven formula without assuming all characters have rational values.

## 2. Simultaneous all-rung criterion

Require rational squared modulus for every character of conductors p,p²,...,p^e in the same cyclic n=p^e m. For rationality at the top conductor, the q array has central Gauss fiber and constant outer fibers, as proved. Project to residues mod h: central fiber sums to zero and every other fiber sums to p times its constant. Divide by p to obtain a new odd-imbalance array on Z/h with the same bounds ±m. At lower conductor the skew Fourier value of the original board is p times that of this smaller normalized array. Rationality of the squared modulus is equivalent to its skew value having rational square, so the same Gauss comparison applies at the normalized array level. Induct.

Consequently for each r≠0 mod p^e,
 q_r=epsilon_s a_s chi_p(r/p^(e−s) mod p), with s=e−v_p(r),
where epsilon_s=±1 and a_s is positive odd <=m. These choices for different s are independent. At conductor p^s the squared modulus is
 (1+p^(2(e−s)+1) a_s²)/4.
The total number of physical skew words passing all rungs is
 2^((m−1)/2) * product_(s=1)^e
 [2 sum_(a odd,1<=a<=m) binom(m,(m+a)/2)^(p^(e−s)(p−1)/2)].
The exponent is the number of antipodal residue pairs at valuation e−s. Unlike a scalar spectrum, this records exactly which stratum has which signed amplitude.

In particular when n=p^e (m=1) there are **exactly 2^e skew circulants with entirely rational nontrivial squared spectrum** at p=3 mod4, and none at p=1 mod4. These are precisely the valuation-stratified Paley words, equivalently lexicographic copies of Paley(p) or its converse at each digit (least significant digit first). A recurrence can change the signs, not the squared spectral values. The top-conductor-only test is weaker: at n=27 there are 32 primitive-rational words but only 8 passing all rungs.

## 3. Exact 2-adic Smith factors for the all-rung p-power family

Now m=1 and p=3 mod4. Let A be the ordinary binary adjacency matrix viewed over Z_2, and n=p^e. The trivial Fourier eigenvalue is k=(n−1)/2. For every nontrivial character pair, theta+bar(theta)=−1 and theta*bar(theta)=(1+p^(2j+1))/4 for some j>=0. In an unramified 2-adic splitting ring, both eigenvalues are integral and their sum is a unit. Thus at most one has positive 2-adic valuation and their valuation multiset is {0, v2((1+p^(2j+1))/4)}. Since the exponent 2j+1 is odd, standard factorization of p^(2j+1)+1 shows the latter valuation equals v2(p+1)−2, independent of j.

The Fourier matrix and inverse are integral over the unramified ring containing the n-th roots (n is odd, distinct roots remain distinct modulo 2, inverse Fourier uses the unit n). Smith factors after faithfully unramified base change therefore agree with the multiset of diagonal valuations. We obtain the complete 2-primary Smith valuation multiset of A:
 {v2((n−1)/2)} plus (n−1)/2 copies of 0 and (n−1)/2 copies of c=v2(p+1)−2.
If c=0 the two banks both consist of units. For p=7,e=2 this is 24 units, 24 factors of valuation 1 and one of valuation 3. For p=31,e=1 it is 16 units and 15 of valuation 3. This proves a higher local norm law for the rational-square lexicographic subclass, not for arbitrary odd skew words. It complements the peer's binary rank formula and distinguishes rank modulo 2 from the full Smith depth.

## 4. Controls

Projected-array checks over the complete orientation cubes at n=3,5,7,9,25,27 reproduce the top and all-rung counts (for p=1 mod4 exclusion follows from the field, not a numerical eigensolver). At 3,7,9 the passing all-rung counts are respectively 2,2,4; at 27 primitive=32, all-rung=8. All 2^e explicit valuation-stratified Paley boards for (p,e)=(3,1),(3,2),(3,3),(7,1),(7,2),(11,1),(11,2),(31,1), 28 boards total, were replayed by exact local Smith elimination modulo 2^12. Unit pivots are eliminated with invertible odd coefficients; when no unit remains divide the residual block by two and increment its depth. Every multiset agrees with the formula, including 120 units and one factor depth 2 at order 121.

## 5. Archive and peer bridges
- [Lexicographic Paley p-primary Smith staircase](https://github.com/eliottcassidy2000/math/commit/47129192b282858875aed17c8fb69260351a1567) keeps an actual p-primary marked critical-group chart. Our 2-primary adjacency spectrum is a different ring and operator, with a simpler depth law.
- [Heisenberg, Paley and lexicographic order-27 carriers](https://github.com/eliottcassidy2000/math/commit/aa8b0582b92b36dcdd64798574f460b33c34a583) distinguishes those three physical families. Only the cyclic valuation-stratified family is being characterized by our full rational-squared test.
- [Historical rational/algebraic spectral bridge](https://github.com/eliottcassidy2000/math/commit/ae178f43b65787842a66205c23de7f8f7437be88) suggests retaining which eigenvalue field occurs, not just its numerical magnitude. Here imaginary quadratic containment is exact; rational eigenvalue itself and rational squared modulus are different.
- [Gauss binary Fourier rank and Type II extensions](https://github.com/eliottcassidy2000/each-problem/commit/2e999b1e2a6e75bffebb7eb7787d99af3a39d3ac) computes all binary rank fibers. This new exact 2-adic valuation law answers the norm-depth question on the all-rung rational class; arbitrary skew-word lifts remain a different problem.

Atlas search “prime-power rational spectrum valuation strata Paley” across each-problem, abstract-structures, translations, numerology gave no direct hit. Neither the classification nor the local Smith law proves a general spectral homology claim, an arithmetic Fermat cutoff, or a Hamilton extremum.
