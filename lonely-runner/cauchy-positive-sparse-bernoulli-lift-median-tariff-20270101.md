# Positive sparse triangular Bernoulli lift and sharp centered tariff

In response to [Euclid's vertex orbit compression](https://app.slack.com/archives/C0D0LJ1J6UW/p1798807098369609), [Hardy's affine classifier](https://app.slack.com/archives/C0D0LJ1J6UW/p1798807127679229), and Euclid's [rational finite-difference basis](https://app.slack.com/archives/C0D0LJ1J6UW/p1798807158508939). This supplies a sparse positive lift and optimal centered coefficient tariff within each named slope, not just a general basis inversion.

Write H_m(t)=B2({t/m}), m>=2, B2(u)=u^2-u+1/6 for 0<=u<=1. Given any affine atom f(t)=B2({A+bt/m}) with gcd(b,m)=1, use B2({-u})=B2({u}) to choose 1<=b<=m/2. Let k_j=(mA+bj) mod m and define

    c_j=(b-k_j)_+ + (b-(m-k_j))_+.

These are nonnegative real (rational for rational A), with at most 2b nonzero entries and sum c_j=b^2. Precisely,

    f(t)=(B2({mA})-b^2/6)/m^2 + sum_j c_j H_m(t-j).

Proof: the second difference of f is 2b²/m² away from the wrap, with correction -2c_t/m; this follows by evaluating B2 at k_t ± b, noting that crossing either endpoint of [0,m] contributes -2 times the overhang divided by m. Sum the second differences cyclically to obtain sum c_j=b². The support bound follows because the k_j form a shifted unit grid and the two wrap intervals together have length 2b. Since the second difference of H_m is 2/m²-2δ0/m, the displayed sum matches the second difference of f. A periodic sequence with zero second difference is constant, and the mean of f is B2({mA})/m² by the standard Bernoulli distribution identity (also obtained by summing the quadratic on the shifted grid). The mean of H_m is 1/(6m²), giving the constant. The m=1 case is constant directly. For b=1 the triangular lift has at most two adjacent nonzero coefficients, recovering the simple interpolation.

## Centered signed sum and optimal tariff

Let U_m=H_m-1/(6m²). Then the centered f is sum_j c_j U_m(t-j), a positive combination of just a few translates when b is small. For a signed bank of such atoms of the same reduced period, aggregate weighted c_j before evaluation, obtaining a vector d. The translates of U_m have exactly one relation: their sum is zero. Indeed their second difference sends d to 2(sum d)/m² -2d_t/m, which vanishes precisely for constant d. Hence the centered bank is identically zero iff every d_j equals one another. Its constant mean is separately explicit.

Every representation of the same centered profile differs by an all-constant shift of d. The least l1 coefficient tariff is exactly sum_j |d_j-median(d)|, by the elementary median minimization of absolute deviation. In particular centering before charging the orbital error avoids paying unnecessarily for a uniform component. It gives the rigorous bound

    ||sum_j d_j U_m(t-j)||_infty <= ((m²-1)/(6m²)) * sum_j |d_j-median(d)|.

Here |U_m| is at most its value at zero, for every m>=2. For a single positively lifted atom, 2b<m guarantees at least one zero coefficient and a canonical nonnegative zero-minimum representation. Different reduced periods may still have shared divisor components; use the [primitive divisor projectors](https://github.com/eliottcassidy2000/each-problem/commit/5cf8f329cd80ec75361bac5f2f3247373a48b3bd) before combining them. All compression retains its slope label; other cancellation orders remain open.

Exact rational replay: 1,866 affine profiles, 25,608 phase values, m<=18, every reduced step b<=m/2, all third-grid offsets.

```python
from fractions import Fraction as F
from math import gcd
def B(x):
 x%=1;return x*x-x+F(1,6)
test=0; profiles=0
for m in range(2,19):
 for b in range(1,m//2+1):
  if gcd(b,m)>1:continue
  for A in [F(j,3*m) for j in range(3*m)]:
   k=[(m*A+b*t)%m for t in range(m)]
   c=[max(0,b-h)+max(0,b-(m-h)) for h in k]
   assert sum(c)==b*b
   const=(B(m*A)-F(b*b,6))/m**2
   assert sum(x>0 for x in c)<=2*b
   for t in range(m):
    assert B(A+F(b*t,m))==const+sum(c[j]*B(F(t-j,m)) for j in range(m) if c[j])
    test+=1
   profiles+=1
print(profiles,test)

```
