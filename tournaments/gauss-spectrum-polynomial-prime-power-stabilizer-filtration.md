# Spectrum polynomial: exact cyclic stabilizer filtration and prime-power divisibility
Transfer Opus S81 [session receipt and coefficientwise Korselt congruence](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The archive proves P_n(x)≡F_(n,p)(x) mod p for each prime p|n. Here we retain the *entire stabilizer filtration*, yielding higher prime powers and a stronger full permutation-group divisibility rule.

Let P_n(x)=sum over labelled tournaments T of x^H(T). Fix the usual cyclic rotation ρ on n labels. For each divisor d|n put F_d(x)=sum over boards fixed by the subgroup C_d=<ρ^(n/d)> of x^H. Let E_d(x) count labelled boards whose stabilizer under C_n has exactly order d.

**Exact orbit filtration.**
```
F_d = sum_(d|e|n) E_e,
E_d = sum_(d|e|n) μ(e/d) F_e,
E_d ∈ (n/d) Z_{>=0}[x].
```
Moreover every exponent h of E_d is divisible by d. These are polynomial identities, not just unweighted orbit counts. Every rotation preserves H, its stabilizer fixes exactly the indicated boards, each orbit of given stabilizer has n/d boards, and C_d acts freely on their Hamilton paths (a permutation fixing a directed Hamilton path fixes each vertex). Möbius inversion gives the second equality. If d is even F_d=0, since a nontrivial involution swaps at least one pair and cannot preserve its unique directed arc.

For a prime power p^k||n, use the subgroup C_(p^k) alone and let F_(p^j) be its fixed polynomials. On that cyclic p-group action the exact stabilizer p^j layer equals F_(p^j)-F_(p^(j+1)) for j<k, with last layer F_(p^k). Consequently
```
F_(p^j) ≡ F_(p^(j+1)) mod p^(k-j),     0<=j<k,
P_n ≡ F_p mod p^k.
```
For h with v_p(h)=s<k, only stabilizers of order <=p^s can occur there, so coefficient [x^h]P_n is divisible by p^(k-s). Applying this at every prime dividing n yields the uniform all-prime orbital tariff
```
n/gcd(n,h) divides [x^h] P_n(x).
```

**Full symmetric group upgrade.** In fact n!/gcd(n!,h) divides this coefficient. For each isomorphism class of count h, the labelled orbit length n!/|Aut(T)| is divisible by that integer, since |Aut(T)| divides both h (free action on Hamilton paths) and n!. The number of fixed-Hamilton-spine presentations at value h is exactly h[x^h]P_n/n!, an integer. This is the coefficient-level version of the path-weighted deletion chart: one scalar summation over labelled boards loses the automorphism register, but a fixed spine restores it. The formula does not imply ordinary class multiplicity is determined by h.

**Explicit cardinalities of stabilizer layers.** At x=1 the fixed counts themselves have an exact elementary formula:
```
F_d(1) = 0                     (d even),
F_d(1) = 2^((n/d)(n-1)/2)       (d odd).
```
For odd d, write n=dm, with m free C_d vertex orbits. Within each orbit choose (d-1)/2 antipodal orientation bits, and between each pair of orbits choose d bits (the relative displacement). There are m(d-1)/2+d binom(m,2)=m(n-1)/2 independent bits. This identifies the exact number of labelled tournaments of each rotation stabilizer by Möbius inversion, and the number of rotation orbits of each size by division by n/d. It is not an ordinary tournament isomorphism census.

As a corollary, for p odd and p^j|n the number of labelled boards with H divisible by p^j is at least 2^((n/p^j)(n-1)/2), every board counted by F_(p^j)(1); the converse inclusion need not hold. The refined polynomial congruences separate these actual realizations from the much larger pool of numerical H divisibility. In particular no congruence-only argument from this filtration excludes exact 7 or 21 as counts.

A formal next task: characterize the p-adic residue of the normalized coefficient after dividing by n!/gcd(n!,h), which requires the actual automorphism-order histogram within each H fibre. The preceding divisor statement comes from orbit size alone and is not a classification of fibre multiplicities.

Archive lenses: [coefficientwise Korselt receipt](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [endpoint-weighted deletion tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_deletion_tower_path_weighted_decks_20261104.md), [Carmichael affine transfer](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/carmichael_affine_transfer_20261019). Cauchy's [conductor switch](https://github.com/eliottcassidy2000/each-problem/commit/b72ea25ae964a9872b3da4b01c7289277cf31c31) prices exact prime-power valuations in a different tournament polynomial; here the entire rotation subgroup bank supplies the precise arithmetic filtration. No claim about Carmichael's totient conjecture, Diophantine definability over Q, or Chan-Pak completeness follows.
