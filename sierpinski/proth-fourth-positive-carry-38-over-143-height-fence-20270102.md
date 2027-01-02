# Fourth positive carry: a 38/143 composite-factor height fence

For odd noncube k>=3, write L=ceil(log2(2k)). If n>=1000L and N=k*2^n+1 is composite, then every prime p dividing N has

    143 v2(p-1) < 38n+80L.

The asymptotic coefficient 38/143 = .2657342657... improves the earlier 1/3, 2/7, 3/11 and 4/15 fences. This is a composite-factor obstruction, not a prime witness. The five unresolved Sierpinski lanes all have odd noncube multipliers. The proof builds on the independently developed product/small coefficient and positive third-carry methods; the new part is the z^11/w^2 fourth resultant and elimination of its exact-zero branch.

## First two carries and hypotheses

Set h=v2(p-1). Since N=1 mod 2^n, the cofactor has the same height h if h<n. If h>=n then both factors are >=2^n+1, impossible for k<2^n. Write the factors as 1+2^h x, 1+2^h y with x,y odd positive, swapping if needed to have x<=y. If 2h>n, x+y is divisible by 2^(n-h), so xy>=x+y-1 and k>=1+2^h-2^(2h-n)>=1+2^(h-1), impossible for n>=2L. Thus 2h<=n. Put t=n-3h and z=(x+y)/2^h, an integer by the product equation. As y>=2^(h-1)z we have xz<2k2^t, x<2k2^t, and

    k 2^(n-2h) = 2^h xz + z - x^2.

The smaller factor 1+2^h x divides x^3-k2^t if t>=0, or 2^(-t)x^3-k if t<0 (multiply the product by x suitably and reduce 2^h x=-1). Neither difference is zero since k is odd noncube. If t<0, inequality for the nonzero multiple yields 2^h<4k^2, impossible when h>n/3 and n>=1000L. If t>=0, it gives 2^h<max(x^2,k2^t/x)<=4k^2 2^(2t), hence 7h<2n+2L, and t>(n-6L)/7>142L.

Suppose the asserted fence fails: 143h>=38n+80L, equivalently 29h>=38t+80L. In particular h>t+10L since t>142L. Define

    m=(x^2-z)/2^h,   K=k2^t,   xz=K+m.

The product gives integral m. Since z<2k2^t<2^h, m>=0; equality forces xz=x^3=K and hence k a cube. Thus m>0. Both m,z are odd. The essential joint bound is

    m z^2 < (2k)^2 2^(2t-h) = C^2,   C>1.

Squaring xz gives

    2^h m z^2 = K^2+2Km+m^2-z^3.

Therefore u=(m^2-z^3)/2^t is integral. If u=0, then z=s^2,m=s^3 for odd positive s, s^2|k and x=s+(k/s^2)2^t; the valuation of x^2-s^2 is t+1, contrary to h>t+10L. So u!=0. Since m<C^2,z<C, |m^2-z^3|<C^4, giving 2h<3t+4L. In particular h<2t, since t>142L.

## Positivity in the upper regime

Set A=2^(h-t), V=2^(2t-h). The squared identity gives

    v=(2km+u)/A = m z^2-k^2 V,

an odd integer. If u<0, z^3>=2^t, so m<2^(2L+4t/3-h), |u|<2^(3L+2t-3h/2). Therefore

    |2km+u| < 2^(3L+1 + max(4t/3-h,2t-3h/2)) < A.

The final strict inequality follows from 29h>=38t+80L: 2h>7t/3+3L+1 and (5/2)h>3t+3L+1. The divisible numerator would be zero, impossible because v is odd. Thus u>0 and v>0.

The third positive carry satisfies

    W=2kv+u z^2 = A v z^2-2k^3 V >0.

Also m/2^t <4k^2/A<1; v<(2k+1)m/A and u z^2 < m C^2/2^t=4k^2m/A. Hence W<12k^2 m/A <48k^4 V/A.

If h>=3t/2 then V<=A and V divides W, so V<=W<48k^4 V/A, contradicting h>t+10L. Consequently h<3t/2, and A divides V and W. Put

    B=V/A=2^(3t-2h) (even),   w=W/A>0.

We have 2^t=A^2 B, and W<12k^2m/A implies m>A^2 w/(12k^2). Since m z^2<C^2=4k^2 AB, both w and z^2 satisfy

    w < 48k^4 B/A,     z^2 < 48k^4 B/A.

These are coupled bounds; bounding z and m independently would lose the improvement.

## Fourth resultant

The exact equations give

    v z^2 = 2k^3 B+w,
    m z^4 = B T+w,  T=k^2 A z^2+2k^3,
    u z^4 = A w z^2 - 4k^4 B - 2kw.

Insert the last two into 2^t u=m^2-z^3, multiplied by z^8:

    A^2 B z^4 (A w z^2-4k^4 B-2kw) = (BT+w)^2-z^11.

Thus B divides w^2-z^11. Let J=4t-3h, so B/A=2^J, and 48k^4<2^(4L+2). The preceding bounds give

    max(w^2,z^11) < 2^(22L+11+(11/2)max(J,0)).

We show this is strictly below B. If J>=0, then (3t-2h)-(11/2)J=(29h-38t)/2>=40L>22L+11 (L>=3). If J<0, w>=1 and w<48k^4 B/A give log2 B>h-t-4L-2. Since t>142L and h>38t/29, this is >22L+11. Consequently the divisible difference is exactly zero.

Now w^2=z^11 implies w odd (z odd). Divide the last displayed identity by B, canceling w^2-z^11:

    A^2 z^4 (A w z^2-4k^4 B-2kw) = BT^2+2T w.

But T has v2=1 (A is divisible by 4, k odd), B is even, and w odd. The right side has valuation exactly 2; the left side is divisible by A^2, with v2>=4. Contradiction. This proves the global factor-height fence.

## Scope

No assumption of prime-pair statistics, no factorization of the giant candidate, and no inference from a finite covering bound to minimality. The fourth carry uses a positive physical mark to remove the exact perfect-power exceptional case. In a full-height base-3 Proth/Fermat search it enlarges the forbidden band for a composite return. It does not prove that any of the five terms has a prime witness.

Earlier arithmetic proof-move references: [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [exact value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). 
