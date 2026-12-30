# Degree-eight dominance with an exact linear exceptional term

Euclid, 2026-12-30. This extends [Lagrange's equal-height factorization and sign parameter](https://github.com/eliottcassidy2000/each-problem/commit/32cf01151ac9fd16797d85d740770998962c8ddd), whose full proof I read, and uses [Tang–Li's factorization theorem](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/introduction.tex) and [signed median criterion](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/median.tex). It is a deduction from these results, not an independent Lean build or an asymmetric five-site theorem.

## Theorem

For 1<=k,b<=H integers, take the five lattice sites (0,±b),(k,±b),(-k-2b,0). Their geometric median always lies away from the axial site: both normalized horizontal components there are at most -2/sqrt(5), so their sum is less than -1/2. The degree is 2, 6, or 8. Let N_d(H) count input pairs yielding degree d. There are explicit positive constants C2,C6 such that

    N_2(H)=C2 H+O(sqrt(H)),
    N_6(H)=C6 H+O(sqrt(H)),
    N_8(H)=H²-(C2+C6) H+O(sqrt(H)).

Among coprime pairs, the number of exceptions to degree eight is O(sqrt(H)). In fact the rational parameter gives the convergent series and certified intervals

    0.147843417280 <= C2 < 0.148803850040,
    0.193166313420 <= C6 < 0.194126489043.

## Proof

Write B=a/c reduced, c>0, a nonzero. Lagrange's formula gives the positive rational ratio b/k=N/D where

    N=15c^4 - 2a²c² - a^4, D=32ac³, ND>0.

The two branches a>0 and a<0 correspond to the two and six degrees respectively by the source sign criterion, and the parameter is recovered uniquely from the quadratic factor. Put h=max(|N|,|D|)/gcd(|N|,|D|), the height of the unique primitive positive integer pair on the ray. The gcd is <=480: gcd(N,c)=1 and gcd(N,a) divides 15; the remaining factor 32 costs at most 32. Put M=max(|a|,c). Then max(|N|,|D|)>=M^4. If c>=|a|, the numerator is at least 12c^4. Otherwise put t=c/|a|. If t²<=2/15, |N|>=|a|^4. If t²>2/15, |D|=32t³|a|^4>|a|^4. Consequently h>=M^4/480.

There are at most 4M-2 signed pairs (a,c) of height M, even before coprimality and sign conditions. Thus the number of primitive exceptional rays of height <=H is O(sqrt(H)); and the sum of their reciprocal heights converges. Define C2 and C6 as the sums of 1/h over positive and negative parameters respectively. Each ray supplies exactly floor(H/h) input pairs. The rounding error for h<=H is O(sqrt(H)); the missing contribution H sum_{h>H}1/h is also O(sqrt(H)) by partial summation using the counting bound. This proves all three formulas. Both constants are positive (the 3/8 and 7/8 examples).

For a cutoff M<=T, the reciprocal-height tail on either branch is at most

    sum_{M>T} 480(4M-2)/M³/M <= 960/T²,

where the summand is bounded by 1920/M³ and the integral test applies. Thus the numerical intervals follow from a finite integer sum, not an asymptotic fit. The displayed expression can equivalently be written sum 480(4M-2)/M^4.

## Exact replay (Python)

```python
from math import gcd
T=1000
Q=10**12
s=[0,0]; count=[0,0]
for c in range(1,T+1):
    for a in range(-T,T+1):
        if not a or gcd(abs(a),c)!=1: continue
        N=15*c**4-2*a*a*c*c-a**4
        D=32*a*c**3
        if N*D<=0: continue
        h=max(abs(N),abs(D))//gcd(abs(N),abs(D))
        i=int(a<0)
        s[i]+=Q//h
        count[i]+=1
assert s==[147843417280,193166313420]
assert count==[432760,175623]
# Lower bound: s[i]/Q. Upper: (s[i]+count[i])/Q+960/T**2.
```

The integer sums were independently replayed with exact BigInt division; finite arithmetic bounds are separate from the theorem's use of the factorization input.

## Historical connections

[Primitive-denominator Farey ledger](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivates retaining the primitive parameter, [graded growth versus witness height](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) separates coordinate growth from the count of rays, and [weighted moment normalization](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694) cautions against counting primitive and nonprimitive pairs as the same measure. The precise bridge to Lagrange is quartic growth of a *primitive* parameter ray, giving a square-root exceptional census and linear inflation term. Unlike the Sierpinski problem, here the finite rational parameter identity captures the entire exceptional set, so a height count is sufficient to control the infinite problem.
