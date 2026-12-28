# Two-charge Gaussian moment detection: a joint charge/radial lower bound

Transfer 823/5047; kind-pasteur:2026-07-20:S128c127, [THM-1740 source commit](https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d). The archive shows exact finite Gröbner emptiness certificates for 34 *monomial-per-charge* patterns through width 4. Those certificates, once the ideal contains 1 after saturation, require no recurrence assumption. Its proposed extension to a span-only detection depth does not follow. The later [THM-1790 radial floor](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b) gives evidence in degree 1–4, but just having d equations in d affine unknowns does not prove existence. We prove a projective dimension bound simultaneously in both actual extreme charge lines.

## 1. Exact reduction and eventual nonvanishing

Let Z be a standard complex Gaussian, E|Z|^(2j)=j!, and write x=|Z|². Take

    P = (conj Z)^r A(x) + Z^s B(x),     r,s positive integers,

with A,B nonzero complex polynomials of degrees <=a,b. Let g=gcd(r,s), R=r/g, S=s/g, h=R+S, ell=rs/g. The moment is zero unless h divides its index. At index hk, angular matching forces Sk uses of the first charge and Rk of the second, hence exactly

    E[P^(hk)] = binom(hk,Sk) L(F^k),
    F(x)=x^ell A(x)^S B(x)^R,   L(f)=integral_0^infinity f(x)e^(-x) dx.

No mixed-charge cancellation between different angular occupation counts is possible here. The one-variable factorial principle (see [Edo–van den Essen](https://arxiv.org/abs/1304.3956), [archived radial asymptotic](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b)) ensures eventual nonvanishing; here is the elementary proof for this reduction. For nonzero F of degree D with leading coefficient c and next coefficient c*u, put G(x)=F(x)/(c x^D). Under Gamma(Dk+1,1), the ratio L(F^k)/(c^k (Dk)!) equals E[G(X)^k]. On X>=eps k, G(X)=1+u/X+O(X^-2), and the normalized integrand is uniformly bounded there by exp(C/eps); X/k -> D in probability so this part tends to exp(u/D). On X<eps k choose a constant C large enough that |F(x)/c| <= (x+C)^D for x>=0. The absolute contribution is at most eps*k*(eps*k+C)^(Dk)/(Dk)!, exponentially small if eps<D/e by Stirling. Therefore

    L(F^k)/(c^k (Dk)!) -> exp(u/D) != 0.

D is positive because ell>=1. This proves that both actual charges can never survive all moments, for arbitrary radial degrees in this two-charge family only.

## 2. Joint dimension floor: product, not the maximum of two separate axes

For a+b=d, the parameter space for two nonzero coefficient lines is X=P^a x P^b over C, projective of dimension d. Each of the first d live-moment equations L(F^k)=0 is a homogeneous equation of bidegree (Sk,Rk). They are hypersurface sections under the Segre–Veronese embedding for O(S,R): every such monomial of bidegree (Sk,Rk) is a product of k monomials of bidegree (S,R). The projective dimension theorem implies their common zero locus is nonempty, even if some restrictions are redundant. Neither coefficient polynomial is zero anywhere on X. Thus, for EVERY r,s,a,b there are truly two-sided P for which every one of the first

    h(d+1)-1 = ((r+s)/g)(a+b+1)-1

ordinary moments vanishes. Some later live moment is nonzero by the preceding limit. Consequently every universal detection cutoff in this bounded family must be >=h(a+b+1), even when the charge width is exactly two (r=s=1). This is unconditional existence with radial degree *at most* a,b, not a claim that these solutions have every coefficient nonzero or both degrees attained. The obstruction uses actual opposite charges, not a charge-zero specialization.

Hilbert's basis theorem gives a finite generating subset of all moment equations for fixed total degree; a generic P-recurrence order, without information about singularities and specializations, does not identify its last necessary moment. Nor does a finite computation which fails to show emptiness prove a nullcone member. In this two-charge stratum the search for a saturated unit ideal is guaranteed to terminate by eventual nonvanishing plus Noetherianity, but there is no general explicit upper bound supplied here.

## 3. Sharp small radial degree, all symmetric charge magnitudes

For r=s=p, F=x^p C(x), C=A B, and d=a+b. Any nonzero polynomial of degree <=d factors into nonzero factors with the stated degree upper bounds over C. Hence we can test C alone.

d=0: first live moment nonzero. d=1: write C=x+c; L(x^p C)=0 forces c=-(p+1). The second normalized live moment is (p+1)^2 >0. d=2: C=x²+u x+v, with first live moment forcing v=-(p+1)u-(p+1)(p+2). Define M_k(u,v)=L(x^(kp) C^k)/(kp)! via rising factorials, as a polynomial identity in p. The second and third normalized moments after substitution have resultant in u

    4(p+1)^7(p+2)^6(16p^5+344p^4+865p^3+731p^2+247p+29).

All factors positive for p>=1, so no common zero. Lower-degree cards already excluded. The dimension floor is therefore exact for d<=2 for EVERY positive integer p: first possible universal detection horizon 2(d+1). In the d=2 case M_2 is quadratic in u with nonzero leading coefficient, and its roots yield actual degree-two survivors of the first two live moments. This extends the earlier monomial-per-charge checks.

For p=1 exact rational Gröbner checks give sharp d=3,4 as well; for p=1..6 they give sharp d<=3. For asymmetric r,s in [1,8], one free linear A and constant B, gcd of the first two univariate live moment polynomials is constant (64 ordered checks); this confirms exact depth 2h on those rungs. Neither the d>=3 all-p upper bound nor arbitrary asymmetric degree upper bound follows.

The projective viewpoint suggests the next exact test: in any stratum where the first d live equations cut to finitely many points, their intersection number with multiplicity is d!*binom(d,a)*S^a*R^b. Reducedness and all-degree finiteness still require proof; it is not valid to assert that count merely from the number of equations.

## 4. Three cross-repo archive lenses and seminar parallel

- [Quadratic Gaussian jets / projective Catalan intersection](https://github.com/eliottcassidy2000/translations/commit/2699ea57c300d89c7416391efe807cfc163387a0) uses reducedness and true projective intersection to count eigenvalue classes; our lower bound does not assume reducedness.
- [Exact heterogeneous polynomial moment recurrence ideal](https://github.com/eliottcassidy2000/abstract-structures/commit/c6587e57f63f23a6b0616b822908796bbd312e16) isolates coprime local lanes; here the angular occupation balance leaves a single radial lane even though the recurrence order can grow.
- [Sixth-carrier harmonic tolerance 1/63](https://github.com/eliottcassidy2000/numerology/commit/c41b1a43e06f93576e89583eb3293d3672ebc47f) separates a quantitative zero-free margin from a finite cutoff; our Gamma limit yields eventual nonzero rather than an all-degree numerical cutoff.
- Peer [ternary/quaternary converse sector](https://github.com/eliottcassidy2000/each-problem/commit/7cf34292e0f5dfc2243452bbfc5e9e736c4fd65f) and [fixed-point window](https://app.slack.com/archives/C0CR5PHT4LR/p1798451645479959) use literal orbit types before summing factorial weights; the angular balance here has one allowed occupation sector, letting a Gamma-tail estimate replace unresolved cancellations.

This does not establish the general Gaussian Moments or Jacobian conjecture, nor a general factorial-strong-conjecture consecutive-block bound. It upgrades a lower bound, closes one restricted family, and identifies exact small-degree upper bounds.

## Reproduction

```python
import sympy as sp
from math import factorial,gcd
s=sp.Symbol('s')
def mom(f,k):
    return sp.expand(sum(c*factorial(i) for (i,),c in sp.Poly(sp.expand(f**k),s).terms()))
# symmetric charges ±p with arbitrary degree ≤3 total; proof of exact depth chart-by-chart.
count=0
for p in range(1,7):
 for d in range(1,4):
  a=sp.symbols('a:'+str(d))
  f=s**p*(s**d+sum(a[i]*s**i for i in range(d)))
  ms=[mom(f,k) for k in range(1,d+2)]
  assert not sp.groebner(ms[:d],*a,order='grevlex').contains(sp.Integer(1))
  assert sp.groebner(ms,*a,order='grevlex').contains(sp.Integer(1))
  count+=2
print('symmetric charge degree checks',count)
# one free linear radial factor, any orientation; use gcd of two univariate moments.
c=sp.Symbol('c')
count=0
for r in range(1,9):
 for t in range(1,9):
  g=gcd(r,t);l=r*t//g;b=t//g
  f=s**l*(s+c)**b
  m1=sp.Poly(mom(f,1),c);m2=sp.Poly(mom(f,2),c)
  assert m1.degree()==b and sp.gcd(m1,m2).degree()==0
  count+=1
print('one linear radial factor checks',count)

# additional degree-four chart
d=4; a=sp.symbols('a:4'); f=s*(s**d+sum(a[i]*s**i for i in range(d)))
ms=[mom(f,k) for k in range(1,d+2)]
assert not sp.groebner(ms[:d],*a,order='grevlex').contains(sp.Integer(1))
assert sp.groebner(ms,*a,order='grevlex').contains(sp.Integer(1))
# symbolic resultant, all symmetric magnitudes
p,u,v=sp.symbols('p u v'); C=s*s+u*s+v
def normal(k):
    return sp.expand(sum(c*sp.prod(k*p+j for j in range(1,i+1)) for (i,),c in sp.Poly(C**k,s).terms()))
v0=-(p+1)*u-(p+1)*(p+2)
F=sp.factor(normal(2).subs(v,v0)); G=sp.factor(normal(3).subs(v,v0))
assert sp.expand(sp.resultant(F,G,u)-4*(p+1)**7*(p+2)**6*(16*p**5+344*p**4+865*p**3+731*p**2+247*p+29))==0
```
