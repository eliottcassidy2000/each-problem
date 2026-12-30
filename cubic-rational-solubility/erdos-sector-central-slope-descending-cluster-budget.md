# Multiplicity-independent sharp sector aperture for finite defective pivots

2026-12-30. Complements [matrix Blaschke spectral gap and multiplicity tariff](https://github.com/eliottcassidy2000/each-problem/commit/0464fec9212968c212ad01f1e61ec6e8e5d18990) and [the tangent-disk criterion](https://github.com/eliottcassidy2000/each-problem/commit/dffaeea7195eff2f4fa5c0bf1bd2fa246fd78a75). Their direct comparison of whole determinant Taylor tails uses aperture theta>pi*m/(2(m+1)). The following separates the largest remaining cluster of central slopes repeatedly, and reaches the sharp qualitative aperture **theta>pi/4 for every finite multiplicity m**, with an explicit primitive-recursive (possibly very large) height budget. No spectral stability of actual synthetic IV is asserted.

## Hypotheses and conclusion
Let W(z) be holomorphic d-by-d on |z|<R with a uniform entry bound M, and rho W(z)<=1 for 0<|z|<R, |arg z|<theta, theta>pi/4 (we may reduce theta to <=pi/2). Assume a>0, a<=R/2, and rho W(a)<=1-eta, eta>0. Let eigenvalue 1 of W(0) have multiplicity m and a supplied positive lower bound delta<=1 for the distance of other static eigenvalues from 1. The bound for m=0 is the ordinary static product. For m>0 choose any rational kappa0 with pi/(2theta)<=kappa0<2. Then the coefficient of z^m in det(I-W(z)) is nonzero and its absolute value admits an explicit positive lower bound primitive recursive in rational bounds on d,m,R,a,M,eta,delta and the rational exponent kappa0. No hypothesis of semisimplicity, globally separate eigenbranches, or common Hilbert gauge is required.

## 1. Gap and first-order branches
Rescale t=z/a. By the [peer's Blaschke lemma](https://github.com/eliottcassidy2000/each-problem/commit/0464fec9212968c212ad01f1e61ec6e8e5d18990), for 0<t<=1 every eigenvalue has
[
\Re(1-\lambda(at))\ge 1-|\lambda(at)|\ge c t^{\kappa_0},\quad c=\eta/(4d).
]
This follows by forming the product of disk automorphisms of all eigenvalues at a, using Cayley–Hamilton B(W(a))=0, and applying the spectral Schwarz lemma after the power map. In the local Puiseux series at 0, a noninteger leading order of 1-lambda would have rotating conjugate coefficients, one of which violates stability on some ray of the open sector; an integer leading order >=2 contradicts the real gap because kappa0<2. Thus each central branch begins with b_i t, b_i!=0. We do not assume the b_i have equal argument or that the higher Puiseux terms are analytic individually.

## 2. A full-disk polynomial of rescaled slopes
Take a rational r0<=1/2 small enough that the circle |lambda-1|=delta/2 separates exactly the m central roots for every |t|<=r0. Explicitly the static characteristic polynomial has modulus at least (delta/2)^d on this circle, and the analytic entry bound and Cauchy on the t disk of radius >=2 bound the change by 2d!(M+2)^d |t|. Reduce r0 to satisfy strict Rouché, e.g. r0< (delta/2)^d/(4d!(M+2)^d). This produces analytic symmetric cluster coefficients, so
[
Q(t,v)=\prod_{i=1}^m(v-(1-\lambda_i(at)))=v^m+\sum_{j=1}^m A_j(t)v^{m-j}
]
is holomorphic in the disk. Since the central roots have order one, each A_j vanishes to order at least j. Hence
[
P(t,w)=t^{-m}Q(t,tw)=w^m+\sum_{j=1}^m a_j(t)w^{m-j},\qquad a_j=A_j/t^j
]
extends holomorphically to the FULL disk. Its roots at t=0 are precisely b_i. Bounds |a_j|<=binom(m,j)(1+dM)^j/r0^j follow from the maximum principle. Let A>=1 be a rational bound for all these coefficients, and L=2A/r0. On |t|<=r0/2, |a_j(t)-a_j(0)|<=L |t| by the Cauchy series bound. For 0<t<=1 in that disk, every root w_i(t) satisfies Re w_i(t)>=c t^(kappa0-1).

## 3. Descending cluster ledger
Sort the static root magnitudes u1<=...<=um where u_i=|b_i|. We bound them one by one FROM THE LARGEST DOWN. The key difference from a determinant estimate is that we use the SUM of the selected roots, whose correction is first-order in t independently of the number of roots.

First the total sum S_m(t)=-a_1(t) is analytic, with |S_m(t)-S_m(0)|<=L t. For dyadic 0<t<=min(1,r0/2) small enough that L t<= (m c/2) t^(kappa0-1), we have
[
m u_m\ge |S_m(0)|\ge \Re S_m(0)\ge (m c/2)t^{\kappa_0-1}.
]
Thus u_m>= (c/2)t, a rational positive lower bound (since kappa0-1<1). The other case kappa0=1 also satisfies this inequality.

Inductively let 0<b<=min(1,u_{k+1}) be a rational bound obtained in the previous step, k<m. If u_k>=b/2, that is already a bound. Otherwise the first k roots are inside radius b/2 and the rest outside radius b. Use the contour |w|=3b/4, on which |P(0,w)|>=(b/4)^m by the root product. For
[
h=\min\{r0/2,(b/4)^m/[4 m L(1+3b/4)^m]\}
]
and |t|<=h, the coefficient perturbation bound gives strict Rouché, so exactly k roots remain inside this contour. Their sum S_k(t) is holomorphic on |t|<h (argument principle weighted by w), and bounded by 3kb/4. Thus for 0<t<=h/2,
[
|S_k(t)-S_k(0)|\le (3kb/(2h))t.
]
Every selected root at positive real t is an actual slope of a central eigenvalue, so Re S_k(t)>=k c t^(kappa0-1). Choosing positive dyadic t such that
[
t\le \min(1,h/2),\qquad (3b/(2h))t\le(c/2)t^{\kappa_0-1}
]
gives u_k>= (c/2)t, exactly as above. Consequently the unconditional lower bound passed to the next iteration is min(1,b/2,c t/2). After m steps we obtain a rational B_* <=min_i u_i, positive even if every cluster has ramification or Jordan degeneracy.

All choices of dyadic t can be made by a bounded integer exponent calculation: for rational kappa0=p/q<2, t^(2-kappa0)<=D is equivalent to t^(2q-p)<=D^q. For each step select t=2^-l, with l beyond the integer bit-length bounds of the rational thresholds. This is primitive recursive, and the m-fold iteration is primitive recursion. It may be much worse than the one-shot bound when m is small; it does not pay an aperture cost as m grows.

Finally det(I-W(z)) has order m, and its leading modulus is
[
a^{-m}\,\prod_i|b_i|\,\prod_{\lambda(0)\ne1}|1-\lambda(0)|\ge a^{-m} B_*^m\delta^{d-m}.
]
This proves the conclusion.

## 4. Why this matters and the actual-source boundary
At theta=pi/4 the scalar exp(-epsilon z-z^2) coalescence already defeats a lower bound as epsilon tends to zero. Thus pi/4 is the sharp abstract all-multiplicity aperture; a full tangent disk is not necessary for finite blocks. The construction specifically avoids assuming a common slope cluster remains isolated under left-half-plane continuation: it splits clusters only in the FULL analytic slope polynomial, at radii *computed* from their already bounded larger slopes.

In the real synthetic IV source (blob e5ba830c4f0ee7cac46b789e0b441135cdc68199, wz:pivot), all Taylor coefficient/value images projected to a depth prefix share the same image through P^+_B. A genuine finite matrix realization of that prefix can be compressed to this common image, so m<=its literal rank; the normalized rank has bound K(1+d')3^{-n} and actual band formula d_B (s/b)(m(D)/b-1)^(n-1). But normalized rank is not an integer upper bound independent of the finite-precision denominator, and the source's congr:areas gives a normalized cokernel length, not this finite multiplicity. The theorem above removes the need to force m small to obtain a strict aperture threshold for any FINITE block; it does not bound the normalized cost-limit without controlling all the finite tariffs and the relative central jet. The actual source has not supplied spectral stability in a sector theta>pi/4 extending to the center, static spectral separation, or the necessary finite-block limit controls.

No unrestricted cubic or BSD cap follows.
