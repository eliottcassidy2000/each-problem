# S9: the emitted LPC coefficients cross a real rounding wall

Source [kind-pasteur S9](https://github.com/eliottcassidy2000/math/commit/a042a889a03373530cf6a076d4d68512371d0db6) computes order-four LPC coefficients from a centered signal using a double-precision Levinson recurrence, predicts pixels using those coefficients, rounds/clips each prediction, then transmits only the coefficients cast to float32. The Wiener method makes the same precision change. This is a well-posed candidate repair problem separate from the missing full format/decoder: the coefficient vector written to the wire need not be the vector that generated the residual.

## Explicit LPC rounding-wall witness

Take the one-row byte plane
```
89,62,47,214,218,134,240,168,215,254,96,169,43,245,124,192,31,43,10
```
At physical index 7 (zero-based), the source order-four predictor reads previous samples (240,134,218,214). After removing the source mean, multiply all centered values by their common denominator 19. Since multiplying the autocorrelation sequence by a common positive factor cancels in the Levinson recursion, the exact integer autocorrelation lags 0..4 are
```
44210492,6716191,12917026,-8660082,519155.
```
The exact rational coefficients from the source recurrence have common denominator D=2770052608249106442939628537609 and numerators
```
537784472315490671381957696043
849218191431130338247880529937
-831173041759743213932913403995
16020806430631165266782603987
```
The binary32 coefficients are exactly
```
13028671/67108864
10286821/33554432
-10068235/33554432
3105033/536870912
```
The encoder's exact-rational prediction minus 47/2 is
```
8372332547555041845220749/5540105216498212885879257075218 > 0,
```
while the wire-coefficient prediction minus 47/2 is
```
-253/268435456 < 0.
```
Thus encoder prediction rounds to 24, wire prediction rounds to 23; no tie convention matters. A direct binary64 implementation of the source recursion gives 23.500001511222678 vs the binary32-wire replay 23.499999057501554. No earlier predicted sample disagrees in the computational replay if the decoder uses the already-correct history. At index 7 the original pixel is 168, emitted residual is 144, and the wire-coefficient inverse instead returns 167. This is a real crossing for the literal LPC coefficient algorithm, not a general assertion about all fitted predictors. The source did not implement the inverse or select the candidate for this particular signal.

Exact arithmetic check of the decisive signs and replay (also suitable for direct NumPy source verification):
```python
from fractions import Fraction as F
from struct import pack,unpack
s=[89,62,47,214,218,134,240,168,215,254,96,169,43,245,124,192,31,43,10]
z=[len(s)*v-sum(s) for v in s]
R=[sum(x*y for x,y in zip(z,z[k:])) for k in range(5)]
a=[F(0)]*4; e=F(R[0])
for i in range(4):
 k=(R[i+1]-sum(a[j]*R[i-j] for j in range(i)))/e
 b=[F(0)]*4; b[i]=k
 for j in range(i):b[j]=a[j]-k*a[i-1-j]
 a=b; e*=1-k*k
wire=[F(unpack('<f',pack('<f',float(v)))[0]) for v in a]
p=sum(a[j]*s[6-j] for j in range(4))
q=sum(wire[j]*s[6-j] for j in range(4))
assert p-F(47,2)>0 and q-F(47,2)<0
assert (round(p),round(q))==(24,23)
```

## Exact repair and general margin certificate

Convert the fitted vector to its **serialized precision before computing any residual**, then use precisely those quantized coefficients in both encoder and decoder. Fix byte order, coefficient ordering, summation/evaluation rule and rounding convention. Under exact arithmetic with dyadic coefficients this is trivial: represent the coefficients as integer times powers of two, compute the dot product exactly, and apply a shared nearest-integer tie rule. Then the inverse is a causal induction on the reconstructed predecessor pixels. Encoding a higher-precision vector alone is not a guarantee unless the used arithmetic is matched.

For any p-tap predictor with coefficients a_j, transmitted b_j and predecessor bytes x_j, the prediction error is bounded by 255 sum_j |a_j-b_j|. For normal round-to-nearest binary32 coefficients this is <=255*2^-24 sum_j |a_j| (subnormal coefficients can be handled by the exact absolute bound). A sufficient no-change certificate is that the original prediction is farther than that bound from every active half-integer rounding boundary 1/2,3/2,...,254+1/2. The source witness shows that a small uniform absolute coefficient error without that margin does not ensure the same rounded prediction. The margin is a local certificate, not a necessary condition for agreement, and one must include arithmetic summation errors for non-exact implementations.

The Wiener stencil has an additional exact cardinality correction: radius three on the integer square lattice has 29 points including origin, hence 14 strictly causal offsets after excluding origin and restricting to the raster-past half. Its four row contributions are 1,5,5,3, not the advertised 19. This is a literal support count, not a performance comparison. It makes the actual serialized stencil and precision part of the required type-level metadata.

## Archive links

- [S73 base-42 residue splitting](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec): retaining the exact residue class, rather than its approximate magnitude, changes the decision. Here both predictions are numerically close but lie on different sides of the integer decoding cut.
- [S151 Fourier pair autocorrelation](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b): a matched lag is a literal autocorrelation register; the unrounded rational LPC recursion explicitly keeps its five lags.
- [S128c52 weak-target margin](https://github.com/eliottcassidy2000/math/commit/6fa429e4334938a9876d565ef2f7da0546e640df): separate a sufficient strict margin from instances that need a local exact check.
- [Gauss's multiplicity normalization](https://github.com/eliottcassidy2000/each-problem/commit/2a07c469b762ef2d219aa7003c308764d05d3d61) keeps arithmetic conventions aligned before making a global certificate; the double/single precision distinction here is an analogous literal mismatch of the two sides of the map.
- [Exact versus noisy trace concept](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md): error control belongs at the actual observation/rounding boundary.

No comparison of overall compressed bytes or claim about PNG dominance is made. The finite precision wall is exact and removable by a matched wire-level predictor, not a theorem about convergence of a mathematical dynamical system.
