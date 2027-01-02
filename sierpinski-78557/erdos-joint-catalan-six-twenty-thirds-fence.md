# Explicit 6/23 Proth factor-height bound via a joint Catalan tariff

For an odd positive noncube k, L=ceil(log2(2k)), n>=10000 L and composite N=k2^n+1, every proper nontrivial divisor p satisfies
```
23 v_2(p-1) <= 6n+120L.
```
This improves the 5/19 factor-height slope. It is not a primality witness or a proof of Sierpinski minimality. The new input is the JOINT capacity of a positive second carry: it supplies a stronger bound on the small denominator z than estimating the preceding Catalan remainder alone.

Use the [explicit 5/19 bound](https://github.com/eliottcassidy2000/each-problem/commit/2eb9f0308ca8e378bc476ca0a7852c84f480341a) and its prior two-carry setup. Write h=v_2(p-1), d=n-3h, r=h-d, R=2^r, U=2^d, H=RU=2^h. Suppose for contradiction 23h>6n+120L. Equivalently 5r>d+120L. The 5/19 bound says d>=4r-100L. Since n=4d+3r and d<5r, r>n/23>=434L. Hence d>3r, R is larger than any constants below, and U<R^5 2^(-120L).

Let a be the smaller odd coefficient of the two factors. We know a<=2kU. The previous exact product identities give
```
az=kU+m, a²=Hm+z, m=(a³-kU)/(1+aH)>0,
m z² < 4k² U/R, m<kU.
```
All a,m,z are positive odd integers. Define q=(m²-z³)/U, which is integral since H is divisible by U. Then Rv=2km+q with integer v, and m z²=k²(U/R)+v.

### Sign and joint improvement

The zero q case would give h=d+1, as already excluded. If q<0, z³>=U, so the joint bound gives m<4k² U^(1/3)/R and |q|<8k³ U^(1/2)/R^(3/2) (use z<C=2k sqrt(U/R)). Consequently
```
|2km+q| < 8k³[U^(1/3)/R+U^(1/2)/R^(3/2)] < R,
```
where the two terms are bounded respectively by R^(2/3)2^(-40L) and R2^(-60L), and 8k³<=2^(3L). Divisibility forces v=0, impossible since m z² is odd while k² U/R is even. Thus q>0. In particular m²>=U, so m>=sqrt(U), and the joint capacity yields the much stronger estimate
```
z² < 4k² sqrt(U)/R.
```
This is the extra saving compared with a sequence of independent Catalan remainder bounds.

### Exact Catalan remainders

Write F(s)=(1-sqrt(1-4s))/2=sum_{j>=1} Cat_(j-1) s^j, where Cat_j=(1/(j+1))binom(2j,j). The physical smaller root a of a(H z-a)=kHU-z gives
```
m=H z² F(k/(R z²)-1/(R²U²z))-kU.
```
Both arguments lie in [0,1/8] because R>=8k and the product of the two factor coefficients is positive. Thus |F'|<2. For i>=1 let
```
T_i=m z^(2i) - sum_{j=1}^i Cat_j k^(j+1) (U/R^j) z^(2i-2j).
```
This is the positive pure Catalan tail P_i minus a nonnegative perturbation E_i. The following two-sided estimates follow directly from Cat_j<=4^j, the first omitted term, a geometric series of ratio <=1/2, and the derivative bound:
```
k^(i+2) U/(R^(i+1) z²) <= P_i
P_i <= 2·4^(i+1) k^(i+2) U/(R^(i+1) z²)
0 <= E_i <= 2 z^(2i+1)/(RU).
```

At i=3, use z²<4k² sqrt(U)/R:
```
E_3 <256 k^7 U^(3/4)/R^(9/2)
    <256 k^7 R^(-3/4) <1.
```
Since d>3r, U/R^j is an even integer for j<=3, so T_3 is an odd integer. A positive P_3 and E_3<1 imply T_3>-1, hence T_3>=1. It follows that P_3>=1, yielding
```
z² <=512 k^5 U/R^4.
```

At i=4 use this stronger estimate:
```
E_4/P_4 <= 2 z^11 R^4/(k^6 U²)
        <= 2·512^(11/2) k^(43/2) U^(7/2)/R^18
        < 2·512^(11/2) k^(43/2) R^(-1/2) <1.
```
The last inequality holds since r>434L. Thus T_4>0. Its upper bound is
```
T_4 <= P_4 <=2048 k^6 U/R^5.
```
If d>=4r, T_4 is integral and the last expression is <2048 k^6 2^(-120L)<1, impossible. If d<4r, multiply T_4 by 2^(4r-d) to clear all denominators. It is a positive integer but its upper bound becomes 2048 k^6/R<1. Again impossible. This proves the stated 6/23 ceiling.

All cutoff inequalities are deliberately generous. The significant advance is positivity of q up to the excluded 5r boundary, then the joint m z² bound with m>=sqrt(U). Both are exact consequences of the same arithmetic factorization, and not assumptions about random primes. To pass this next threshold one needs a genuine improvement of the negative-q branch or a different signed remainder, not another unconditional extrapolation of the positive Catalan terms. All five remaining k are odd noncubes; no candidate is eliminated as a Sierpinski number by the height fence alone.
