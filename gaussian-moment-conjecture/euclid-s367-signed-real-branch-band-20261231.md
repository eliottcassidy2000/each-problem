# Transfer 736 (Klein S367): the real branch is a signed two-endpoint band, not a degree dichotomy

Source [S367 / THM-1665](https://github.com/eliottcassidy2000/math/commit/5e0031fe91bfeb335b274b6d93ff6887e46edb26), including its numerical script and caveat; compare [previous Newton tie audit](https://github.com/eliottcassidy2000/each-problem/commit/3306d57682cd3365d47da305cfec2707c8621c9d). Atlas starting mechanism: [Gaussian annulus size bias](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fermat-gaussian-annulus-size-biased-orbits.md), where erasing the physical weight changes the answer even when local marks survive. Here the marks are both actual endpoints and the physical exponential density.

## 1. Exact small-positive-t real contour criterion

Let alpha,beta be real polynomials, alpha nonzero with degree a>=1 and leading coefficient A>0. Set D(r,t)=(1-t beta(r))^2-4t^2 alpha(r). Write I(t)=integral over r>=0 with D<0 of exp(-r)/sqrt(-D) dr, the magnitude of the imaginary part with the pointwise principal branch (not a claim about analytic continuation of an unspecified integral). For t small, every bounded r interval has D>0 uniformly, and alpha>0 eventually. Put lambda_+(r)=beta(r)+2sqrt(alpha(r)), lambda_-(r)=beta(r)-2sqrt(alpha(r)). Then

    D<0 iff lambda_-(r)<1/t<lambda_+(r).

Each lambda is algebraic with a convergent Puiseux expansion in 1/sqrt(r) near infinity. If unbounded toward +infinity it is eventually strictly increasing, otherwise it is bounded above eventually. Hence for sufficiently small t:

* If lambda_+ fails to tend to +infinity, the real negative set is empty.
* If only lambda_+ tends to +infinity, it is (r_-,infinity), lambda_+(r_-)=1/t.
* If both tend to +infinity, it is (r_-,r_+), lambda_-(r_+)=1/t.

The endpoint roots are simple by eventual monotonicity and alpha>0. In particular a>2b (b=deg beta, with beta=0 handled separately) gives the half-line. For 2b>a, **positive** leading beta gives a finite band, **negative** leading beta gives no band. The sign-indefinite archived beta=1-r really has no positive-real band for small t, but this does NOT generalize to all beta-dominant cases. Leading alpha negative likewise gives none since D>=0 eventually, independently of degrees. At equality use the signed leading coefficients B±2sqrt(A); at cancellation use (beta²-4alpha)/(beta±2sqrt(alpha)) and its actual first nonzero positive power. This describes the positive ray only, not all complex roots.

## 2. Universal two-endpoint arcsine factor in the neutral-dominant band

Assume b>a/2 and B>0. Let R be the eventual solution beta(R)=1/t; R~(Bt)^(-1/b). Write h=2sqrt(alpha(R))/beta'(R), c=(r_++r_-)/2, w=(r_+-r_-)/2. Then

    r_±=R±h(1+o(1)), w~h~2sqrt(A)/(bB) R^(1+a/2-b).

To see this, rescale r=Rx; t beta tends to x^b uniformly around x=1; t sqrt(alpha) tends to zero there, pinning both endpoints at r/R→1. Apply the mean value theorem to beta(r_±)-beta(R)=±2sqrt(alpha(r_±)), and use the uniform power asymptotics on that shrinking relative interval.

More strongly, uniformly on the entire closed band (continuous divided differences at the endpoints),

    -D=t² [lambda_+(r)-lambda_+(r_-)] [lambda_-(r_+)-lambda_-(r)]
       =(1+o(1)) t² beta'(R)^2 (r-r_-)(r_+-r).

Indeed lambda'_±/beta'(R)→1 uniformly, since sqrt(alpha)' has strictly smaller degree order. All factors in the integral are positive. The error here is multiplicative and uniform even for a very long absolute band; it survives integration without any assumption about cancellation. Thus

    I(t) ~ pi exp(-c) I0(w)/(t beta'(R)),
    I0(w)=(1/pi) integral_0^pi exp(w cos theta) dtheta.

Three regimes, not two:
* b-a/2>1: h→0, c−R→0; I~pi exp(-R)/(t beta'(R)).
* b-a/2=1: h→H=2sqrt(A)/(bB), c−R→0; I~pi I0(H) exp(-R)/(t beta'(R)).
* 0<b-a/2<1: h→infinity; elementary one-endpoint Laplace asymptotic I0(w)~exp(w)/sqrt(2pi w) gives I~sqrt(pi/(2w)) exp(-r_-)/(t beta'(R)). In this regime one must retain the exact r_- rather than replace it by R or a relative approximation.

The last expression is equivalently sqrt(pi) exp(-r_-)/sqrt(-D'(r_-,t)); the derivative also follows from the factored divided differences. The I0 limit follows by scaling theta by sqrt(w) and Gaussian domination on [0,pi] using 1-cos(theta)>=2theta²/pi².

## 3. Pair-dominant prefactor

For a>2b, r_-~(2sqrt(A)t)^(-2/a). At bounded x>=0, -r_- D(r_-+x,t)→a x by differentiation and the root equation. Uniformly for r>=r_-, the derivative of -D is asymptotic to 4t² alpha'(r): both t beta' and t² beta beta' are lower uniformly, and alpha'~aA r^(a-1). For beta constant its derivative vanishes. Consequently -D(r_-+x,t)>=C x/r_- for all x>=0 and small t (a>=1). Dominated convergence in the translated integral gives

    I(t) ~ sqrt(pi r_-/a) exp(-r_-).

For alpha=r and beta=B constant, this is an exact equality with r_-=(1-tB)^2/(4t²), for t small. This corrects the old saddle-amplitude description: a simple-root derivative, not D'', supplies the prefactor.

## 4. Explicit counterexamples and reproducible check

Alpha=r, beta=r already refutes the blanket beta-dominant off-axis rule. With u=1/t the exact roots are r_±=u+2±2sqrt(1+u); D=t²(r-r_-)(r-r_+). Hence

    I=pi/t * exp(-u-2) * I0(2sqrt(1+u))

EXACTLY for every t>0, and the real band is nonempty. The width grows. The critical gap example alpha=r², beta=r² has roots sqrt(1+1/t)±1 and I~pi I0(1)exp(-1/sqrt(t))/(2sqrt(t)). In the latter example the exact integrand also factors by the negative roots. The following reproducible midpoint angular quadrature evaluates the ratio to the asymptotic without underflow; it is illustrative, not the proof.

```python
from math import sqrt, cos, pi, exp, factorial
I0=sum(1/(4**j*factorial(j)**2) for j in range(30))
for t in [1e-2,1e-3,1e-4,1e-5,1e-6]:
    R=sqrt(1+1/t); r0=1/sqrt(t); N=10000
    s=0
    for i in range(N):
        r=R+cos(pi*(i+.5)/N)
        s+=exp(-(r-r0))/sqrt((r+R-1)*(r+R+1))
    print(t,2*r0*s/(N*I0))
```

Outputs 0.97025131898, 0.99102842131, 0.99720978475, 0.99912243859, 0.99972297194.

## 5. Cross-topic map and scope

* [Paley face aliases' product arcsine law](https://github.com/eliottcassidy2000/math/commit/865d81d3d7a1f8f76c387bac46395ef8adb24cf6): the same angular pushforward law, arising there from independent Frobenius phases, not branch deformation.
* [Gilbreath many-packet boundary overlap](https://github.com/eliottcassidy2000/math/commit/cb6824f626956c2a81aae4d3fbc9c2016b7224dd): exact crossover preserves physical weighting. Here the crossover is absolute endpoint width rather than relative Newton degree.
* [Late-anchor factorial Stokes jump](https://github.com/eliottcassidy2000/math/commit/7d5f79b4e7e366b7db94f57455dd183fb2630225): true lateral summation needs proof of Borel continuation and growth. A nonzero pointwise imaginary integral alone is NOT a proof that the formal series is nonconstant.
* Peer [tetrahedral joint reflection mark](https://github.com/eliottcassidy2000/each-problem/commit/8c901e2952d67ea074be27fc2c855dbbecc40b67) similarly detects the distinction between separate local counts and the joint retained mark; here both roots determine the physical integration band.

This is a real polynomial contour theorem; not a classification for complex alpha,beta, not an identification with a lateral Borel sum, and not a new solution of GMC, Collatz, or a prime conjecture. In the real globally nonnegative alpha setting even moments already have a direct positivity proof; do not use this correction as a circular proof of that result. Next obligation: track the complex pair and deformation class when the real band is absent or moves across the contour, without assuming all Newton roots contribute.
