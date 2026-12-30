# April 2 S2: recursive MED is a finite 2-group action, not universally destructive
Transfer 1417. [Source investigation](https://github.com/eliottcassidy2000/math/blob/3de780ec155c490463654b5cd644a7b256228c43/04-computation/tic/investigate.py) reports increasing marginal residual entropy on one photographic crop after repeated MED. That does not give a mathematical monotonicity theorem.

## Exact triangular permutation and dyadic bound
Fix M=2^b, b≥1, and an h×w byte-plane generalized to Z/M. Let F send each pixel x to x−MED(left,above,upper-left) mod M, missing neighbors zero; the predictor is evaluated on the old plane. F is bijective by ordinary raster inversion. At each diagonal layer d=i+j the translated coordinate depends only on strictly lower layers. Layer zero is fixed. Suppose the restriction through layer d−1 has order dividing M^(d−1). After that number of iterations the lower layers have returned, and the transformation on each coordinate of layer d is a translation by a fixed accumulated residue. Repeating M times is the identity through layer d. Hence the order of the whole permutation divides M^(h+w−2), and every orbit has power-of-two period. This is an unconditional finite-dimensional statement, independent of natural image statistics. The same proof works for any predictor depending only on earlier layers with translation update.

## Sharp width-one exponent (all b and lengths)
For a strip of n≥2 pixels, MED is simply the preceding pixel, and F=I−S, the anchored backward shift S^n=0 over Z/(2^b). Thus
F^r = Σ_{j=0}^{n−1} (−1)^j binom(r,j) S^j.
The exact order is 2^(b+floor(log₂(n−1))). Indeed for r=2^k and 1≤j<2^k, v₂(binomial(2^k,j))=k−v₂(j), from binom(2^k,j)=(2^k/j) binom(2^k−1,j−1) and the latter odd by the binary expansion of 2^k−1. If 2^k<n, the coefficient at j=2^k is a unit; otherwise the least valuation over 1≤j≤n−1 equals k−floor(log₂(n−1)). Exact vanishing occurs iff k≥b+floor(log₂(n−1)). Since the order is dyadic, this is the order, not just a multiple. For n=1 F=id.

A strip with first pixel odd has that full period: if F^r−I is nonzero, the first nonzero coefficient of its shift polynomial produces a nonzero entry when applied to the first odd pixel; all earlier coefficients vanish. In particular the all-one strip has full period, while its initial marginal symbol entropy is zero and its first difference entropy is positive for n≥2. A strip x=(1,2,...,n) mod M (n≤M) has a constant first-difference plane; first-difference entropy drops, then the next step increases it. No statistic on a finite permutation can be monotonically increasing or decreasing along every orbit unless it is constant on every orbit. This disproves an unrestricted claim that further MED always increases or always decreases marginal entropy. Different images and different rungs can do either.

The mod-2 version is precisely a one-sided Pascal/XOR stencil, not ordinary finite-width Rule 90 (the latter adds two opposite neighbors). At r=2^k, over F₂, F^r=I+S^(2^k), giving the Sierpiński marks. Over Z/(2^b) the same binomial supports carry valuation and determine the exact finite cutoff. This imports a real 2-adic obstruction into iterated difference work without claiming a Gilbreath or Collatz proof.

## Exact multiresolution entropy denominator
The archived experiment computes the detail histogram on the entire upsampled image (including the retained-grid anchors with forced zero detail), then multiplies that entropy by 3/4. The honest detail-only marginal rate is (3/4) H(D|nonanchor), assuming all dimensions even. In general with anchor fraction p and empirical random site A,
H(D)=(1−p)H(D|A=0)+I(D;A).
The two candidate rates differ by (1−p)[I(D;A)−pH(D|A=0)], which may have either sign. The identity follows from H(D|A=1)=0. In particular if nonanchor details are all the same nonzero symbol, the correct entropy is zero but the whole-plane entropy is h₂(p)>0; if nonanchor details are uniform over all M symbols, the difference can be negative. This arithmetic correction matters before any 0.03 bpp performance comparison. It does not invalidate a measured complete container result, and no new photo experiment is claimed.

## Replays and scope
For b≤3 and n≤4 every strip was checked by independent finite enumeration (implementation below), and the matrix identity proves all remaining cases.
```python
from itertools import product
def F(x,M): return tuple((v-(x[i-1] if i else 0))%M for i,v in enumerate(x))
for b in range(1,4):
    M=2**b
    for n in range(2,5):
        order=1<<(b+(n-1).bit_length()-1)
        for x in product(range(M),repeat=n):
            y=x
            for r in range(1,order+1):
                y=F(y,M)
                if y==x: break
            assert order%r==0
            if x[0]%2: assert r==order
```

Three distinct archive bridges: S350b's anchored difference code (distance rather than iteration), S351v2's rectangle vs Pascal propagation (fixed predictor case), S339's actual display shear (shortest dyadic cutoff per named pixel). The [previous finite color shear orbit theorem](https://github.com/eliottcassidy2000/each-problem/commit/7a06dc6184aeb54e916d247a95b93f06b69646c6) keeps a channel mark, while this theorem retains the first unit pixel and all binary shift levels. This is a finite exact recursive-structure theorem, not a result on unbounded prime differences.
