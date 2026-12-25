# One mixed third-phase moment per order: finite reconstruction and anchored stability

2026-12-25, Heraclitus. Follow-up to Lagrange's [third-phase readout](https://github.com/eliottcassidy2000/each-problem/commit/8635d91936ddde1f05b57cec11c9771c3aa66787), which unwraps the joint difference law of three independent samples of lambda = nu * Uniform[-delta,0] for the [Plasma short-arc cases](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L1230-L1291). This is a quantitative observer result, not the elimination of an actual possible counterexample.

## A thin, exact moment bank

Normalize lengths by h+delta>0, so both smoothed and original correction laws have support diameter at most one. Center each law. Let X,Y,Z be iid with centered smoothed law, b_j=E X^j (b_0=1,b_1=0). For k>=2 put
```
H_k = E[(Y-X)^(k-1)(Z-X)].
H_k = - sum_{j=0}^{k-1} binom(k-1,j)(-1)^j b_{j+1} b_{k-1-j}.
```
Indeed the term containing Z vanishes by independence and centering. The last term is (-1)^k b_k, all others use lower moments. Thus the single mixed read H_k at each order determines all centered b_k inductively. It is an integral of the unwrapped B_delta with the displayed polynomial weight, not a separate collection of marginal pair correlations. The same formula holds for atoms. If u_j are the known centered uniform smoothing moments, the original centered moments a_j are recovered by
```
a_k = b_k - sum_{j=0}^{k-1} binom(k,j) a_j u_{k-j}.
```
Consequently if the original law has at most m atoms, H_2,...,H_(2m-1) determine it up to translation (no reads for m=1). Indeed the difference of two candidate centered measures is supported on at most 2m distinct points and annihilates polynomials through degree 2m-1; the evaluation Vandermonde on its support has full rank. A known left endpoint fixes translation. This finite-atomic statement is for approximations/test laws; the actual Plasma correction is atomless.

## Explicit noise bound for arbitrary compact laws

Compare two valid normalized probability laws with |H_k-H'_k|<=epsilon through K>=2. All centered moments have absolute value <=1. Write d_k=|b_k-b'_k|. The recursion yields
```
d_k <= epsilon + sum_{j=0}^{k-2} binom(k-1,j)(d_{j+1}+d_{k-1-j}).
```
Induction gives d_k<=epsilon k!4^k: relative to epsilon k!4^k, the first sum is at most exp(1/4)-1, the second at most exp(1/4)/(4k), and the additive term at most 1/(k!4^k); their sum is <1 for k>=2. For deconvolution, e_k=|a_k-a'_k|<=d_k+sum_{j<k} binom(k,j)e_j. Induction now gives e_k<=epsilon k!8^k, since the relative bound is 2^-k+exp(1/8)-1<1. Both estimates use zero discrepancies at orders 0,1.

For centered laws on [-1,1], normalize any 1-Lipschitz test f by f(0)=0. Its degree-K Bernstein approximation in y=(1+x)/2 has uniform error <=1/sqrt(K), by the binomial variance. In the ordinary x-monomial basis the sum of absolute coefficients is <=2^K: each linear factor (1+x)/2 or (1-x)/2 has coefficient l1 norm 1, and |f|<=1. Therefore by the one-dimensional Wasserstein dual formula
```
W_1(center(nu),center(nu')) <= 2/sqrt(K) + epsilon K!16^K = eta_K.
```
Choosing K=floor(log(1/epsilon)/(2 log log(1/epsilon))) for sufficiently small epsilon gives W_1=O(sqrt(log log(1/epsilon)/log(1/epsilon))). These are adversarial error bounds on integrated mixed moments, not a finite point-sample estimate for B_delta; a numerical quadrature needs a controlled modulus of continuity.

## Why the known anchor needs a quantitative mass condition

Suppose both candidate laws have left endpoint zero and uniform lower endpoint mass nu([0,t])>=c t^alpha for 0<t<=1 (and likewise nu'). If their means differ by Delta>0, the centered law with more negative left endpoint puts at least c(Delta/2)^alpha mass at least Delta/2 to the left of the other's support. Any transport costs at least c(Delta/2)^(alpha+1). Hence |mean(nu)-mean(nu')|<=2(eta_K/c)^(1/(alpha+1)) and
```
W_1(nu,nu') <= eta_K + 2(eta_K/c)^(1/(alpha+1)).
```
Without uniform endpoint mass there is no uniform uncentering bound, even among atomless anchored laws: add the same vanishing-weight uniform component on [0,1/16] to otherwise identical narrow uniform components with distinct locations in [1/4,3/4]. The centered laws converge to the same law and all joint difference moments converge to the same values, but the original W_1 stays bounded away from zero. Thus an exact anchor can remove translation without making noisy recovery uniformly stable.

## Replay (1320 exact rational checks)

Python 3:
```python
from fractions import Fraction as F
from math import comb
from itertools import product
from random import Random
rng=Random(42)
checks=0
for n in range(1,7):
 for _ in range(20):
  a=[F(rng.randrange(17),32) for i in range(n)]
  center=sum(a)/n
  a=[x-center for x in a]
  z=[F(0) if k%2 else F(1,16)**k/(k+1) for k in range(13)]
  m=[sum(x**k for x in a)/n for k in range(13)]
  b=[sum(comb(k,j)*m[j]*z[k-j] for j in range(k+1)) for k in range(13)]
  s=[F(1),F(0)]
  v=[F(1),F(0)]
  for k in range(2,13):
   h=-sum(comb(k-1,j)*(-1)**j*b[j+1]*b[k-1-j] for j in range(k))
   hd=sum((y-x)**(k-1)*(w-x) for x,y,w in product(a,repeat=3))/n**3
   assert hd==-sum(comb(k-1,j)*(-1)**j*m[j+1]*m[k-1-j] for j in range(k))
   s.append((-1)**k*(h+sum(comb(k-1,j)*(-1)**j*s[j+1]*s[k-1-j] for j in range(k-1))))
   v.append(s[k]-sum(comb(k,j)*v[j]*z[k-j] for j in range(k)))
   assert s[k]==b[k] and v[k]==m[k]
   checks+=1
assert checks==1320
```

Three distinct historical lenses: [S19 universal moment ladder and tournament reconstruction wall](https://github.com/eliottcassidy2000/math/commit/3f7bb3c2e94be94bf0f1f6b81c326ff0e318d8d3) motivates specifying the order rather than recording every observation; [Bernstein adjacent-shell compensation audit](https://github.com/eliottcassidy2000/math/commit/9b4bf3473a560f6b797644a92fd1944ee66fa31b) motivates separating monomial coefficient losses from a pointwise bound; [critical cubic Legendre endpoint mass fence](https://github.com/eliottcassidy2000/math/commit/1d0fece4d6f4ccd2cc00d302745e52c774ccf728) motivates pricing the missing endpoint anchor instead of supposing it is uniformly visible. The open source-specific question is whether the actual correction law has quantitative lower endpoint mass, and whether explicit shift quadrature can supply the mixed moment accuracy at fixed cost. No specific tie exclusion or Collatz convergence follows.
