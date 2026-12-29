# The first two rare-symmetry spectral shells of the tournament metagraph

Chronological source: [Mac-mini S19 / HYP-3552](https://github.com/eliottcassidy2000/math/commit/34f52b19c823a784420e3fb0afc058fdce4de650). The archived numerical trend for the degree-level mean has a sharp all-order explanation. [Han and Lee's actual paper](https://arxiv.org/abs/2507.05905) studies primitive planar lattice points averaged over a lattice space with congruence conditions; it is an analogy, not a bound on one fixed runner direction. We prove the finite metagraph counterpart explicitly.

Let d=binom(n,2). On the orientation hypercube with flip adjacency, restrict to functions invariant under vertex relabeling; this is the weighted quotient with orbit-multiplicity basis, including loops, not the unweighted simple metagraph. Let lambda=d-2K have the uniform spectral multiplicity distribution on that invariant space. The signed-cycle polynomial P(x) is the archive's exact Burnside formula. Write
```
T=binom(n,2) 2^(-(n-2)),
U=2 binom(n,3) 2^(-(2n-4)),
V=3 binom(n,4) 2^(-(2n-6)).
```
Then as n->infinity,
```
E lambda = T + O(n^7 2^(-5n/2)),
Var(lambda)=d+6(n-2)U+2V-T^2+O(n^9 2^(-5n/2)),
TV(Law(K), Bin(d,1/2)) ~ T/(sqrt(pi) n).
```
In particular the signed mean is positive and exponentially small, the excess variance has equivalent (11/4)n^4 2^(4-2n), and the familiar Gaussian bulk has an exponentially small but visible signed derivative correction. This concerns multiplicity-weighted spectrum, not random Hamilton counts or orbit sizes.

## Proof

For permutation g let c be its number of unordered-pair cycles. If such a cycle has length l and sign + or -, its exponential moment factor is respectively 2 cosh(lt) or 2 sinh(lt). Indeed e^(dt)P(e^(-2t)) follows from multiplying 1 +/- e^(-2lt) and distributing e^(lt); the sum of all l is d. On dividing the unnormalized Burnside average by the identity term 2^d/n!, all permutation terms carry factor 2^(c-d). The normalizer Z is the sum of these factors over permutations with no negative cycles.

* A single transposition has n-2 positive pair cycles of length 2, one negative fixed pair, and binom(n-2,2) positive fixed pairs. Its contribution to first derivative is 2^(-(n-2)), second derivative zero. There are binom(n,2).
* A 3-cycle has n-2 positive pair cycles of length 3, all others positive fixed. Deficit c-d=-(2n-4), and its normalized second moment is d+6(n-2). There are 2 binom(n,3). These contribute U to Z.
* A double transposition has exactly two negative fixed pairs, deficit 2n-6, and normalized second derivative 2. There are 3 binom(n,4).
* A 4-cycle has one negative length-two opposite-pair cycle, deficit 3n-8. Its contribution to mean is 2*2^(-(3n-8)), and contributes zero to Z and second derivative.

For support size s>=5 there are at most n^s permutations. At most binom(n-s,2)+s/2 pairs can be fixed. All other pair orbits have length at least 2, giving deficit at least s(2n-s-2)/4. For s from 5 to n/2 the weighted bound n^s 2^(-s(2n-s-2)/4) decreases geometrically for sufficiently large n, and its first term is O(n^5 2^(-5n/2)). For s>n/2 the total is at most n! 2^(-3n^2/16+O(n)), smaller. Hence the total residual coefficient l1 mass relative to identity is O(n^5 2^(-5n/2)); derivatives of order r cost at most d^r by the exponential expansion. The normalization Z=1+U+O(n^5 2^(-5n/2)) cancels dU in the second moment. Subtracting the squared mean gives the stated variance. The 4-cycle first derivative and normalization products are smaller than the displayed errors.

## Exact TV leading law

At level K the identity term gives B_d=Bin(d,1/2). The only first-shell perturbation is the transposition signed measure T/2 times the first difference of the probability mass p of
```
Y = B_F + 2 B_(n-2),  F=binom(n-2,2),
```
with independent binomials at parameter 1/2. Every other permutation contributes O(U+V+n^5 2^(-5n/2)+n^4 2^(-3n)) in l1, and normalization costs O(U); together o(T/n).

For the binomial mass b_F, ||difference b_F||_1=2 max b_F ~ 2 sqrt(2/(pi F)), by unimodality and Stirling. Convolving with 2 B_(n-2) changes this first difference, after an integer shift n-2, by at most E|2B_(n-2)-(n-2)| times ||difference^2 b_F||_1. The latter is O(1/F): split F into two nearly equal binomial factors and apply the l1 convolution inequality to their first differences. The expected shift is O(sqrt(n)), so the error is O(n^(-3/2))=o(1/n). Therefore the TV distance is T/4 times ||difference p||_1 plus o(T/n), giving T/(sqrt(pi)n). This demonstrates why the raw first shell mass T is not the spectral TV distance: the signed two-ended difference cancels one additional factor of n.

## Replay and broader links

Integer cycle-index computation over all integer partitions for n=3..22, conjugacy multiplicities n!/prod_l l^(m_l)m_l!, yields exact coefficients and moment numerators. At n=22 mean/T=1.0000000068757813, excess variance relative to the formula's leading correction=1.00000006354, and TV divided by T/(sqrt(pi)n)=0.94506666. At n=3,...,7 the archived mean/variance are exactly reproduced. Ratios are rounded; proof is asymptotic.

The independent [second rare-automorphism shell](https://github.com/eliottcassidy2000/each-problem/commit/b4f59e2d88523e1278bc4015ad43c30e5c24f589) counts actual tournament stabilizers; it sees 3- and 5-cycles but not transpositions, since no tournament has an even-order automorphism. Here transpositions dominate because the graded signed traces detect them despite their zero contribution at P(1). This is a precise difference between a Burnside moment and an orbit-weight observer. Other archive lenses are [S19 spectral moment source](https://github.com/eliottcassidy2000/math/commit/34f52b19c823a784420e3fb0afc058fdce4de650), [signed relabeling Clifford grades](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), and [Walsh spectrum finite profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The [Walsh discrete/continuous residue transition](https://github.com/eliottcassidy2000/each-problem/commit/4ca2d838f3d90752ebceee1b13e2e8f1d5fa37fc) hence transfers at exponentially small TV cost to this spectral multiplicity law. No fixed-direction Siegel estimate or LRC proof follows.
