# Exact positive Gram floor on sparse residue-frequency banks

2027-01-01, chronological transfer mac-mini June 19 S2. Actual [source session](https://github.com/eliottcassidy2000/math/commit/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93) and both [Gram](https://github.com/eliottcassidy2000/math/blob/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93/04-computation/lrc14_route_G_gram_pd.py) and [determinant](https://github.com/eliottcassidy2000/math/blob/7f83a45fe9f53f3ceeb9b695bc7286b622a94c93/04-computation/lrc14_route_G_pd_determinant.py) scripts read. Their full-frequency Toeplitz zero floor is valid, but the inference from being a principal submatrix to having zero floor is not valid for sparse infinite subsets. We have an exact criterion for periodic frequency supports. This does not prove the lonely-set lower bound or justify a determinant of correlated indicators.

Let h(n) be the Fourier coefficient of 1_safe, safe = {||x||>1/14} on the unit circle. Fix positive q and nonempty residue bank R subset of Z/q, r=|R|. Consider h(n-m) with n,m in the infinite frequency bank R+qZ, or arbitrary finite principal matrices thereof. Put d=ceil(q/7), and V_d=(exp(2*pi*i*j*a/q))_{0<=j<d,a in R}. Then its sharp common spectral lower bound is

    lambda(q,R) = 1 - ||V_d||_op^2 / q.

In particular lambda>0 iff r <= q-d. For a singleton residue, lambda=1-ceil(q/7)/q. At q=7, d=1, lambda=1-r/7 for every nonempty R, independent of its pattern. At q=14, d=2,

    lambda(14,R)=1-(r+|sum_{a in R}exp(2*pi*i*a/14)|)/14.

Thus at the next doubled conductor the actual marked pattern matters, not merely the cardinality.

Proof. For a trigonometric polynomial supported in the bank write P(x)=sum_{a in R}exp(2*pi*i*a*x) P_a(qx). Substitution y=qx mod1 expresses integral over safe as integral over y of the vector (P_a(y))^* M(y) (P_a(y)). With D(y)=diag(exp(2*pi*i*a*y/q)) this block symbol is unitarily conjugate via D(y) to (1/q) times the Gram sum over all safe fiber labels j, j=0,...,q-1. Summing over all labels gives I by character orthogonality. The exceptional labels with ||(y+j)/q||<1/14 form one cyclic consecutive interval, of size floor(q/7) or ceil(q/7) almost everywhere; maximum size d is attained on positive measure (also when q/7 is integral). Translation of the exceptional interval changes the summands by diagonal unitary conjugation. Thus an exceptional interval of length d gives the displayed lower bound, while a shorter interval removes fewer PSD rank-one terms. Sharpness follows by localizing an eigenvector of the least symbol on the positive-measure region of size d (including the measurable diagonal phase), then approximating that vector-valued L2 function by trigonometric polynomials P_a. The complementary safe interval has q-d consecutive labels: any first r of those rows yield a Vandermonde in distinct qth roots of unity, so full column rank when r<=q-d; otherwise the matrix has a kernel. For d=1 the removed Gram has sole nonzero eigenvalue r, and for d=2 the two-by-two row Gram has eigenvalues r±|sum exp(2*pi*i*a/q)|, proving the examples.

The ordinary Toeplitz case q=1 gives zero, exactly as in the archive. Its collapse also has an explicit bound in dimension m+1: take (1+exp(2*pi*i*x))^m, squared global norm binom(2m,m). On safe its squared modulus is at most (4*cos(pi/14)^2)^m. Hence the least eigenvalue is at most (6/7)*(4*cos(pi/14)^2)^m/binom(2m,m)=O(sqrt(m)*cos(pi/14)^(2m)). None of this gives a positive floor for arbitrary relation-frequency banks, but a certified residue constraint is enough to distinguish sparse and full banks exactly.

Exact check of the literal fiber count/consecutivity for q=1,...,100:

```python
from fractions import Fraction as F
from math import ceil
for q in range(1,101):
    b=sorted({F(0),F(1),F(q,14)%1,F(-q,14)%1})
    counts=[]
    for a,c in zip(b,b[1:]):
        t=(a+c)/2
        bad=[j for j in range(q) if min((t+j)/q,1-(t+j)/q)<F(1,14)]
        assert not bad or any(set(bad)=={(j+i)%q for i in range(len(bad))} for j in bad)
        counts.append(len(bad))
    assert max(counts)==ceil(q/7) and min(counts)==q//7
```
