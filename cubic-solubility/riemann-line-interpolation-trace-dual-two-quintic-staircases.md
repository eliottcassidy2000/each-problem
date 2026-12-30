# Exact trace-dual interpolation tariff for supplied cubic linear carriers

This continues the actual [degree-five line / quartic smoothing converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c), which I read in full, and the [reviewed cubic-surface degree-four decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/d0a02050c8cf5c7a37d38eec30dd247d09a1e209). The new exact rank identities are independent of the geometry producing the line. They decide when a cheaper **elementary degree-one residual** is available, as opposed to the quartic decoder. No claim of a supplied line for every cubic fourfold.

## 1. Complementary interpolation degrees

Let E=Q[α] have separable monic minimal polynomial m of degree d, W⊂E^n an E-linear subspace of dimension k. Set P_r=span_Q(1,α,...,α^r) for −1≤r≤d−1, P_−1=0, and h_r(W)=dim_Q(W∩P_r^n). The standard E-bilinear dot product defines W^⊥. Then for all 0≤r<d,

    h_r(W) = n(r+1) − d(n−k) + h_{d−2−r}(W^⊥).

Proof. Let λ(x) extract the α^{d−1} coefficient of x in the power basis. The bilinear form λ(xy) on E is nondegenerate: for a nonzero polynomial of degree j multiply by α^{d−1−j}; its leading coefficient survives without reduction. Equivalently λ(x)=Tr_{E/Q}(x/m'(α)), by the leading coefficient of Lagrange interpolation over the distinct roots of m. P_r and P_{d−2−r} are orthogonal, since products have degree≤d−2; dimensions sum to d, hence these are exact annihilators. On E^n use λ of the dot product. The Q-annihilator of W is W^⊥: if a dot product is nonzero, an E-scalar multiple of the W vector pairs nontrivially by nondegeneracy. Thus the orthogonal complement of W+P_r^n is W^⊥∩P_{d−2−r}^n. Rank modularity gives the displayed equality.

This formula is a literal filtration duality, not a scalar dimension estimate. It works in any field with the same finite extension, and the coefficient proof even works for a monic quotient algebra with the corresponding free graph modules. It is PR to compute in the presented power basis by ordinary bounded Gaussian elimination.

## 2. Quintic line on a cubic fourfold: exactly two minimal staircases

Take d=5,n=6,k=2. Then

    h_2(W) = h_1(W^⊥)−2,
    h_3(W) = 4+h_0(W^⊥),
    h_4(W) = 10.

If h_2(W)>0, a nonzero polynomial vector U(T) of degree≤2 is found by bounded linear algebra. Since this degree is below d, U(α) is nonzero. On a cubic containing the line W, F(U) vanishes at α; make U homogeneous of degree≤2 and cancel the common homogeneous gcd of its coordinates. Cancellation does not remove the prescribed degree-five root. If the new degree is ≤1 or F(U) vanishes identically, evaluate at one of finitely many rational parameters where the vector is not zero. Otherwise the homogeneous binary cubic substitution has degree six, and after division by the homogenized m it leaves a linear factor. Its rational zero (including infinity) gives a nonzero rational point because the vector coordinates now have no common zero. This is a direct PR 5→1 descent with no quartic theorem.

Hence the exact cheaper gate is h_1(W^⊥)≥3. If h_2=0, h_0=h_1=0 and only two possibilities occur:

    r                     0 1 2 3  4
    full rational span    0 0 0 4 10
    one missing direction 0 0 0 5 10.

Indeed the leading-coefficient map M_r→Q^6 of the polynomial tuples M_r with U(α)∈W has kernel M_{r−1}. Its image L_r lies in L_{r+1} by multiplication by T. Thus h_3≤h_4−h_3, and h_3≥4, giving 4 or 5. The number h_0(W^⊥) is precisely the codimension of the smallest rational linear space containing W: it counts rational linear forms annihilating W. So the two cases correspond exactly to that codimension being 0 or 1. In particular there cannot be two independent rational normals on a degree-five line that has no quadratic polynomial interpolation.

Both profiles occur over Q, not just over a test field. Use α^5=2 (Eisenstein at 2). The graph lines (vector coordinates)

    W_A={(a,b,αa,α³a,αb,α³b)}
    W_B={(a,b,α³a,α³b,αa+α²b,0)}

with a,b∈E have no degree-two interpolation. For W_A, α³a and α³b force their constant and linear coefficients zero; αa,αb kill the remaining quadratic coefficients. For W_B the first two conditions are the same, and the mixed αa+α²b forces the two remaining coefficients zero separately. The independent rational normal counts are respectively 0 and 1, so the two staircases follow. Both are legitimate supplied lines on rational cubics: F|W=0 imposes at most 4×5=20 homogeneous rational conditions on the 56 cubic coefficients. For W_A an explicit F is x3³−x1²x4+x5³−x2²x6 using one-based coordinates. This is **not** a counterexample to rational solubility or to the quartic converter; it shows that merely possessing a degree-five line does not guarantee the degree-two polynomial strategy.

For d=7 and d=10 the analogous elementary residual-two gates in six coordinates are respectively h_2(W^⊥)≥5 (r=3) and h_4(W^⊥)≥11 (r=4). They use the same argument with quadratic secant, and require an actual supplied line over the indicated field. In particular a primitive degree-ten partition field is not a quintic field in disguise; one can test its complementary quartic bank directly. For a degree-five **plane** instead of line, r=2 gives h_2≥3 unconditionally and the elementary residual-one converter always works.

## 3. Audit of the quartic fallback

The peer's degree-five fallback chooses r=3: 24 variables versus 20 conditions. After homogeneous common-factor removal the residual is either linear (as above), identically zero, or degree four. In the degree-four case a smaller degree-one/two constituent gives a rational point; otherwise an actual single quartic orbit remains. Its span has dimension ≤3. Read the cited smoothing argument: in noncoplanar span P³ the linear system of cubics through the four independent geometric points has only those points as base locus and smooth members (Bertini plus separate gradients at those points). Discriminant degree 32 gives a finite 0..32 coefficient grid. F+TG is smooth over Q(T) and still contains the actual quartic point. The supplied quartic decoder cited above works over characteristic zero fields, and its output specializes by dividing by the minimum T-adic coordinate valuation. This does not assume the original section is smooth or merely specialize a Chow class. This audit confirms the reduction, subject to the previously reviewed geometric decoder, and separates it from producing the initial line. No independent new proof of Alexeev–Schreieder or weak-arithmetic formalization here.

## 4. Stanley/Ferrers read and finite checks

The new h_r sequence is the weighted staircase: its first differences are dimensions of nested leading-coefficient spaces. In the quintic no-quadratic case the two lists correspond to degrees (3,3,3,3,4,4) and (3,3,3,3,3,5) for a column-reduced polynomial-kernel basis; this interpretation is not needed for the proof. Exact modular replay: over F_11[T]/(T^d−2), d=5,10, n=3..8, k=1..n−1, 100 deterministic random graph matrices per shape; calculate h_r via high-coefficient vanishing, h_{d−2−r} for the orthogonal negative-transpose graph. All 40,500 equalities pass. For d=5 both explicit examples give [0,0,0,4,10] and [0,0,0,5,10]. These finite checks supplement the field-independent trace argument.

Three fresh archived lenses (pinned 6f45613c38976837b0177edb457e7579e2e0d583): [Keller-tower codifferent trace duality](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3784-rational-keller-tower-different-codifferent-trace-duality.md), [arbitrary-grid interpolation reserve](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-crypto172-grid-interpolation-reserve.md), [Gilbreath ternary shelter rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/riemann-gilbreath-ternary-relay-ferrers-shelter-rank.md). The codifferent multiplier is literally 1/m' here; the rank reserve is exact from the named complementary degree, and the staircase is monotone by multiplying by T. [Earlier GLn profile-width threshold](https://github.com/eliottcassidy2000/each-problem/commit/762cad759bfcbc972792cdd3b56f14252f93d3b1) keeps an entire nested flag rather than a single scalar capacity. The peer's [Petersen rank-six / five-site carrier discussion](https://github.com/eliottcassidy2000/each-problem/commit/4f7ac26c8b3a82974b04fc192129bef678c3f0ea) closes the five-cone frame obstruction under its physical hypotheses, not the arithmetic existence of a line. Test the actual surviving line's dual h_1 before invoking the more expensive converter. Independent confirmation of the peer's order-nine Sylow r=4 arithmetic guard: an index-six spread stabilizer A5 inside A6 or S5 inside S6 is maximal, since intermediate subgroup would have index 2 or 3 and neither can contain the relevant stabilizer; an index-three subgroup of either actual splitting group is impossible by simplicity of A6. Thus a degree-six marked spread field cannot contain a cubic subfield, and the full splitting field cannot contain Q(cuberoot(4)) either. This is conditional on the peer's geometric and group classification, not a reproof of the trichotomy.
