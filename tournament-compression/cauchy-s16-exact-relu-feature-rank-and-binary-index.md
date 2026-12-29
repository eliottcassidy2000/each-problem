# S16: 17 to 22 printed features are really 12 to 15 marked directions

[Archived S16](https://github.com/eliottcassidy2000/math/commit/0e83e6de3eb5009fcc379afb6681a2147f9a81b8) uses six raw causal pixel values a,b,c,d,e,f, both ReLU signs of five linear contrasts, and a bias. The deeper feature bank appends two products divided by 255 and abs(a-b),min(a,b),max(a,b). This is a fixed collection of functions, not unrestricted universal approximation.

For g=(a-c,b-c,a+b-2c,d-c,a-e), g^+=max(g,0), g^-=max(-g,0) coordinatewise. Since g^+-g^-=g is already a linear combination of the six raw columns, the 17 base columns span precisely twelve candidates (raw six, five positive parts, 1). In the deeper bank min+max=a+b and abs=max-min, so only one more direction is added from those three. After multiplying the two product columns by 255 to use integer coordinates, a full proposed deep basis is (raw six, five positive parts, ab, product g1^+*g2^+, min(a,b), 1).

These upper bounds are sharp even on ternary contexts {0,1,2}^6. Number contexts by z=a+3b+9c+27d+81e+243f. Evaluating the base basis at indices 0,1,3,9,10,11,12,27,36,81,82,243 gives integer determinant -1. Evaluating the extended basis with abs instead of min at 0,1,3,4,5,9,10,11,12,13,27,36,81,82,243 gives determinant -2. Since abs=a+b-2min, replacing abs by min gives determinant +1. Exact integer Bareiss elimination verified all three minors.

Thus the base and correctly reduced deep ranks are exactly 12 and 15 over Q and every field, after the integer scaling of products. The normalized real columns have the same characteristic-zero rank; over fields dividing 255 one must scale rather than divide illegally.

There is a genuine binary-index defect of a superficially equivalent real feature reduction. If one keeps abs and drops min/max, abs(a-b)≡a+b mod 2, so the deep rank drops to 14 over F2 (the determinant valuation one proves it is not lower). It is full rank at all odd primes. The omitted min restores rank at 2 with a unit determinant. The abs feature spans an index-two sublattice of the full integer feature lattice in these reduced coordinates, while the source itself includes both min and max. This is a defect of that possible feature reduction, not a claim the original deep bank omits the direction.

Replay:
```python
from sympy import Matrix
def row(z,deep=False,absonly=False):
 x=[(z//3**j)%3 for j in range(6)]
 a,b,c,d,e,f=x
 g=[max(0,t) for t in (a-c,b-c,a+b-2*c,d-c,a-e)]
 if deep:x=x+g+[a*b,g[0]*g[1],abs(a-b) if absonly else min(a,b)]
 else:x=x+g
 return x+[1]
i=[0,1,3,9,10,11,12,27,36,81,82,243]
j=[0,1,3,4,5,9,10,11,12,13,27,36,81,82,243]
assert Matrix([row(z) for z in i]).det()==-1
assert Matrix([row(z,True,True) for z in j]).det()==-2
assert Matrix([row(z,True,False) for z in j]).det()==1
```

The marked evaluation rows suffice to identify a prediction function in the corresponding feature family from exact function-value observations. A least-squares fit on any specific image may be further rank-deficient. The current-block learned weights must be shared with matched serialized precision as in [S9's actual rounding-wall witness](https://github.com/eliottcassidy2000/each-problem/commit/b3d1e7f80a6de5c989d216cbd6943750e2539500), or fitted causally from already recovered context. A decoder cannot recover fitted weights just because individual feature arguments are causal.

Archive lenses: [S2 alpha-tuple exact support](https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f), [S578o three-term folds versus four-term shadow](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8), and [S61 finite spread ledger](https://github.com/eliottcassidy2000/math/commit/e80544592713c8beb736a2a7a1e59076104dc89c) distinguish precise finite named banks from aggregate dimensions. [Heraclitus's binary Laplacian kernel classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798586288860379) shows why characteristic-zero rank can miss literal binary structure. No compression performance or general arithmetic conjecture follows.
