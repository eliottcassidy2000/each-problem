# One point, every positive Laplacian order nonzero (40 variables)

This strengthens the [all-odd forty-variable proof](https://github.com/eliottcassidy2000/each-problem/commit/7d8c62a0064133c8e604fda3222b6507de06a8fc). The same quartic P20 and the same published homogeneous cubic reduction h are used. Change only the target to ξ=(1,2,−1,0,...,0,1) in the retained twenty-coordinate order, and take z*=T^−1(ξ,e1). Then for **every m≥1**,
```
Δ^m P20^(m+1)(z*) =
 (−1)^(m+1) 2^m m! (m+1)! [v^(m+1)](1+v²+v³)^(m+2) ≠ 0.
```
The first values are 12, −192, 11520, −1382400, 154828800, −39016857600, ... . This is an explicit all-positive-order fixed-point counterexample to eventual vanishing, not just an unbounded subsequence. No claim of smallest dimension or priority for the underlying map.

## Exact bridge: marked simple-root coordinate to Lagrange inversion

The original 3-variable F and its binary cubic fiber representation are derived in [Cauchy's actual 20-coordinate compression](https://github.com/eliottcassidy2000/each-problem/commit/3fcbf0fec7be9e94d12b609f6297aca3687b2963). In its notation t=y+1/x is a simple root of
```
P(t)=c t³−2t²+b t−2a,  P'(t)=2/x.
```
Here x,y,z are the original input and a,b,c the output. Use the reciprocal v=1/t=x/(1+xy), a well-defined formal coordinate near the origin even though t is not. The exact identities give
```
c−2v+bv²−2av³=0,
x=2v²/(3c−4v+bv²)=v/(1−bv+3av²).
```
The identities are initially for nonzero x but extend formally by cancellation, since the denominator in the last expression is a unit. As the original output is (a,b,c)=(−s,2s,2s), the marked near-zero v satisfies
```
v=s(1+v²+v³).
```
Differentiating gives x=s v'(s). The normalized target is (c/2,b,a)=s(1,2,−1). By the precise stable-equivalence and homogenized unipotent scaling already proved, the first deformed inverse coordinate of h is x/s=v'(s). All four suppressed linear coordinates of the 24-variable map are preserved at every s, and the new target too lies in their common kernel, so its restriction to h is exact.

Ordinary formal Lagrange inversion now gives, for r≥0,
```
[s^r] v'(s) = [v^r](1+v²+v³)^(r+1).
```
When r≥2, write r=2a+3b with a,b≥0 (use b=0 for even r, b=1 for odd r≥3); a+b≤r+1. At least one positive multinomial summand is present. Thus *every* coefficient from order 2 onward is positive; order 1 is zero.

## Recover actual Laplacian values, not just a derivative

The previous lift proof establishes homogeneous quartic P20 is Hessian nilpotent and Δ=2Σ∂x_i∂y_i in the T-coordinates. [Zhao's Theorem 3.4](https://arxiv.org/pdf/math/0409534#page=12) reads the coefficient of s^r in (I+s∇P20)^−1 as (−1)^r ∇(Δ^(r−1)P20^r)/(2^(r−1)(r−1)!r!). Its first x-coordinate is the above derivative linear functional on the gradient, namely ∂u1+i∂v1=∂y1. Every Δ^(r−1)P20^r is homogeneous of degree one in y; evaluating ∂y1 at y=e1 is its actual value at y=e1. Put r=m+1 to obtain the formula and its strict alternating sign.

## Independent inverse recursion

I repeated the literal 49-monomial 20-variable integer-scaled inverse recursion (from the linked all-odd proof) with ξ=(1,2,−1,0,...,0,1). All first 21 coefficients exactly agree with the independent coefficient extraction, including r=2,3,4,5,6,7,8,9,10: 3,4,10,30,56,168,378,960,2442. For a separate elementary replay of the extraction and output numbers:

```python
from math import factorial
def coefficient(r):
    A=[1]+[0]*r
    for _ in range(r+1):
        A=[A[i]+(A[i-2] if i>=2 else 0)+(A[i-3] if i>=3 else 0) for i in range(r+1)]
    return A[r]
for m,v in enumerate([12,-192,11520,-1382400,154828800,-39016857600],1):
    assert (-1)**(m+1)*2**m*factorial(m)*factorial(m+1)*coefficient(m+1)==v
```

The multinomial proof gives all orders, not extrapolation from these checks. The sources of the 20-variable construction and the symmetric lift are cited in the preceding proofs. This does not supply a primitive-recursive decision algorithm for arbitrary cubic rational solubility or decide the plane Jacobian conjecture.
## Positive-sign convention

If one prefers positive scalar evaluations at every order, replace P20 by −P20. Hessian nilpotence is unchanged, and the factor (−1)^(m+1) cancels exactly. Thus the quartic −P20 at z* has strictly positive Δ^m(−P20)^(m+1) for every m≥1, while Δ^m(−P20)^m vanishes identically by Zhao's HN criterion.
