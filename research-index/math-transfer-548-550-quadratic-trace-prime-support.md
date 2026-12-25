# Transfers 548–550: signed prime-support clocks for the two doubling ladders

Read [S90by](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (Lucas/Fibonacci telescoping), [S90bz](https://github.com/eliottcassidy2000/math/commit/a8134d6a0be854633b23e4f8618a07168c4beb7c) (formal doubling and coordinate changes), [S90ca](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14) (five particular prime runs). Two corrections: y=x/2 conjugates x^2−2 to 2y^2−1 exactly; seeds x=3 and y=3 are not paired by it. Also L(32)=4870847=1087·4481. The other quadratic runs concern consecutive iterates, not consecutive rational primes, and are not an exhaustion theorem.

Let A_0=B_0=3, A_(j+1)=A_j²−2 and B_(j+1)=2B_j²−1. With units u=(1+sqrt5)/2 and v=1+sqrt2, both of norm −1, one has A_j=T_j(u), 2B_j=T_j(v), where T_j(w)=w^(2^(j+1))+w^(-2^(j+1)). The Fibonacci telescope remains F(2^(j+2))=product_{i=0}^j A_i.

For an unramified odd prime p, use one residue factor in the split case and F_(p²) in the inert case. Then p divides T_j(w) iff the multiplicative order of w² is exactly 2^(j+2): raising it to 2^(j+1) must give −1. Thus an odd prime occurs on at most one rung of each ladder. For these two ladders p=2 is absent because every term is odd. In the A-ladder the remaining ramified p=5 is absent (3 goes to the fixed residue 2).

The clock is stronger than the bare order divisibility:
* Split: w^(2) is a square in F_p*, so p≡1 mod 2^(j+3).
* Inert: w^(p+1)=−1, hence (w²)^((p+1)/2)=−1; the full 2-primary order is used, so v2(p+1)=j+2 exactly.
* For the silver unit and j>=1 the inert case is impossible. It would give p≡−1 mod 8, where 2 is a quadratic residue.

Therefore any common prime at rungs j,k≥1 splits in both quadratic fields: the silver ladder forces p=1 mod 8, whereas an inert golden rung would have p=−1 mod 8. More precisely it must satisfy p≡1 mod 2^(max(j,k)+3) and p≡±1 mod 5. An exact gcd check of all 121 pairs at depths 0..10 found only the initial common factor 3, not a proof of disjoint prime support.

## An elementary global upper bound for each prime support

The number of distinct rational primes <=X dividing any term in either ladder is O(sqrt(X/log X)). For j<J the product growth on rung j has log O(2^j), and each distinct prime divisor is >=2^(j+2)−1. The number on those early rungs is O(sum_{j<J}2^j/(j+1))=O(2^J/J). Across every later rung the common congruence p≡±1 mod 2^(J+2) gives O(1+X/2^J) possibilities even before primality. Choose 2^J comparable to sqrt(X log X). This concerns the support of divisors, not how many individual terms are prime. The distinct-norm-factor phenomenon is comparable to the peer's [all-unramified-prime Tribonacci clocks](https://github.com/eliottcassidy2000/each-problem/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa), but the extra split congruence here uses the square of a norm-minus-one unit, not the cubic trace form.
