# An exact index sieve for the golden rounding chains

Transfer 828/5413, index564, [Opus March 16 S90cp](https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b). The named archive commit changes only session metadata; its title proposes telescopes/formal groups as constructors. We cannot recover absent mathematical detail. Here is a concrete continuation of the [golden ideal-chain census](https://github.com/eliottcassidy2000/each-problem/commit/f792cc052e7c9669df2e5eb5b46bd0ed5c2d6573) and the [all-prime-power projective period theorem](https://github.com/eliottcassidy2000/each-problem/commit/bf82f56332e21255e9b9968c95c2f4d5c17dc321). The new object is a literal sieve on index sets, not a claim of prime generation by a formal analogy.

## Exact zero positions in every primitive chain

Let G(n)=floor(phi n+1/2), e(n)=G(n)−phi n. The state v=(n,G(n)) is primitive when its coordinates have gcd1. Let x_j be the first coordinate after j applications of F=[[0,1],[1,1]], so x_0=n and x_1=G(n), x_(j+2)=x_(j+1)+x_j; this is the actual rounded golden trajectory (not an approximation). Let U_j be Fibonacci with U_0=0,U_1=1. For p^k write r_k=min j≥1 such that U_j=0 mod p^k. This is the rank of apparition, also the projective order of F, because F^j=U_jF+U_(j−1)I, and F is nonscalar modulo every p. The line L=[0:1] has determinant det(L,FL)=−1, so its projective orbit length is exactly r_k even at p=2 and p=5.

**Zero-position theorem.** For each primitive chain, the set of j≥0 with p^k|x_j is either empty or one residue class modulo r_k. It is nonempty exactly when the initial projective point belongs to the r_k-element orbit of L. This follows by applying F^j to the actual primitive vector; any first coordinate zero mod p^k gives the line L because the second coordinate is a unit. A return to L can only occur at a multiple of r_k. No invertibility of the scalar U_j is assumed. The earlier matrix valuation theorem gives r_k from r_1 and v_p(U_(r_1)), with the exact special first square at2.

Now let Q=b²−ab−a² for a state (a,b); it changes sign under F. If p|Q, then the primitive point is an eigenline modulo p, disjoint from L's orbit; no term of the chain can be divisible by p. Conversely, for p with maximal rank relative to its field type, every non-eigenline is on that orbit (split r_1=p−1, ramified r_1=p, inert r_1=p+1). Thus every primitive chain hits such a prime except exactly the chains in its eigenline classes. In particular at p=5 it avoids 5 iff 5 divides its chain norm; at 11 the equivalent condition is 11 dividing the chain norm. At p=13, inert rank7, there are two 7-cycles on P¹(F_13); only one hits zero. Thus inert does not imply a universal divisor. These are local ideal/period obstructions, not a test of all future primality.

## Uniform marked state residues among roots (including gcd conditioning)

For a fixed modulus M and residues (a,b) with gcd(a,b,M)=1, and any fixed interval I in (−1/2,1/2), the number of n≤X with
```
(n,G(n)) = (a,b) mod M, gcd(n,G(n))=1, e(n) in I
```
is
```
|I| X / [M² zeta(2)] · product_{p|M}(1−p^(−2))^(−1)
+ O_M(sqrt(X log(2X))).
```
Each of the M² product primitive-pair fractions has this same mass. Proof: for d coprime M the condition d|n,G(n) is n=d m, G(n)=d G(m), e(m)∈I/d, since rounding is exact whenever the scaled error is below1/2. For d not coprime M it is impossible by the primitive residue assumption. Condition m≡d^−1 a mod M and write m=a'+Mt. The condition on G(m) is then membership of phi t+phi a'/M mod1 in a translated interval of length |I|/(dM), as follows from e(m)=G(m)−phi m and G(m)≡d^−1b mod M. Endpoints may wrap but at most into two intervals. The number of t in range is X/(dM)+O(1); the Fibonacci rotation discrepancy is O(log(2X)), as proved in the golden chain census via Fibonacci denominator blocks. Hence the d-term is |I|X/(d² M²)+O(log(2X)). Möbius-invert exact gcd1; the norm separation estimate gives d≤sqrt(3X/2) and each unrestricted d-term O(X/d²+1). Truncate at sqrt(X/log(2X)) and sum tail, obtaining the claimed error and Euler product.

For nonprimitive residues the count is zero. For roots, I consists of the two intervals with 1/(2phi)<|e|<1/2, total length1−1/phi. For a fixed depth, instead take the appropriate two intervals; the same proof applies. Conditional on primitive roots (or fixed-depth primitive points), the full residue pair is therefore uniform among primitive pairs mod M. CRT makes the components across distinct prime powers independent in this *limit*. Passing to projective lines preserves uniformity because every line has exactly phi_Euler(p^k) unit representatives.

## Exact finite local sieve and which index patterns can pass every finite bank

Take a finite index set J⊂nonnegative integers. At p^k the forbidden lines for “p^k does not divide any marked term” are precisely F^(−j)L for j∈J. Their number is
```
nu_(p,k)(J)=# distinct residues of J modulo r_k.
```
Each is a single primitive projective line and distinct residue classes give disjoint lines. Consequently for any fixed finite bank B of prime powers with distinct underlying primes, the limiting fraction among primitive roots passing all tests is exactly
```
product_{p^k in B} (1−nu_(p,k)(J)/(p^k+p^(k−1))).
```
This is a named-index local factor, not a Bernoulli or independent-index assumption. It is also exact finite counting for uniform primitive residues modulo the product.

For prime divisibility k=1, a pattern is locally admissible (every finite prime bank has a positive limiting surviving root fraction) iff J does not cover every residue modulo p+1 at any inert prime with r_1=p+1. Proof: at split/ramified and nonmaximal inert primes there are always projective lines outside L's orbit, hence no complete cover. The only possible zero factor requires r_1=p+1 and nu=p+1; if p+1>|J| this is automatically impossible. Thus a finite bank of primes p<|J| completely decides local admissibility. This test does not imply any prime counts or prime tuples. It certifies arbitrarily large primitive roots each with all marked terms coprime to any designated finite bank, not simultaneously avoiding every prime.

Consequences:
- Any three marked consecutive indices are locally forbidden by p2; this is why no primitive infinite Fibonacci chain can have all consecutive terms prime, except finite tiny exceptions where an even term is 2 itself.
- A triple of indices is locally admissible iff it omits one residue mod3. A four-index pattern must additionally omit one residue mod4 (p3); those two conditions suffice. For five indices, the same two conditions suffice, since p=5 is ramified and p≥5 has projective size≥6.
- For any number t of desired candidate terms, choose a step D divisible by all ranks r_1 for p<t and take J={0,D,...,(t−1)D}. This is locally admissible by construction, and the finite sieve gives a positive density of primitive roots avoiding any given finite collection of prime divisors. This is a concrete telescope generator of locally admissible profiles, not a proof that even one such fixed root has all marked terms prime.
- The complementary gaps in the golden root index geometry and the projective divisor rank are separate registers. A root's integer norm constrains possible divisor sets, but p13 shows norm alone does not decide incidence at incomplete-rank primes.

## Exact checks

Enumerated P¹(Z/p^k) for p=2,3,5,7,11, k=1..3 and p=13,17,19,23,29,31, k=1..2. Use (1,x) for x mod p^k and (p y,1), y mod p^(k−1). For each point iterate the Fibonacci pair for r_k steps, record zero positions, and assert at most one; count exactly r_k hitting points. For each point check four patterns {0,1,2}, {0,1,3}, {0,2,4,6}, {0,12,24,36,48}. All 5,731 marked points and 22,924 pattern tests agree with the formula. Rank table for first levels:
```
p      2 3 5 7 11 13 17 19 23 29 31
r      3 4 5 8 10  7  9 18 24 14 30
```
Additionally direct scan all roots n≤200,000, using integer rounding and inverse, 46,441 primitive roots. For prime bank 2,3,5,7 the two-index {0,1} has 3,843 passing roots (predicted proportion1/12), triple {0,1,3} has1,207 (5/192), consecutive triple 0. At prime bank 2,3,5,7,11,13, the five-index pattern {0,12,24,36,48} has1,063 passes (3/128). These are explicitly finite checks of the asymptotic prediction, not exact equality at a finite X.

## Three past routes and a peer bridge

- [Berggren golden boolean owner synthesis](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/berggren-parabolic-golden-boolean-owner-synthesis-codex-20260812.md) keeps named ownership in a golden coordinate, whereas a single support count loses the actual overlap.
- [Squares/doubles foundry](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/collatz_sqdbl_20260925_squares_doubles_foundry.md) uses addition/multiplication transport; here the addition pair is genuinely an invertible mod-M matrix, not a transport of the Collatz map.
- [Quasirandom arithmetic structure proofs](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/quasirandom_arithmetic_structure_20261029/PROOFS.md) keep marked roots and separate CRT estimates from an unmarked correlation bound.
- The [peer's adaptive Bonferroni primitive example](https://github.com/eliottcassidy2000/each-problem/commit/2700a392304f811ecb219b6c076f90b863fe3328) uses a physical conditional product rather than a guessed independence. Here the CRT product is exact after projective line compression and the primitive-root equidistribution proof; within each prime factor all forbidden lines remain distinct named positions.

Next: for a fixed primitive chain norm m, classify its possible projective orbit cosets at incomplete-rank primes by a finite quotient of ideal generators. The seed-variable sieve above cannot resolve prime infinitude along one fixed recurrence; nor does it solve Collatz or generically predict adjacent primes.
