# Complete Mersenne-head reciprocal-loop rigidity
2026-12-30. Chronological transfer 745, S332 index5392.

The [archived reciprocal-cycle theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/RECIPROCAL_CYCLE_RIGIDITY.md) studies the positive odd head H and odd integer multiplier p>=3 in the normalized affine loop C_(p,j)(H)=pH, C_(p,0)(pH)=H, where C_(p,j)(x)=(2^j(x+1)-1)/p. The exact equation is
    (p^2-2^j)H=2^j-1.
The archive excludes even j for all heads, proves rigidity at H=7, and leaves existence at the other Mersenne heads open. Here all Mersenne heads are settled.

## Theorem
If H=2^a-1, a>=1, the only positive reciprocal loop in this grammar with p>=3 odd and j>=1 is (H,p,j)=(7,3,3).

For a=1, the equation would give p^2=2^(j+1)-1, which is 3 mod 4.

For a>=2, divisibility H | 2^j-1 forces a | j. Indeed if j=qa+r, 0<=r<a, reduction gives 2^r-1=0 mod 2^a-1; for r>0 this is strictly between zero and the modulus. The archive's Vieta descent excludes even j, so a and k=j/a are odd. Put q=2^a, k=2b-1 with b>=1. Rewriting the equation,
    p^2=(q^(2b)-1)/(q-1)
       =(q^b+1) [1+q+...+q^(b-1)].
The two factors are odd and coprime: the second divides q^b-1; gcd(q^b+1,q^b-1)=1 for even q. Each factor must therefore be an integer square. In particular q^b+1=u^2 with u odd >=3. Thus
    (u-1)(u+1)=2^(ab).
Both factors are powers of two and differ by exactly two. The only possibility is 2 and 4, so u=3 and ab=3. Since a>=2, a=3,b=1, and j=a(2b-1)=3. Direct substitution yields p=3. This eliminates every other Mersenne head, not merely multiple multipliers at one head.

## A larger one-candidate head sector
For any H of the form H+1=2^a c^2 with c positive odd and a odd, there is at most one reciprocal loop, and a bounded list of one candidate follows from the ordinary Pell fundamental unit. A necessary condition by the archive is H=7 mod8, so H is nonsquare and a>=3. j must be odd. The equation becomes
    x^2-Hp^2=1, x=c*2^((a+j)/2).
Write x0+y0 sqrt(H) for the least positive nontrivial Pell unit. Every positive solution is a positive integral power of this unit, by the standard unit reduction. If x0 is odd, every x-coordinate is odd by the recurrence, impossible. If x0 is even, every even-power x-coordinate is odd (x_(2t)=2x_t^2-1). For odd r, the Chebyshev polynomial T_r(X)/X has integer coefficients and odd constant (derivative T_r'(0)=(-1)^((r-1)/2)r), so v2(x_r)=v2(x0). Hence the sole candidate is
    j=2 v2(x0)-a.
If j<1 or not odd, none. Otherwise test the original integer quotient p^2=2^j+(2^j-1)/H for an odd integer square >=9. This is a one-candidate classification after standard Pell-unit computation, not a bound on that computation uniform in H. The Mersenne result above avoids Pell-unit computation entirely.

## Exact finite control
Enumerating a=1..32, j=1..128, checking H divisibility and then the integer square root gives only (a,j,p)=(3,3,3) (4096 head/exponent checks). The factorization proof supplies the unbounded result.

Three additional archived mechanisms: the [commuting diamond](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md) has an exact same-ready-state loop but its scalar recurrence is a different dynamical object; the [primitive gcd guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/PRIMITIVE_GUARDS_AND_SCARCITY.md) retain divisor permanence through actual moves; the [three-register odometer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/EIGHT_BIT_ODOMETER.md) distinguishes arithmetic addition from an enacted finite-state carry. The [peer's first-clearance distribution](https://github.com/eliottcassidy2000/each-problem/commit/d5c2a86ac3d321c474929fda7805421b0eb35d5d) likewise distinguishes what happens exactly at return from subsequent surplus.

No classification of arbitrary odd heads, no proof for ordinary 3x+1, and no Chan-Pak realization result is claimed.
