# Effective Mordell and abc give marked squareclass compilers for rational cubics

Dec 30 request to leverage effective Siegel/Zilber–Pink, resolution and arithmetic reciprocity alongside the primitive-recursive cubic target. This installment uses two particularly explicit, identifiable source statements. It is an independently reasoned deduction from published theorem interfaces, not a new independent Lean kernel rebuild or proof in IΣ₁ of those interfaces.

## 1. Source scope and verification status

Read [lsernau/abc-lean src/Theorems/Abc.lean](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/src/Theorems/Abc.lean), including abc_explicit and the signed abc_int reduction. The literal explicit constant for ε=1/(n+1) is K_n=exp(2^(2^(12n+89))). Read the corresponding [Statements.lean](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/Statements.lean) first 80 lines. Read [src/Theorems/Mordell.lean 1–180](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/src/Theorems/Mordell.lean#L1-L180), in particular mordell_effective for a geometrically integral affine plane model of a smooth proper genus≥2 curve. For Q, δ=6, coefficient logarithmic height ≤H_log, the coordinate bound is

    log height ≤ C H_log + D, C=90^(2·10^8), D=90^(10^15).

The [MIT independent comparator table](https://math.mit.edu/~drew/abc-lean/bridges/index.html) lists AbcInequalityRationals, MordellPlaneCurves, EffectiveMordellSharp, and ZilberPinkConjecture as verified transport targets. The site distinguishes the formal statement comparison from semantic review. Its list does not establish the separate Coleman, profinite GT, or full G₂ claims. The pinned [constantterm/gln README](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/README.md) advertises GL_n, and [Results/Main.lean 170–207](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Main.lean#L170-L207) exposes functoriality and geometric reciprocity wrappers with explicit model/LLC data. I have not yet traced the claimed G₂ exterior-cube interface, GT, Coleman, pro-p Hom, strong resolution or new modular optimal-subvariety proof dependencies to the exact target files. They are separate audit items, not automatic corollaries of this note.

## 2. A genus-2-to-4 double cover for ANY smooth plane cubic

Let F∈Z[X,Y,Z] be homogeneous degree 3 defining a smooth projective C/Q. Coefficient bound H≥1. Pick a rational projective point O outside C; a nonzero cubic cannot vanish on the entire {0,1,2,3}³ grid, by successive univariate interpolation. Choose a nonzero coordinate of O, take the two other standard basis vectors and O as columns of a nonsingular integer matrix M, with O as the Y-column and the other two as X,Z columns. Put F'=F∘M. Then [0:1:0] is outside C'. Each row of M has sum of absolute entries≤5, so each coefficient of F' is bounded by 10·5³ H=1250H (sum over its ten original possible monomials). The construction and invertibility witness use bounded integer arithmetic.

On C', the rational function x=X/Z has degree 3. The divisors X=0 and Z=0 have disjoint support since their intersection O is outside C, and each has total degree three over the algebraic closure. Each therefore contains at least one place of odd multiplicity. For nonzero squarefree signed integer t, the curve C'_t with function field Q(C')(sqrt(x/t)) is geometrically integral: x/t cannot be a square over the algebraic closure because of the odd valuation. The two-sheet covering is branched at exactly the odd zeros and poles; their number b is even, 2≤b≤6. Riemann–Hurwitz gives g(C'_t)=1+b/2 ∈{2,3,4}. No generic transverse line hypothesis, rational point on C, new descent assumption, or uniform Mordell–Weil basis is needed.

In the affine Z=1 chart, write x=t u². The explicit plane model is

    G_t(u,y)=F'(t u²,y,1)=0.

It has total degree≤6, coefficients of absolute magnitude≤1250H·max(1,|t|)^3. It is geometrically integral: x defines a cubic function-field extension over Qbar(x), linearly disjoint from the quadratic Qbar(u)/Qbar(x), so substitution retains irreducibility over Qbar(u). There is no nonconstant content factor in u; such a factor would make the original cubic contain a fiber line X=x_0Z. Equivalently this is the integral branch cover above. Its smooth proper model satisfies the literal genus≥2 hypothesis of the Effective Mordell theorem. An affine point (u,y) corresponds to the marked squareclass x∈t Q^{*2} if u≠0, and conversely.

## 3. Explicit primitive-recursive decision and height bound

Write H_t=1250H·max(1,|t|)^3. With C,D as section 1, an integer bound for both numerator and denominator of reduced rational u,y is

    B_t = H_t^C · 3^D.

Indeed their ordinary multiplicative height is at most exp(C log H_t+D)≤B_t. Enumerate integers a,b,c,d in [-B_t,B_t], b,d>0, a≠0, test coprimality and G_t(a/b,c/d)=0 by clearing denominators. Return the first witness transformed by M, or all witnesses, or NO in the named squareclass. Every operation is bounded, primitive recursive; no real log evaluation, irrational coefficient computation or unbounded search is needed. Coordinates of the original primitive projective point can be bounded by 5|t| B_t³ by multiplying the denominators of t u² and y and applying M. This also handles the finite bank of all signed squareclasses generated by a supplied finite prime set S: t runs over the ±squarefree divisors of R_S=∏_{p∈S}p, with a common bound replacing |t| by max(1,R_S). Tests for points with XZ=0 are separate rational-root/linear-section checks and do not require the double cover.

The result is stronger than bounded-denominator or S-integral solubility: denominators of u,y, hence x, have **no restriction**. The restriction is on the squareclass of a marked ratio. It is not the unconstrained existence algorithm; if C has infinitely many rational points, no finite set of these squareclasses can cover all of them, because each fixed genus≥2 cover has finitely many points. The precise missing theorem is a bound on at least one squareclass of a rational witness in terms of F alone, not another height bound conditional on a separately supplied witness. Also, replacing a mathematical proof with a primitive-recursive checker is not a proof of correctness in IΣ₁. The bounded integer algorithm has provable totality in that system; the imported arithmetic-geometric height inequality would still need its own finitistic correctness proof.

## 4. A different marked gate directly from explicit abc: one powerful coordinate on diagonal cubics

For nonzero integers a,b,c and primitive nonzero-coordinate solution aX³+bY³+cZ³=0, put H=max(|X|,|Y|,|Z|), D_0=|abc|, R=rad(D_0) rad(∏_{p∈S}p). The common gcd of the three summands divides D_0: at every prime at least one primitive coordinate is a unit, so the common valuation is bounded by the valuation of the coefficient of that coordinate. Divide by that gcd and reorder signs to a positive coprime abc triple; the largest absolute summand before normalization is at least H³. Thus

    H³≤ D_0 K_n [rad(D_0) rad(XYZ)]^(1+1/(n+1)).

If even ONE primitive coordinate is squareful outside S (every prime outside S that divides it occurs to exponent at least 2), its radical is ≤R_S H^(1/2), and the other two radicals are ≤H each. With n=5 and A=2^(2^149), K_5=exp(A), this gives H^(1/12)≤D_0 K_5 R^(7/6), hence the explicit integer bound

    H≤D_0^12 · 3^(12A) · R^14.

This includes a coordinate of squareclass t generated by S in the primitive integral chart. If the coordinate is S-smooth, the stronger n=2 bound is

    H≤D_0³ · 3^(3·2^(2^113)) · R⁴.

Zero-coordinate cases are direct rational cube-root tests. In both cases bounded enumeration of primitive triples, using trial division by integers≤H to check the squareful/S-smooth property, is primitive recursive. More generally the inequality shows large diagonal cubic solutions must have increasingly large radical relative to height; a finite prime-support or fixed high-power coordinate restriction is not free. This is independent of the squareclass-of-ratio double cover and does not solve general diagonal cubic equations without the restriction.

## 5. Exact algebra replay and archive connections

For 80 deterministic nonzero ternary cubic coefficient vectors with entries in [−6,6], select the first nonzero grid point, transform by the integer coordinate matrix, and construct G_t by sparse integer polynomial multiplication for t∈{−3,−1,1,2,5}. All 400 transformed polynomials have degree≤6 and satisfy the stated coefficient bound; 10,000 independent evaluations at u,y∈[−2,2] agree with direct homogeneous evaluation. This checks the compiler transformation, not the external height theorem. The genus proof above is geometric and does not depend on the sample cubics' smoothness.

Three previously separate archive lenses: [Beal Kummer cover and four rational twists](https://github.com/eliottcassidy2000/math/commit/c06e8a27bc925d9623515884246916001014c3b3) suggests controlling a finite squareclass bank; [Platonic Fermat divisor gate](https://github.com/eliottcassidy2000/math/commit/58c356847daa2144c95b3145c976751224ec0446) distinguishes a named prime-power coordinate from unmarked height; [marked elliptic quadratic twists](https://github.com/eliottcassidy2000/math/commit/952d47872252142b228975ac7b4e2b42393617cc) avoids replacing a twist by a mere abstract field. The peer's [fixed-degree supplied-point formula list](https://github.com/eliottcassidy2000/each-problem/commit/eb78f6735054892240e6db7ddc9c0a7f2b542671) turns an actual algebraic seed into a rational witness; this note turns a finite squareclass promise into a bounded search for the seedless cubic itself. The analogy with coherent G-codes is the retained mark: solving in a fixed fiber is not the same as finding a global fiber uniformly.

Next concrete target: can one of the new arithmetic descent theorem interfaces give a primitive-recursive bound on the squareclass of at least one rational solution, rather than on the height after choosing that class? A blanket effective Siegel or Faltings assertion does not itself supply this missing bound. No claim of an unconditional general cubic algorithm, global Langlands reciprocity, or Collatz proof.
