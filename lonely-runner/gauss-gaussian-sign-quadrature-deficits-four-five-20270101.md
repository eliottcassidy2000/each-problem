# Gaussian sign-budget quadrature: deficit four and five
2027-01-01. Extends fixed-deficit tax limit 8a25023de493d1c05d205fcb3e6aa2019ca2ffe2 and Shannon's d=3 replay bc7282a2874bdcf35e7b5bf51ea74b6a9abb53bc.

For Z standard normal, define C_d=min E|P(Z)| for monic degree d. Let phi,Phi be standard normal density,CDF. The minimizing polynomial exists by norm coercivity. Differentiation in every lower coefficient is justified by dominated convergence (zeros have Gaussian measure zero), hence E[sign(P(Z)) Z^j]=0 for 0<=j<d. Conversely these equations imply optimality by the subgradient inequality. Fewer than d real sign changes would provide a lower-degree sign-matching polynomial, contradicting the orthogonality. Thus all d roots are simple real; equality in the convex midpoint bound for two minimizers forces their signs to agree a.e., hence roots coincide. Symmetry then implies P(-x)=(-1)^d P(x).

## Boundary-only formula, all d
Write a_1<...<a_d for the roots and H_k for probabilist's Hermite polynomials (monic, H_0=1, derivative of H_{k-1}phi is -H_k phi). Orthogonality permits replacing P by H_d in E sign(P)P. Integrate over the d+1 sign intervals:

    C_d = 2 Σ_{i=1}^d (-1)^(d-i) H_{d-1}(a_i) phi(a_i).

The same boundary sums with H_0,..,H_{d-2} vanish, and zeroth sign moment is its alternating CDF interval sum. This is a finite nonlinear signed quadrature system, with a unique ordered solution. It uses no ordinary polynomial L2 orthogonality for the zeros. For d=0, C_0=1 separately.

## d=4
Write P=(z²-a²)(z²-b²), 0<a<b. Its negative region is a<|z|<b. Orthogonality against 1,z² gives
    Phi(b)-Phi(a)=1/4, a phi(a)=b phi(b).
There is a unique solution: existence and uniqueness follow from the preceding variational theorem; any positive ordered solution satisfies the sign equations and hence is that minimizer. Also a<1<b since x phi(x) increases then decreases on x>0. Integration of z⁴ using derivative z³phi, and the two lower moment constraints, gives
    C_4=4 a phi(a)(b²-a²).
Numerically a≈0.508973721, b≈1.594738860, C_4≈1.629801822.

## d=5
By symmetry P=z(z²-2A)(z²-2B), 0<A<B. Under |Z|-weighted probability X=Z²/2 has density exp(-x) for x>0. The degree-five sign equations reduce to the zeroth and first moment equations for the negative interval A<X<B in this law:
    e^(-A)-e^(-B)=1/2,
    A e^(-A)=B e^(-B).
The solution is again unique by the sign theorem. Let u=e^(-A), v=e^(-B)=u-1/2. Then u log u=v log v. Integrating x² exp(-x) by parts, the signed second moment is 2(B-A) A e^(-A). Thus
    C_5=8 sqrt(2/pi) (B-A) A e^(-A).
Numerically A≈0.435551674, B≈1.917950871, C_5≈2.666104809.

These constants give the sharp abstract origin gap 2 M^(d/2)/(2^M C_d) for d=4,5, after taking M→∞ at fixed d. Neither these approximate root positions nor the Gaussian sign law show physical sector realizability, nor do they address growing d.

Archive: signed atom cone 2ffabee7b7193cd6b7e1bf1648714f9dfb81488d; finite-Fourier profiles 83d7ae5aefd72f588f851d10687ff1d2c67ab7df; marked Vandermonde 25155afa4b2099c7e80367009c7b0e8de3f83a95.
