# Use the sign matrix as a dual witness: a 0.57242 regular tournament determinant bound

Retain [the rank-two projector lemma and notation](https://github.com/eliottcassidy2000/each-problem/commit/466bffbe90f83e9469c37e40da85fef5afe62a93). For every regular tournament of order n=1 mod 4 with n>=10001,

    det(I+S)/(n+1)^((n-1)/2) < 0.57242.

This replaces the previous 0.5865. The improvement is not a numerical optimization: there is a single sign witness for **all** spectral planes, so rounding error cannot be charged separately to the largest one. This is a bound, not an extremal classification or a Hamilton path comparison.

## Joint constraint

As before C=(S²+nI-J)/2 has zero diagonal and odd off-diagonals. Write R for its entrywise sign (zero on the diagonal), and P_j for orthogonal rank-two real spectral planes paired by S in the complement of the constants. Then

    C=-(n+1)/2 sum_j x_j P_j,
    n(n-1) <= <C,R> = sum |C_ij|,

using the Frobenius inner product and x_j=(lambda_j²-n)/(n+1). Put w_j=|<P_j,R>|/sqrt(2n(n-1)). Bessel on the orthonormal matrices P_j/sqrt(2) and the earlier projector bound sum |(P_j)_ik|<=4n/3 give

    sum w_j² <= 1,     w_j <= sqrt(8n/[9(n-1)]),
    sum w_j |x_j| >= sqrt(2n(n-1))/(n+1).

The last line is what the single-plane relaxation discards. In particular one deviation approaching 17/12 with all others vanishing in squared sum would give at most (17/12)sqrt(8/9)<sqrt(2) on its left.

## Dual calculation

Write phi(t)=t-log(1+t). The log loss is sum phi(x_j) >= sum phi(|x_j|) since sum x_j=0 and phi(-a)>=phi(a) for 0<=a<1. For 0<=z<1 and t>=0,

    phi(t) >= z t - psi(z),   psi(z)=-z-log(1-z),

by minimizing at t=z/(1-z). Choose z_j=u w_j, u=0.62. The function s -> psi(u sqrt(s)) is increasing and convex on [0,1] by its series starting with power s. Thus under the squared-mass constraint and cap w_j<=a=0.943 the sum of penalties is at most psi(ua)+psi(ub), b=0.333. Indeed concentrate the squared masses into one full cap then the remainder, using a²+b²>=1. The displayed exact bounds on w_j and the joint lower bound permit a and s₀=1.414 for n>=10001. Hence the normalized determinant is at most

    exp(-u(s₀+a+b)) / ((1-ua)(1-ub)) < 0.57242.

Rational replay (all positive terms):

~~~python
from fractions import Fraction as Q
from math import factorial
a=Q(943,1000); b=Q(333,1000); u=Q(62,100); s=Q(1414,1000)
assert a*a+b*b>1 and a*a>Q(8*10001,9*10000)
assert s*s<Q(19994,10000)
x=u*(s+a+b)
bound=1/((1-u*a)*(1-u*b)*sum(x**k/factorial(k) for k in range(16)))
print(float(bound));assert bound<Q(57242,100000)
~~~
