# Fixed-degree descent upgrades the CM polar bank to a Q-witness gate

This is an independent audit and integration of the [polar-slice construction](https://github.com/eliottcassidy2000/each-problem/commit/3722327bdd3ded3bb02b20431aa2dcbf4eb506b0) and the earlier [fixed-degree CSD atlas](fixed-degree-csd-piecewise-rational-descent.md). The actual primary theorem is [Valery Alexeev and Stefan Schreieder, *Two proofs of the Cassels–Swinnerton-Dyer conjecture for cubic surfaces*, arXiv:2609.15930v3, Theorems 1.2 and 6.1](https://arxiv.org/html/2609.15930v3) (25 September 2026), not a theorem restricted to number fields. In characteristic zero it applies to every nonzero homogeneous cubic in four variables over any field, provided it has a nontrivial zero over a finite field extension of degree prime to three. Its geometric closed-point assertion is the same implication. Theorem 1.1 supplies the missing degree-four reduction; Coray and Voisin are used in the existence proof. We use the resulting all-fields implication on generic function fields. This is a new integration of the bounded-degree polar output, not a new proof of CSD or a claim about unbounded-degree constructive descent.

## 1. The polar field budget improves from 40 to 20

Recall the polar map P_F(v)=D_vF is injective for a smooth cubic, and the factor-pair scheme in P³×P³ is cut by six bilinear equations. In a proper intersection the scheme length is twenty. The Clebsch deformation point has exactly ten geometric rank-two directions, each with two distinct ordered factor pairs, and no rank-one directions, as checked in the preceding note. The finite projective rank-one polar locus is a closed family, absent at the Clebsch endpoint, hence absent at the generic deformation member. Thus in the generic proper family, all directions have rank exactly two and there are at most ten geometric directions: every geometric direction consumes two distinct geometric factor pairs out of the length-twenty scheme.

Select a finite prime-to-three pair field E/Q(t), as before. The field of the normalized projective direction v is a subfield L of E, computed by taking the Q(t)-span of products of its three affine coordinate ratios (finite algebra arithmetic). Its degree d divides [E:Q(t)], hence 3∤d, and is no larger than ten by the count of geometric directions. Take the integral closure of this generic *point* in P³×A¹ (scheme-theoretic closure, not integral normalization) instead of the closure of the ordered factor pair. It is a proper dominant integral curve over A¹, with finite fibers by dimension, hence finite. Its coordinate module over Q[t] is torsion-free and therefore finite free of rank d. The special fiber at t=0 has total length d. As d is prime to three it has some support point with residue field degree e prime to three, e≤d≤10. The rank-at-most-two polar condition is closed, so this special direction is a valid direction for the original surface. All closure and finite-field computations are the same bounded saturation, elimination, and finite-algebra factoring as in the original factor-pair proof. It is no longer necessary that the polar quadratic factor over the residue field, because its radical and the plane slice are defined by linear algebra without factorization. In the already-proper case with no rank-one axes, the same count bounds the residue field of each selected direction by ten.

The rank-one branch has axis field degree at most four (unique rational axis or the four diagonal axes). Thus the field of any resulting smooth slice may be taken of degree at most ten, prime to three. The optional extension by ζ₃ for the CM Hecke description doubles this bound at most, and never changes its prime-to-three property. In total a residue-field witness found by the CM or rational-axis slice procedure has an explicit field of definition of degree at most **20**, prime to three.

This is enough even if an explicit atlas is not uniform in unbounded input degree. In particular no degree-21 or larger case is needed for this gate; only the fourteen positive integers d≤20 with 3∤d. The arithmetic assumptions needed to *find* a soluble slice witness remain those of the preceding note (full BSD leading-coefficient/rank formula for the relevant elliptic curve and standard explicit estimates; the CM analytic package is classical). The present descent module itself uses no BSD.

## 2. An explicit parameter scheme for each fixed field degree

Fix one d≤20, 3∤d, and a projective coordinate index j∈{0,1,2,3}. Encode a supplied point over a degree-d field using a monic separable polynomial

    p(T)=T^d+p_(d−1)T^(d−1)+...+p_0

and four coordinate polynomials q_i(T) of degree <d, with q_j=1. Any actual field point can be represented this way: choose a primitive element for the field (finite trace/embedding linear algebra) and divide the original homogeneous coordinates by any nonzero coordinate. Irreducibility need not be imposed in the parameter space. A squarefree monic p encodes a finite étale algebra, which suffices.

With parameters the twenty cubic coefficients f, the d coefficients p_l and the 3d free coordinate coefficients, define the locally closed affine parameter scheme S_(d,j) by:

    disc(p) ≠ 0,
    f is not the zero coefficient vector,
    F(q_0,q_1,q_2,q_3) ≡ 0 mod p.

The last condition is precisely d polynomial equations in the parameters, by division by the monic polynomial p; no denominator coefficient occurs. The generic point of every irreducible component of the reduced scheme is an actual point of this parameter scheme over its function field k, of characteristic zero. There the finite étale algebra k[T]/(p) is a product of fields of total degree d. At least one field factor has degree prime to three because d does, and the coordinate q_j=1 ensures a nontrivial point on F in every factor.

The all-fields CSD theorem therefore produces a rational point over k on this generic cubic, even though its rational-function coefficients are not numbers. This is exactly the hypothesis needed for an algebraic chart compiler; an existence theorem only over Q would not suffice.

## 3. Finite polynomial formula bank, avoiding a theorem-search ambiguity

For any polynomial quadruple R(t)=(R_0,...,R_3) with rational coefficients in the fixed parameter coordinates t, define

    Valid_R = { t∈S_(d,j) : F_t(R(t))=0 and R(t)≠0 }.

This is an explicit constructible subset. It includes only valid rational-point outputs by its literal tests.

At the generic point of an irreducible component, the CSD rational point can be written using rational functions in the parameters over Q. Clearing the common denominator gives a polynomial quadruple R in the ambient parameter coordinates whose reduction in that component's function field is nonzero and satisfies F(R)=0. The polynomial identity holds on that component, and the nonzero-coordinate condition holds on a dense relatively open subset. Thus Valid_R contains a dense open of that component. Repeat for the finitely many components. The constructible complement of these valid loci has closure of smaller dimension inside the parameter space, because we removed a neighborhood of every generic point. Noetherian induction (or finite induction on dimension of this closure) gives a **finite** collection of polynomial quadruples whose valid loci cover S_(d,j) entirely.

One need not construct the generic rational points by reading the proof of Coray/Voisin. There is an explicit, terminating offline search for this finite bank:

1. Enumerate all rational-coefficient polynomial quadruples in the fixed parameter variable count, by increasing degree and numerator/denominator coefficient bound.
2. After each finite batch, form the constructible complement of the finite union of Valid_R in S_(d,j).
3. Test its emptiness over an algebraic closure by bounded polynomial ideal algorithms (expand the finite Boolean combinations; nonvanishing conditions become inverse variables). If empty, save the finite list and stop.

The existence proof above guarantees some finite batch succeeds. Each emptiness test is an exact algebraic computation, not a search for Q-points or for a proof in arithmetic. This offline search has no input from the subsequent surface: d lies in a fixed finite range and j has four choices. Run it separately for these finitely many cases, or interleave them, then hardwire the resulting bank. We have not run this astronomical precomputation and do not give its numerical constants. The classical conclusion is a fixed finite program with a primitive-recursive execution bound on every supplied point in this range; it is not an effective bound on the offline search as d varies or a claimed PR theorem of IΣ₁.

For clarity the online execution needs no geometric factor tests: form the rational p,q,f parameter tuple from the supplied point, then evaluate the fixed polynomial quadruples in order, testing nonzero and F=0. Coverage guarantees a valid answer. Thus **the returned point is an actual rational Q-coordinate tuple**, not only a CSD existence statement and not a new degree-3 cycle.

## 4. Exact height transfer

After multiplying each polynomial quadruple by a common integer clear its coefficients. Let D be the largest degree in all saved quadruples and let A≥1 be the largest sum of absolute integer coefficients of any coordinate in the finite bank. If t is the rational coefficient tuple, homogenize every quadruple to degree D in [1:t]. Because the coefficients are integers, at every finite place the max coordinate output is at most max(1,||t||_v)^D; at the real place multiply by A. Thus for a valid tuple R,

    h([R(t)]) ≤ D·h([1:t])+log A.

This is a uniform linear transfer on logarithmic/projective height with constants depending only on the finite d≤20 chart bank, not on the original cubic, its polar Galois field or the point height. The primitive integral output after denominator clearing inherits the equivalent multiplicative bound A·H([1:t])^D. The input coordinate data q in its primitive-element basis may already have large height, but bounded number-field linear algebra and the previously derived plane-cubic witness compiler give PR bounds for that parameter tuple. The atlas does not force a second unbounded search.

## 5. Upgraded scope

If any member of the bounded polar CM slice bank passes the positive witness test, or its singular slice visibly supplies a point, we get an actual point over a degree-≤20 field prime to three. The fixed atlas just proved converts that witness to a primitive rational Q-point using the all-fields CSD existence theorem with an input-independent finite compilation. It applies whether the line action has a skew contraction or lies in the minimal hard Sylow stratum. This is a genuine positive-Q-witness consequence of the previous gate.

It still does **not** show that a soluble cubic surface has a soluble polar slice. A negative result on every slice is not a negative result for the surface. The previous conditional general abelian regulator/seed pipeline and the independent variable-degree cycle-descent arguments are separate. In particular, we do not replace their variable-degree hypotheses by the finite atlas, claim an unrestricted PR witness bound, or assert that the unexecuted offline atlas computation has been formalized in weak arithmetic.
