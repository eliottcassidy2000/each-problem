# Chan–Pak anchored endpoint family: all dyadic self-collisions excluded within odd cores

Extends [two-index physical family](https://github.com/eliottcassidy2000/each-problem/commit/3a77910623358f9bd50280f2b37e29dddb2c8f3d) and Parmenides' exact within-odd-core criterion (Slack 1798590204.679709). The result is global for each fixed ordered pair of odd cores, not all parameter collisions.

Let g(1)=g(2)=1, g(2m)=g(m), g(2m-1)=g(m)+m-(m mod2) for m>=2. Induction gives 1<=g(n)<=n and g(n) odd. For every odd n>=3, g(n)>n/2: putting n=2m-1, the added term is m or m-1, and g(m)>=1, so g(n)>=m>(2m-1)/2. The same strict bound holds at n=1.

The two physical endpoint branches are H_c(M,N)=(18M+3g(M)-4)g(N)+(44M+6g(M)-c)N, c=10 or 8. Fix odd cores m,n and write M=2^i m, N=2^j n. Then H_c=A 2^(i+j)+B 2^i+C 2^j+K, with A=44mn, B=18m g(n), C=(6g(m)-c)n and K=(3g(m)-4)g(n). The recurrence g(2n)=g(n) ensures these exact terms.

For fixed s=i+j, subtract K and divide by A2^s. B/A<=18/44, C/A<=6/44 and C/A>=-4/44, so value in [10/11,17/11] (since 2^i,2^j<=2^s). The bands for distinct s are disjoint, since 17/11<2*(10/11).

Within s, equality at i<i' implies:
B(2^i-2^i')+C(2^(s-i)-2^(s-i'))=0,
or B2^i=C2^(s-i'). Therefore C>0 and B/C is an integral signed power of 2 (including negative exponents). We show this resonance never occurs:
- Since n odd, g(n)>n/2, g(m)<=m, and C>0, we have B/C>9mn/(6mn)=3/2.
- B has v2(B)=1, because m,g(n) are odd.
- If c=8, C=(6g(m)-8)n has v2(C)=1. Then v2(B/C)=0, and a rational power of 2 with this valuation is 1, contradiction.
- If c=10, C=(6g(m)-10)n is divisible by 4 because g(m) odd. Thus v2(B/C)<=-1, and a power of 2 with this valuation is <=1/2, contradiction.

**Conclusion:** each branch is injective on the entire dyadic exponent lattice (i,j)>=0 for each fixed ordered odd-core pair. No same-core repeat contributes to the second moment. This promotes the previous finite nonresonance test to a proof, but leaves collisions between distinct cores and between the two branches. It does not imply positive density or unrestricted Chan–Pak.

Three archival perspectives: [separate Lucas/Mersenne rails](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) retains odd cores, [signed 24/aliquot 20 hinge](https://github.com/eliottcassidy2000/math/commit/44833157f4aacaa7513a6b55422a74bbe7652770) tracks an exact valuation rather than scale alone, and [marked fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguishes count of occurrences from integer target coverage.
