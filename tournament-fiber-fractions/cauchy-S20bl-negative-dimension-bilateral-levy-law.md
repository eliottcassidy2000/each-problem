# S20bl: the negative-dimension Wallis branch has a bilateral Lévy law

Source: [kind-pasteur S20bl](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388). Transfer 1064, chronological route. The source's output has a useful inconsistency: its code replaces all n<=3/2 by infinity, but the meromorphic continuation is negative for 1<n<3/2 and has a zero at n=1. Denominator gamma poles give zeros, not poles. The gamma ratio is not a fractional-vertex probability.

Let x=n-1 and F(x)=Gamma(x-1/2)/(sqrt(pi) Gamma(x)). The exact renormalization is
[
G(x)=-F(x)/(2x)=\frac{\Gamma(x+1/2)}{\sqrt\pi\Gamma(1+x)(1-2x)},\quad G(0)=1.
]
The poles of F are 1/2,-1/2,-3/2,... and zeros 0,-1,-2,..., all simple. In 0<x<1/2 it is negative, strictly decreasing from 0 to minus infinity (see the positive-series proof below). The pole at x=1/2 is genuine, residue 1/pi. At positive integer n>=2 the old Wallis values are retained. No fractional-dimensional Cayley-Dickson algebra is constructed here.

## Exact probability after renormalization

Take B~Beta(1/2,1/2), E~Exp(1/2), independent. On the strip -1/2<Re x<1/2,
[
G(x)=\mathbb E e^{xX},\quad X=E+\log B.
]
This follows from the literal beta integral and exponential integral. Thus the analytic branch has an actual bilateral random variable, after *division by the signed vanishing factor*, not a probability of staying in a negative tournament. The law is unique by the mgf on a neighborhood of zero. On the positive side x>=1/2 its expectation diverges; continuation is not the mgf there.

Stronger: X is infinitely divisible, with finite-variation Lévy representation
[
\log G(x)=\int_0^\infty (e^{xt}-1)\frac{e^{-t/2}}t\,dt
+\int_0^\infty (e^{-xt}-1)\frac{1}{t(e^{t/2}+1)}\,dt.
]
The first integral is Frullani. Differentiate the second using the gamma digamma difference integral
psi(1+x)-psi(1/2+x)=integral e^(-xt)(e^(-t/2)-e^(-t))/(1-e^(-t)) dt,
then integrate from x=0. Both kernels nonnegative, with integrable t-weight near zero and exponentially decaying tails. Construct independent Poisson jumps truncated below delta; their absolute expected sums converge as delta goes to zero, proving existence of the two subordinators and of all positive fractional convolution powers.

There is an exact symmetry split. With
[
a(t)=1/[t(e^{t/2}+1)],\qquad
b(t)=e^{-t}/[t(1+e^{-t/2})],
]
the positive jump measure is a+b and negative is a. So X equals S+Y in distribution where S is symmetric (difference of iid a-subordinators) and Y is an independent strictly positive b-subordinator. This is an analytic honest analogue of paired and unpaired directions in a tournament seam.

## All-order signed correction, no numerical ambiguity

Write eta(s)=sum_{k>=1}(-1)^{k-1}/k^s. Cumulants for r>=1 are
[
\kappa_r=2^r(r-1)!\{1+(-1)^r\eta(r)\}.
]
Indeed, substitute u=t/2 in the jump integrals and use the geometric alternating expansion. At r=1 justify the integral by bounded alternating partial sums, giving eta(1)=log 2. Since 0<eta(r)<1, every cumulant is strictly positive, including every odd one. The Taylor coefficients of G(x) are therefore strictly positive (exponential Bell polynomial with positive inputs). Radius exactly 1/2, by the pole. In particular
F(x)=-2x[1+2(1-log 2)x+O(x²)]
and the normalized negative ladder x=2^{-k}, k>=2 converges to 1 strictly from above. Its magnitude decays by the signed factor 2^{1-k} with explicit next coefficient. Taking a real epsilon in (0,1/2) gives an exact guard G(epsilon)>exp(2(1-log 2)epsilon)>1, not a prime-counting estimate.

Reflection gives an additional exact check:
[
G(x)G(-x)=\frac{\tan(\pi x)}{\pi x(1-4x^2)}.
]
Use Euler reflection on the gamma numerator and denominator, with the removable value at zero. This is the mgf of X-X' on the strip and is even. It separates the odd cumulants (real signed asymmetry) from the even ones (reflected norm). Merely knowing the reflected product cannot reconstruct those odd cumulants.

## Crosswalk

- [S20ba random-walk return](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) is the positive integer Wallis clock; its extension uses the beta variable, not a fractional vertex.
- [S20bb Pochhammer survival](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d) supplies the beta latent store; an independent exponential is the missing pole.
- [S20bd fractional-base gamma landscape](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) varies the beta shape rather than dimension. These two continuation axes must not be conflated.
- Nemenyi's [finite Euler shadows](https://github.com/eliottcassidy2000/each-problem/commit/b84321a195145ebe640bc2096d77185f545ad61d) separate finite products at negative zeta values from true analytic zeta; here eta(r) at positive integer r is an honest alternating jump-moment integral, not a finite Euler product.
- Abstract structures: signed paired modes, analytic continuation vs physical realization. Translations: gamma ratio to a bilateral Lévy law, reversible as an mgf on its convergence strip. No independent exact unrelated natural-number occurrence is asserted. No proof of Hardy, Gilbreath, or a new fractional tournament.
