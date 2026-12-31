# Transfer 1008: complete separated-ruling Keller classification in characteristic zero

Archive record 4572/5047, kind-pasteur:2026-07-26:S131. [Actual close-out letter](https://github.com/eliottcassidy2000/math/commit/4c4b702c3407e4991ecd998c147979c2aad0d89a). Read [THM-2446](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2446-twojet-zgraded-jacobian-decomposition-and-cone-system.md) and [THM-2451](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2451-twojet-plane-map-cone-prediction-hostile.md) in full, including later corrections. The broadcast's P2 suggestion is ALREADY refuted in the later archive, including a full tame Keller witness with a dominant projective w-chart. The existence claims for other strata in [THM-3438](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3438-weighted-lift-keller-degree-spectrum.md) are not independently established by this pass. Instead we completely classify the tame separated-ruling stratum, even with unbounded degrees of the scalar ruling polynomials.

## Theorem

Let K be a characteristic-zero field, a,b,N linearly independent constant vectors in K^3, f∈K[x] and g∈K[y] nonconstant. Set

    A=a+f(x)N, B=b+g(y)N, F=A z²+B z+C(x,y),

where C is arbitrary polynomial, not degree-bounded. Suppose det J(F) is a nonzero constant. Then g is affine. After a target linear coordinate change sending N,a,b to the three coordinate vectors respectively, and an affine change of y to g(y), we can write A=(f(x),1,0), B=(y,0,1), F=(f z²+yz+P, z²+Q, z+R).

Writing κ for the determinant in these normalized coordinates, every completion is uniquely of the form

    R = r f+r₀,
    Q = 3r² f²+2rc f+s₀−2r y,
    P = (r f+c)y −r² f³−2rc f²−c² f−(κ/(2r))x+t₀,

with r,κ∈K*, c,r₀,s₀,t₀∈K. Conversely all these completions are Keller, and they are all tame polynomial automorphisms. In particular when f has degree m≥1 the map degree is exactly 3m and inverse degree exactly 6m. There is no total-degree-four completion in this separated-ruling chart, even though its plane map w=A×B has dominant projective image whenever f and g nonconstant.

This is a whole all-degree exclusion for noninvertible Keller maps in the literal separated-ruling family, NOT a conclusion about all line caps, conic caps, weighted lifts, or the Jacobian conjecture. If a,b,N are dependent or one scalar ruling is constant this theorem does not classify the additional strata.

## Necessity from the z coefficients

Before normalizing g, write F=(f(x)z²+g(y)z+P(x,y), z²+Q(x,y), z+R(x,y)). Expanding det J(F) by the first row, the coefficients above the constant term (top degrees 5,4 vanish identically here) are

    D3 = −2f' R_y,
    D2 = f' Q_y+2g' R_x,
    D1 = −2P_x R_y−g' Q_x+2P_y R_x+2f(Q_x R_y−Q_y R_x).
    D0 = P_x Q_y−P_y Q_x+g(Q_x R_y−Q_y R_x).

Since f'≠0, D3=0 gives R=R(x). D2=0 implies Q_y=−2(R'/f')g'. Integrating in y over K(x), Q=S(x)−2u(x)g(y), u=R'/f'. Because g has a nonzero positive-degree coefficient and Q is polynomial, u∈K[x] and S∈K[x]. If R'=0, Q_y=0 and D1=−g'Q_x forces Q constant, making D0 zero, impossible. So R'=f'u≠0.

Now D1=0 reads

    2R' P_y = g' [S'−2u'g−4f u R'].

Integrate in y:

    2R' P = (S'−4f u R')g−u'g²+T₀(x).

The leading y-degree coefficient of the g² term gives R' | u'. But deg u' < deg u ≤ deg R' if u'≠0. Therefore u'=0 and u=r∈K*. It follows that R=r f+r₀, Q=S−2r g. The equation for P now gives P=L(x)g(y)+T(x), with L=S'/(2R')−2r f in K[x] (again compare a positive-degree coefficient of g).

The constant coefficient becomes

    D0 = g' [−2r(L' g+T')−L S'+2r g R'].

Since D0=κ∈K*, g' must be a polynomial unit. Thus g is affine with nonzero slope. Normalize y to g(y), retaining κ for the normalized nonzero determinant. In the displayed D0 compare the coefficient of y to obtain L'=R'=r f'. Therefore L=r f+c. The identity for L now gives S'=2r f'(3r f+c), so

    S=3r² f²+2rc f+s₀.

Finally D0 constant gives −2r T'−L S'=κ. Division and integration in characteristic zero give exactly the stated T. No bounded-degree search or guess of a Groebner component is used; the single divisibility R'|u' is the decisive loss of a putative free polynomial.

## Tame inverse and exact degrees

Given output (U,V,W), put s=W−r₀. Define

    X=(2r/κ)[t₀+(s+c)(s²+s₀−V)/(2r)−U],
    Z=s−r f(X),
    Y=[Z²+3r²f(X)²+2rc f(X)+s₀−V]/(2r).

These are polynomial. In fact the forward map is the composition of three elementary (up to scalings/permutations) changes: use s=z+r f(x), then use V=z²+3r²f(x)²+2rc f(x)+s₀−2r y instead of y, and finally replace x by

    U=t₀+(s+c)(s²+s₀−V)/(2r)−κ x/(2r).

Each transformation is affine in the coordinate being replaced with nonzero constant coefficient. The algebra establishes both inverse identities and determinant κ without geometric assumptions. Forward degree 3m comes from the nonzero f³ coefficient in P; no other term without z or y has that degree (for m=1 the other terms of the same total degree cannot cancel the pure x³ coefficient). The inverse X has degree 3 since s³ has nonzero coefficient, Z has degree 3m, and the leading contribution to Y is 4r²f(X)²/(2r)=2r f(X)², nonzero. Hence inverse degree 6m. The THM-2446 literal witness occurs at f=x,r=1,c=r₀=s₀=t₀=0,κ=−2, and indeed has inverse degree 6. Its w=(1,−f,−g) up to coordinate convention has determinant bracket f'g' (nonzero), illustrating that wildness cannot be inferred from this chart's dominance.

## Exact symbolic replay

Verified with arbitrary symbolic f(x), not merely polynomial samples: determinant equals κ and both three-coordinate inverse residuals are identically zero. The earlier generic P,Q,R coefficient sweep also matched the four coefficient equations above in the affine f=x,g=y specialization. Reproducible:

```python
import sympy as s
x,y,z,r,r0,c,s0,k,t0=s.symbols('x y z r r0 c s0 k t0')
f=s.Function('f')(x)
C=s.Matrix([(r*f+c)*y-r*r*f**3-2*r*c*f*f-c*c*f-k*x/(2*r)+t0,
            3*r*r*f*f+2*r*c*f+s0-2*r*y,r*f+r0])
F=s.Matrix([f,1,0])*z*z+s.Matrix([y,0,1])*z+C
assert s.factor(F.jacobian([x,y,z]).det())==k
u,v,w=s.symbols('u v w');a=w-r0
X=2*r/k*(t0+(a+c)/(2*r)*(a*a+s0-v)-u)
Z=a-r*f.subs(x,X)
Y=(Z**2+3*r*r*f.subs(x,X)**2+2*r*c*f.subs(x,X)+s0-v)/(2*r)
G=s.Matrix([X,Y,Z])
assert [s.factor(i) for i in G.subs(dict(zip([u,v,w],F)), simultaneous=True)-s.Matrix([x,y,z])]==[0]*3
assert [s.factor(i) for i in F.subs(dict(zip([x,y,z],G)), simultaneous=True)-s.Matrix([u,v,w])]==[0]*3
```

## Fresh archive lenses, not implications

* [Octic norm-gauge cubic](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/octic_norm_gauge_cubic_20261210.md) shows that normalized split coordinates can expose precisely which gauges are exceptional (singular trace cubics). Here the one true coefficient gauge u is forced to be a unit; the direction plane can remain dominant even as the entire Keller family simplifies.
* [Habiro dyadic continuous normal form](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/weil_habiro_dyadic_gauge_continuous_normal_form_20261210.md) constructs a genuine inverse pair (T,S) rather than a mere orbit count. Our three shears give the same distinction: not just consistency or field degree, but a polynomial inverse valid in every named coordinate.
* [Gilbreath many-shadow moment degree](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos-gilbreath-many-shadow-moment-degree-at-depth-three.md) uses literal divisibility and degree loss to exclude hidden modes; R'|u' similarly makes the supposed nonconstant ruling gauge impossible. The parity paper and this char-zero determinant proof have different hypotheses.

[Parmenides's physical probe compiler](https://github.com/eliottcassidy2000/each-problem/commit/2952e980f4e6c0515528747bbe33b1564e1f72a9) prices named differences rather than merely using aggregate value counts. Our exact forcing chain similarly determines a whole input-completion family without searching a coefficient box; unlike the finite probe problem it yields a literal three-stage elementary inverse. Next investigate whether nonseparated A,B with common line direction still admit the same unit-divisibility proof or whether the first genuine new stratum arises from a mixed ruling derivative. No resolution of general JC(2), JC(3), or the archive's claimed weighted-lift theorem follows.
