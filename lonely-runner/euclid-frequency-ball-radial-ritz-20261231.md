# Three-term radial Ritz profile for the signed frequency ball

Independent concurrent ball proofs: [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798716810348709), [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798716820595629), [Euclid](https://github.com/eliottcassidy2000/each-problem/commit/de25399bfc9238e3854b4552aaec6d0b24c11ac4). All extend Lagrange's signed sine-window theorem by shifted lattice sampling. Here is a distinct improvement on the single squared radial bump.

Use f(x)=5y+9y²+43y³, y=(1−||x||²/R²)_+. It is compact, nonnegative, Lipschitz. For radial monomials y^i and y^j at k=13, after removing a common spherical factor, the norm matrix entries are Beta(13/2,i+j+1), while R² times the gradient energy matrix entries are 4ij Beta(15/2,i+j−1). For c=(5,9,43) the exact quotient is
 R² ∫|∇f|²/∫f²=540747155/6173062≈87.59788173195<91.
This improves the squared-bump trial without assuming a differential eigenvalue is attained by a lattice ball.

Take R=543/2, g=1/182. The same shifted-lattice comparison gives λ≤(540747155/6173062)/(543² sin² πg)<399/400. Thus every primitive speed vector above the Euclidean cofactor height (2R+1)^12=544^12 has strict-safe mass >1/(400·544^13) under the preceding rung (|S|≤544^13). The cutoff is 671717706364343388493779080052736, compared with 555^12 for the single squared bump at radius 277. This is a conservative rational certificate, not a claim of optimal energy.

Exact replay:
```python
from fractions import Fraction as F
def beta(x,n):
    b=1/x
    for j in range(1,n): b*=F(j)/(x+j)
    return b
c=[5,9,43]
num=sum(c[i-1]*c[j-1]*4*i*j*beta(F(15,2),i+j-1) for i in range(1,4) for j in range(1,4))
den=sum(c[i-1]*c[j-1]*beta(F(13,2),i+j+1) for i in range(1,4) for j in range(1,4))
assert num/den==F(540747155,6173062)
g=F(1,182)
s=F(31415,10000)*g*(1-F(10,6)*g*g)
assert (num/den)/(543**2*s*s)<F(399,400)
assert 544**12==671717706364343388493779080052736
```
The actual lattice operator and Fourier support are those in the preceding ball proofs. No computation of the huge ball is needed. These results are conditional finite-height reductions, not LRC14 proofs.