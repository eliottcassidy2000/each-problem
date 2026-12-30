# S421: the primorial sandwich produces an arbitrarily deep horizontal seam

Transfer 1653; [S421 two-mode adic recursion](https://github.com/eliottcassidy2000/math/commit/fba47a53caea255664201095f651a683fd15ff98). Complements the exact vertical width law in S411. This is an unconditional theorem for consecutive speed banks, not arbitrary LRC.

Let P_X be the product of all odd primes <=X, with X tending to infinity. Consider the three neighboring odd columns P_X-2, P_X, P_X+2, and any fixed row r>=0, n_-=2^r(P_X-2), n_0=2^r P_X, n_+=2^r(P_X+2).

**Theorem.** The unit-density ratios phi(n_0)/phi(n_-) and phi(n_0)/phi(n_+) both tend to zero, while n_-/n_0 and n_+/n_0 tend to one. In the common near-top normalization (choose any 0<delta<1/(n_++1)), the ratios of total safe length of the initial bank at n_0 to those at n_- and n_+ also tend to zero. Thus no universal positive horizontal mass-comparability constant exists, even between adjacent odd cores in one fixed dyadic row. No assumption of twin primes, Dirichlet's theorem, or PNT is needed.

Proof: every odd prime <=X divides P_X and neither P_X-2 nor P_X+2. The outer odd cores are X-rough, so
1-phi(P_X±2)/(P_X±2) <= sum_{p|P_X±2}1/p <= (pi(X)+O(1))/X = o(1).
The number of distinct prime divisors is <=log(P_X+2)/log X<=pi(X)+O(1). Elementary prime density zero follows by a fixed finite prime sieve: all primes above its largest selected prime lie in unit residue classes, with upper density phi(Q)/Q, and the product over primes (1-1/p) tends to zero by Euler's divergence of reciprocal primes. Meanwhile phi(P_X)/P_X tends to zero by that same product. The factor for adjoining a fixed power of two is common.

To treat actual safe width, put H_U(n)=sum_{1<=a<n,gcd(a,n)=1}1/a. The [S411 Farey law](https://github.com/eliottcassidy2000/each-problem/commit/2e8617307cd373e48603d77c7c35a22dffb1dd9c) gives mass M(n,delta)=2delta H_U(n)/n. For the outer cores and any fixed r, the contribution removed by primes dividing P_X±2 is at most H_n sum_{p|P_X±2}1/p=o(log n). The dyadic restriction alone has harmonic density 1 for r=0 and 1/2 for r>=1. Hence H_U(n_±)/log n_± tends to that density. For the central core, fix any subproduct Q of the odd primes, and for large X Q|P_X. The harmonic sum over integers coprime Q is (phi(Q)/Q)log n_0 + O_Q(1), by inclusion-exclusion on divisors and elementary harmonic estimates. Since Q may increase after taking the limit superior, H_U(n_0)/log n_0 tends to zero. The safe-length ratio follows, uniformly in the common allowed delta.

The first-four-primes wheel example is literal: P=3*5*7=105, columns 103,105,107, first even row 206,210,214. Their singleton safe counts are 102,48,106. The same arithmetic gives 13,15,17 from P=15. At any larger odd primorial no primality of the neighboring cores is required. The geometric seam is thus a genuine multiplicative relation between neighboring naturals, not a random twin-prime aberration.

## Consequences / limitation
A horizontal induction seeking a uniform positive lower mass ratio must retain the local prime-divisor carrier or perhaps a normalized density, rather than only odd-core adjacency. Neither the mass-ratio obstruction nor the exact vertical transfer provides a counterexample to LRC; every consecutive bank has its singleton unit witnesses. The proof gives both upward and downward ratio divergence across the sandwich by reversing the comparison.

## Connections
[S411 family boundary](https://github.com/eliottcassidy2000/each-problem/commit/2e8617307cd373e48603d77c7c35a22dffb1dd9c) actual Farey unit widths; [S400 gcd-sum frontier](https://github.com/eliottcassidy2000/each-problem/commit/1e7ce49f7c8ba9d20021cf7ace43ad0966255a07) prime factor support; [S420 exact horizontal invoice](https://github.com/eliottcassidy2000/each-problem/commit/c5dd97b8cfe819713470819debd1a2a98ac5532e). Hardy's [wheel class-number cancellation at 210](https://github.com/eliottcassidy2000/each-problem/commit/10e976ac8ea492a56aaa016e18a093c33d815fd9) is a complementary signed statistic at the same literal wheel, not the same quantity or a pointwise prime-gap proof.
