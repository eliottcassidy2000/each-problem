# S414 transfer: mixed Gaussian moments when the radial charge-zero term dominates

Actual source: [THM-1580, 2026-07-20 S414](https://github.com/eliottcassidy2000/math/commit/3ca952828a4d4f345eec938b62c74627bdccfd09), full theorem, script and HYP-8405 read. It reduces P=zA(s)+B(s)+conjugate(z)C(s), s=|z|², to h=sAC and B. B=0 is resolved there; the mixed exponential/Bessel argument is explicitly a sketch. The moment generating function may be only formal (for degree>1, exponential integrability near t=0 is not automatic). Work directly with the finite moments.

## Theorem
Let B,h be arbitrary complex polynomials, B of degree d>=1 with leading coefficient b nonzero and next coefficient b1 (zero if absent). Assume deg h<=2d-2, including h=0. Set c=[s^(2d-2)]h. For the Gaussian mixed moments
M_m = integral_0^infty e^(-s) sum_{p=0}^{floor(m/2)} m!/(p!²(m-2p)!) h(s)^p B(s)^(m-2p) ds,
one has
M_m/(b^m (dm)!) -> exp(b1/(db)) * F(c/(d² b²)),
F(w)=sum_{p>=0} w^p/(p!)².
In particular if deg h<=2d-3 then all sufficiently high moments are nonzero. If deg h=2d-2 the same conclusion holds whenever the displayed Bessel factor is nonzero (e.g. c/b² is nonnegative real). No analytic moment-generating-function convergence premise is needed. This is a new restricted branch of the source's actual HYP-8405, not arbitrary mixed charge.

## Proof
The absolute value of the finite sum is bounded by (|B|+2sqrt(|h|))^m, by the ordinary nonnegative trinomial expansion. Because sqrt degree h <=d-1, choose a fixed positive C so |B(s)|+2sqrt(|h(s)|) <= |b|(s+C)^d for all real s>=0. Indeed leading coefficients agree and a sufficiently large C dominates every lower power on s>=1 and on the bounded interval. Fix 0<eta<d. On s<eta m the normalized integral is bounded by
e^C/(dm)! integral_C^(eta m+C) e^(-t)t^(dm)dt,
which tends exponentially to zero by the elementary Gamma lower-tail Chernoff inequality.

On s>=eta m for large m, B(s) is nonzero, and factor the finite sum as B(s)^m Q_m(s), where
Q_m(s)=sum_{p=0}^{floor(m/2)} (m)_(2p) (h(s)/B(s)^2)^p/(p!)².
Here (m)_(2p) denotes falling factorial. The normalized integral is a Gamma(dm+1,1) expectation of
(B(s)/(b s^d))^m Q_m(s) 1[s>=eta m].
On that region the first factor is bounded by exp(C' m/s)<=exp(C'/eta), by the coefficient expansion at infinity; the Q_m series is absolutely dominated termwise by C''^p/(p!)², since |h/B²|<=C'''/s² and (m)_(2p)<=m^(2p). Thus the product is uniformly bounded by a constant independent of m and s on the high region.

The Gamma variable divided by m converges in probability to d (mean dm+1, variance dm+1). Along any s/m->d the first factor converges to exp(b1/(db)) by the expansion 1+b1/(b s)+O(s^-2). For each fixed p, (m)_(2p)/m^(2p)->1 and m² h(s)/B(s)^2->c/(d²b²); the dominated series gives the Q_m limit F of that argument. Bounded convergence in probability yields the high-region limit; the low-region bound finishes the proof.

## Critical checks and limitations
Monomial B=s^d,h=c s^(2d-2) gives exactly the ratio sum (m)_(2p)(dm-2p)!/(dm)! c^p/(p!)²; its individual terms immediately converge to the claimed series. Numerical evaluation of that finite ratio for d=2..5, c=-4,-1,1,4, m=10,30,100,300 matches the limit: maximum absolute discrepancy at m=300 is 0.004950. This is illustrative numerical evidence only; the theorem has the all-coefficient analytic proof above. Bessel zeros genuinely exist for complex choices and the limit alone proves nothing at these zeros. A next-order expansion or independent moment argument is required there. The cases deg h>=2d-1 (and greater charged growth or equal leading degree) also remain outside this theorem. In particular one must not turn the source's formal resummation into an analytic integral identity on unrestricted complex t.

Archive links: [Gamma Hankel positivity / bilinear limit](https://github.com/eliottcassidy2000/math/commit/932247beb261adbebcfa8ff861f7f2c9a8b975d9), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [phase and moment zero-mode separation](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). This keeps the first nontrivial angular term precisely at the radial critical degree.
