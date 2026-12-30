# Exact height of the least capped lift in a fixed heptagon prefix

This combines the [capped paid-root density](https://github.com/eliottcassidy2000/each-problem/commit/e9e8cf3ded5fcc4c7ef34f1c467f61d8e3930e97) with the [whole-prefix trit/phase chart](https://github.com/eliottcassidy2000/each-problem/commit/211ae32b586f58e0f91ff663f1060ea060fe6fa7). It gives a minimum and a matching worst-address lower bound when the prefix is fixed, not a lower bound against arbitrary other paths to the same target.

Fix a positive odd target y, a legal-to-extend tape of m−1 positive valuations, and cumulative K0 and D0=7(m−1)−4K0. Require all its nonempty debts to be positive so that one more odd step can be its first return. Let C be the additive integer numerator for the full m-step tape (it depends only on the prefix). With final exponent k its source is

    X(k) = (2^(K0+k) y − C)/3^m.
 
For m=1 the prefix is empty and C=1. Every C is congruent to 2^K0 mod 3, hence is a unit mod 3. Assume y is prime to 3. If the source residue is r mod 3^h, require
     
    2^k = 2^(−K0) y^(−1) (C + 3^m r) mod 3^(m+h).
 
A prescribed phase is just a prescribed k mod 7 since the other exponents are fixed. The order of 2 in the ternary unit group is 2·3^(m+h−1), so these two constraints specify one k class modulo P=14·3^(m+h−1). With this congruence the inverse word produces the literal odd integer source and intermediate inverse sites: integrality can also be seen by reducing the affine equation modulo each suffix's power of 3; after the inverse step an integer produced from an odd target is odd. The source bit-length cap m<=floor((4/7)log2 X) is exactly X^4>=2^(7m) for positive X.

Let k_floor be the least integer k>=max(1,ceil((D0+7)/4)) satisfying positivity of the numerator and
     
    (2^(K0+k)y−C)^4 >= 2^(7m) 3^(4m).
 
These inequalities are monotone, so binary search using integers finds k_floor. In the prescribed class take the first k>=k_floor; no other admissible choice with the same prefix can have lower height, since X(k) is strictly increasing. Positivity of the source implies positivity of every subsequent physical iterate. The cap and the first return are both verified without assuming the behavior of the orbit after y.

## Sharp price across addresses

Across the possible r mod 3^h and seven phases, the k classes all have one forced parity: mod 3^m alone fixes a base class modulo 2·3^(m−1), *not just parity* when m>1. Thus the 7·3^h classes in a full period are one congruence class modulo 2·3^(m−1). Let k_base be the first k>=k_floor in this base class. As the address varies, the least exponent takes each value

    k_base + 2·3^(m−1)j,   0<=j<7·3^h,

exactly once. Consequently the worst-minus-best exponent spread is exactly P−2·3^(m−1). In shifted physical height X+C/3^m the ratio of the worst minimum to the best minimum is exactly 2^(P−2·3^(m−1)). The geometric height cost is therefore genuine for a fixed prefix; one cannot make it uniformly small merely by improving the representative in a residue class. This conclusion does not say that a different prefix cannot reach the same address much more cheaply, or that first births supply a common paid target.
