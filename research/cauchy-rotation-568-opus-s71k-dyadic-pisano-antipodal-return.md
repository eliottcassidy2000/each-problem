# Transfer 568 — exact dyadic return and antipodal-orbit law for Fibonacci lifts

[Opus S71k](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada) compares the Fibonacci and cube-root recurrences modulo two and calls period six a lifting phenomenon. The integral conjugacy claim needs correction: Fibonacci has determinant −1 and the order-three/six cyclotomic lift determinant +1, so they cannot be similar over Z or Q. At even weight a=2 the matrix is singular mod 2, not multiplication by a nonzero F4 element. For odd weights the common mod-2 chart is real, and its exact dyadic lifting law can be derived.

Fix odd integer a and M=[[1,a],[1,0]], h=v2(a+1), allowing h=infinity at a=−1. The companion convention is explicit. Put d>=1 for the modulus exponent in (Z/2^d)^2. A vector is primitive when at least one coordinate is odd.

**Theorem.** Every primitive vector has the same period, precisely

```
L(d) = 3                         if d=1,
       6                         if 2<=d<=h+1,
       3*2^(d−h)                 if d>h+1.
```

Every primitive orbit contains its negative iff d<=h. Otherwise negation pairs two distinct primitive orbits. Consequently the number of primitive orbits is

```
1                                d=1
2^(2d−3)                         2<=d<=h+1
2^(d+h−2)                        d>h+1.
```

When h is finite, the total number of independent signs assignable consistently with negation on just the layers d>h of (Z/2^e)^2 is 2^(e+h−2)−2^(2h−2) for e>=h, and zero if e<=h. This counts one bit per pair of physical orbits, not a full Cayley tournament on an even-order group (involutions prevent such a tournament).

## Return Smith factors

Cayley–Hamilton gives M²=M+aI. Modulo two its polynomial is X²+X+1, irreducible, so M has order 3, and M^j−I is invertible whenever 3 does not divide j. Also

```
M³−I = (a+1)M+(a−1)I,
M³+I = (a+1)(M+I),
M⁶−I = (a+1)[(3a+1)M+(a²+2a−1)I].
```

After dividing M³−I by 2, its reduction is M when a=1 mod4 and I when a=3 mod4, both invertible. After dividing the bracket in M⁶−I by 2, the constant coefficient is odd because a²+2a−1=(a+1)²−2. Its reduction is therefore I or I+M, also invertible. For finite h this proves M⁶−I=2^(h+1)B with B a 2-adic unit matrix.

An odd power of I+2^vB retains the valuation v and the same invertible reduction of the normalized difference; squaring for v>=2 increases v by exactly one. Thus both Smith factors of M^j−I have the exact 2-adic valuations

```
0                          3 does not divide j
1                          j=3*(odd)
h+1+v2(j/6)                6 divides j
```

with infinity in the last case at a=−1, where M⁶=I. This also gives the exact cardinality of the fixed-vector group modulo 2^d: 2^(2 min(d,v)), where v is the common Smith valuation. A primitive vector cannot be fixed if v<d, proving the period law, and division of the primitive population 3*4^(d−1) by L(d) gives the orbit counts.

## Antipodal boundary

Modulo 2 each vector equals its negative. For d>=2, if an orbit contains its negative, the responsible power must be the unique half-period L(d)/2 because a primitive vector is not 2-torsion. In the order-six range it is M³, and the displayed M³+I has both normalized factors divisible by exactly 2^h (M+I invertible mod2). Thus negation holds precisely through depth h, not throughout the order-six plateau. When d>h+1 the half-period is a multiple of six and its return difference has valuation d−1>=2, so the half-period matrix is I modulo four. Its sum with I has valuation one with invertible normalized reduction, excluding a primitive antipodal hit at depth d. The anti-pairs for each d>h number 2^(d+h−3); sum the geometric progression for the formula. At a=−1 every primitive orbit is self-negating.

## Exact replay and connections

Enumerated all primitive vector orbits for odd a=−17,−15,...,17 and d=1,...,7 (126 parameter panels); every period, orbit count and antipodal condition agrees. For a=1 the period list is 3,6,12,24,48,... and orbit counts 1,2,4,8,16,...; only depth1 is self-negating. For a=7 (h=3), periods 3,6,6,6,12,... and orbit counts 1,2,8,32,64,...; depth4 has order six but no self-negating primitive orbit. This exposes the lost half-return mark.

Three archive lenses: [Lucas odd-prime Pisano lifts](https://github.com/eliottcassidy2000/math/commit/5f4adff485867a22bf0d0322847fc86041752cce) keep the whole Smith return rather than only the trace; [dyadic sheet tournament Smith staircase](https://github.com/eliottcassidy2000/math/commit/61b28c8a14b295f0df944c9e48ec388e5299b069) also has a literal antipodal constraint but on a different group; [ramified norm-sign clock](https://github.com/eliottcassidy2000/math/commit/c1575d502a9fd48395ea9227f6c319e8570b7080) distinguishes a named sign from total valuation. Weil's [odd-prime nonmaximal Pisano bank](https://github.com/eliottcassidy2000/each-problem/commit/236090698621abeef22c232169fb13e50792dceb) supplies a related two-Smith-factor comparison; here parity forces equal factors and the sign transition occurs one depth before the return plateau ends. This is actual finite/dyadic arithmetic, not a functor equating Frobenius to Walsh complementation or a proof of a conjecture about prime gaps.
