# The exact strip metric and algebraic common-radius price of three and four boosts

Archive pass 784/5413, index 520/raw 521, [Opus S90ax](https://github.com/eliottcassidy2000/math/commit/4fe7d57326b3f0805f96ddceb4b48d3a1f8beaf1). The source correctly identifies conformal charts of the hyperbolic plane but writes the wrong strip metric and calls imaginary translation an isometry. We give a corrected distance ledger and an elementary sharp optimization of the [actual rational boost law](https://github.com/eliottcassidy2000/each-problem/commit/cccbfa44807ea180714a19ae0bca6df8dc190899), including exact field-obstruction examples and a full four-word attainment test. This independently confirms [peer common-radius minima](https://github.com/eliottcassidy2000/each-problem/blob/19eade81e5c3eb452712d8992302c4448f38d7b5/geometry/poincare-boost-common-radius-exact.md) without invoking polygonal isoperimetry.

## 1. Strip coordinates: curvature has not disappeared

Write w=atanh(z)=a+ib, |b|<π/4, and Q(z)=exp(2w). The right-half-plane metric |dQ|²/(Re Q)² pulls back to

ds²=4(da²+db²)/cos²(2b).

Thus horizontal translations are isometries but vertical translations are generally not even maps from the whole strip to itself. Horizontal lines other than b=0 are equidistant curves, not geodesics. Define X=2a, θ=2b and Y=atanh(sin θ), giving dY=dθ/cos θ. In these Fermi coordinates

ds²=dY²+cosh²(Y) dX².

The actual signed perpendicular distance to the real diameter is Y, not b: a curve to the equator has length at least |Y|, attained with X constant. The denominator of the source's strip metric is incorrect both in scale and angle, and the chart is not a flat isometry.

For physical arithmetic marks Q(z)=n exp(iθ) and Q(z')=m exp(iθ) on one ray inside the right half-plane, the exact separation is

d(z,z')=2 asinh(|m−n|/(2√(mn) cos θ)).

For adjacent integers it is 2 asinh(1/(2√(n(n+1))cos θ)), not just the unmarked harmonic spacing. This follows by the standard disk distance formula or direct substitution in cosh d=1+|Q−Q'|²/(2 Re Q Re Q'). The area of a rectangle with magnitudes between n and m and angles θ_1<θ_2 (within (−π/2,π/2)) is log(m/n)(tan θ_2−tan θ_1). Indeed the area element is cosh Y dX dY, and sinh Y=tan θ. The strip half-angle π/4 is a coordinate boundary, not the topological Bott period.

## 2. Three boosts: direct algebraic constrained optimization

Use s=z⊕w=(z+w)/(1+conj(z)w), γ=(1+z conj(w))/(1+conj(z)w). A pure three-boost word ends with −s/γ, so its maximum squared boost radius is R=max(|z|²,|w|²,|s|²). For a nontrivial γ≠−1 with principal absolute angle θ∈(0,π), the sharp inequality is

|γ−1|² ≤ R²(3+R).

Equality holds exactly when |z|²=|w|²=|s|²=R (equilateral transport). Consequently the real least radius for a three-boost rotation of angle θ is

sqrt(2 cos((π−θ)/3)−1).

Proof: fix a cap R∈(0,1). Put t=|z||w|, u=Re(z conj(w)), α=|Arg(1+z conj(w))|=θ/2. For given t and u the resulting squared radius is

|s|² = (|z|²+|w|²+2u)/(1+t²+2u) ≥ (2t+2u)/(1+t²+2u).

Equality occurs at equal moduli, which are feasible whenever t≤R. The condition |s|²≤R implies u≤U(t)=[R(1+t²)−2t]/[2(1−R)].

For fixed t the tangent line to the circle of radius t centered at 1 maximizes α at u=−t²; equivalently maximize (t²−u²)/(1+u)². This is permitted iff t≤R/(2−R). There α_max=arcsin t increases with t. Beyond that point, the maximum is at u=U(t) (the angle increases up to the tangent point as u increases). At this boundary

cos α = (2−R−Rt)/(2 sqrt(1−R)),

which strictly decreases with t. This follows from 1+t²+2U=(1−t)²/(1−R). Thus the overall maximum is at t=R, forcing equal input squared moduli R, and u=−R(1+R)/2 forcing |s|²=R. Then cos α=(2+R)sqrt(1−R)/2, equivalently 4 sin²α=R²(3+R). The cubic is strictly increasing for R>0; the stated root follows from 4cos³x−3cos x=cos3x. This establishes the bound and its full equality condition by algebra alone.

## 3. Three-word equality over imaginary quadratic fields

Let K=Q(√−d) and γ∈K have norm one, γ≠±1. Define R_3 as the unique real root of R²(3+R)=|γ−1|² in (0,1). Then the real radius is an infimum over K, attained **iff R_3 is the norm z conj(z) of an element of K**.

Necessity is equality's three equal squared radii; in particular R_3 must be rational. For sufficiency the exact optimal cross-product c=z conj(w) is

c=(1+γ)/(2+R_3)−1.

Indeed 1+c lies on the correct ray, and at the minimizing equilateral configuration Re(1+c)=(2+R_3)(1−R_3)/2 while Re(1+γ)=(2+R_3)²(1−R_3)/2. If R_3 is a norm, choose z of that norm and w=conj(c/z); the cubic gives |c|²=R_3², and the resulting |s|²=R_3. The third boost also lies in K. For any strictly larger radius, choose the positive scalar on the ray rational and close to its optimal real value, and z∈Q positive close to sqrt(R_3), then w=conj(c/z); these preserve γ exactly and approach all three optimal radii.

Two exact examples distinguish rational radius from norm attainment:

* K=Q(√−7), γ=(9+5√−7)/16, R_3=1/2; z=(1+√−7)/4, w=(1−√−7)/4. All three squared radii are exactly 1/2.
* K=Q(√−5), γ=(22+7√−5)/27, R_3=1/3 is rational but **not** a norm. If x²+5y²=3 over Q, clear denominators to coprime integers A,B,C. Modulo 5, A²=3C² forces A,C divisible by 5; then the original equation forces B divisible by 5, a contradiction. A norm 1/3 would invert to a norm 3. Thus the real radius infimum is not attained in this field despite being the square root of a rational.

## 4. Four-word minimum, and exact equality criterion over K

Group four boosts into two pairs with phases g_1,g_2. A pure rotation forces their displaced points to be negatives after the first phase rotation, so the residual phase is γ=g_1g_2. The circular triangle inequality gives max |Arg g_i|≥θ/2. The pair phase floor |z||w|≥|g_i−1|/2 then gives the common squared radius bound R≥sin(θ/4).

Over C this is attained by taking g to be a square root of γ with |Arg g|=θ/2, c=(g−1)/2, equal boost moduli sqrt(R), and repeating the same pair after rotating both inputs by −1/g. Their translations cancel and the phases multiply to γ. The witness lies in K **iff there exists such a square root g∈K and R=|g−1|/2 is a norm in K**.

Necessity: at equality both phases must have absolute angles exactly θ/2 with consistent sign along a shortest circular arc, so g_1=g_2=g (at θ=π either consistent sign is possible). Each pair must attain its product floor, forcing both squared moduli R. Sufficiency: choose z∈K of norm R and w=conj((g−1)/(2z)); the matched-pair construction stays in K. The real optimum remains an infimum for every K containing γ even if g is not in K. Approximate the first pair by field points, adjust the second phase to g_2=γ/g_1 exactly using c_2 on the appropriate rational ray as in the prior construction, then use a final cancelling boost. Continuity gives attainment for every strictly larger radius. This is the exact norm-and-square-root condition, not just a necessary rationality check.

For K=Q(i), take g=(119+120i)/169, γ=g² and R=5/13; z=(7+4i)/13 has precisely this norm, yielding an exact four-word minimizer. For a half-turn R=1/√2 is irrational, so every imaginary quadratic field misses equality. The order-three Eisenstein rotation also misses equality at four moves: g can be the sixth root in K but R=1/2 is not a norm in Q(√−3) by inertness of 2 (or reduce the norm equation modulo 2 and 8). For a quarter-turn and sixth-turn the required small-angle square roots are outside their respective quadratic fields. This gives a finite arithmetic obstruction on top of the real isoperimetric result.

## 5. Exact arithmetic replay

For d=1,2,3,7 and rational grid coordinates (i+j√−d)/7 with |i|,|j|≤6 restricted to the disk, checked 42,524 ordered pairs. Every pair obeys |γ−1|²≤R²(3+R), R=max of the three squared radii; all 16 equalities have all three radii equal. The Q(√−7) example is an independent equality witness; the rational Q(√−5) obstruction is the mod-5 proof above.

```python
from fractions import Fraction as F
from itertools import product
for d in (1,2,3,7):
    C=lambda a,b=0:(F(a),F(b)); one=C(1)
    add=lambda z,w:(z[0]+w[0],z[1]+w[1])
    neg=lambda z:(-z[0],-z[1])
    cj=lambda z:(z[0],-z[1])
    mul=lambda z,w:(z[0]*w[0]-d*z[1]*w[1],z[0]*w[1]+z[1]*w[0])
    N=lambda z:z[0]**2+d*z[1]**2
    div=lambda z,w:mul(z,(w[0]/N(w),-w[1]/N(w)))
    G=[C(F(i,7),F(j,7)) for i,j in product(range(-6,7),repeat=2) if i*i+d*j*j<49]
    for z,w in product(G,repeat=2):
        t=mul(z,cj(w)); g=div(add(one,t),add(one,cj(t)))
        s=div(add(z,w),add(one,cj(t)))
        ns=[N(z),N(w),N(s)]; R=max(ns); x=N(add(g,neg(one))); y=R*R*(3+R)
        assert x<=y
        if x==y: assert all(r==R for r in ns)
```

## Three archive lenses

* [Hyperbolic triplets and the 3,3,3 flat threshold](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/04-computation/triplets_s90ba.py): the equal-side extremizer is now an exact side-cap calculation rather than just summing symbolic angles.
* [Neményi pressure chart and three-site design](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/research/heraclitus_nemenyi_pressure_chart_pentagon_and_sharp_three_site_design_20261216.md): distinguishes the geometry's real optimum from the arithmetic or physical admissibility condition.
* [Signed triangle/cube/cap tower channels](https://github.com/eliottcassidy2000/math/blob/3fec8ac88314640838c3e1294147d382c71e9cfd/research/nemenyi-signed-triangle-cube-cap-five-tower-channels.md): the three- versus four-move transport is a literal change of word length, with the square-root and norm obstructions separately visible. This is an analogy, not an automorphism-tower result.

The next useful test is a corresponding sharp arithmetic equality criterion for regular five-sided transport (even when a real polygon optimum is known). No general polygon optimization, Moore-graph existence, or number-theoretic conjecture follows.
