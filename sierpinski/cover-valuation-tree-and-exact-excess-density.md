# All-depth valuation tree of the 78557 covering primes

The [seven-prime cover audit](https://github.com/eliottcassidy2000/each-problem/commit/ba2ed5b9749b1288a103236fa9d861f6c0769379) records the exact raw-count obstruction for the [rigid normalized founder](https://github.com/eliottcassidy2000/each-problem/commit/ce03770954c46ffd5fadc27dd2188dee68329ada). Here is a stronger independent arithmetic constraint on any prospective path-dependent action.

Write k=78557. For each prime p in {3,5,7,13,19,37,73}, let m=ord_p(2), r be its covering residue. The exact rows (p,m,r,(2^m−1)/p mod p,t with k2^(r+mt)+1≡0 mod p², 0<=t<p) are:
(3,2,0,1,2),
(5,4,1,3,1),
(7,3,1,1,3),
(13,12,11,3,3),
(19,18,15,3,9),
(37,36,27,1,19),
(73,9,3,7,41).
Checked by modular exponentiation and complete t enumeration. In every case v_p(2^m−1)=1, and k2^r≡−1 mod p.

For j>=1 there is exactly one t modulo p^(j−1) in the covering progression n=r+mt that makes p^j divide k2^n+1. Induction: given one solution t0 at precision j, its p lifts t=t0+u p^(j−1) change the numerator mod p^(j+1) by k2^(r+mt0)u(2^(m p^(j−1))−1). By the binomial theorem v_p(2^(m p^(j−1))−1)=j, so the coefficient after dividing by p^j is a unit. Exactly one u solves the next linear congruence. Therefore the conditional natural density of exact valuation j within this prime's covering progression is (p−1)/p^j. The normalized count has arbitrarily high p-adic valuations, but almost every exponent in that progression has only valuation one. The raw tournament count adds v_p(K)=(8,4,1,1,1,5,0) respectively.

This is a literal rooted p-ary refinement tree with exactly one live branch at every depth. It constrains any proposed free orbit size on witness sets: if its order contains p^(v_p(K)+j), it can act freely only on this thinner class modulo m p^(j−1). No action depending only on the mod36 cover can uniformly support arbitrarily high extra p-power orbits, because every progression contains exact-valuation-one exponents. This gives the precise scale of arithmetic marks such an action must see. It is not a path-dependent action construction, a minimality proof, or a factorization of the five outstanding smaller multipliers.
