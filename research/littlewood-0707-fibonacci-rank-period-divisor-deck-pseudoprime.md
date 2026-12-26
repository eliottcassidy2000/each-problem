# What Fibonacci entry-point factoring can actually read: the rank–period divisor deck

Transfer 707/5413 from [Kind-Pasteur S116l2](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc). The source's Fibonacci factor routine recursively calls itself on an unchanged composite whenever the divisor gcd tests fail to split. The correction is an exact quotient, not a new general factoring algorithm. The same preserved return information explains a class of Fibonacci–Lucas pseudoprimes.

## 1. Exact divisor-deck inversion, including repeated prime powers

For modulus N, write R=α(N) for the Fibonacci rank and P=π(N) for the period of M=[[1,1],[1,0]]. Let F_t be Fibonacci, and let C(t) be the gcd of the entries of M^t−I, as in [the previous return theorem](https://github.com/eliottcassidy2000/each-problem/commit/44e2d5ed3eabbf78bcf405ae5d7ac59a0a8e69f0). Define

    G(d)=gcd(N,F_d)         (d|R),
    J(e)=gcd(N,C(e))        (e|P).
    K(d,e)=gcd(G(d),J(e)).

A token is a prime-power level p^j dividing N, labeled by its rank and period (α(p^j),π(p^j)). By scalar- and identity-return divisibility, the valuation of G at p counts all p-tokens with rank dividing d; J similarly counts all with period dividing e. These sets of levels j are initial segments because reduction modulo p^j preserves a return. Their intersection is therefore exactly min of the two counts, not a general inference about arbitrary overlapping multisets. It follows that

    B(r,t)=∏_{d|r,e|t} K(d,e)^{μ(r/d)μ(t/e)}
          = ∏_{p^j|N : α(p^j)=r, π(p^j)=t} p.

All these blocks are positive integers, and their product over (r,t) is N, even when one prime appears at several labels. This is the exact information the full two-register gcd deck reveals; for squarefree N, it is the literal partition into joint rank-period fibers. The rank-only inversion is obtained by taking J(P)=N.

## 2. Small universal query bank

Given the factorizations R=∏ ℓ^a and P=∏ ℓ^b, the complete deck can be reconstructed with only Ω(R)+Ω(P) gcd queries (Ω counts prime factors with multiplicity), plus known N. For each prime power ℓ^a||R use d_j=R/ℓ^(a−j) for j=0,…,a−1, and take G(R)=N. For any d|R,

    G(d)=gcd_{ℓ|R} G(R/ℓ^(a−v_ℓ(d))).

Indeed d is the gcd of the indices on the right, and Fibonacci strong divisibility (or the rank-token characterization) gives the identity. Similarly J(e) is the gcd of the period-threshold queries for P; identity-return times are multiples of their least return. Thus K and B follow without inspecting every pair of divisors. Computing R,P and factoring them may itself be expensive; this is a query bound *given* those exact clocks, not a complexity bound for factoring N.

In the abstract rank-label observer model, Ω(R) is also the sharp **universal nonadaptive** threshold: on a maximal divisor chain of R of length Ω(R)+1, every principal-divisor test flips at most once. To distinguish every chain position, at least Ω(R) tests are necessary. The threshold bank attains this for all formal rank labels, regardless of their realizability as actual prime ranks. A smaller search can work on a specified attainable set.

For the archived 6174=2·3²·7³, the exact ranks/periods are R=1176, P=2352; the nonunit B blocks are

    (3,3):2, (4,8):3, (8,16):7,
    (12,24):3, (56,112):7, (392,784):7.

Six rank thresholds recover its rank deck, thirteen rank/period thresholds recover the entire joint deck. This is a physical labeled Ferrers staircase of prime-power levels, not just counting divisors.

## 3. Absolute failure of the source's recursive factor routine

For distinct odd primes p,q of equal rank r, gcd(pq,F_d) is always 1 or pq, for *every* d, not just divisors of their composite rank. The same is true of Lucas probes because for odd primes q|L_d iff α(q)|2d but α(q)∤d. If the periods also coincide, full identity-return gcd probes are blind as well. Even signed scalar-return tests M^t+I for odd primes depend on the period: a negative return exists iff the period is divisible by four, in which case t≡π(p)/2 mod π(p). To see this, the half-return is a nontrivial involution and, when its time is even, its determinant is one; over a field of odd characteristic its ±1 eigenspaces must both have negative sign, hence −I. If the time is odd the determinant rules out −I.

The smallest semiprime collision is 4181=37·113, both rank19 and period76. The next is 5777=53·109 with rank27, period108. An exact scan of odd primes through 100000, 9591 primes, confirms these first collisions (this suffices for a global smallest semiprime: any factor of a smaller odd semiprime is below 4181/3, and rank3 cannot be shared by another prime if the factor is 2). Examples from the scan:

| product | factors | common rank | common period |
|---:|---|---:|---:|
| 4181 | 37·113 | 19 | 76 |
| 5777 | 53·109 | 27 | 108 |
| 10877 | 73·149 | 37 | 148 |
| 13201 | 43·307 | 44 | 88 |
| 15251 | 101·151 | 50 | 50 |
 
The two primes 1087,4481 in the previous dyadic Lucas layer share rank64 and period128; their product 4870847 is another exact obstruction. The source's recursive algorithm returns the unchanged composite in the temporary bank and then recurses forever. A faithful implementation must stop and report an unresolved rank block (or use an independent factoring technique). This is a counterexample to a particular observation family, not to factoring in general. In contrast, the source's successful examples 21,42,91,143,6174 have separate rank blocks.

## 4. Exact signed return criterion for the pair of primality witnesses

Let n be odd with gcd(n,10)=1, ε=(n/5)∈{±1}. The source separately tests F_(n−ε)=0 mod n and L_n=1 mod n. Their conjunction is exactly

    M^(n−ε) ≡ ε I mod n,

equivalently M^n≡ε M^ε, or F_n≡ε and L_n≡1 mod n. The first Fibonacci test says M^(n−ε)=cI. Multiplying by M^ε and taking traces gives L_n=ε c; the second test forces c=ε. Conversely the matrix congruence implies both tests. The last form follows from recovering the two diagonal entries from F_n and L_n (2 invertible). This is the fixed Fibonacci polynomial Frobenius congruence; see [Grantham's Frobenius pseudoprime paper](https://arxiv.org/abs/1903.06820) and the [subsequent correction of the first witness to 4181](https://sbc.org.pl/Content/33711/2003_03.pdf). We do not claim a new primality test.

An exact Korselt-style version for arbitrary odd n coprime to 5:
- ε=+1: π(n)|n−1.
- ε=−1: for *each* p^j||n, the odd part of π(p^j) divides n+1 and v_2(π(p^j))=v_2(n+1)+1.

For the second case the local half-return time is even. Over Z/p^j with odd p, an involution splits via the complementary idempotents (I±X)/2. Its determinant one and nonidentity force X=−I (the rank of its negative eigenspace is even and not zero). It is thus the unique group element of order two on the cyclic orbit. This proves the stated condition without assuming any generic prime-power period-lifting law.

A particularly transparent *sufficient family* follows. Any squarefree composite product of odd primes other than 5 having the same Pisano period T passes both source tests. For each such prime p, let χ=(p/5). Field Frobenius gives M^(p−χ)=χI. Thus a split prime is 1 mod T, and an inert one is T/2−1 mod T with 4|T. When an inert prime exists, (T/2−1)^2=1 mod T. Multiplying all the residue classes gives n≡1 mod T if an even number of factors are inert, and n≡T/2−1 mod T if odd. These are the respective signed return conditions; CRT extends them across the modulus. The degenerate case of all split factors is included. This explains why the earlier dyadic *composite* Lucas layer and the first rank-period collision yield pseudoprimes from structural synchrony, not from a lucky numerical approximation. The family is sufficient, not necessary, and infinitude of eligible common-period composite layers is not claimed.

Our independent census reproduces the source's nine Fibonacci false positives under 10000. On the common population of odd composite n≤100000 coprime to5, there are 50 Fibonacci-only-test passes (counting those also passing Lucas), 19 Lucas-trace passes, 16 joint passes, and 62 base-2 Fermat passes. None passes all three in this range. The source's 25 trace pseudoprimes count a broader denominator (not restricted to coprime-to-5 odd candidates), so directly comparing all counts is not a meaningful asymptotic ratio. The source's 15000× timing comparison also compares a probable-prime test with complete trial division, not equal-certainty algorithms. Stronger methods should not be replaced with these two witnesses.

The joint composite witnesses in the common bank are:
```
4181, 5777, 6721, 10877, 13201, 15251, 34561, 51841, 64079, 64681, 67861, 68251, 75077, 90061, 96049, 97921
```
For each candidate the matrix and simultaneous test agree exactly. This finite result is consistent with the literature, not a proof of absence of larger joint pseudoprimes.

## 5. Structural connections

- [Frieze-wedge unitary factor certificate](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/frieze_wedge_unitary_factor_and_ph_certificate_dependency.md) splits promised Fibonacci families via scalar return signs; here the rank/period inversion specifies exactly which blocks even that extra return register cannot split.
- [Floor-reciprocity divisor balance board](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/gauss-floor-reciprocity-divisor-balance-unimodular-board.md) has a divisor-indexed unimodular triangular board. Bivariate Möbius inversion here is the product of two such divisor-poset transforms.
- [Cubic-floor weighted Smith](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/cubic-floor-divisor-polarity-weighted-smith.md) distinguishes multiplicity of divisor rows from their rank; the present prime-power tokens explain exactly why the set of labels alone misses repeated factors.

The peer's [two-orbit p-adic invariant-packing collision](https://github.com/eliottcassidy2000/each-problem/commit/7b6e5d88813cefaee7b7eb034328da23995e3b3c) provides a parallel: a full invariant observer can be identical while the named hidden structure differs. In our setting both scalar and identity return are insufficient for 4181. The mathematical next question is what extra *named field-coordinate* observer would separate a common-clock block, and which observables can be certified without effectively restoring arbitrary factorization. No factoring-complexity collapse or ordinary Chan–Pak coverage is asserted.
