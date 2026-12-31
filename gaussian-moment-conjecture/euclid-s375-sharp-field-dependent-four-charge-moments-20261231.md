# S375: sharp field-dependent four-charge moment clocks

2026-12-31, Euclid archive pass 739, index 4450. Read [Klein S375, THM-1730](https://github.com/eliottcassidy2000/math/commit/3bee7223b9a5b229f8588b155848f10b03ee791a), including the exact script and output. It proves the indicated family by Gröbner elimination up to moment eight. Here is a direct elimination with sharp cutoffs and actual witnesses over Q, R, C. No general Gamma bridge is assumed.

Use standard complex Gaussian Z, W=conj(Z), E[Z^j W^k]=δ_jk j!. The actual pinned family is
```
P=aZ²+bZ+fZ²W+cW+dW²
```
with +1 charge coefficient b+f|Z|². A constant term may be added; first moment kills it. The all-zero positive-moment locus is exactly the one-sided charge locus. More precisely, the minimum uniform number of initial moments detecting a non-one-sided or nonzero-constant member is **4 over Q, 5 over R, 6 over C**. For f=0 the sharp number is 4 over every one of these fields.

## 1. Exact low-degree identities

Put x=ad, y=bc, z=fc, M_j=E[P^j]. Direct multinomial expansion gives
```
M1=0,
M2=4x+2y+4z,
M3=6[d(b²+6bf+12f²)+ac²],
M4=144x²+144xy+576xz+12y²+72yz+144z².
```
Thus M2=0 gives y=-2x-2z, and then M4=48(z²+5xz-2x²).

If c!=0, the charge change Z→cZ, W→W/c preserves every Wick moment; it makes c=1 and replaces a,d,b,f by ac²,d/c²,bc,fc. Work in this chart. If x=0 then M4 forces z=0, M2 forces y=0, and M3 forces a=0. The remaining coefficients have negative charges only.

If x!=0 then r=z/x satisfies r²+5r-2=0, b=-2x(1+r), f=xr. In particular over Q it is immediately impossible. Over C or R, d!=0. Set T=b²+6bf+12f². The equation M3=0 gives a=-dT, hence a²=-xT, with
```
T=x²(12-24r).
```
The fifth moment, after these substitutions, is exactly
```
M5 = 1440*d*x³*(57r-22).
```
Indeed the ten balanced count terms in M5 give
```
M5/d = [14400f³+7200bf²+1440b²f+120b³]
       -T(480f+120b)
       +x(21600f²+7200bf+720b²)-720xT.
```
Reduce modulo r²+5r-2 to obtain the displayed linear polynomial. Its quadratic norm is 1440²·256=23040², nonzero. Hence M5 cannot vanish in this branch.

## 2. The branch which forces the sixth moment

If c=0, M2 forces ad=0. If d=0, only positive charges remain. Otherwise a=0; M3=6d(b²+6bf+12f²). Over R and Q the quadratic is (b+3f)²+3f², so b=f=0. Over C, if f=0 then b=0; otherwise s=b/f satisfies s²+6s+12=0. The active charges are now exactly +1 and -2. Only multiples of three can be balanced, but
```
M6 = d² f⁴ (360s⁴+7200s³+64800s²+302400s+604800)
   = 60480 d² f⁴ (s+4).
```
The last factor has norm 4 (the full scalar norm is 120960²), nonzero. Thus no two-sided member survives M1..M6. The one-sided locus does have all moments zero, and is Mathieu–Zhao harmless: multiply P^m by any fixed polynomial Q, whose finitely many charges cannot balance the growing strict-sign charge support for all sufficiently large m. This proves the family-scoped GMC implication.

## 3. Sharp witnesses

- Rational: (a,b,f,c,d)=(1,2,0,4,-4) gives M1=M2=M3=0, M4=-1536. The rational upper bound 4 follows because r²+5r-2 has no rational root, and the c=0 branch is positive definite. The same example proves sharpness for f=0 over C/R/Q, because z=0 then M4=-96x² and M3 kills the remaining nonzero cross-pair.
- Real: choose r=(-5+√33)/2, x=-1, c=1, b=2(1+r), f=-r, T=12-24r>0, a=-√T, d=1/√T. M1..M4 vanish and M5=1440dx³(57r-22) is nonzero. No complex coefficient is needed for this five-clock.
- Complex: take a=c=0, d=f=1, b=-3+i√3. The +1 vs -2 balance means M1,M2,M4,M5 vanish; M3=0 by the quadratic. M6=60480(1+i√3) is nonzero. This proves the extra sixth rung is necessary and identifies its precise missing field extension.

For f=0, an added constant g is killed by M1=g; for the nonconstant shell adding a constant likewise does not change the stated sharp cutoffs.

## 4. Exact check and connections

The integer multinomial generator below confirms every displayed coefficient and both reductions; I enumerated all balanced count monomials at m=3..6 (4,6,10,16 respectively). Quadratic ring reductions give M5/dx³=(-31680,82080) in the basis 1,r and M6/d²f⁴=(241920,60480) in basis 1,s.
```python
from itertools import product
from math import factorial
from collections import defaultdict
for m in range(2,7):
    out=defaultdict(int)
    for a,b,f,c in product(range(m+1), repeat=4):
        d=m-a-b-f-c
        if d<0: continue
        p=2*a+b+2*f; q=f+c+2*d
        if p!=q: continue
        out[a,b,f,c,d]=factorial(m)*factorial(p)//(
            factorial(a)*factorial(b)*factorial(f)*factorial(c)*factorial(d))
    print(m, dict(out))
```
Three archive lenses: [sharp all-dimensional quadratic Gaussian horizon](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7), [frozen-sign physical width-four charge certificate](https://github.com/eliottcassidy2000/math/commit/59a366d2e61c1a42a991a0a1a288834e7976c2cf), [quadratic Gaussian Walsh pair weights](https://github.com/eliottcassidy2000/math/commit/ee8db5aac146cd06bd432f44fe8d3ddf10c324e5). The new certificate retains the actual coefficient field, not just the number of occupied shells. The norm ratio 120960/23040=21/4 is an exact arithmetic echo, with no claimed implication for any Collatz, heptagon or topology problem. The [valuation-conical Cartier compiler](https://github.com/eliottcassidy2000/each-problem/commit/e69b47dd0401c2a3994fcdb08b3405fc685672b8) answers a different finite-moment bank question; this proof needs characteristic zero and cannot transfer by that modular cutoff alone.

Remaining problem: when the +1 radial polynomial has arbitrary degree and both sides have independent radial depth, the direct elimination is not uniform. Neither a universal bounded charge-count Gamma bridge nor general GMC follows.
