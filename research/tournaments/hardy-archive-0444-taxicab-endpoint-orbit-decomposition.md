# The Paley taxicab count has two physical endpoint stocks

Source [S89](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e). The reported 95095/55=1729 is an exact count for the Paley tournament of order 11, independently of any claim that this board maximizes Hamilton paths. It admits a marked interpretation rather than only a numerical coincidence.

For a prime p=3 mod4, consider the Paley orientation x→y iff y−x is a nonzero square. Its affine automorphisms x↦a x+b (a nonzero square) have order p(p−1)/2 and act freely on ordered Hamilton paths: fixing a full path as an ordered tuple fixes every vertex. Each orbit has a unique representative whose first vertex is 0 and last vertex is 1 or −1, depending on whether the endpoint difference is square or nonsquare, because −1 is nonsquare. Let the counts of these normalized endpoint paths be U and V. Then

H=p(p−1)(U+V)/2, C=(p−1)V/2, H−pC=p(p−1)U/2.

The last arc closes precisely in the nonsquare endpoint class, so this is an actual orbit decomposition into open and closed paths.

## A further physical reversal census

For either prescribed endpoint d=±1, the involution on normalized paths v0,...,v_(p−1) ↦ d−v_(p−1),...,d−v0 preserves orientation and endpoints. Its fixed paths are precisely those whose first half selects one vertex from each pair {x,d−x} other than {0,d}, with directed order starting at 0 and ending at an in-neighbor of the fixed center d/2. Append that center and the reflected half. Thus there is a direct half-order DP for fixed paths. Every nonfixed endpoint path pairs with another. This is an explicit connection to the [GS anti-involution chart](https://github.com/eliottcassidy2000/each-problem/commit/31abcaf5ba47923d31de4c599bfa8b96e7755c35), but now both endpoints are fixed.

Subset DP over paths starting at 0, and independently the half-pair enumeration, gives the following exact counts:
p=3: U=0, V=1, H=3, C=1, orbit=1; reflection-fixed U=0, V=1
p=7: U=1, V=8, H=189, C=24, orbit=9; reflection-fixed U=1, V=2
p=11: U=628, V=1101, H=95095, C=5505, orbit=1729; reflection-fixed U=20, V=17

At p=11 the taxicab orbit total 1729 decomposes into 628 nonclosing and 1101 closing orbits, with 20 and 17 fixed respectively, so 37 singletons and 846 reflected pairs. An arithmetic equality 1729=1³+12³=9³+10³ is a numerical echo, not a bijection to these endpoint classes. At p7 the orbit count is 9, with 1 nonclosing and 8 closing, and fixed counts 1,2. The endpoint pair (U,V) retains strictly more than the scalar orbit number.

Growth clarification: E H=n!/2^(n−1) gives a lower bound on max H that outruns any fixed exponential; n! is an upper bound. Bell numbers and 2^binom(n,2) need not have the same asymptotic growth class simply because all are superexponential. None of these orbit calculations prove max-H extremality or the unrestricted Chan–Pak conjecture.
