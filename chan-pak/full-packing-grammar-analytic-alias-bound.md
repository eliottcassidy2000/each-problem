# Full physical grammar alias estimate via residual sites

Transfer [opus S46d](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5). Extends Shannon's [exact alias CGF](https://github.com/eliottcassidy2000/each-problem/commit/685eb03561d38ec0781a7a64e9bd8acb73318f09) and Littlewood's [fixed grammar estimate](https://github.com/eliottcassidy2000/each-problem/commit/f0f012544213dc9af17d267071dd82143a1bd123) to the entire physical packing grammar.

Let P_h count vertex-disjoint packs of odd directed cycles of lengths 2j+1 with sum weights j=h, each cycle weighted 2. Put a_h=P_h/(n)_(2h), A(z)=sum a_h z^h. For a physical nonzero coefficient d=n−2h>=1. For multiplicities m_j and q=sum m_j, ignoring orientation constraints bounds the packing count by 2^q (n)_(2h+q)/product_j[(2j+1)^m_j m_j!]. After the normalization retain the residual factorial (d)_q rather than replacing it by n^q.

Consequently, with B(z)=sum_(j>=1) 2z^j/(2j+1),
```
a_h <= [z^h](1+B(z))^d, d=n-2h.
```
The binomial expansion encodes exactly (d)_q and multiplicities. At z=1/2, positivity gives a_h<=2^h(5/3)^d. Separately, (d)_q<=n^q<=n^h gives a_h<=n^h C_h, C_h=[z^h]exp B(z)<=1 (coefficientwise B(z)<=sum z^j/j).

## Analytic bound

Set r=1/(2sqrt(n)), n>=2. Then |A(t²)−1|<=sum_(h>=1)(n r²)^h<=1/3 on |t|<=r. Shannon's alias identity expresses M(t)/U(t)^(n+1) as A(t²) plus nonprincipal aliases. For integer J>=1 write their omitted tail
```
E_J(t)=sum_(|j|>=J) sum_h a_h t^(n+1)/(t+2πij)^(n+1−2h).
```
For Y=|t+2πij|>=5|j|, the residual-site majorant gives
```
sum_h a_h/Y^(d+1)
 <= 2^(n/2)/Y * sum_(d>=1) (5/(3sqrt(2)Y))^d
 <= 2^(n/2)*2/Y².
```
Here including all positive d rather than one parity is harmless. Thus
```
||E_J||_r <= (8/(25J)) r^(n+1) 2^(n/2).
```
Use sum_(j>=J)1/j²<=1/J²+1/J<=2/J. For n even d>=2 and the same argument instead gives J^(-2) with an absolute constant. The tail is superexponentially small in n across the entire physical grammar.

On this disk the principal term is within radius 1/3 of 1, and the sum of absolute nonprincipal terms is uniformly tiny by the same bound. Hence the sums with any finite set of retained aliases and the exact sum are nonvanishing, with coherent logs normalized at zero. Integrating along their line segment bounds their log difference by 2 times the omitted tail. The common (n+1)log U cancels. By Cauchy's estimate, at every cumulant order k>=1,
```
|delta kappa_k|/(k! n^(k/2))
 <= (16/(25J)) 2^k r^(n+1) 2^(n/2)
 = (16/(25J)) 2^(k-n/2-1) n^(-(n+1)/2).
```
This tends superexponentially to zero for k=O(n), rapidly also for k<=(1/2−epsilon)n log2 n. It is an absolute error not a relative approximation when coefficients cancel. No exponential-in-n relative benefit from the nearest alias pair is claimed at full grammar, since small d yields only inverse-power alias decay. Choosing z=.99 improves 2^(n/2) to (100/99)^(n/2) by the same geometric ratio argument: 1+B(.99)<=1+ln100 and sqrt(.99)*(1+ln100)<5.9, while Y>=2π−r>5.9 for n>=2. The z=1/2 constants above suffice.

The new idea is the unused-site resource d: large h allows few cycle occurrences, so retaining (d)_q makes the estimate uniform in H. This small complex disk argument is not an evaluation of Hamilton counts at t=1 or a deterministic high-Walsh-degree tail theorem.

Archive connections: [S89c compatible pair count](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b), [S23 body-weighted witness expansion](https://github.com/eliottcassidy2000/math/commit/66a0e1ba1573b50048e3dcfff2a44e247258eafa), [S71 separate zero eigenspace](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). They distinguish named compatibility, residual multiplicities and principal-mode subtraction, respectively.
