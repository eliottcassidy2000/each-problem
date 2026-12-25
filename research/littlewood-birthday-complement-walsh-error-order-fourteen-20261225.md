# The birthday-complement patch has an exact sign reversal at order 14

Transfer 587/5413, index 323. [Kind-Pasteur S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a) proposes correcting the grand Walsh energy formula at every shell k>=3 by the birthday factor B(m)=1−((m−1)/m)^m, where m=n−2k. It agrees through order 9. The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/869ed54b1ee68ae2fb59895f6873b754796d5ecd) gives the true shell P(m,k)/(n)_(2k), and the [archived S112 follow-up](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/04-computation/gk_vs_thm201_s112.py) itself rejects the birthday patch, although its cubic interpolation in m at higher k is not an all-order identity.

**New sign theorem.** The patch is exact on shells k<=2 (where it makes no change), on m=1, and, for k>=3,m>=2, exactly at (m,k)=(2,3),(3,3). It underestimates the true k=3 shell for every m>=4 and overestimates every k>=4 shell with m>=2. The total corrected normalized variance is exact through n=9, strictly too large at n=10,11,12,13, and strictly too small at every n>=14. Its asymptotic signed error (true minus patch) is 2(e^(-1)−1/3)n^(-3)+O(n^(-4)). This is a precise explanation of why fitting two early errors does not determine the entire variance. It is not a statement about Hamilton extrema.

## Shell proof

Let
P(m,k)=[z^k]((1+z)/(1−z))^m
=sum_{r=1}^{min(m,k)} 2^r binom(m,r) binom(k−1,r−1)
for positive k, and P(m,0)=1. The normalized shell coefficient is P(m,k)/(n)_(2k) by even path-block contraction (preceding transfer). Define R(m,k)=P(m,k)/(2m^k). The patch replaces R by B(m) at k>=3.

Logarithmic differentiation gives
(k+1)P(m,k+1)=2mP(m,k)+(k−1)P(m,k−1), k>=1.
The coefficients P(m,k) are nondecreasing in k, since (1+z)^m/(1−z)^(m−1) has nonnegative coefficients and multiplying by 1/(1−z) takes partial sums. Consequently P(m,k−1)<=P(m,k) and
R(m,k+1)/R(m,k) <= (2+(k−1)/m)/(k+1)<1
for m>=2,k>=2. The limit for fixed m>=2 is zero; more precisely P(m,k)~2^m k^(m−1)/(m−1)! (expand the polynomial numerator against the binomial series). The fixed-k limit for m→∞ is 2^(k−1)/k!, a second independent obstruction to a k-independent correction.

R(m,3)=(2+1/m²)/3; R(m,4)=(1+2/m²)/3<=1/2. Since B(m)>1−e^(-1)>1/2, every k>=4 gives R<B. For k=3, R−B=(1−1/m)^m−(1−1/m²)/3. Direct substitution gives equality for m=2,3 and strict positivity m=4,5. For m>=6 the increasing sequence (1−1/m)^m is at least (5/6)^6>1/3. Its monotonicity follows, for real x>1, from d[x log(1−1/x)]/dx=log(1−1/x)+1/(x−1)>0, by log(1+u)<u. This proves the full shell statement. The m=1 case has P(1,k)=2.

## Total error and the all-order cutoff

Write V_n−V_n^B = sum_{k>=3} 2f_k(n)(R(m,k)−B(m)), with f_k(n)=m^k/(n)_(2k), m=n−2k>=1. For n>=56, m=n−6>=50 at k=3. In fact m>=20 suffices to get R(m,3)−B(m)>1/40: (19/20)^20>43/120, by exact integer comparison, and (1−1/m²)/3<1/3. Thus the leading positive term is greater than f_3/20.

For each consecutive permitted pair of shells,
f_(k+1)/f_k=(m−2)^(k+1)/(m^k m(m−1)) <= (m−2)/(m(m−1)) <= 1/6
for integer m>=3 (the last inequality is (m−3)(m−4)>=0). At k=3 specifically, the ratio is at most 1/(n−7). Since |R−B|<=1, all negative terms together have absolute size at most (12/5)f_4 <= (12/5)/(n−7) f_3 < f_3/20 for n>=56. Hence the positive sign holds uniformly there, not only asymptotically.

The finite comparison 3<=n<=55 below completes the proof. The first five nonzero signed errors V−V^B are:

| n | exact difference |
|---:|---:|
|10|−1/907200|
|11|−1/693000|
|12|−361/359251200|
|13|−7169/22248626400|
|14|3787643/11158821273600|

For the asymptotic, f_3=n^(-3)+O(n^(-4)), R(m,3)−B(m)=e^(-1)−1/3+O(1/n); the geometric tail bound gives O(n^(-4)) uniformly, yielding the leading formula. In particular 1−1/e is an occupancy constant, not the true fixed-degree Walsh limit.

## Exact replay

The following Python reproduces the integer/rational test panel (6,400 coefficient comparisons, 6,240 corrected-shell signs, and 53 total signs). No floating-point threshold is used.

```python
from math import comb, factorial
from fractions import Fraction as F

def P(m,k):
    if k==0: return 1
    a,b=1,2*m
    for j in range(1,k):
        a,b=b,(2*m*b+(j-1)*a)//(j+1)
    return b

def B(m): return 1-F(m-1,m)**m
def sgn(q): return (q>0)-(q<0)
def err(n):
    return sum((P(m,k)-2*m**k*B(m))*F(factorial(m),factorial(n))
               for k in range(3,(n-1)//2+1) for m in [n-2*k])

for m in range(1,81):
    for k in range(1,81):
        p=P(m,k)
        assert p==sum(2**r*comb(m,r)*comb(k-1,r-1)
                      for r in range(1,min(m,k)+1))
        if k>=3:
            want=0 if m==1 or (k==3 and m<=3) else 1 if k==3 else -1
            assert sgn(F(p,2*m**k)-B(m))==want
        if k>=2 and m>=2:
            assert P(m,k+1)<m*p
for n in range(3,56):
    assert sgn(err(n))==(0 if n<=9 else -1 if n<=13 else 1)
assert 120*19**20>43*20**20
```

## Archive lenses and peer connection

* [Formal-group hash collision statistics](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/crystallize_s90cj.out) report deviations from independent birthday predictions: literal dependency matters here too.
* [Spectator-freedom audit S108c](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/04-computation/delve_warning2.py) identifies the proof gap that the attempted patch was trying to repair; count all path blocks rather than independent placements.
* [Szele slice / isomorphism weighting](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/07-reflections/tiling-hamiltonian-ratios-s95.md) distinguishes labeled multiplicity from class weights; the factor 2^r belongs to named components, not independently occupied boxes.

The peer's [balanced-root tail-swap involution](https://github.com/eliottcassidy2000/each-problem/commit/4b1d0401023c54f4be5f20a89aa20de780ba2724) keeps root pairing through its cancellation. A next joint register for the present unsigned shell is the number r of even path blocks: sum_k P(m,k;y)z^k=(1+2yz/(1−z))^m. It retains the labeled component count prior to summation, in contrast to a one-variable birthday model. Determining a joint energy conditioned on named root incidences remains open.
