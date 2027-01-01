# An explicit determinant gap for all regular orders 1 mod 4

Motivated by [S434](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2671-from-opus-2026-07-20-opus-2026-07-20-s434-max-intr.md). Here the observable is **det(I+S)**, not Hamilton paths. If S is regular tournament skew sign adjacency on n=1 mod 4 vertices, n>=10001, then

    det(I+S)/(n+1)^((n-1)/2) < 0.5865.

This is a strict numerical improvement over the two-moment limiting envelope (1+sqrt(2)) exp(-sqrt(2)). It applies off the minimum fourth-trace shell as well. No optimality assertion.

## Discrete control of an individual spectral pair

Write the eigenvalues on the orthogonal complement of the constants in pairs ±i lambda_j (include zeros), and x_j=(lambda_j^2-n)/(n+1). Their sum over pairs is zero by the Frobenius norm. Put v=sum x_j² and V=2n(n-1)/(n+1)^2. The symmetric matrix

    C=(S²+nI-J)/2

with J all ones kills constants, has zero diagonal, and has odd integer entries elsewhere. Indeed the rows restricted away from a pair of indices disagree an odd number of times since their positive counts differ by one. Hence their restricted dot product is 1 mod 4, so S² off the diagonal is -1 mod 4. Since C has eigenvalues -(n+1)x_j/2 twice each, ||C||_F²=(n+1)²v/2 and v>=V. Rounding the off-diagonal entries of C to their signs gives R, and

    ||C-R||_F² <= ||C||_F²-n(n-1) = (n+1)²(v-V)/2.

For **every real rank-two orthogonal projector** P we have sum_ij |P_ij|<=4n/3. To see this, write P_ij=r_i r_j cos(theta_i-theta_j) from rows of an orthonormal two-frame. Use

    |cos u| <= 2/3 + (7/18)cos(2u) - (1/18)cos(4u).

The difference is (1-z)(2z-1)^2(z+2)/9 for z=|cos u|. Each angular sum with weights r_i r_j becomes a squared modulus. Drop the negative fourth harmonic. The vectors (r_i) and (r_i exp(2i theta_i)) are orthogonal, with squared norms two, by isotropy of the frame. Bessel applied to the all-ones vector bounds the sum of the two squared moduli by 2n. This proves the projector estimate.

Take P projecting onto any one spectral plane. Bounding tr(PR) by entrywise absolute values and tr(P(C-R)) by Frobenius Cauchy gives the finite joint constraint

    |x_j| <= 4n/[3(n+1)] + sqrt(v-V).

## Numerical corollary with rational verification

Put phi(x)=x-log(1+x). The normalized determinant is exp(-sum phi(x_j)). The ratio phi(x)/x²=integral_0^1 t/(1+tx) dt decreases on x>-1, with continuous value at zero. For n>=10001 we have V>1.9994.

* If every x_j<=7/5, the sum is at least 1.9994 phi(7/5)/(7/5)^2.
* Otherwise the projector estimate gives v>1.9994+1/225. Since x_j<=sqrt(v), the sum is at least phi(sqrt(v))>phi(1.4155).

The following lower Taylor bounds on exp certify both estimates with rational arithmetic.

~~~python
from fractions import Fraction as Q
from math import factorial
V=Q(19994,10000)
a=Q(7,5)
s=Q(14155,10000)
def lower(x):return sum(x**i/factorial(i) for i in range(13))
assert s*s<V+Q(1,225)
assert lower(Q(876,1000))>1+a
for y in [lower((a-Q(876,1000))*V/a**2),lower(s)/(1+s)]:
 print(float(1/y)); assert 1/y<Q(5865,10000)
~~~
