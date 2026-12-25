# Erdős–Straus: exact marked search ceilings on three split-prime branches

This answers part of the split-prime question from the [sharp inert-prime ceiling](https://github.com/eliottcassidy2000/each-problem/commit/483ca84d93d9b54814799bf65047fc5649106bf3). For an odd prime p≡1 mod 4, let K(p) be the smallest complete ceiling for a search that must find at least one p-multiple pk in each sorted solution of 4/p=1/a+1/b+1/c, or zero if no solution. Put N_t=p(p+t)/4 and G_d(t)=(N_t+N_t²/d)/t. Then the maximum c is exactly C below, and K(p)=C/p, on these branches:
```
p≡5 mod 8:                              C=G_2(3)
p≡17 mod 40:                            C=G_5(3)
p≡1 mod 8, p not≡17 mod 40,
  p≡2 mod 3, p²≡2 mod 7:                 C=G_3(7).
```
For every other prime p≡1 mod 8, G_3(7) is a strict bound on c, not an exact ceiling asserted here. At p=17 the first two candidate addresses (t,d)=(3,5),(7,3) in its branch tie at c=510. The leading constants in K(p)/p³ on the three displayed branches are 1/96, 1/240, 1/336.

## Local exclusions with the literal divisor

As in the peer note, let t=4a−p, N=pa, and d=tb−N. Then 3≤t≤2p, t≡3 mod 4, d|N², d≤N, and d≡N²/d≡−N (mod t); c=G_d(t). Since a<p and the only positive multiple of p in [3,2p] that could be odd is p itself (the wrong congruence), gcd(N,t)=1. Multiplying the first congruence by 4 gives p²≡−4d mod t.

* d=1 is impossible for all split primes: the congruence would make −1 a square modulo t, whereas the Jacobi symbol is −1.
* For p≡1 mod 8, d=2 would force a even, t≡7 mod 8, and (−8/t)=−1; so d≥3.
* For p≡1 mod 8 and t=3, a and N are odd and N≡1 mod 3. Thus d≡5 mod 6. The least possible d is 5, eligible exactly when 5|a, or p≡17 mod 40. Otherwise d≥11. Eligibility includes the companion congruence since gcd(d,t)=1.
* For t=7,d=3, the exact eligibility conditions are p≡2 mod 3 (so 3|a) and p²≡2 mod 7 (so d≡−N mod 7). Again this ensures the companion congruence.

## Convex comparison

For fixed d, G_d(t) is a strictly convex affine function plus a positive constant times 1/t. For p≡5 mod 8 use d≥2 and t∈[3,2p]. Comparing endpoints, the sign of G_2(3)−G_2(2p) is the sign of p²+8−6p>0 (p≥5). At t=3 we have a even and N≡1 mod 3, so d=2 is eligible.

For p≡1 mod 8, use the special t=3 bound and, on [7,2p], convexity of G_3. For p≡17 mod 40 the former is G_5(3). The differences are
```
G_5(3)−G_3(7)  = p²(p−17)(p+3)/840,
G_5(3)−G_3(2p) = p(2p³−33p²+58p−60)/480.
```
The second is positive for p≥17. Otherwise G_11(3)<G_3(7), because 3696 times their difference in the latter direction is p²(4p²+112p+300)>0. Also G_3(7)>G_3(2p) for p≥17, by p²+12>14p (the same endpoint sign test). Thus equality requires the eligible t=7,d=3 address. The only smaller prime p≡1 mod 8 does not exist.

In every displayed equality case, b=(N+d)/t≥a since p>t; d≤N ensures b≤c. Also p∤a,b (t and d are prime to p) while p|c, since d|N², p∤d, and t is prime to p. This is why maximum c really forces the smallest complete marked ceiling rather than just an upper bound for it.

## Finite control and archive lenses

Enumerate p≡1 mod 4 prime through 500, a from (p+3)/4 to floor(3p/4), b from max(a,floor(N/t)+1) to floor(2N/t). Take c=Nb/(tb−N) only when integral; these are sorted automatically. All 44 primes yield 781 sorted solutions; the three exact branches occupy 24, 6, 1 of those primes and the remaining strict-cap test covers 13. The first sample in the third branch is p=353, K=136170. The check independently maximizes the smallest p-multiple in every solution; it does not assume that all solutions have a unique p-multiple.

* [S19's sorted cycle-profile collision](https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e) warns against forgetting the named location: the maximizing c matters for the marked cutoff only after ruling out a smaller p-multiple on its own triple.
* [S19b's sector-aware decomposition](https://github.com/eliottcassidy2000/math/commit/bf723425d646c4f8767e577fd2844a6e2e959350) motivates running different bounds on the disjoint t=3 and t≥7 registers; no architecture claim is used.
* [The staircase ballot comparison](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) distinguishes a relaxed envelope from the first admissible step. Here the d=1,2 exclusions change which endpoint can be active.

This does not solve the remaining split-prime branches or the Erdős–Straus conjecture.
