# Erdős–Straus near-quarter offsets: exact first denominator and an increasing sieve dimension

Transfer 830/5413, index566, [Opus March 16 S90cr](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653). The archived own output reports FAIL on every tested Gaussian-split formula, then erroneously repeats it as true. In fact the displayed (p+1)/4 is integral for p≡3 mod4 (Gaussian-inert), not p≡1, and the displayed sum still is not 4/p. Correct identity for p=4a−1 is 4/p=1/a+1/(pa), after which split the last unit fraction as 1/(pa+1)+1/(pa(pa+1)). The three-solution early stop in the code is not a solution census. The Chebotarev 50/50 splitting theorem is true for a quadratic field, but no half-density difficulty result follows. [Elsholtz–Tao's paper](https://arxiv.org/abs/1107.1010), in particular section 6, already uses the two near-quarter offsets to obtain many typical-prime solutions; the fixed-offset arithmetic identity and density-one behavior are not claims of priority.

We retain the literal *first denominator offset* and price the joint failure of an entire bank. This is more constrained than the known density bounds for all Erdős–Straus counterexamples.

## 1. Exact count in the first possible row

For odd prime p and positive integer a, put t=4a−p,N=pa. Fixing the smallest denominator a in 4/p=1/a+1/b+1/c, a≤b≤c, leaves t/N=1/b+1/c. Necessarily a≥ceil(p/4). Suppose t is a fixed positive odd integer, p>t, p≡−t mod4, a=(p+t)/4. Then a<p, gcd(t,N)=1 (any common factor would divide p and a or p and t). The equation factors as
```
(tb−N)(tc−N)=N².
```
Thus all ordered-with-b≤c pairs are obtained by
```
d | N², 1≤d≤N, d ≡ −N mod t,
b=(N+d)/t, c=(N+N²/d)/t.
```
The congruence also makes c integral by invertibility mod t. Since b≥N/t>a when p>t, the smallest-denominator condition introduces no further cut. For t>1 odd the central divisor d=N cannot satisfy the congruence, and complementary divisor inversion preserves the residue. The count is exactly half the number of divisors of N² in the residue −N. Equivalently by ordinary multiplicative characters mod t it is
```
(1/(2 phi(t))) sum_{chi mod t} conjugate(chi(−N)) product_{q^e||N} sum_{j=0}^{2e} chi(q)^j.
```
This gives the full first-row multiplicity, not merely existence.

The first possible a means t=1 for p≡3 mod4, and t=3 for p≡1 mod4. For t=1 count is (tau(N²)+1)/2, always positive. For t=3 (p>3), N≡1 mod3, since a≡p mod3. Writing N_+ for the part of N supported on primes 1 mod3, the exact count is
```
[tau(N²) − tau(N_+²)]/4.
```
The nontrivial character mod3 has divisor sum1 on each prime of class2 mod3 (alternating sum across 2e+1 terms), so the formula counts precisely the split of divisor residues into + and −, and divides by two for d↔N²/d. It is nonzero iff N has a prime divisor 2 mod3. In particular every p≡5 mod12 attains its minimal first denominator; for p≡1 mod12 it does so iff a=(p+3)/4 has such a factor. The first failure is p=73, a=19 (but p73 itself has other ES decompositions). All t=1 primes attain the minimum. The 2 exceptional prime is trivial separately. This completely replaces the archived 50/50 claim for the first row.

## 2. Joint failure dimension for any fixed offset bank

A small factor witness for any t>1: if a has a prime divisor q≡−1 mod t, choose d=N/q. Then d≡−N mod t and the pair formula gives a solution in that row. For a given t, among prime inputs this sufficient witness already has relative density one by AP equidistribution of p and reciprocal divergence of q in q≡−1 mod t. More useful is the simultaneous failure estimate.

**Theorem.** Fix a nonempty finite set of distinct positive odd t's larger than1, all congruent to the same s mod4; let P_T(X) count primes p≤X, p≡−s mod4, for which *none* of these first-denominator offsets produces an ES representation. Then
```
P_T(X) <<_T X/(log X)^(1 + sum_{t in T} 1/phi(t)).
```
The exponent is a provable upper-bound sieve dimension, not asserted sharp. In particular for every A>0 there is a fixed B(A) such that all but O_A(X/(log X)^A) primes up to X admit a decomposition with smallest denominator a≤(p+B(A))/4. The constant and B depend on A, not X. This is not the claim that one finite B works for every prime.

**Proof.** Discard p≤max T (finite). If all rows fail, p is not congruent to −t mod q for any q≡−1 mod t with q odd (otherwise q divides (p+t)/4, supplying the witness). Use a fixed large threshold q>max T+2 to ensure the residues −t are distinct and nonzero. On the progression p≡−s mod4, local forbidden residues of p mod q are 0 (primality, for p>q) together with all −t satisfying q≡−1 mod t. Their number
```
omega(q)=1+sum_{t in T} 1_(q ≡ −1 mod t)
```
is additive exactly because the named offsets are distinct modulo q. Sieve on the integer candidates p in the progression, excluding all such residues for q≤z; ignore finitely many small q. CRT gives the standard squarefree-modulus density omega(d)/d with remainder O(omega(d)). By [Williams' Mertens theorem for arithmetic progressions](https://people.math.carleton.ca/~williams/papers/pdf/057.pdf), the local product through z is asymptotic to a positive T-dependent constant times (log z)^−kappa, kappa=1+sum 1/phi(t), and has the usual bounded sieve-dimension product ratio from w to z. The O(q^−2) difference between logarithms of the local factors is summable. Apply the upper-bound fundamental lemma (e.g. [Tao's sieve notes, Corollary 19](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/)) with D=X^(1/2), z=D^(1/u) for a fixed sufficiently large u depending on T. The remainder sum through D is O_T(D·log(D)^{|T|}), since omega(d)≤(|T|+1)^number_of_prime_factors(d)≤tau_(|T|+1)(d) for squarefree d. The primality exceptional candidates p≤z contribute at most O(z). This proves the stated estimate. Take T={3,7,11,...} up to B, treating the p≡3 mod4 half by t=1. Because 1/phi(t)≥1/t, the dimension tends to infinity with B. For A choose the finite bank with dimension≥A. All remaining candidates are merely failures to have a short-offset solution. The argument requires no distribution of actual composite-factor multiplicities beyond AP prime sieve dimensions.

For single t=3 this gives O(X/(log X)^(3/2)) first-row failures (the classification in §1 is exact; the upper bound need not be sharp). It follows that in both mod4 classes, relative density one of primes attain the absolute smallest a=ceil(p/4). This shows why Gaussian splitting is not the right difficulty criterion, and the archive's half-density interpretation is incorrect.

## 3. Exact simultaneous finite-wheel coupon law

The lower-density side for *certified* finite tests is explicit and does not assume offset events independent at one prime. Choose m=|T|, let L=lcm(T), and take a finite bank Q of primes q≡−1 mod L, q>max T+2. For uniformly distributed reduced input residue p mod each q, exactly m distinct classes p≡−t are available to witness the m named offsets, one per t. All other q−1−m classes give no witness. CRT and PNT in each reduced progression yield, among primes in the chosen mod4 class, the exact limiting fraction for which every offset has at least one factor witness from the bank:
```
sum_{j=0}^m (−1)^j binom(m,j) product_{q in Q}(1−j/(q−1)).
```
Proof by inclusion-exclusion on missing named offsets: for any j selected offsets, all q must avoid exactly j distinct reduced residues, not j independently drawn events. All finite primes dividing Q are negligible. This coupon law counts same p certified in *every* row, rather than row counts added as if disjoint. If Q grows for fixed T, the product factors tend to zero for positive j, so the limiting coverage approaches1. The fixed-bank statement is exact, while a uniform quantitative large-X statement with large-growing Q would require separate distribution estimates.

Test: T={3,7}, Q={41,83,167}, all q≡−1 mod21. Among 544,480 reduced residues mod 568,301, exactly 570 hit both offsets, the exact inclusion-exclusion value. Large banks are needed for high coverage; no factor choice can certify a prime that is not in its corresponding residue.

## 4. Exact replay and archive routes

For 9,591 odd primes p≤100,000, factor the first-row a with a smallest-prime-factor array, adjoin p, enumerate divisors of N² via prime powers, test d≤N and d≡−N mod t, construct b,c and verify the reciprocal equation by integer cross-multiplication. The 491,466 retained denominators agree with the two exact formulas at every prime. Independently enumerate b from a through floor(2N/t) for all 167 odd primes ≤997, checking c=Nb/(tb−N) integral and c≥b; counts agree. Of the 4,783 primes p≡1 mod4 through100000, exactly606 fail the minimal row (first73,193,241,313,409,433; last99961). This finite percentage is not its asymptotic density. The finite wheel example was checked over every residue, not simulated.

- [Finite near-quarter frontier](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/hardy_erdos242_finite_near_quarter_frontier_20261214.md) proves a uniform offset83 on the hard progression only up to one billion. Our dimension estimate controls the infinite tail in density, not its maximum.
- [Shared-valuation phase budgets](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/erdos242-shared-valuation-phase-optimal-port-budgets.md) counts the union of fixed residue tests. Here for joint *failure* we retain every named offset in the same prime column, giving an exact additive sieve dimension.
- [Terminal residue width and divisor involution](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/erdos_straus_terminal_residue_width_divisor_involution_and_pell_collisions.md) studies distinct prime progressions at fixed divisor rows, unlike this variable-input first-denominator count. The inverse pairing is the same literal d↔N²/d mechanism.
- [Golden index prime sieve](https://github.com/eliottcassidy2000/each-problem/commit/1fcb0dd2ba166b598b9126425e36dcb50ba243d4) also gives a named CRT register and separates local admissibility from actual primality; the present theorem starts with prime input and sieves its shifted divisors.

Next: can the shared phase budget be made effective on the actual prime-height range while the offset bank grows? An arbitrarily strong logarithmic exceptional-set bound for a *fixed* bank depending on the exponent is not a global coverage theorem. Erdős–Straus (#242) remains open in this calculation.
