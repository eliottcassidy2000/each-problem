# Exactly the four-blocker minimizers for small reduced pair sum

Independent audit of [S558 four-blocker theorem](https://github.com/eliottcassidy2000/each-problem/commit/4ef459f39e3a17e120ea7e8e435a9e10fcd3b9b3): its counting formula, strict endpoint convention, lower bound, and example are correct. Here the entire minimum is classified.

Let a,b distinct positive speeds, D=a+b, s=D/gcd(a,b) in 3..14. A pinch is m/D with s not dividing m (the pair then has clearance at least 1/14). A nonshield c is not a multiple of D; write q=D/gcd(c,D). It rejects if ||cm/D||<1/14. Then four nonshields cover every pinch **iff** s=3, 18 divides D, one speed has residue D/2 mod D, and the other three have residues (D/18) times one choice each from the three sign-pairs {±1},{±5},{±7} modulo 18. Thus there are exactly eight unordered residue banks at each allowed D, and no other reduced-order types. Distinct positive representatives and the pair itself never coincide with these marked classes. No global LRC assertion.

## 1. Exclude a four-cover without order 2

As in the source set A(q)=2 floor((q-1)/14)+1 and d=gcd(s,q). The rejected fraction of pair-safe residues is R=(s A(q)-d A(q/d))/(q(s-1)). The source proves order3 has R<=1/3; order4 has R<=1/4 (bad indices are multiples of 4 and deleting multiples of s cannot increase this fraction, or insert d into the formula). Each of these orders yields just one mask, independent of speed choice.

Stronger uniform bound: R<=1/5 for every q>=5. Indeed q/7-1 <= A(q) <= q/7+6/7 for integer q. Consequently
R <= 1/7 + (6s/7+d)/(q(s-1)) <= 1/7+39/(14q) <=1/5 for q>=49.
The remaining s=3..14, q=5..48 constitute just 528 exact integer inequalities:
```python
from math import gcd
A=lambda q:2*((q-1)//14)+1
for s in range(3,15):
 for q in range(5,49):
  d=gcd(s,q)
  assert 5*(s*A(q)-d*A(q//d))<=q*(s-1)
```
All passed. A four-cover without order2 can thus cover at most 1/3+1/4+2/5=59/60 of the pinches, even optimistically. If one of the low orders is absent or duplicated, the bound is smaller. Hence order2 is compulsory; repeating it cannot cover anything additional.

## 2. On odd remaining marks, force s=3

Order2 removes precisely the even indices. If s is even no odd marks were excluded by the pair. A spectator of odd order rejects A(q)/q there, at most 1/3 for order3 and 1/5 for higher odd orders. An even order rejects a fraction B(q)=4 floor((q+13)/28)/q among odd indices; B<=1/4, by the source's minimal even q tariff. So even s allows at most 1/3+2/4<1 by three masks.

If s is odd, odd q has the ordinary fraction R because parity is independent of both q and s. For even q, conditioning on s not dividing the odd index costs at most s/(s-1). When s>=5, each even order thus rejects at most 5/16; each odd order except the single possible order3 mask rejects at most 1/5. Three masks can cover no more than 1/3+2(5/16)=23/24. Thus s=3.

## 3. At s=3, force the three order18 masks

Odd q=3 rejects no surviving marks, and all higher odd q reject at most 1/5. For even q with gcd(q,3)=1, the restriction s not dividing m is independent of the q-phase, so its fraction remains B(q)<=1/4.

The remaining even q are multiples of 6. Their conditional fraction is at most 3 B(q)/2=6j/q with j=floor((q+13)/28). If j=0 nothing is rejected. If j=1, the smallest such q is 18, where the upper bound is 1/3; every larger q gives strictly less. For j>=2, q>=28j-12 and the ratio is <=6j/(28j-12)<1/3. Hence every additional mask is at most 1/3 and equality requires q=18. To cover all odd marks three masks must each attain 1/3 with pairwise disjoint rejection sets.

At q=18 the strictly bad odd residues are exactly ±1, and none is removed by the 3-divisibility exclusion. A unit numerator a' mod18 yields rejected m≡±(a')^(-1) mod18. The odd pair-safe residues are the six units, so the three masks partition iff the speeds run across all three unit sign pairs. This also proves sufficiency. Lifting from mod18 to the D-grid preserves every mask, since D is divisible by18. This establishes the claimed exact eight residue banks.

## Cross-archive interpretation

The [fractional obstruction at grid45](https://github.com/eliottcassidy2000/each-problem/commit/f62f7cfa9fff4b96c2f1a4d1a5fe8455896ddc23) has no such tight disjoint certificate; here the 59/60 deficit forces structure and the final equality conditions recover it. Archive lenses: [literal bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [CRT occupancy aliases](https://github.com/eliottcassidy2000/math/commit/8339f0c5a71c4842e16f22dc0ecef167291cc48b), [blind-erasure wheel](https://github.com/eliottcassidy2000/math/commit/337a419b1407e25f33f996ba584646dbd220185a).
