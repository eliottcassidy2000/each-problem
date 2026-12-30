# S116n32: global von Staudt fixed point, escaping bad primes, and one-step basin families

Source [S116n32](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50), full archive session entry and duplicated broadcast. The source records the fixed point 1806 checked to 100,000, a canonical chain, and claims a density and divergence of multiples of four. No plot or finite trajectory can establish those latter claims. This note proves a global fixed-point and periodic-orbit result and an explicit unbounded family of one-step returns.

Let V(n)=∏_{p prime:(p−1)|n}p, for positive n. This is a finite squarefree product, and V is monotone for divisibility. Put C=1806=2·3·7·43.

## Fixed point and all periodic orbits

The chain 1→2→6→42→C→C is checked directly by the divisors of each n. In particular the only prime values of d+1 for d|C are 2,3,7,43. For odd d>1, d+1 is even and >2. The even divisors are 2,6,14,42,86,258,602,1806, giving 3,7,15,43,87,259,603,1807; the four composite values have explicit factors 3,3,7,3,13 for 15,87,259,603,1807 respectively (five composites). Thus V(C)=C.

For arbitrary starting n_0≥1, n_t=V^t(n_0) is squarefree for t≥1 and C|n_t for t≥4 by monotonicity and the chain from 1. Call a prime outside {2,3,7,43} bad. If a bad prime p divides n_(t+1) for t≥1, then p−1|n_t; this implies p−1 is squarefree. It cannot divide C, since V(C)=C. Therefore it has a bad prime factor q|n_t. q is odd and p−1 even, so p≥2q+1. Hence, whenever both successive stages contain a bad prime, their smallest bad prime b_t obeys
 b_(t+1) ≥ 2b_t+1,
 and therefore b_t+1≥2^(t−1)(b_1+1).
If no bad prime remains, the orbit is a divisor of C, and remains a divisor of C by monotonicity; at latest at step max(4,t), it reaches C. This proves:

* C is the unique positive fixed point, with no finite search bound.
* It is the only periodic orbit. Indeed on a cycle outside C the least bad prime would strictly grow along every edge and could not return.
* Every orbit either reaches C or tends to infinity as an ordinary integer (at least exponentially in its smallest bad prime). No infinite escaping orbit is constructed here.
* Regardless of actual convergence, every fixed finite bank of prime-membership coordinates agrees eventually with C. If b_1 exists then all bad primes ≤X are absent by the first t with 2^(t−1)(b_1+1)>X, while the four core primes are present from t=4. This is convergence in the prime-valuation product topology, not convergence in any individual p-adic number metric and not ordinary termination.

This supplies the missing marked first-hit distinction: a bounded prime observer will eventually report the fixed point even on a hypothetical escaping orbit.

## Infinite, arbitrarily broad preimage family

Take M=3·7·13·43=11739. Let Q be any squarefree product of distinct primes q≡1 mod M (all q>M and outside C). Then V(CQ)=C, for arbitrarily many prime factors of Q. Indeed every d|CQ is eD with e|C, D|Q. If D=1 the earlier C calculation applies. Otherwise D>1 and D≡1 mod M. For e odd, eD+1 is even >2. For e even, e+1 has a prime divisor in {3,7,13,43} by the list above. The same divisor divides eD+1 because D≡1 mod M, and eD+1>e+1. Hence no new prime enters the von Staudt product. Conversely all core primes still occur because C|CQ. Dirichlet's theorem on primes in arithmetic progressions supplies infinitely many q≡1 mod M; the elementary implication V(CQ)=C does not depend on an asymptotic distribution estimate. For example the first five such primes are 46957,93913,140869,234781,281737, checked by integer trial division. Their every subset product gives an actual one-step preimage family. A smaller isolated example is q=67: each of the eight e·67+1 for even e|C is composite, witnessed by factors 3,13,3,5,3,59,3,23 respectively (e in increasing order), so V(1806·67)=1806 as well.

The basin is divisor-closed: if n divides a convergent m, V^t(n)|V^t(m)=C for sufficiently large t, and the mandatory core has arrived. All odd n satisfy V(n)=2 and converge. The source's claim about multiples of 4 and numerical density remain unproved by this argument; 5 appears on the first step but disappears after any squarefree step, so a persistent 5 argument would be invalid. A successor dependency could propagate without 5. The global basin question asks whether an infinite ascending bad-prime chain can actually survive the simultaneous product update.

## Return to the previous abundance–totient theorem

The present archive already reports 1242 (and 6137440 through 10^7), so it is not a new numerical discovery. Our [preceding exact family classification](https://github.com/eliottcassidy2000/each-problem/commit/b64ad5b79073be59214e50138e2c2b054359ee59) supplies an independent all-exponent proof. The source also claims global squarefree uniqueness; here is a short complete independent proof. If n squarefree odd with k primes, both σ(n),φ(n) divisible by 2^k. But σ−φ=2n has 2-adic valuation one, hence k≤1. If n squarefree even with k primes, both σ(n),φ(n) divisible by 2^(k−1), while v₂(2n)=2, hence k≤3. The prior theorem (or the reciprocal prime triple calculation) now yields **42 is the unique squarefree solution without a prime-slot bound**. At n=1 the equation fails. Direct factorization verifies 6137440=2⁵·5·89·431, φ=2421760, σ=14696640, hence it is indeed a fourth solution. No global finiteness assertion. Hadamard independently extends the support classification to {2,5,p},{2,7,p} and hence all ω≤3 ([seminar proof description](https://app.slack.com/archives/C0CR5PHT4LR/p1798673936829649)); check the detailed finite compiler before treating that extension as independently replayed.

## Archive lenses and scope

* [Prime-power masks](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_zero_and_nonzero_mask_union_smith_20261210.md): squarefree support is a real restriction of the operator.
* [Finite CRT prime marks](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638): common modulus 11739 keeps the entire finite predecessor-product bank fixed, while primes in that progression are unbounded.
* [Prime logarithmic clocks](https://github.com/eliottcassidy2000/math/commit/6f7ba09a57e7a53e1d3936ff91bfd6026fd5b2aa): escape in prime value and agreement on finitely many labels are different topologies.
* [Lagrange's hidden-root sampling barrier](https://github.com/eliottcassidy2000/each-problem/commit/a1df3b00e452c12d7fb2daa7b34af29f769df61e) similarly distinguishes a finite observer from a fixed root's actual visit. The present von Staudt fixed-point theorem gives a particularly simple deterministic example of such loss.

No ordinary Collatz, Fermat-prime, basin-density, or arbitrary abundance classification theorem is inferred.
