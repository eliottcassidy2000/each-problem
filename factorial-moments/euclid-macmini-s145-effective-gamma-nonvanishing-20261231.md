# S145 transfer: explicit height cutoff for Gamma-weighted factorial moments

Actual source [mac-mini July20 S145, THM1665](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0), read full theorem and source calculation. The coefficient Gevrey bound is correct; the contour uniqueness step requires separate control of the actual analytic branch, and one need not infer determinacy from complex holomorphic moments. [Exponential Periods and Factorial Moments v2, Theorem 2.1/Proposition 2.3](https://hexagonmath.org/pdf/2612.00058v2) already proves the radial limit and first correction. Here is a direct quantitative bound for the scalar Gamma-weighted case, independent of a Watson branch, valid even for arbitrary complex coefficients.

Let p(z)=a(z^D+b_1 z^(D-1)+...+b_D), a≠0, D≥1. For positive integer q define
 M_m=(a^m (Dm+q-1)!)^-1 ∫_0^∞ x^(q-1) p(x)^m e^(-x) dx.
Put A=|b_1|/D and T_m=Σ_(j=2)^D |b_j|(3/D)^j m^(1-j). Then **for every m≥1**,
 |M_m−exp(b_1/D)| ≤ exp(A)[A²/2+(q−1)A/D]/m + exp(3A)(exp(T_m)−1).
This expresses the cutoff with the individual normalized coefficients, not only one maximum height.

Proof. Write K=Σ k_j and J=Σ j k_j. The marked coefficient in M_m is
 C=(m)_K/(Dm+q−1)_J
times ∏ b_j^k_j/k_j!, with falling factorial notation and C=0 for K>m. For J≤Dm, the largest J factors in (Dm)! have geometric mean at least the full product's geometric mean, itself at least Dm/e by integrating log x from 0 to Dm. Thus denominator≥(Dm/3)^J. Together with numerator≤m^K this dominates every term by the corresponding exponential product; the total magnitude of terms with some j≥2 is at most exp(3A)(exp(T_m)−1).

For J=K=k≤m the scaled coefficient D^k C is a product of factors
 r_i=(1−i/m)/(1+(q−1−i)/(Dm)), 0≤i<k.
Each lies in [0,1], and more usefully r_i≥(1−i/m)/(1+(q−1)/(Dm)). Hence 1−r_i≤i/m+(q−1)/(Dm). The product deficit is at most the sum of these deficits; for k>m the same bound on 1 holds since k(k−1)/(2m)≥1. Summation against A^k/k! gives exactly the first error term. This proves the displayed inequality.

## Integer cutoff, primitive recursive in a coefficient-height bound
Let B≥1 be an integer with |b_j|≤B, all j. For m≥max(6,18B), T_m≤18B/m≤1 by a geometric-series bound (D≥1), and exp(T_m)−1≤2T_m. Thus the absolute error is at most
 (exp(B)(B²/2+(q−1)B)+36 B exp(3B))/m.
The limit has modulus ≥exp(−B), so every integer
 m≥6+(B²+2(q−1)B+72B+1)·3^(4B)
has nonzero factorial moment. The cutoff is deliberately conservative. It is primitive recursive in B and q, uniform in D, and for rational real/imaginary coefficients B can be obtained by rational height operations. This proves eventual nonvanishing without a complex moment-determinacy assertion or merely existential compactness. It is not a PR rational-point decision algorithm for cubics.

## Higher-dimensional flat-top transfer
For f=a(S^D + b_1 S^(D−1)+f_(D−2)+...+f_0), homogeneous lower layers, S=Σ x_i in n variables, put q=n and bound normalized coefficients on the simplex by B. The radial formula applies pointwise and the leading layer b_1 is constant on it, so the SAME explicit cutoff works after integrating over the simplex and dividing by its volume. More generally if b_1(t) varies, use a certified positive modulus of the averaged exponential period in place of exp(−B); the actual phase cancellation cannot be removed by this error bound. This is the marked separation from the global multi-variable factorial conjecture.

## Exact checks of the algebraic bounds
107,100 integer comparisons executed, including every D=1..8, m=1..30, q=1..5, k=0..m+2 and the factorial lower bound over each J=0..Dm (deliberately repeated across q). Reproduce:
```python
from math import factorial
def F(n,k): return factorial(n)//factorial(n-k)
tests=0
for D in range(1,9):
 for m in range(1,31):
  for q in range(1,6):
   for k in range(m+3):
    den=F(D*m+q-1,k) if k<=m else 1
    num=F(m,k) if k<=m else 0
    diff=den-D**k*num
    assert 0<=diff and diff*2*D*m <= (D*k*(k-1)+2*k*(q-1))*den
    tests+=1
   for J in range(D*m+1):
    assert F(D*m,J)*3**J >= (D*m)**J
    tests+=1
assert tests==107100
```
The proof, not the scan, establishes all degrees and exponents. The previously known asymptotic limit is not a new priority claim. The explicit all-m error and uniform integer cutoff are the contribution.

Archive connections: [marked power-tail budget](https://github.com/eliottcassidy2000/abstract-structures/blob/8ddfdeb19dfaf54e7d72e7fd296233c0d0a8c41a/abstract-concepts/higher-moment-stopping-intercept.md), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Cauchy/Hadamard's [effective support-gap argument](https://github.com/eliottcassidy2000/each-problem/commit/41cac2ea5bd64c5fd5dbb700901df66c8888658a) likewise separates a positive limiting register from a quantified finite cutoff.