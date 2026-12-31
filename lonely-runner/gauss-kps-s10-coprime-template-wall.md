# KPS S10 transfer: bounded templates fail in every open strict-margin shape, even pairwise coprime

Source: [KPS S10](https://github.com/eliottcassidy2000/math/commit/07c7cce5ab82961a012f33770e058600cef106bf), actual LRCTemplateSurface.lean in the commit. Its TemplateDichotomy is conditional on a covering family, compression and primitivity; in particular it is not an unconditional assertion that all loose banks have a small denominator. This note quantifies how essential a condition beyond height-free real shape is. It also complements the [bounded-grid census](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3) of Cauchy.

## Theorem

Let A=(a_0,...,a_{s-1}) be any fixed bank of distinct positive integers, s>=2. Fix h<M(A)=sup_t min_i ||a_i t||. For every sufficiently large Q there exists a pairwise coprime positive integer bank W_Q such that:

* Its normalized speed vector tends to the normalized shape of A.
* M(W_Q)>h by a fixed positive margin for all sufficiently large Q.
* No rational time with reduced denominator at most Q gives positive clearance at all, even if arbitrary reduced numerators are allowed.
* log(max W_Q)=O_A(Q).

Thus no fixed denominator template bank suffices in any open normalized shape neighborhood containing a strictly feasible rational shape, even under the much stronger pairwise-coprime requirement. The minimum witness denominator is at least a constant times log(max W_Q) on this family (for a fixed target h>0); in particular the earlier strict-slack logarithmic witness upper bound is order-sharp even locally in shape and with all pairwise gcds 1.

## Construction

Let C be a fixed common multiple of a_0 and every nonzero |a_i-a_j|, and put N=lcm(C,1,2,...,Q). Set w_0=a_0 N, w_i=a_i N+1 for i>0. These are distinct for sufficiently large N. For i,j>0 the gcd of w_i,w_j divides (a_i-a_j)N but is coprime to N, hence divides a difference which itself divides N. It is 1. The gcd of w_0,w_i similarly divides a_0 and is coprime to N, so is 1. This controls all named pairs, not merely the global gcd.

Every q<=Q divides w_0. At every time k/q that runner is exactly at phase zero. The obstruction is consequently stronger than failure at margin 2/25 and independent of numerator.

Choose a fixed t_0 in [0,1] with m=min_i ||a_i t_0||>h. At t=t_0/N the marked runner's phase is unchanged and the others change by at most t_0/N. The circle distance is 1-Lipschitz, so M(W_Q)>=m-1/N, giving strict margin (m-h)/2 once N is large. The normalized vector converges componentwise.

For the height bound, write L(x)=lcm(1,...,x). For integers m>=1, L(2m) divides L(m)*binom(2m,m). Indeed each prime gaining an exponent from m to 2m gains exactly one, and the new prime power contributes a positive term to the standard valuation sum for the binomial. Iteration at powers of two gives L(2^k)<=2^(2^(k+1)-2). Taking 2^k the first power of two >=Q yields L(Q)<=2^(4Q). Then max W_Q<=max(A)*C*2^(4Q)+1. All estimates are elementary; no assertion about asymptotic distribution of primes is needed.

If no explicit A is prescribed but an open shape region contains some real shape with a strict witness, continuity allows approximation by a rational positive distinct shape and clearing denominators, which preserves feasibility by scaling time. This extends the construction to that entire open region in the sense of arbitrarily close approximation.

## Example and replay

Take 13 speeds with A=(100,101,...,112), Q=50, use C=lcm(100,...,112,1,...,12). Exact BigInt checks for all 78 pairs and 50 denominators give:
N=19928405737237638392687144008800
min W=1992840573723763839268714400880000
max W=2231981442570615499980960128985601
At t=1/(212N) every runner has distance at least 100/212-1/(212N), far above 2/25. The first runner lies in every modulus wall from 1 to 50. The maximum and penultimate speeds are extremely close: compression ratios alone do not rule it out. The same construction works with any designated coordinate as the wall.

## Scope and relationships

No counterexample to TemplateDichotomy is obtained: its actual covering-family premise is absent (indeed this example has large margin), and the theorem aims precisely at distinguishing a physical strict witness from its finite residue template. Neither the archival conditional LRC(14) surface nor any global Lonely Runner conjecture is settled by this obstruction.

- [CRT occupancy polynomial](https://github.com/eliottcassidy2000/math/commit/313eb200bb8a4c1a6c27c1812a45484aa031ebf5): all finite moduli use one named coordinate, despite independent pair gcds.
- [Blind-erasure wheel budget](https://github.com/eliottcassidy2000/math/commit/337a419b1407e25f33f996ba584646dbd220185a): the wall survives every numerator and erases the full fixed template bank.
- [Private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9): the remaining pairwise gcds equal one by literal shifted-coordinate arithmetic, not a heuristic coprimality estimate.

Status: proved elementary construction and exact example; not a Lean replay.
