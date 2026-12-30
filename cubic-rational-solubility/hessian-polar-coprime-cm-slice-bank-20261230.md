# A finite coprime-field CM slice bank from rank-two polars of a smooth cubic surface

**Positive-witness gate, not a decision of arbitrary rational solubility.** Every smooth cubic surface X/Q admits a primitive-recursively constructible finite bank of explicitly presented plane cubic slices over fields of degree prime to three. In this bank every slice is either singular with a directly detectable residue-field point, or a smooth genus-one curve with j=0, except for a unique rational-axis configuration where one obtains a smooth plane cubic over Q of arbitrary j. The construction applies even when the actual Sylow-3 line action is minimal, with no stable skew set and invariant Picard degree 3Z.

Whenever one of the resulting slices has a point, the previously developed plane-cubic arithmetic gives a bounded-search witness over its displayed field, under the appropriate full BSD regulator formula. The higher-field nonsingular cases are CM elliptic Jacobians, so classical Hecke L-function theory supplies the analytic functional-equation package, rather than assuming the extra general higher-abelian Hasse–Weil analytic continuation used elsewhere. A supplied residue-field point is a closed-point/zero-cycle certificate of degree prime to three on X, not in general an explicit rational Q-point. To obtain such a point from degree 4,10, or another coprime degree requires a separate constructive Cassels–Swinnerton-Dyer descent. Ordinary quadratic secant descent handles degree 2, or a supplied tower of quadratic extensions. This note does not infer rational solubility of a slice from rational solubility of X, and it does not claim unrestricted PR or IΣ₁ correctness.

## 1. The 20-slot proper rank-two polar scheme

Write F for an integral homogeneous cubic in four coordinates. Its polar linear map is

    P_F: k⁴ → Sym²((k⁴)*),    v ↦ D_v F.

It is injective: a nonzero vector in its kernel would make F independent of a coordinate in characteristic zero, yielding a projective cone and hence a singular cubic surface. Let R_F denote the projective 3-space image in P⁹ of quadrics.

Over an algebraically closed field of characteristic zero, a nonzero quadratic form of rank at most two is a product of two nonzero linear forms. The factorization map

    μ:P³×P³ → P⁹,    (ℓ₁,ℓ₂) ↦ ℓ₁ℓ₂

is generically degree two onto the rank-at-most-two symmetric determinantal variety; rank-two forms have exactly the two ordered factorizations. Its pulled-back hyperplane class is H₁+H₂. In particular the image variety has degree binom(6,3)/2=10. Rather than worrying about multiplicities on that image, use the factor-pair scheme

    Z_F = μ⁻¹(R_F) ⊂ P³×P³.

It is cut out by six bilinear equations (linear equations for R_F evaluated on products). If Z_F is zero-dimensional, the six divisors form a complete intersection in the smooth sixfold P³×P³, and its scheme length is

    (H₁+H₂)^6 = binom(6,3)=20.

This includes possible nonreduced multiplicities. Since 20 is not divisible by three, at least one closed point of this scheme has residue field of degree prime to three: if all residue degrees were divisible by three, so would its total length with multiplicities.

In this proper case the six equations in the standard projective charts have bounded degree. Bounded elimination and finite coordinate-algebra factoring compute all closed points and their degrees, hence an explicit finite bank of every prime-to-three point of the factor-pair scheme. The residue extension degrees are at most 20. For each pair, the product quadric lies in R_F; invert the injective polar map by rational linear equations over that field to recover a projective direction v. The residue field of the direction itself can have smaller degree, but it is sufficient to use the explicit pair field. The use of the 20-slot bank also provides a split rank-two quadratic form over the field, without any further extension.

## 2. Properness occurs: the Clebsch calculation

For an explicit proper example work in the hyperplane Σ_(i=1)^5 z_i=0 of P⁴ and use

    F_C = Σ_(i=1)^5 z_i³.

It is smooth: a projective singular point would have all five coordinate squares equal, since the gradient of the sum of cubes would be proportional to the gradient of Σ z_i; five signs ±1 cannot sum to zero, and the common square cannot be zero for a projective point.

For a projective v in that hyperplane the polar is, up to scalar, the restriction of the diagonal form Σ v_i z_i² to Σ z_i=0. If none of the v_i vanish, the diagonal form is nondegenerate in dimension five; restricting to a hyperplane has radical dimension at most one and rank at least three. If v has at least one zero coordinate, projection from the sum-zero hyperplane onto the coordinates where v_i is nonzero is surjective (one zero coordinate absorbs the sum), so the restricted form has rank exactly the number of nonzero v_i. Thus rank at most two occurs exactly when there are two nonzero coordinates, necessarily opposite since Σv_i=0. There are exactly binom(5,2)=10 such projective directions, all rank two. Each gives two ordered factor pairs. Hence the pair scheme is proper at the Clebsch cubic, with precisely twenty geometric points; its proper intersection length is twenty by §1. This also verifies the nonemptiness of the generic proper-intersection locus in the family of cubic forms.

## 3. Uniform fallback when the polar locus has positive dimension

Let the supplied F be arbitrary smooth, possibly with a nonproper factor-pair scheme (diagonal examples do have positive-dimensional rank-two locus). Fix an explicit rational identification of the Clebsch hyperplane with P³, and take

    F_t=(1−t)F+t F_C.

Over Q(t) the generic form is smooth and its factor-pair scheme is proper: smoothness and proper zero-dimensionality hold at t=1, and fiber dimension of the closed projective family is upper semicontinuous. Define the family by the rank conditions saying μ(ℓ₁,ℓ₂) belongs to the polar image; the four polar coordinate columns are independent at t=0, t=1 and generically. The condition is given by bounded coefficient minors over Q[t]. Over Q(t), its finite length is twenty by §1. Choose every closed point of residue degree d prime to three (at least one exists).

For each such generic closed point, take its integral scheme-theoretic closure W in P³×P³×A¹_Q. This is a projective integral curve over A¹, dominating the base. It is finite: its fibers have dimension zero, since a positive-dimensional fiber would contain the whole integral curve and contradict dominance; projective plus quasi-finite is finite. Its coordinate module over Q[t] is finite torsion-free, hence free of rank d. Thus the special fiber W₀ at t=0 is a zero-dimensional scheme of length d. Since 3∤d, it includes a closed point of residue degree prime to three. Its factor pair belongs to Z_F because the polar membership condition is closed and the original polar map at t=0 is injective. Retrieve v by linear equations as before.

This specialization needs no Puiseux-series search or unbounded rational point finding. Generic zero-dimensional coordinate algebras over Q(t) admit bounded separating-element and univariate factor calculations by effective elimination; polynomial factoring over Q(t) reduces by denominator clearing to finite-degree factorization of primitive polynomials in Q[t,x]. For each residue point, a primitive element and rational-function coordinate expressions specify its algebraic graph. Saturate by the denominators of these expressions and eliminate the primitive-element coordinate, then take the projective closure in the pair coordinates (equivalently use the Segre embedding and homogeneous elimination). This gives the ideal of the integral closure just described, namely the scheme-theoretic closure of the generic point, *not* an integral-normalization computation. Intersect it with t=0 and factor its finite coordinate algebra over Q. All Gröbner, saturation, homogenization and finite-algebra factoring operations have PR bounds in the displayed variable counts, degrees and coefficient presentations. In particular the argument does not rely on specialization maintaining a particular residue degree; only conservation of its total length is used.

Consequently even an improper polar locus supplies a bounded nonempty bank of prime-to-three field points. Degree conservation bounds each resulting residue degree by the original d≤20. The actual directions are obtained by finite exact algebra from the special pair schemes.

## 4. Rank-two directions give canonical CM plane slices

Let v be any returned rank-two direction over its displayed field K, and write R=rad(D_vF), a two-dimensional K-linear space. Smoothness implies v∉R: membership would give all T(v,v,w)=0 for the symmetric cubic polarization T, i.e. a singular projective v. There are two cases.

* If F(v)=0, v itself is a residue-field point on X.
* If F(v)=a≠0, take the projective plane Π=P(Kv⊕R). For r∈R, T(v,r,w)=0 for all w. Hence on this plane

      F(xv+r)=a x³+F(r)=a x³+B(z,w),

  where B is the binary cubic obtained by restricting F to a basis of R.

If B has zero discriminant, the plane cubic already has a K-point at x=0: if B is identically zero any point of P(R) works, and otherwise its repeated geometric root must be K-rational, because a nonrational repeated root of degree at least two would consume at least four degrees of the binary cubic. This is finite factoring with multiplicities, also at infinity.

If B is squarefree, the ternary cubic a x³+B(z,w) is smooth: a singular point would require x=0 and a repeated binary root. Over an algebraic closure its deck automorphism x↦ζ₃ x has order three and fixes its three branch points. Choosing one fixed point as origin yields a nontranslation order-three automorphism of the elliptic curve, hence j=0 in characteristic zero. Its Jacobian is a CM elliptic curve over K. In particular, after the further optional extension K(ζ₃)/K of degree at most two, its complex multiplication is defined over the field and the classical Hecke-character description gives analytic continuation, functional equation, and the usual finite-order/vertical-strip growth of its Hasse–Weil L-function. This extra extension still has degree prime to three over Q.

## 5. Rank-one directions: a unique rational axis or a diagonal form

A returned rank-one direction satisfies D_vF=c ℓ_v². Since D_v² F=2cℓ_v(v)ℓ_v, smoothness gives ℓ_v(v)≠0, so F(v)≠0. On ker ℓ_v, all trilinear terms involving v and a complementary vector vanish, and after normalizing ℓ_v(v)=1 we get

    F(xv+r)=F(v) x³+G(r),    r∈ker ℓ_v.

The complementary ternary cubic G is smooth, since a singular point there would also be singular on X.

The rank-one polar locus has at most four geometric directions, and in fact its size is 0,1, or 4. Distinct rank-one v,w have nonproportional polar forms by injectivity, so ℓ_v and ℓ_w are independent; symmetry of T gives

    α ℓ_v(w) ℓ_v = β ℓ_w(v) ℓ_w

as linear forms, with nonzero α,β. Hence both evaluations vanish. Thus the distinct axes and their normalized linear forms are biorthogonal, giving linear independence and at most four. For r axes the cubic splits as a sum of their r nonzero cubes plus a residual smooth cubic in 4−r coordinates. If r=3, the remaining nonzero one-variable cube gives the fourth axis. If r=2, the residual binary cubic is separable by smoothness of X; over an algebraic closure any separable binary cubic is linearly equivalent to a nonzero sum of two cubes (its three root directions can be sent to the three roots of X³+Y³). This gives two further axes. The only possibilities are therefore 0,1,4.

If there is exactly one axis it is Galois-invariant and defined over Q. The complementary smooth plane cubic over Q is the appropriate arbitrary-j slice. If there are four axes the form is diagonal over an algebraic closure. Their finite Galois set has four elements, so has some orbit of degree prime to three (1,2, or4). Each such axis has a complementary diagonal smooth ternary cubic over an algebraic closure, with j=0 by the preceding deck argument. Take its finite explicit field of definition from the same bounded rank-one polar elimination. Thus the rank-one fallback also supplies a prime-to-three-field genus-one slice, and avoids importing analytic continuation for an arbitrary elliptic curve over an arbitrary number field.

Combining §§1–5: first compute the rank-one polar scheme. If nonempty, use its finite prime-to-three axis bank. Otherwise compute the proper or specialized factor-pair bank. Every resulting direction has rank two, and each gives a direct residue point or a smooth CM slice. There is always a nonempty bounded collection of directions to test.

## 6. What the positive arithmetic gate requires

For a complementary curve over Q, apply the previously [full-BSD plane-cubic witness compiler](https://github.com/eliottcassidy2000/each-problem/commit/9f4b740ab476cbebc87de88635e3646343ff26d0). For a smooth CM slice over a prime-to-three extension, assume the full BSD leading-coefficient/rank formula for its elliptic Jacobian over that field (and the usual torsion, conductor, archimedean period and canonical normalization). The analytic package in this case is classical CM Hecke theory, as opposed to the additional general AV conjectural analytic package. The [central coefficient estimate](https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866), [period/torsion interface](https://github.com/eliottcassidy2000/each-problem/commit/b80d3f244f3f722ca4320f98a99925a627ff7d5a), conductor bounds and [explicit symmetric height chart](https://github.com/eliottcassidy2000/each-problem/commit/f32b33df2ef54c764e8c5298b481cc5eb6fcbc79) give a PR regulator upper bound in that setting. A PR analytic rank upper follows by Jensen on a fixed disk around s=2: the completed Hecke product has bounded absolute value on that disk using the Euler, gamma and completed functional-equation strip bounds, while its value at s=2 has an elementary Euler-product lower bound. Equality of ranks gives the algebraic rank bound. Alternatively supply a finite Selmer upper rank via ordinary bounded cohomology.

The [quotient representative-bank argument](https://github.com/eliottcassidy2000/each-problem/commit/b2998f609df237fb86fa3d335b5dc4d3cf0462e4) then gives a bounded bank of the elliptic Mordell–Weil group modulo three over the extension: an explicit absolute-height comparison yields a positive lower bound on a nonzero lattice norm by Northcott and first multiples, and the regulator/rank bounds control a parallelepiped via Minkowski's second theorem. The given plane cubic has a degree-three hyperplane class. Its rational Picard-one classes can be located by the finite multiplication-by-three fibers over these bank representatives. A rational Pic¹ class on a smooth genus-one curve is represented by a unique geometric point (Riemann–Roch dimension one), so it gives the actual rational point over that field. Explicit Picard/Abel charts and bounded algebraic elimination can be taken from the same previous geometric compilers. Thus the gate can positively certify and produce a residue-field witness under these specified BSD assumptions. No unbounded rational-point search on the cubic surface appears in this restricted test.

If all such slices are insoluble, this supplies no negative answer for X itself. If one is soluble, its witness defines a zero-cycle on X/Q of degree prime to three by tracing that point; there is no general equality between a nonrational zero-cycle and a rational coordinate point. A classical existence implication by Cassels–Swinnerton-Dyer is separate from producing a PR rational witness in arbitrary degree. For actual rational field degree one nothing further is needed; for actual quadratic fields use the secant descent, and for a supplied quadratic tower apply it repeatedly. General coprime-degree constructive descent must be imported and checked separately.

## 7. The gate really can lie in the minimal hard line-action stratum

Consider

    X: x³+2y³+3z³+5w³=0.

The 27 lines split over Q(ζ₃,∛2,∛3,∛5). The ratios occurring in the line equations contain all three cube roots and ζ₃, and the three rational coefficients are independent modulo cubes over Q(ζ₃): the primes above 2,3,5 give valuations respectively 1,2,1 modulo three, distinguishing the classes separately. Thus the Sylow-3 line action is (C₃)^3.

For each of the three pairings of four coordinates, the nine lines given by pairing the corresponding cube-root ratios form one Sylow-3 orbit. They consist of three triples of lines in tritangent planes; the orbit sum in the Picard lattice is 3H. Since the 27 lines span the rational Picard lattice, the three orbit sums span its invariants, giving invariant rank one, integral invariants ZH, and degree image 3Z. Each line orbit has intersecting lines within those tritangent triples, so no nonempty Sylow-stable skew set exists. This is the minimal hard group classification, not a coprime line-orbit or skew-contraction branch.

Nevertheless X is diagonal with rational polar axes, and its complementary plane x=0 contains the rational point (0,1,1,−1). The slice gate therefore gives a positive witness in precisely a stratum left untouched by the earlier [stable skew and Picard-degree compiler](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/nemenyi-we6-sylow3-skew-picard-pr-witness-20261230.md).

The new finite 20-slot polar bank is a geometric route to potentially soluble elliptic CM slices on an arbitrary smooth cubic, independent of its 27-line orbit structure. It is not a numerical coincidence: the twenty arises from the six bilinear intersections in a factor-pair parameter space, and the coprime-degree budget survives specialization by finite flat closure.
