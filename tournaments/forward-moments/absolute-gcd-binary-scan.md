# The absolute forward-moment binary gcd has an exact carry-and-parity scan

Let G_n and D_n denote the absolute and board-difference gcds of raw unsigned forward moments as in the [affine lattice formula](https://github.com/eliottcassidy2000/each-problem/commit/a9b9f095c66259b4972588f9bb14dbf3a9788bbb). Let m(u)=max(0,floor(log2 u)−v2(u+1)). The following criteria complete the binary computation without evaluating any Stirling numbers.

* For odd n≥3, put B=v2(n!)−m(n). Then v2(G_n)=B if there is 1≤b<n with v2(binomial(n,b))=m(n) and (n−b) AND floor((b−1)/2)=0; otherwise v2(G_n)=B+1.
* For even n=2s≥4, put B=v2(n!)−m(s). Then v2(G_n)=B−1 if there is 1≤j≤s with v2(binomial(s,j))=m(s) and (s−j) AND floor((j−1)/2)=0; otherwise v2(G_n)=B.

For odd n the [difference gcd](https://github.com/eliottcassidy2000/each-problem/commit/2f07cbc4fafff344b36838ad003546f3112af679) has valuation B+1, so only transitive terms with maximal borrows and odd Stirling multiplier can lower it. The standard binary Stirling parity test is the AND condition. For even n the difference valuation is B; only odd block count b=2j−1 can beat it, and only when j attains maximal borrows. By the factorial comparison, the condition becomes that S(2s,2j−1)/2^v2(j) is odd.

**Refined reflection identity.** For all 1≤j≤s,
    S(2s,2j−1) / 2^v2(j) ≡ S(s,j) (mod 2).
Pair indices i and 2j−i in the denominator of the Stirling generating function. Modulo 2^(v2(j)+1), the paired reciprocal factors form an even series. The sole midpoint contributes odd part jz modulo the same modulus: when j is odd this shorthand must be replaced by jz/(1−j²z²), since higher odd powers do not vanish. Uniformly the odd part is jz times the product of the paired even series and the midpoint reciprocal 1/(1−j²z²). After dividing by 2^v2(j) and reducing modulo 2, the resulting series in z² is precisely product_{i=1}^j (1−i z²)^(-1). Read coefficient of (z²)^(s−j). This also covers j=1. Verified 4,095 equality instances through s=90.

**Digit scan.** For either case apply the same predicate to u=n or u=s. Scan candidate lower index b (or j) from least significant to most significant bit, tracking the Kummer borrow for u−b, the subtract-one borrow for b−1, and the preceding bit of u−b. At bit i, the computed bit i of b−1 must not coexist with bit i−1 of u−b (except at i=0). Count the u−b borrows, maximize over the finite-state scan, and compare with m(u). Keep flags for b=0 and b=u to enforce the specified interval, and require subtraction to terminate with no borrow. The scan has a constant number of states and O(log u) arithmetic steps. It is a finite exact algorithm, not a claimed simple digit-family classification.

Archive parallels: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [binary landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), and [guarded Zeckendorf edits](https://github.com/eliottcassidy2000/math/commit/fff9930459e1c9ab223e63611e0635954f6c2209).
