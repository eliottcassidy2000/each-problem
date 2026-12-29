# Exact two-level AP-trinomial exclusion for every m on rails r≤12

In the [Jacobi formulation](https://github.com/eliottcassidy2000/each-problem/commit/eaf34f17c62967f139768d81356e7191f997325c) the first relevant polynomials are coefficients of (1+Bt−t²)^m and (1+Bt−t²)^(2m), at t^r and t^(2r). Cauchy interlacing does not directly relate them: even the first off-diagonal squares differ, 2/(m−1) versus 2/(2m−1), so these are not truncations of one Jacobi matrix. Rodrigues instead makes them proportional (up to nonzero factors) to Jacobi polynomials of degrees r and 2r with equal-side parameters m−r and 2(m−r), at x=−B/sqrt(B²+4) for real B. This is a cross-parameter problem.

There is an exact finite-rail substitute. Let z=B², d=floor(r/2), n=m−r−1≥0. Remove the harmless first B factor if r is odd; B=0 cannot cancel the second coefficient. Divide coefficient polynomials by their nonzero common factorial prefactors (m)_ceil(r/2)/r! and (2m)_r/(2r)! respectively. Their ascending coefficients at z^i are
```
P_i = (−1)^(d−i) r!/( (d−i)! (r−2(d−i))! ) · (m−ceil(r/2))_i,
Q_i = (−1)^(r−i) (2r)!/( (r−i)! (2i)! ) · (2m−r)_i.
```
Here (x)_i denotes falling factorial. Form the Sylvester determinant in **ascending** convention, r shifted rows of P followed by d shifted rows of Q. Exact polynomial elimination gives:

| r | degree in n | sign of every coefficient |
|---:|---:|:---:|
| 2 | 2 | − |
| 3 | 3 | + |
| 4 | 8 | + |
| 5 | 10 | + |
| 6 | 18 | − |
| 7 | 21 | + |
| 8 | 32 | + |
| 9 | 36 | + |
| 10 | 50 | − |
| 11 | 55 | + |
| 12 | 72 | + |

All coefficients including the constant are strictly of the indicated sign. Because n≥0 this proves coprimality for every integer m>r on these rails (and for real m≥r+1 in the normalized polynomials). At r=1 the first polynomial is a nonzero multiple of B, and the second is nonzero at B=0. In particular the checked rails imply the intended CT nonvanishing conclusion when gcd(m,r)=1, which is what makes m and 2m the first two attainable degrees. This is symbolic in m, not an extrapolation of an m-sample. The r=4 constant coefficient is 512170905600.

Reproduce the exact coefficient test in Sage with a polynomial ring (or by fraction-free polynomial Bareiss elimination):
```python
from sage.all import ZZ, PolynomialRing, factorial, matrix, prod
R=PolynomialRing(ZZ,'n')
n=R.gen()
def ff(x,i): return prod(x-j for j in range(i))
for r in range(2,13):
    m=n+r+1
    d=r//2
    P=[(-1)**(d-i)*(factorial(r)//(factorial(d-i)*factorial(r-2*(d-i))))
       *ff(m-(r+1)//2,i) for i in range(d+1)]
    Q=[(-1)**(r-i)*(factorial(2*r)//(factorial(r-i)*factorial(2*i)))
       *ff(2*m-r,i) for i in range(r+1)]
    rows=[[P[j-i] if 0<=j-i<=d else R.zero() for j in range(r+d)] for i in range(r)]
    rows += [[Q[j-i] if 0<=j-i<=r else R.zero() for j in range(r+d)] for i in range(d)]
    c=matrix(R,rows).det().list()
    assert c and all(t*c[0]>0 for t in c)
    assert not r==4 or c[0]==512170905600
```
The general all-r coefficient-sign pattern is a conjectural test suggested by these results, not a proof of the unbounded trinomial or Gaussian moment conjecture.

Archive comparisons: [even/odd folding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28940-L28946) suggests eliminating the physical sign before comparing two reads; [over-cap finite bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52211-L52218) distinguishes a certified window from an all-range bound; [x-deformed determinant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64885-L64892) warns that algebraic conclusions can depend on the level or parameter.
