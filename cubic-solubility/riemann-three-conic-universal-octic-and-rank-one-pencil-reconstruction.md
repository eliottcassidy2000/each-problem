# Three transverse norm-conics: universal octic lifts and a finite nine-pairing rank-one reconstruction

This follows the actual [three-conic spread theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8c376d77369c17a6abb288fecbe05a90a16cd54e), the [concurrent Petersen exact octic example](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2), and the [degree-three factor embargo](https://github.com/eliottcassidy2000/each-problem/commit/f8a51399eb58725e36a351c8859b063bb1bcb948). We use the literal three-conic geometry, not the separate scalar spectral model, and generalize the octic obstruction from the computed concurrent founder to every chart satisfying the same transverse/invertible-projection guards. This is a geometric reconstruction theorem, not an unconditional global cubic decision.

## 1. Three conics force empty base and three rank-one differences per conic

Over characteristic zero and a splitting field, consider the marked normal form (after absorbing the nonzero norm coefficient)

    F=x₁x₂x₃ + Σ_i x_i q_i(z) + c(z),
    D=c²+4q₁q₂q₃,

where the q_i are smooth ternary quadrics, c a nonzero cubic, and D the reduced product of three distinct smooth conics H_j. Assume the conics are pairwise transverse, with twelve distinct pair intersections, and all twelve intersections are the invertible outside projections (q₁q₂q₃c≠0) of actual singular nodes. Assume the three conics are geometrically conjugate over the marked field E, and finite common base. These are precisely the guards of the reviewed spread branch; do not infer them in the mixed cubic-plus-lines case.

First, if two q_i vanish at a point on D, then c=0 there, and dD=0 by the product rule. Such a point cannot be among the twelve invertible crossings, the entire singular locus of this transverse union. Therefore at most one q_i vanishes at any point on D, and the common base is empty.

No q_i can vanish identically on H_j: since both conics are smooth it would be proportional to H_j and c would vanish identically on that conic too. Conjugacy of the H_j over E would force all three conics to divide c, impossible since c has degree three. This also follows from the finite-base guard when the q_i coincide.

On each H_j, c²=−4∏q_i. Because their three divisors have disjoint support, every zero of q_i on H_j has even multiplicity. Its divisor has degree four by Bézout. On the smooth conic, which is geometrically P¹, half the divisor has degree two and is the intersection with a UNIQUE projective line ℓ_ij (the restriction map on linear forms to H_j is an isomorphism on the three-dimensional section spaces). Thus there are nonzero scalars γ_i,λ_i such that, for fixed j,

    q_i = λ_i H_j + γ_i ℓ_ij².

In fact γ_i≠0 since q_i is not proportional to H_j, and λ_i≠0 since q_i is nonsingular. The half-divisors for i=1,2,3 are disjoint. Also c|H_j=γ ∏ℓ_ij for a nonzero scalar γ, since these two sections have identical degree-six divisors. The unique line and ratio λ_i descend over the actual joint field of q_i,H_j, without choosing a square root: uniqueness of the rank-one pencil member also follows because two different rank-one matrices cannot differ by a nonzero multiple of the rank-three H_j. This gives an exact nine-entry rank-one pencil constraint between the three normal quadrics and three discriminant conics.

## 2. Critical lift is ALWAYS degree eight and spans P5

Drop j from notation. The critical graph x_i=−c/(2q_i) has on H the form x_i=κ_i ℓ_jℓ_k/ℓ_i for nonzero κ_i (j,k the two other contact indices). Its extension to the whole conic is the morphism with six homogeneous coordinates

    (κ₁ℓ₂²ℓ₃², κ₂ℓ₁²ℓ₃², κ₃ℓ₁²ℓ₂²,
     z₁ℓ₁ℓ₂ℓ₃, z₂ℓ₁ℓ₂ℓ₃, z₃ℓ₁ℓ₂ℓ₃).

All are degree-four sections of O_H(1). They never vanish simultaneously: off the three half-divisors, the last three coordinates are a nonzero scalar times z; at a zero of ℓ_i the corresponding first coordinate is nonzero and the other first coordinates zero. No other basepoint exists. The projection to z is a birational inverse off those divisors. Thus pullback of a hyperplane has degree 4·2=8 and the image has degree 8. This is precisely the computed octic formula in the concurrent Petersen example, now without assuming simultaneous diagonalization or coordinate-square quotient.

Moreover this octic spans the ENTIRE P5. A putative linear relation on the six displayed sections, restricted at a zero of ℓ_i, forces the coefficient of x_i to vanish separately for each i. Then on the open complement the relation reduces to a linear form in z vanishing on H, hence zero. Therefore no individual critical rational curve is contained in a rational P3 section, nor even in any hyperplane over its own splitting field. A lower-rank supplied witness cannot be inferred just by taking a point on that octic and claiming its curve has a small ambient span.

Each original node receives an effective preimage divisor of degree two on each normalized curve (two points, or a double point for a tangent ℓ_i); the exact order of each z coordinate pulled back on the affine chart x_i≠0 is at least the multiplicity of this divisor, and at least one has exactly that order. Away from the node plane the map is injective. Each curve contains the three original nodes and eight outside nodes; two different curves meet set-theoretically precisely at the three original nodes and their four invertible outside crossings. Projection excludes any other common points off the plane; on the plane the formula permits only the three original vertices. This seven-mark seam is a concrete constraint on possible simultaneous curve constructions, not a statement about pair intersection scheme lengths or arbitrary secant lines.

## 3. Converse reconstruction: nine possible coherent scalings, each nondegenerate case unique

Suppose only the three smooth transverse conic equations H₀,H₁,H₂ are supplied over an algebraically closed characteristic-zero field, with no triple intersection. Seek any nonsingular q with

    q−a_j H_j rank1   (j=0,1,2; a_j nonzero)

and the three half-divisor support guards on its corresponding conics. Regard equations as symmetric 3×3 matrices. Normalize q and all a_j by a₀, so a₀=1. For each j=1,2 the difference D_j=a_j H_j−H₀ has rank exactly two: it is a difference of two rank-one matrices, so rank≤2, and cannot have rank≤1 because it vanishes at the four transverse distinct H₀∩H_j points. A rank-one conic is a double line, which cannot contain four distinct points of the smooth H₀. Rank zero would identify the distinct conics.

Thus a₁,a₂ occur among the three finite pencil roots of det(aH_j−H₀). Equivalently these roots are the three reducible conics through the four marked basepoints, pairing them into two lines. To see the correspondence, four points on a smooth conic in characteristic zero have no collinear triple. In coordinates putting them at the coordinate axes and (1,1,1), their conic pencil has zero diagonal and offdiagonal sum zero; the determinant is twice their offdiagonal product. Hence the three roots are distinct, each gives precisely the two chord lines of one of the three pair partitions. There are at most nine choices of (a₁,a₂). The further pencil between a₁H₁,a₂H₂ must be rank2 by the same argument, giving an exact coherence check over the joint field.

For a chosen bank put A=a₁H₁−H₀, B=a₂H₂−H₀. We need R=q−H₀ of rank1 such that R−A and R−B both rank1. Because A is rank2 and is the difference of rank-one matrices, im R lies in im A, and similarly in im B. If im A≠im B, these two planes intersect in a line, so R must be a scalar times uuᵀ for a fixed nonzero vector u. Choose any basis of im A, represent A as a nonsingular 2×2 symmetric matrix A₂; represent u by v in that basis. The condition det(A₂−s vvᵀ)=0 is exactly

    1−s vᵀ A₂⁻¹v=0.

If the quadratic scalar vanishes there is no solution; otherwise a UNIQUE possible s, tested against R−B and nonsingularity of q. All operations are fixed algebraic solves and the initial pencil roots can be found by degree-three factor operations. Therefore in the nondegenerate branch one gets at most nine projective candidate q from the entire three-conic sextic, rather than an arbitrary conic net search. This is a finite inverse reconstruction of each physical contact conic from named pairings (not an assertion that the same three q must all occur). The equal-image case im A=im B still admits a rank-one direction family; it is exactly the branch requiring additional geometric information. No claim that the nove-candidate reconstruction yields a point of X.

## 4. Exact replay and links

For p=3,5,7,11,13, 2,000 triples of pairwise coprime binary quadratics per prime were generated and checked using the homogeneous Sylvester determinant. On [s:t] mapping to [st:s²:t²], the six degree-eight coordinate polynomials above had rank6 in all 10,000 modular checks. Independently, 5,000 random nonsingular Q and independent u₀,u₁,u₂ over p=5,7,11,13,17 with nonsingular H_j=Q−u_j u_jᵀ verified rank2 for A,B and scanned every scalar on the common line; exactly the original rank-one correction survives every time. These algebraic checks do not manufacture a global transitive chart; the proofs are unconditional statements under the explicitly named geometry.

Fresh archive lenses: [rank-six obstruction pencils](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/riemann_hodge_rank_six_obstruction_pencils_20261210.md) keeps the named pencil members rather than just a total rank; [rational polar graph family](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3598-danielewski-rational-exact-polar-graph-family-and-classification.md) warns that the actual arm divisor must survive graph conversion; [fivefold conic-contact sextic fold](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3925-fivefold-conic-contact-torus-sextic-one-place-fold.md) illustrates why local contact orders cannot be replaced by scalar degree. The peer's [concurrent octic chart](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2) is an exact special case, and [the marked-field stable-triple compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c) provides the E-point but not the Q-descent. The new inverse-pencil bank may support a collective cross-chart arithmetic calculation; neither the degree-eight curve nor its full span is a rational-point obstruction.

## 5. Addendum: independent contact lines reconstruct a residual RNC4, beyond diagonal founder

The peer's concurrent diagonal residual-Veronese calculation (Slack 1798640882.040899) extends to **any** of the preceding smooth conic charts for which the three half-divisor lines ℓ_i are independent. Set z'=(ℓ₁,ℓ₂,ℓ₃) by an invertible linear change. Write H in these coordinates, q_i=k_i z_i'^2+d_i H, c=γ z'_1z'_2z'_3+H L(z'), where L is a linear form. All k_i,d_i,γ are nonzero. On H the discriminant identity gives γ²=−4∏k_i; set A_i=−γ/(2k_i). Substitute the full Veronese surface in P5 given by

    x=(A₁u²,A₂v²,A₃w²), z'=(vw,uw,uv).

Then

    F|Veronese = H(vw,uw,uv) [Σ_i A_i d_i u_i²+L(vw,uw,uv)]

exactly: the omitted scalar monomial u²v²w² has coefficient A₁A₂A₃+Σ_i A_i k_i+γ=0. Note the GENERAL L term in the residual quadratic; it need not be diagonal. This is not an inference of diagonalization from the rank-one ledger.

Because no two ℓ_i vanish on H, the Cremona pullback H(vw,uw,uv) is an irreducible quartic (the usual quadratic Cremona map is birational on the coordinate torus and there are no extraneous coordinate factors when H avoids the three coordinate vertices). The other factor G is a nonzero quadratic, since its pure square coefficients A_i d_i are nonzero. Every one of the eight invertible outside nodes on the critical octic maps back to a smooth torus point on this quartic, hence also on G by vanishing of the gradient of F and the product formula. The quartic and G are coprime, so these are exactly their eight simple intersections by Bézout.

Assume the physical outside nodes are in the usual verified linear general position (any four of the eight independent). Then G cannot be a pair of lines or double line: the Veronese image of a line spans a plane, hence contains at most three of the marked general-position nodes, and two lines cover at most six. Thus G is a smooth conic, and its Veronese image is an RNC4 through the eight marks spanning a hyperplane. The hyperplane section of F is its secant cubic: each of its five partial quadrics restricts to a degree-eight section on the RNC4, vanishing at the eight known nodes. These sections are all scalar multiples of the same degree-eight section (or zero). Euler gives a linear relation ∑a_i Z_i=0 on the RNC4 for that common factor, so every a_i=0 because the curve spans its hyperplane. Therefore the restriction of F is singular all along the RNC4; every secant line belongs to it by degree-three double-root interpolation at its endpoints. The RNC4 secant hypersurface is an irreducible cubic: its symmetric 3×3 Hankel determinant contains all secant lines and is irreducible, for example the rank≤2 binary quartic locus is the irreducible secant variety of dimension3 filling that hypersurface. The hyperplane section cannot vanish identically (a cubic hypersurface containing a hyperplane would be reducible or nonreduced and have positive-dimensional singular locus under the ordinary isolated parent guard). Thus it is exactly the secant cubic. This is a physical contact reconstruction whenever the independent-half-lines and general-position guards hold, not a proof those guards hold in all norm-conic branches. It uses no external normalization cube roots.
