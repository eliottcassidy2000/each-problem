# Smooth cubic surfaces: a primitive-recursive marked line-orbit point compiler

The new [Astra cubic-surfaces manuscript](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/manuscript/cubic-surfaces.tex) claims decision for rational zeros of any cubic and the Brauer–Manin sufficiency theorem for smooth cubic surfaces. Its [verification inventory](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/verification/SOURCES.md) lists formal imports (Sha finiteness and cubic descent), but the new argument is not a checked Lean proof and has no human peer review in this release. The introduction and [closed-point source register](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/verification/sources/closed-point.md) use Cassels–Swinnerton-Dyer descent after finding a zero-cycle of degree prime to 3. The older [Glazer cubic rational-solubility project](https://github.com/elliotglazer/cubic-rational-solubility/tree/7a245130efe6c0211263bd98964ba70529c692a3) helps explain that common-twist strategy and its former obstacles. We do not need the new global arithmetic theorem or Cassels–Swinnerton-Dyer descent for the following restricted construction.

## Theorem: exact positive witness from a prime-to-three line orbit

Let S be a smooth cubic surface over Q. Suppose one Galois orbit of its 27 geometric lines has size m coprime to 3. There is an explicit primitive-recursive procedure in the integral coefficient height of S that decides the existence of such an orbit and, if one exists, finds a rational point on S. Failure of this gate is not a negative decision on rational solubility.

This is stronger than the statement that a point exists after applying the external [Alexeev–Schreieder Theorem 6.1](https://arxiv.org/abs/2609.15930v3). It constructs the rational point using only a smooth plane section, finite linear algebra and trace. It complements the [finite-singular-scheme compiler](https://github.com/eliottcassidy2000/each-problem/commit/7fa930ab6840513e32d6f894d55de17a296470a7) and [singular-line height bound](https://github.com/eliottcassidy2000/each-problem/commit/515f825e11f23ac13e2a2430a549ebc0066c9a2e).

### 1. Read the named line orbit by bounded elimination

Use the six standard Grassmann charts of lines in P³. A chart has four coordinates x_1,...,x_4 specifying the two nonpivot columns of a 2×4 basis matrix in reduced row form with pivot columns the identity. Substituting the general linear combination of its two rows into the surface cubic yields four coefficient equations in four unknowns of degree ≤3. The Fano scheme of lines on a smooth cubic surface is reduced and finite of length 27 over the algebraic closure. Reducedness also follows from the fact that the normal bundle of a line on S has degree -1, hence no sections; the Grassmann description represents its deformations. Each chart is Galois-invariant and contains whole Galois orbits.

Compute its zero-dimensional algebra A over Q by bounded-degree quotient arithmetic. Skip empty charts. Choose the element

    T = x_1 + t x_2 + t² x_3 + t³ x_4

with t in {0,...,1053}. A pair of distinct geometric points excludes at most three t (the coefficient differences give a nonzero polynomial of degree ≤3), and there are at most binom(27,2)=351 pairs. Thus some test separates all points. Detect separation by the rank of 1,T,...,T^(dim A−1) in A. The primitive polynomial P(T) has degree ≤27; factor it over Q and select any irreducible factor of degree m coprime to 3. The corresponding field B=Q[T]/factor encodes a single orbit. We do not have to compute a Galois splitting field. The two row vectors u,v of that line are now known over B.

### 2. Choose a smooth plane and count the interpolation slots

Take a plane ℓ=aX_0+bX_1+cX_2+X_3=0. We can choose a,b,c in {0,...,414} so that:
* its section C=S∩{ℓ=0} is a smooth plane cubic;
* ℓ(u) is nonzero at every embedding of B;
* the plane avoids all intersection points of pairs of distinct lines of the orbit.

Indeed the ternary cubic discriminant has degree 12 in coefficients; those coefficients have degree ≤3 in a,b,c, so smoothness excludes the zero locus of a nonzero polynomial of degree ≤36. It is nonzero by Bertini for this chart of planes. For each of the at most 27 lines, ℓ(u)≠0 excludes one nonzero affine-linear polynomial. To ensure distinct intersections at most binom(27,2) further linear polynomials suffice (one per intersecting pair), even working over the algebraic closure. Their product has total degree ≤36+27+351=414. A nonzero polynomial of total degree ≤D cannot vanish on the entire (D+1)^r grid, by induction on variables and the univariate root bound. The listed tests are algebraic: for the distinctness test, compute the point in B with coordinates

    w = ℓ(v)u − ℓ(u)v.

Choose a projective chart of C containing all its conjugates (avoid finitely many points by the same grid argument), normalize, and verify that the two affine coordinates generate B, by testing a separating linear combination. The resulting reduced orbit D on C is a Q-divisor of degree m.

Choose r∈{1,2} with rm≡2 (mod 3) and put k=(rm+1)/3. Since m≤27 and 3∤m, k≤17 (the maximum is m=25, r=2). The space H⁰(C,O_C(k)) has dimension 3k=rm+1 by genus-one Riemann–Roch, or by subtracting the degree-(k−3) forms divisible by the cubic equation. The trace representation B encodes all m conjugates simultaneously.

A nonzero section g vanishing along rD exists because there are at most rm homogeneous linear conditions on this rm+1 dimensional space. Precisely, on an affine chart C:f(x,y)=0 containing D, vanishing to order ≥1 is g(w)=0 in B. If r=2 also impose

    (f_y ∂_x − f_x ∂_y) g(w)=0 in B.

The displayed tangent vector is nonzero at every point of D by smoothness and is tangent to C; its derivative detects the first-order term in a local parameter. Thus the latter is exactly the second vanishing condition after the first. Solve these equations in a basis of homogeneous forms of degree k modulo C, taking a nonzero class. Its divisor of zeros has degree 3k. Subtracting rD leaves an effective Q-divisor of degree one, hence a rational point P. This constructs the desired rational point without unbounded arithmetic search, external rational-point descent or a Brauer–Manin oracle.

### 3. Extract the residual point literally by traces

The point P may coincide with a support point of D: the procedure must not treat the residual as a disjoint set. Choose a new affine chart of the plane containing all the intersection points of C and g. There are at most 3k≤51 geometric points with multiplicity counted, so a chart can be found by the nonzero-polynomial grid argument with degree ≤51. In that chart the intersection algebra

    J = Q[x,y]/(f,g)

has dimension 3k with multiplicities. Normalize the coordinates of D in the same chart using its algebra B. If M_x and M_y denote multiplication matrices, then

    x(P) = Tr_J(M_x) − r Tr_B(M_x),
    y(P) = Tr_J(M_y) − r Tr_B(M_y).                       (1)

Over an algebraic closure the trace from a local Artinian factor is its length times the coordinate evaluated at its unique support point (the remainder is nilpotent and has trace zero). This proves (1) after summing the local factors, including coincident residual support. Recover the P³ coordinates by the rational plane parametrization. The computation can finally check F(P)=0 and P≠0.

### 4. Height / primitive-recursive budget

All elimination problems above have a fixed number of variables and fixed degree bounds (line charts: four vars, degree at most 3; point extraction: two vars, intersection degrees 3 and ≤17). Their rational arithmetic can be performed with a fixed Macaulay degree cutoff from standard effective Gröbner/ideal-membership bounds. This is the same bounded elimination interface used in the linked finite-singular-scheme compiler. For definiteness, degree-bounded ideal membership and reduction can be implemented as rational linear systems of monomials through the cutoff, not as unbounded saturation/normalization loops. The quotient dimensions are uniformly bounded by 27 and 51 respectively. Matrix entries come from polynomial coefficients, evaluations, and earlier rational matrix operations; each such operation has bounded matrix dimension and determinant (Hadamard or cofactor bound). If input numerator and denominator heights are at most H, each bounded operation has a bound of the form (C(H+1))^C with fixed integer C large enough; iterating this a fixed finite number of times gives another such bound.

The only nontrivial polynomial factorization needed to identify an orbit is integer factorization of a univariate polynomial of degree ≤27 after clearing denominators. A Landau–Mignotte coefficient bound allows factorization by exhaustive bounded integer coefficient search and exact division. For example, a primitive integer factor of degree ≤27 has coefficients bounded by 2^27 times the Euclidean coefficient norm of the original primitive polynomial. Denominator clearing, rational linear algebra, determinant trace and the polynomial-open tests on the stated grids are all bounded arithmetic. Thus the constructed rational coordinates have height bounded by a primitive-recursive function of H, even without optimizing any exponent of the algebraic elimination cutoff. In fact the fixed-size coefficient arithmetic yields a polynomial-height estimate with large fixed exponents; runtime may be much worse because of bounded factor enumeration. No numerical exponent or computational complexity improvement is asserted here.

## A larger marked-class gate

Suppose a Galois-invariant integral class D_0 in Pic(S over Qbar) has hyperplane degree d=H·D_0 coprime to 3. Restrict to any smooth rational plane section C; D_0|C is a Galois-invariant geometric line-bundle class of degree d. Choose a=±1 and b integer such that ad+3b=1. Then

    E = a(D_0|C)+b O_C(1)

is a Galois-invariant geometric line-bundle class of degree one. On a smooth plane cubic, genus-one Riemann–Roch gives exactly one effective geometric divisor in every degree-one class. By uniqueness that effective point is fixed by Galois, so descends to Q. No assertion that the initial geometric bundle itself descends is required (which could have a Brauer obstruction).

This gate can use the actual fixed Picard lattice, rather than only orbit sums; it is not asserted here that it strictly increases the accepted surfaces. A uniform effective implementation uses the 27-line incidence graph and a finite splitting field. Pick six skew lines E_i in an algebraic closure (a blow-up marking) and a line through the first two blown-down points, so the basis L,E_1,...,E_6 has H=3L−sum E_i and L equal to that line class plus E_1+E_2. Descend the Galois action on all 27 classes, compute the fixed integral lattice by integer kernel/Smith form, and test degree modulo three. There are just finitely many possible actions (permutations of the 27 lines preserving the incidence geometry), so basis coefficient bounds are absolute. Computing the action is a bounded algebraic-number operation of degree bounded by 27! (for example build the splitting field of the chart characteristic polynomials and compare its embeddings). The geometric class can be represented as a signed sum of actual line intersections and plane hyperplane points over a bounded field. For a signed degree-one representative E=E^+−E^-, choose a form g of degree e with div(g)≥E^+ by taking 3e>deg E^+. Then impose div(f)≥div(g)−E on another section of O_C(e). The latter is an effective divisor of degree 3e−1, so a nonzero f exists by the same interpolation. Since all multiplicities and degrees are bounded constants from the finite Picard matrices, local Taylor conditions and finite residual elimination are bounded. Its residual point is the unique effective representative of E; it descends despite the use of a splitting field. This explains the same primitive-recursive approach to the stronger class gate; exact subgroup classification or minimal exponents are not needed.

## A genuine finite obstruction to the line-orbit-only approach

Consider the smooth rational cubic surface

    X: x w² + x³ + y³ − 2 z³ = 0.

Smoothness follows from its four partials: y=z=0 at a singular point and xw=0, w²+3x²=0 force x=w=0. It has the rational Eckardt point [0:0:0:1] (coordinates x,y,z,w), with tangent plane x=0 and three concurrent lines in the tangent section. Yet **no line over any extension of Q of degree coprime to 3 exists**.

The proof uses good reduction at 7 (the same gradient argument holds in this characteristic). Over F7 the two binary cubics A(x,w)=x(w²+x²), B(y,z)=y³−2z³ are separable. Their root projective lines carry distinct Frobenius permutations: A has one rational root and an irreducible quadratic, while B is irreducible because the nonzero cubes mod7 are ±1. On the separated cubic A+B=0 the 27 geometric lines consist of:
* nine lines obtained by taking a root-line in each two-space; and
* eighteen graphs of invertible linear maps between the two-spaces, whose projective maps match the three root points of the binary cubics. There are six bijections, and for each there are three choices of scalar making the binary forms negatives of each other.

This list is complete directly: the two projection ranks cannot be zero; ranks (1,1) give the root-pair lines; ranks (2,1) or (1,2) would express a separable binary cubic as a scalar times a cube of a linear form, impossible; ranks (2,2) give the graphs. In any extension F_(7^j) with 3∤j, B's root permutation stays a three-cycle, while A's permutation has order dividing two. No pair of roots can both be rational, and no projective root bijection can intertwine these two permutations. Thus no line is defined over such a finite field.

If a number field L of degree coprime to three carried a line on X, there would be a place above 7 with residue degree f coprime to three (sum of e_v f_v is [L:Q]). Properness of the Grassmannian specializes its line to the good-reduction surface over F_(7^f), contradiction. Consequently the line-orbit gate really misses X, while the separate finite incidence test for three concurrent lines fixed as a set sees its rational Eckardt point. It is important to retain the geometric concurrence, not only each individual line's descent degree.

## Archive links and boundary

[Neményi's ternary 27-line S3 trace](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/nemenyi-pollock-ternary-27-line-s3-trace.md) records how actual line permutations carry finite-field incidence data. Here the actual orbit size, not a spectral average, selects a global arithmetic point. The [Clebsch/Pollock rational-line paper](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/pollock_zero_cube_clebsch_rational_lines_20261210.md) supplies the contrasting all-line-rich geometry. The [marked Frobenius observer](https://github.com/eliottcassidy2000/each-problem/commit/ae4f56a8aac02360adde44aa52ce2026c8be5d3a) distinguishes a low-rung projected read from an actual named witness; here linear conditions on the full finite algebra and multiplicities make the witness survive.

This is not a decision for all smooth cubic surfaces. If the 27 line orbits all have degree divisible by 3, further information may still give rational points, as the separated-binary example explicitly demonstrates. The general Brauer–Manin and positive-height questions are not resolved by this gate.
