# Transfer 735 · S365: polynomial neutral-boundary Bessel jets and exact double-tuning strata

Source [S365/THM-1660](https://github.com/eliottcassidy2000/math/commit/776a4afbd15d1646d6ad6b0a4a9b769d481089f3), full theorem, code/output and handoff. The archive closed the α=R stratum through neutral degree three by Gröbner. It was later settled for *all* degrees in [THM-2014](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2014-gmc2-constant-endpoints-arbitrary-radial-middle.md). [THM-2017](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2017-gmc2-three-weight-degree-gap.md) proves the all-polynomial strict gap and generic sharp boundary; it also removes the exceptional boundary zeros for symmetric *monomial* endpoints. Those are existing results, not new claims. The new result here is the exact first TWO jets at the opposite (neutral-dominant) Bessel boundary for arbitrary lower radial coefficients, extending [the paired-boundary calculation](https://github.com/eliottcassidy2000/each-problem/commit/8cf1e9e2e7924069a6a79d01a3531398d9e93a9d).

## 1. Source correction and an elementary independent fixed-α control

Let L(f)=∫₀∞ e^(−R) f(R)dR. For two opposite unit charges the mth moment is
 M_m = Σ_(0<=j<=m/2) m!/[(j!)²(m−2j)!] L(α^j β^(m−2j)).
When α has degree k, β degree d, and Δ=2d−k>=3, the neutral channel dominates uniformly. Here is a short independent proof of this known strict-gap half. Majorize the absolute coefficient polynomials after dividing away the leading coefficients A,B by powers of R+K with a common K. For every channel of radial degree n=dm−Δj, its integral divided by |A|^j|B|^(m−2j)n! has absolute value <=e^K by the binomial coefficient bound on falling factorials. Divide all channels by B^m(dm)!; the falling-factorial ratio (m)_(2j)/(dm)_(Δj) <=1 because in each block the first two denominator factors dominate the two numerator factors, and remaining factors are positive integers. Each fixed j>=1 tends to zero by the gain 2j versus deficit Δj. The factorial majorant e^K|A/B²|^j/(j!)² is summable. At j=0, write β=B R^d p(1/R), p(0)=1, p'(0)=c. For fixed h, [x^h]p(x)^m/(dm)_h→(c/d)^h/h!, with summable coefficientwise bound K^h/h!, so L(β^m)/(B^m(dm)!)→exp(c/d)!=0. Consequently M_m has the same nonzero normalized limit.

For α=R and d>=2 this proves the whole remaining high-degree case, as THM-2014 already does. For d=0,1 use M1,M2,M3: centered linear β=B(R−1) gives M2=B²+2 and M3=2B³+6B, incompatible with simultaneous zero. The known constant-endpoint statement is thus independently recovered, not announced as a new solution.

The original S365 Newton polygon statement also needs a tie qualification: at deg α=2 deg β and cancellation of one leading branch, λ_large=β±2√α has exponent d, but λ_small has exponent deg(β²−4α)−d, since their product is β²−4α. If that product is the zero polynomial the smaller branch vanishes identically. They are not both forced to have exponent max. The radial ordinary moment GF is in general a formal series; it is not an analytic neighborhood merely because an individual radial integrand has branches.

## 2. The new neutral boundary with arbitrary lower coefficients

Assume now k=2d−2, d>=2, with nonzero leading coefficients A,B. Define
 β=B R^d p(1/R), p(x)=1+c x+c₂ x²+...
 α=A R^(2d−2) q(1/R), q(x)=1+u x+u₂ x²+...
 w=1/d, τ=cw, v=u−2c, ℓ₂=c₂−c²/2, κ₂=u₂−u²/2.
 Set
 g=w(v+2τ),
 H=w²(κ₂−2ℓ₂+vτ+3τ²)+4ℓ₂ w³.
 Let y=A/(B² d²), F(y)=Σ_(j>=0) y^j/(j!)² and D=y d/dy.

Then, with T_m=M_m/L(β^m),
 T_m = F(y) + P₁(D)F(y)/m + P₂(D)F(y)/m² + O(m^−3),
 P₁(j)=−(1−w)(2j²−j)+g j,
 P₂(j)=−(1−w²)(2j)(2j−1)(4j−1)/12 + P₁(j)²/2 + H j + 2wg j².
Here coefficients are fixed complex constants and the asymptotic is at fixed α,β.

The Bessel equation D²F=yF now yields the exact resonance gates:
 - If F(y)≠0, eventual nonvanishing.
 - If F(y)=0, the first residual is (1−w+g)DF(y). The derivative does not vanish there by uniqueness for the ordinary differential equation at y≠0.
 - If also g=w−1, the second residual is
       DF(y) [H−(1−w²)/6 +(8/3)(1−w)(1−2w)y].
 This is the new subleading polynomial obstruction. It is not true that arbitrary nonmonomial β/α behave like the monomial boundary: their first correction can be tuned away.

### Derivation, including the mixed coefficient term

The radial degree in channel j is n=dm−2j. Put
 G_(m,j)=L(R^n p(1/R)^(m−2j) q(1/R)^j)/n!
        =Σ_h [x^h]p(x)^(m−2j)q(x)^j/(dm−2j)_h.
The ratio of that channel to L(β^m), including multinomial factors, is
 y^j/(j!)² · U_(m,j) · G_(m,j)/G_(m,0),
 U_(m,j)=d^(2j)(m)_(2j)/(dm)_(2j).
The first two terms in log U are
 L₁/m + L₂/m²,
 L₁=−(1−w)(2j²−j),
 L₂=−(1−w²)(2j)(2j−1)(4j−1)/12.

To expand G, use the scaled deficit generating polynomial
 p(x/m)^(m−2j) q(x/m)^j
 =e^(cx){1+[ℓ₂ x²+jv x]/m
   +[ℓ₃ x³+j(κ₂−2ℓ₂)x²+(ℓ₂ x²+jv x)²/2]/m²+O(m^−3)}
at fixed j, where ℓ₃=[x³]log p(x). Let E=x d/dx. The factor m^h/(dm−2j)_h multiplies the coefficient of x^h, so before evaluating at x=w it acts to second order as
 1+K₁(E)/m+[K₂(E)+K₁(E)²/2]/m²,
 K₁(h)=w[2jh+h(h−1)/2],
 K₂(h)=w²[4j²h+2j h(h−1)+h(h−1)(2h−1)/6]/2.
For e^(cx), weighted by x^a and evaluated at w, the normalized h and h(h−1) reads are a+τ and a(a−1)+2aτ+τ² respectively. Therefore the coefficients of G_(m,j)/exp(cw) have the form
 1+(g₀+jg)/m+(h₀+jh₁+j²h₂)/m²,
 g₀=ℓ₂w²+wτ²/2,
 h₁−g₀g=H,
 h₂=g²/2+2wg.
The fixed terms g₀,h₀ cancel in G_(m,j)/G_(m,0). Multiply by U to get the stated P₁,P₂.

At g=w−1, P₁(j)=−2(1−w)j². At a zero of F, D³F=y DF and D⁴F=2y DF. These two identities reduce P₂(D) exactly to the displayed second residual. All formulas involve fixed polynomial coefficients, not branch-selection approximations.

### Uniform remainder (two nested factorial tails)
Choose a fixed disk |x|<=R₀ with R₀>4/d, and truncate both j,h at K=floor(m^(1/20)). On this disk the scaled p,q logs and exponentials have Taylor remainders bounded by C(1+j)^C m^−3 because their arguments are x/m and the exponents are m−2j and j. Cauchy's coefficient inequality gives the same bound times R₀^−h for the deficit coefficients. For h<=K, expand log[m^h/(dm−2j)_h] as above; the error in the exponential is bounded by m^−3 times a fixed polynomial in j,h, times d^−h. The product with the Cauchy majorant is summable in h. For h>K use the coefficientwise majorant (R+K₀)^n for the original product (choose a fixed K₀ depending only on α,β), giving the uniform tail Σ_(h>K) K₀^h/h!, smaller than every inverse power of m. The expansion's e^(cx) times polynomial tails have the same property.

This proves the claimed inner expansion with O(m^−3) times a polynomial in j uniformly on j<=K. For the outer j>K, U_(m,j)<=1 (each factor (m−i)/(dm−i)<=1/d), |G_(m,j)|<=e^K₀, and G_(m,0)→e^(cw)!=0. Thus the outer factorial majorant |y|^j/(j!)² removes that tail faster than every inverse power. Likewise all outer correction polynomials are summable. Applying the same local Taylor bound to log U proves the global O(m^−3) remainder. This is valid for all fixed complex coefficients, including when the leading and first-order terms cancel.

## 3. A concrete double-tuning test in the physical quadratic/quadratic family

For d=2, physical α=A(R²+uR) has u₂=0. The first tune g=w−1 is simply u=c−1, and the second residual reduces to
                   −DF(y) [(c−1)²+3]/16.
It is independent of the neutral constant coefficient c₂. Simultaneous cancellation of the first three asymptotic levels requires c=1±i√3 and u=±i√3. This is a small named stratum, not a general radial degree test.

Even these doubly tuned polynomials cannot be nullcone members. If M1=0, then c₂=−2−c. In that centered family
 M2/B² = 20+8c+c² + 8y(2+u).
For c=1±i√3, u=c−1, M2=0 would force
 y=−41/28 ± 3i√3/28.
But every zero of F is real negative: set g(x)=F(yx²), 0<=x<=1, so (x g')'=4yxg. At a zero F(y), multiply by conjugate g and integrate by parts; g(1)=0 and the xg' boundary term at zero vanishes, giving −∫ x|g'|²=4y∫ x|g|². Hence y is real strictly negative. Contradiction. This independently explains the full physical quadratic/quadratic nonnullcone result already accessible through the earlier bounded-degree elimination. It does not prove eventual nonvanishing at the doubly tuned points: low moment M2 suffices there; a third asymptotic correction is still a distinct task. For higher d, tuning both residuals leaves named lower coefficient constraints and a Bessel root to study.

## 4. Controls and structural sources

Exact formal operator replay: for d=2,3,4,5; c,u,c₂,u₂∈{-1,0,1}; and j=1,...,5, compute the two scalar Taylor coefficients via the coefficient operator above, with E acting on e^(cx)P by xP'+cxP. Rational arithmetic verifies all 1620 first- and second-order ratio identities, including the j² coefficient. At d=2, c=0,u=−1,c₂=−2 and the first negative F-root y≈−1.44579649, illustrative m²T_m at m=20,50,100,200,500,1000,2000 is .180922,.165297,.160570,.158288,.156944,.156499,.156278, tending to −DF(y)/4≈.156057. The analytic proof, not these floating approximations, discharges the zeros.

Three archived lenses:
- [First Bessel crossover correction for the carousel twin transfer](https://github.com/eliottcassidy2000/math/commit/d5efb998b982be51c1842754e7750014c778e839): the D² differential identity detects a leading zero after factorial rescaling.
- [Weighted Newton polygon of a moved module](https://github.com/eliottcassidy2000/math/commit/e6926ed81c3a442c463b0f0a62ae85da5a754bfe): a supported polygon does not give all coefficients at a tie; the next radial coefficient is necessary here as well.
- [Unnormalized integral Pascal determinant Newton polygon](https://github.com/eliottcassidy2000/math/commit/1ce7f1154006d3a5d45270880ad81ae23b7e3763): compute the marked pair factors before quotienting.
- The [previous paired-boundary resonance](https://github.com/eliottcassidy2000/each-problem/commit/8cf1e9e2e7924069a6a79d01a3531398d9e93a9d) corresponds to cosh rather than F, and its centered quartic/linear second residual survives. This new Bessel jet is the opposite boundary, and arbitrary lower coefficients create a genuinely new tuning register. The full middle degree band and general Gaussian moment conjecture are not proved here.
