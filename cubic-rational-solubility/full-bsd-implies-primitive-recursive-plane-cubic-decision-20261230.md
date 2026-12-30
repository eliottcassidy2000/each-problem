# Full BSD would imply a primitive-recursive plane-cubic solubility algorithm

**Conditional theorem, not a proof of BSD.** Assuming the full Birch–Swinnerton-Dyer formula for every elliptic curve over Q (including equality of analytic and algebraic rank and finiteness of Sha), rational solubility of every smooth plane cubic admits a primitive-recursive, witness-producing decision algorithm. The same follows for all plane cubics, affine or projective, by the [singular bound](https://github.com/eliottcassidy2000/each-problem/commit/7b13c4a13272b0367530355da4a4d4217cce5d14). This is stronger than the usual mere-recursiveness consequence of finite Sha. The argument below avoids any uniform higher-descent runtime assumption by bounding generators and testing finite projective equivalences.

## I. Under full BSD: primitive-recursive upper bounds for rank and regulator

Use E:y²=x³+Ax+B with integral A,B, H=max(1,|A|,|B|), discriminant Δ=-16(4A³+27B²) nonzero. Its conductor N≤|Δ|, by the usual conductor-discriminant inequality (Ogg formula and minimal discriminant). Let N0=16(4H³+27H²).

By the modularity theorem f is its normalized weight-two newform and

    Λ(s)=N^(s/2)(2π)^(-s) Γ(s)L(E,s)
        =∫_1^∞ f(iy/√N)(y^(s−1)+ε y^(1−s))dy,

where ε=±1 is the functional equation sign. The integral follows from Mellin transform, splitting at 1/√N and using the Fricke involution. We need only a very crude bound on |s−3|≤3. Hasse and multiplicativity give |a_n|≤n². For y≥1,

    |f(iy/√N)| ≤ Σ n² exp(−n y/N)
                ≤ exp(−y/(2N)) Σ n² exp(−n/(2N))
                ≤ 128 N³ exp(−y/(2N)).

The last inequality uses Σn²q^n=q(1+q)/(1−q)³ and 1−exp(−1/(2N))≥1/(4N). On that disk the two powers together are bounded by 2y⁵. Hence

    |Λ(s)| ≤ 256 N³ * 5! *(2N)^6 < M:=2,000,000 N0^9.

At s=3 Euler factors give L(E,3)≥exp(−2 Σ_{n≥2} n^(−5/2))>exp(−2), so Λ(3)>1/4096 (N≥1, Γ(3)=2, 2π<8). Jensen on the radius-three disk centered at 3 bounds the order r of the zero at 1 by

    r log(3/2) ≤ log(4096 M),  so r ≤ R0:=12288 M.

This integer R0 is deliberately enormous but primitive recursive in H. Under full BSD it bounds the algebraic rank too. Cauchy on the radius-1/2 circle centered at 1 gives

    |L^(r)(E,1)/r!| ≤ (2π/√N) 2^r M ≤8·2^R0 M.

The real Néron period Ω is bounded below by 1/[16(H+1)]. Indeed integrate the absolute raw differential dx/(2y) over the positive-y arc x∈[H+1,2H+2], using 0<x³+Ax+B≤2x³ there to get the lower bound. An integral Weierstrass model's raw differential is 1/u times the minimal differential for a positive integer scaling u, so the actual minimal Ω is no smaller than this raw contribution. By Mazur, the rational torsion order is at most 16. Tamagawa factors and |Sha| are positive integers. The full BSD leading-coefficient formula therefore bounds the regulator by

    Reg(E) ≤ U:= 256·8·2^(2R0)·M·16(H+1).

The extra factor 2^R0 absorbs either standard height-pairing normalization (twice canonical height or canonical height); take the quadratic form on the lattice below to be the canonical Néron–Tate height, with determinant bounded by U. See [Clay's official BSD description](https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/) for the underlying formula. No exact analytic value, numerical zero test, or effective approximation of its leading coefficient is needed for the bound.

## II. Primitive-recursive positive height floor, generator cap

A completely elementary height-comparison constant suffices. On x-coordinate P¹ the duplication map is the homogeneous degree-four pair

    F(a,b)=a⁴−2Aa²b²−8Bab³+A²b⁴,
    G(a,b)=4a³b+4Aab³+4Bb⁴.

These have no common geometric projective root since E is smooth (over a root of x³+Ax+B, the numerator is (3x²+A)²; at infinity F≠0). Let R be their nonzero homogeneous resultant. The Sylvester matrix on degree-seven binary forms is integer 8×8; its adjugate produces integer degree-three binary forms U_i,V_i with U_1 F+V_1 G=R a⁷, U_2 F+V_2 G=R b⁷. If C=20(H+1)² bounds both coefficient l1 norms, every coefficient of U_i,V_i is at most K=7! C⁷ by the minor bound. For primitive integer a,b with max norm Mx, gcd(F(a,b),G(a,b)) divides |R| by the two identities. The identity for the larger input coordinate gives

    max(|F|,|G|) ≥ |R| Mx⁴/(8K).

After cancellation, the max norm is therefore between Mx⁴/(8K) and C Mx⁴. This remains valid for x(O)=[1:0] and doubling to O. Put C0=max(8K,C,2). In logarithmic projective x-height h_x we get |h_x(2P)−4h_x(P)|≤log C0 and by telescoping

    |2 hat h(P)−h_x(P)| ≤ (log C0)/3.

If hat h(P)≤1, x(P) has primitive coordinate max norm ≤ e² C0^(1/3) < X:=8C0. Let J=(2X+1)²+1. For a non-torsion P, the x-coordinates of P,2P,...,JP are pairwise distinct (same x implies ± points). If hat h(P)≤1/J² then all those multiples have height ≤1 and all their x-coordinates lie in the smaller finite projective box, a contradiction. Thus every nonzero vector in the Mordell–Weil lattice has canonical height >1/J², i.e. Euclidean norm >1/J.

Apply Minkowski's second theorem to the unit ball for this positive-definite lattice of rank r>0. Its successive minima λ_1,...,λ_r obey

    product λ_i ≤ 2^r sqrt(Reg)/vol(unit ball)
               ≤ r^(r/2) sqrt(U)

using the cube of side 2/√r inside the ball. Since each λ_i>1/J and r≤R0, there exist r independent lattice vectors of norm ≤r^(r/2) sqrt(U) J^(r−1). These generate a sublattice of finite index; its spanning parallelepiped has a representative for every coset with norm ≤r times that bound, by choosing each real coefficient in [0,1). Hence the vectors of squared norm at most

    T:= R0^(R0+2) U J^(2R0)

generate the entire free lattice (rank zero is immediate). Take rational lifts of those vectors; all torsion points have canonical height zero. By the height comparison all these generating points have x-height integer max norm bounded by the explicit integer

    Hx := 2^(4T) C0².

Indeed log Hx≥2T+(log C0)/3. Enumerate every rational x with numerator and positive denominator at most Hx in magnitude, check whether x³+Ax+B is a rational square, and include both y signs and O. Integer square tests by bounded trial are primitive recursive. This computes a finite generating set for E(Q) under full BSD, without knowing r, solving any descent, or doing a saturation search. It is grossly inefficient but a genuine primitive-recursive bound.

## III. Smooth plane cubic: eliminate the global torsor question by finite comparison of embeddings

For C a smooth ternary cubic, obtain its Jacobian E in an integral short Weierstrass model via the classical fixed c4,c6 polynomials ([Fisher, ternary-cubic invariants](https://intlpress.com/site/pub/files/_fulltext/journals/mrl/2007/0014/0004/MRL-2007-0014-0004-a005.pdf), §1.2 and Jacobian formula). This is primitive-recursive fixed-polynomial arithmetic. Apply the conditional generator bound above, and form the finite list of all sums of the returned generators with coefficients 0,1,2; their classes cover E(Q)/3E(Q) by elementary group theory. All group operations use rational formulas.

For each point P in this list construct the plane cubic giving the degree-three embedding of E by the divisor 2O+P. If P=O use the standard Weierstrass plane model. If P=(u,v) is finite, the rational functions 1,x,s=(y+v)/(x−u) form a basis of H⁰(E,2O+P): x has double pole at O, s has simple pole at O and P (including when v=0, where x−u vanishes to order two and y to order one), and the apparent pole at −P cancels. Riemann–Roch gives dimension 3, and a degree-three divisor on genus one is very ample. Substitution of y=s(x−u)−v into E and factoring x−u gives the explicit homogeneous cubic in [W:X:S]:

    S²X−u S²W−2v S W²−X²W−u X W²−(u²+A)W³=0.

These are soluble plane cubics with rational points at infinity (e.g. [0:1:0]).

If C(Q) is nonempty, any rational base point identifies C with E. The given hyperplane class, viewed on E, has degree three and is linearly equivalent over Q to 2O+P for some P∈E(Q), via Pic^3(E)≅E. Changing the identification by translation by T changes the associated point by 3T (up to sign of T), so one P in our finite representative list has embedding projectively equivalent over Q to C. Conversely any such equivalence produces a rational point on C. Hence it suffices to test rational projective equivalence of C against the finite soluble list.

Here is a primitive-recursive implementation of the comparison which does not assume an oracle for arbitrary varieties. For two smooth plane cubics, solve the ten coefficient equations

    C(M X)=c C'(X),  d·det(M)=1,

with matrix M, scalar c and inverse determinant d, normalizing some nonzero matrix entry to 1 (nine charts). Every geometric solution is among finitely many: a projective equivalence permutes the nine geometric flexes. Four flexes in general position exist because any line meets the cubic at most three times, and the three lines through a chosen noncollinear triple contain at most six flexes altogether. Their four images determine a projective map uniquely. There are at most 9·8·7·6 such image lists and one normalized matrix per valid list in a chart. The scalars c,d are uniquely determined by M. Thus each chart is a zero-dimensional polynomial system, of fixed variable count, equation count and degree bound.

For clarity, the elementary effective-algebra step is primitive recursive even without constructing fields of flex coordinates. In fixed dimensions, a zero-dimensional system of bounded degree d has boundedly many geometric zeros by affine Bézout. For each variable z the product of (z−value) over distinct coordinate values of those zeros is a nonzero univariate rational polynomial p(z) of bounded degree (the coordinates are algebraic, and the set is Galois invariant). If no geometric solutions the polynomial 1 suffices. Add the equation 1−T p(z)=0: by construction it has no common zero with the original system. The effective weak Nullstellensatz bounds the degrees of its ideal-membership certificate in terms of the fixed variable count and degrees only (e.g. [Kollár, Effective Nullstellensatz for Arbitrary Ideals](https://arxiv.org/abs/math/9805091) or Hermann's effective ideal membership). Substituting T=1/p(z) and clearing a bounded power of p shows that the original ideal contains a nonzero univariate eliminant of bounded degree with a bounded-degree expression in the given equations. These degree bounds depend on fixed dimensions/degrees, not coefficient height. Therefore find a nonzero univariate eliminant for each coordinate by rational linear algebra on the corresponding bounded-degree coefficient expressions, projecting the nullspace to univariate coefficients. The linear computations have fixed matrix sizes and are primitive recursive rational arithmetic. Clear denominators in the eliminants, apply the rational-root theorem (strip zero factors first), enumerate the finite coordinate boxes, and substitute each tuple into the original equations. This decides existence of a rational normalized matrix and finds it when present, with no unbounded search.

The same comparison produces an actual rational point on C by transporting a displayed rational point of the equivalent model. If a specified affine patch is requested, transport a generating set of points and O from E via the model embedding and inverse projective transformation. Rank need not be computed: enumerate also all multiples 0,1,2,3,4 of each returned generator. If a non-torsion generator exists, five distinct points already cannot all lie on the line at infinity; if every point is torsion, the finite generating set contains every torsion point itself by the canonical-height-zero bound, so all possible rational points have already been tested. For singular closures use the unconditional preceding lemma.

## Exact scope

The sole additional arithmetic conjecture used above is **full BSD**, not merely rank equality, not merely finite Sha, not a purported computational proof of it. Modularity, Hasse's estimate, Ogg's conductor formula, Mazur's torsion theorem, Riemann–Roch, standard invariant theory, Minkowski's theorem, and fixed-size effective Nullstellensatz are established inputs. The proof is an impractical primitive-recursive conditional compiler, not a bound on polynomial-time decidability or a proof that these algorithms terminate without the full BSD formula.

The key new conditional bridge is regulator→lattice→finite generator cap, followed by finite flex-frame projective equivalence, rather than an unbudgeted search on higher Selmer levels. The [previous rank/cubic equivalence note](https://github.com/eliottcassidy2000/each-problem/commit/fd671d9be2b8eb5b19045542eb6be5e308352f23) showed why merely computing rank need not yield a primitive-recursive witness cap. Here full BSD supplies exactly the missing quantitative height budget. Larger-dimensional cubic hypersurfaces are not covered.
