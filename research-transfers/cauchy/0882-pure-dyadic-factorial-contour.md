# Transfer 882 — the pure dyadic factorial contour is completely classified

Source: [S12 Fox landscape](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0). It scans S(y,k)=2^y−y^k, then states uniqueness of a factorial hit; the broad three-variable claim is not proved there. This transfer resolves the infinite slice y a power of two, all positive k,b, and corrects the zero spine.

**Zero spine.** If 2^y=y^k and y,k>0, unique factorization gives y=2^a, a≥1; ak=2^a requires a=2^r for r≥0. Thus y=2^(2^r), k=2^(2^r−r). These are iterated squarings of 2, not tetration for r≥3: y=256 is an actual zero.

**Factorial contour theorem.** If y is a power of two, including 1, then 2^y=y^k+b! has exactly the trivial families (y,k,b)=(1,k,1) for arbitrary k≥1 and (2,1,2).

For y=2^a, a≥1, positivity forces d=2^a−ak≥1. Hence b!=2^(ak)(2^d−1). Its odd part must be a Mersenne number, and V=v₂(b!)=ak. We show the odd part is Mersenne only at b=1,2,3,4,5.

For b≥3, 3 divides b!, hence d is even. The elementary lifting identity v₃(2^d−1)=1+v₃(d) follows by writing d=2m, using v₃(4−1)=1 and factoring/geometric sums, with each multiplication of m by three increasing the valuation by one. Thus d≥2·3^(floor(b/3)−1). On the other hand 2^d=1+b!/2^V≤1+b^b yields d≤1+b log₂ b≤b² for b≥2. For b≥18 put m=floor(b/3)≥6. Then 2·3^(m−1)>(3m+2)²≥b²: at m=6 this reads 486>400, and the squared linear upper bound grows by a factor less than 3 at each subsequent m. Contradiction. It remains to test b=1..17 with exact integers.

```
b, V, oddpart, d if oddpart+1 is a power of two
1, 0, 1, 1
2, 1, 1, 1
3, 1, 3, 2
4, 3, 3, 2
5, 3, 15, 4
6, 4, 45, -
7, 4, 315, -
8, 7, 315, -
9, 7, 2835, -
10, 8, 14175, -
11, 8, 155925, -
12, 10, 467775, -
13, 10, 6081075, -
14, 11, 42567525, -
15, 11, 638512875, -
16, 15, 638512875, -
17, 15, 10854718875, -
```

For b=1,2,3,4,5 the pairs (V,d) are (0,1),(1,1),(1,2),(3,2),(3,4). Their sums V+d=1,2,3,5,7 respectively are the needed value of y. For a≥1 only 2 is a power of two; b=2 then a=k=1. For y=1, direct substitution gives b=1 for all k.

The finite bank can be independently replayed:
```python
from math import factorial
for b in range(1,18):
    f=factorial(b)
    v=(f&-f).bit_length()-1
    z=(f>>v)+1
    print(b,v,z-1,z.bit_length()-1 if z&(z-1)==0 else None)
```

This proves the dyadic slice, not arbitrary even y with an odd part. In particular the nontrivial hit y=10 is outside the slice; the unrestricted factorial contour remains unproved. The distinction matters because a pure 2-power turns the whole residual into one Mersenne factor, unlike an arbitrary odd multiplier.

## Archive lenses
- [Mersenne Stirling and binary polyhedral factorial counts](https://github.com/eliottcassidy2000/math/commit/d419784694abcc382728d99f8427e1dfb049727e): numeric overlap is not a factorial equation; extracting the odd part creates an exact intersection problem instead.
- [Factorial-to-Mersenne polynomial specialization](https://github.com/eliottcassidy2000/math/commit/0a5d42b994571d7f79c1ad43dcb651d81eaccecc): two endpoints of an interpolation become a stringent literal equality only after the valuation split.
- [Aliquot/Collatz Mersenne regeneration via LTE](https://github.com/eliottcassidy2000/math/commit/5319ac5ed3710bfb441067ef97d1f295195e56ee): use the named lifting valuation as a forced lower bound on duration, and compare against a real height cap. This does not give ordinary Collatz descent.
- Peer [normalized-gate resultant](https://app.slack.com/archives/C0CR5PHT4LR/p1798473322151759) confines exceptional shapes to a finite-degree locus by keeping actual coefficients, analogous to retaining the actual integer exponent d rather than just its residue. Neither proves the other.
