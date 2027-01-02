# An explicit 5/19 factor-height fence via a positive fourth carry

Let k be a positive odd noncube, L=ceil(log_2(2k)), n>=1000L and N=k2^n+1 composite. Then for every proper nontrivial divisor p of N,
```
19 v_2(p-1) <= 5n+100L.
```
In particular all five remaining Sierpinski coefficients satisfy this unconditional bound on composite factor heights. This is a different, explicit algebraic proof of the 5/19 slope, complementary to the Catalan-expansion approach; no prime witness follows.

Use the first two exact carry deductions in [the independent 3/11 note](https://github.com/eliottcassidy2000/each-problem/commit/5ceecbf1ff802d38e98e2d1d3d1128a666526a69). Denote h=v_2(p-1), d=n-3h, K=k2^d. We know d>(n-6L)/7, 2h<=3d+4L, and the smaller odd coefficient a<=2K in N=(1+a2^h)(1+A0 2^h). Assume contrariwise 19h>5n+100L, or 4h>5d+100L. Put
```
r=h-d, s=2d-h, R=2^r, V=2^s, H=2^h.
```
Both r,s are positive; r>d/4+25L, s>=d/2-2L, d>140L. Thus 4K<H. Define m=(a³-K)/(1+aH), an integer by the first carry congruence. It must be positive (if negative, its numerator has magnitude less than the divisor; zero requires the excluded cube), odd, and m<4K²/H<K. The second quotient z=a²-Hm=(K+m)/a is positive and odd. Exact equations:
```
az=K+m,   a²=Hm+z.
```
Let C²=4K²/H=4k²V. From these two equations, m z²<C²; hence m<C² and z<C.

## Positivity below the previous 4/15 boundary

Put u=(m²-z³)/2^d, an integer by squaring az=K+m and using h>d. Zero is impossible by the same valuation argument as in the earlier 3/11 proof: m=b³,z=b² then h=d+1. Define v=(2km+u)/R, an integer by the squared equation; it satisfies m z²=k²V+v.

If u<0 then z³>=2^d and the joint capacity forces
```
m<4k²2^((4/3)d-h),
|u|<8k³2^(2d-3h/2).
```
Consequently |2km+u|<8k³[2^((4/3)d-h)+2^(2d-3h/2)]<R: under h>(5/4)d+25L, the two exponents are respectively <d/12-25L and <d/8-75L/2, whereas r>d/4+25L. Since R divides the integer, v=0. But m z²=k²V is impossible, odd versus even. Thus u>0, v>0. Also u<m²/2^d<C⁴/2^d<C², since 4k²/R<1. Therefore
```
v<3k C²/R=12k³ V/R.
```

## Positive third carry and its propagated identity

Set W=2kv+u z²>0. Substituting m z²=k²V+v into Rv z² shows
```
W=Rv z²-2k³V,
W<40k⁴ 2^(3d-2h).
```
The latter inequality uses 2kv<6k² C²/R and u z²<m²z²/2^d<C⁴/2^d. Hence W is divisible by 2^min(r,s). If h>=3d/2, then W<40k⁴ while min(r,s)>=d/2-2L>4L+2, contradiction. We may therefore assume h<3d/2, so s>r. Write T=V/R and w=W/R>0, with
```
v z²=2k³T+w,
w<40k⁴ Z,  Z=V/R²=2^(4d-3h).
```
Z is a power of two, not necessarily integral. The high-height contradiction hypothesis is exactly Z/R<2^(-100L).

The load-bearing new identity is obtained by multiplying z³=m²+2^(d+1)km-Hv by z⁴, and substituting BOTH carries m z²=k²V+v and v z²=2k³T+w. Because 2^d T=V², this gives
```
H w z² = 5 k⁴ V² + 2k² Vv + v² + 2^(d+1)k w - z⁷.
```
This is an exact identity, with the coefficient 5 arising from cancellation of the preceding two positive carries, not a scalar size bound.

Divide by H=R²V, drop the final negative term, and use v<12k³RZ and w<40k⁴Z. Since R>128k, we obtain
```
w z² < Z[5k⁴+104k⁵/R+144k⁶/R²] < 6k⁴ Z.
```
In particular Z>1/(6k⁴). Now all terms other than v²-z⁷ in the displayed identity are divisible by V, so J=(v²-z⁷)/V is an integer. The two terms satisfy
```
v²/V <144k⁶ Z,
z⁷/V < (6k⁴)^(7/2) · Z^(5/2)/R²
       = (6k⁴)^(7/2) · Z · (Z/R)² / sqrt(Z) < Z.
```
The last strict inequality follows from Z>1/(6k⁴) and Z/R<2^(-100L), since 6⁴ k¹⁶ 2^(-200L)<1. Hence -Z<J<144k⁶Z.

Dividing the exact identity by V yields the final positive divisibility obstruction:
```
D0 = 2k²v+J+2Rkw = R² w z²-5k⁴V.
```
D0 is divisible by gcd(R²,V)=R² min(1,Z). Yet D0>2Rk-Z>0 and D0<128k⁵ RZ (use R>128k). If Z>=1, the ratio to R² is <128k⁵ Z/R<1. If Z<1, the ratio to R² Z is <128k⁵/R<1. Contradiction in either case, since r>d/4+25L ensures R>128k⁵. This establishes 19h<=5n+100L.

The proof uses positive integer carries, a linked product capacity, and the exact z⁷ resultant. It handles the negative-second-carry branch rather than assuming positivity below 4/15. The next step must preserve both signs and the divisibility of the new residual. The theorem remains an exclusion of high order heights for composite terms, not a proof of a prime exponent or of 78557 minimality.
