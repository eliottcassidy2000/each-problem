# S104 extension: primitive abc as a projective K4 with exact radical and freely split prime valuations

Source [S104 exterior/abc anchor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/README.md). Its affine four-potential construction represents every primitive abc triple after a common gcd reduction. The new projective version removes that gcd and extra radical completely, and classifies all marked determinant splittings. It is an exact reformulation of the additive relation, **not** an abc height inequality.

## Projective K4 determinant chart

For positive coprime A,B, C=A+B, choose six positive integers p_ij (0≤i<j≤3) with

    p01 p23=A,      p03 p12=B,       p02 p13=C.

The three factor splits can be made entirely independently: choose a divisor of each of A,B,C and put the complementary factor on its opposite edge.

**Theorem.** Every such assignment is realized by a 2×4 integer matrix V=(v_0,v_1,v_2,v_3) of primitive column vectors with

    det(v_i,v_j)=p_ij.

The columns generate Z², and the realization is unique up to the common left action of SL₂(Z). Conversely every marked primitive generating projective K4 with those positive minor products is one of these assignments. Consequently the number of such charts modulo SL₂(Z) is exactly τ(A)τ(B)τ(C); the valuations are a product of independent finite Ferrers boxes, one per prime. No extraneous prime support occurs:

    ∏_(i<j) p_ij = ABC,       rad(∏ p_ij)=rad(ABC).

In particular there is always a chart with three unit minors; one explicit choice of oriented columns is (1,0), (0,1), (−1,1), (−C,A), with minors (p01,p02,p03,p12,p13,p23)=(1,1,A,1,C,B). This is the same assignment with the two named legs exchanged, giving opposite products B,A,C. Exchanging A,B in the explicit columns gives the requested A,B,C order. Equivalently use (1,0),(0,1),(−1,1),(−C,B), for p01 p23=A and p03 p12=B.

### Proof

The six minors satisfy the Plücker equality p01 p23−p02 p13+p03 p12=0. Since p01≠0, the rational rows

    r=(1,0,−p12/p01,−p13/p01),
    s=(0,p01,p02,p03)

have precisely the desired wedge; p23 is forced by that equality. Let Λ=(Qr+Qs)∩Z⁴, a saturated rank-two lattice. A Z-basis of Λ has primitive wedge: by elementary Smith normal form a saturated rank-two embedding has unit invariant factors, so the gcd of its six maximal minors is one. The desired wedge is also primitive, since the three opposite products A,B,C are pairwise coprime. Both wedges span the same rational line; therefore they differ only by sign. Choose the orientation of the basis to realize p exactly. The resulting integer rows give V.

The column lattice is Z² because its index is the gcd of all 2×2 minors, namely 1. For each individual column v_i, its coordinate content equals gcd_j det(v_i,v_j), because the full column bank generates Z². Its three incident determinants belong to three pairwise coprime opposite products, so this gcd is 1. Thus each column is primitive. If another integral chart generates Z² and gives the same wedge, its rows span the same saturated lattice Λ (again the gcd of minors is 1). Their bases differ by GL₂(Z), and equality of oriented minors forces determinant +1. This proves existence and uniqueness; counting the independent divisors proves the formula.

## Exact local geometry

At any prime p|ABC, only one opposite matching may carry positive depths. For its edge exponents a and v_p(ABC)−a, the other four edges have unit determinant. Modulo p, two endpoints of an edge of positive depth coincide as projective points, while all other cross-match pairs remain distinct. If both opposite edges have positive depth, there are two disjoint colliding pairs; no three-site collision is forced. At precision p^s their valuations are exactly the two independent closeness depths. Each possible split is realized by the global integral chart theorem; this is a genuine prime-factor Ferrers box, not merely independently specifiable local data with unknown global existence.

The determinant-height objective in this chart class is also exact. Define h(N)=min_(d|N) max(d,N/d), the least divisor ≥√N. Then the least possible maximum of the six determinants is max(h(A),h(B),h(C)), attained by independent near-square factor splits. It lies between √C and C, but a large prime product can force the upper-scale value. An abc inequality would have to control C relative to rad(ABC) across this entire genuine family; the representation itself gives no such estimate.

## Recover the affine-potential subclass without losing its restriction

Given an ordered generating V with primitive columns and positive minors, there is an integral SL₂ chart making all columns (1,x_i) iff

    p_ij + p_jk = p_ik for all i<j<k.

Necessity is the difference identity. Conversely these relations make the all-ones vector lie in the rational row plane of V (the 3×3 minors after adjoining it vanish); because the row lattice is saturated, the all-ones row belongs to that lattice integrally. The coefficients of this row relative to the basis are primitive, since its entries are all one. Complete it to an oriented unimodular change of row basis. Thus the condition is sufficient. In this subclass write u=x₁−x₀,v=x₂−x₁,w=x₃−x₂; then uw=A and v(u+v+w)=B. Exact primitive affine realizability can be checked by the finite divisor test v|B and u|A with u+A/u=B/v−v. This distinguishes the full projective representation from the source's affine representation after common gcd reduction.

## Three archive joins

* [K4 exterior obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/exterior/K4_EXTERIOR_BOUNDARY.md) distinguishes the six bivector coordinates from the six legality states. Here the actual decomposable bivector, plus integral saturation, supplies a full projective chart.
* [Summand and square diagonals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/summands/SUMMAND_SQUARES.md) separates diagonal identities from distinct-parent structures. The three opposite matchings of K4 now each carry an exact multiplicative factor split.
* [Positive incidence atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session104_descent_exterior_20261029/positive/POSITIVE_INCIDENCE_AND_ATOMS.md) require a real positive visibility certificate. Positivity of the six minors is not enough for the missing height estimate; upper radical-vs-height control is still needed.
* S102's finite primary port form similarly retains saturation, not just rational rank. The present chart has a stronger global effectivity result for this single decomposable exterior relation, because primitive Plücker coordinates specify an actual saturated rank-two lattice. It does not supply Frobenius gluing on Spec Z.

Next: investigate which extra positive projective invariants could bound the determinant height while controlling radical, without imposing a hidden restriction on the full abc family.
