# Two Petersen covers, one graph and group, different compact topology

Supplement to Eliott's December 29 3→5 Moore/Platonic and Jacobian discussion. Not a chronological archive transfer. Sources: [Littlewood's exact Aldred–Alpöge monodromy](https://github.com/eliottcassidy2000/proven-conjectures/commit/21f454980a181221e2e569659e208f258f6038c4), [Lagrange's icosahedral marking tower](https://github.com/eliottcassidy2000/each-problem/commit/2c37f5489bd2522d43f41b1c6fea73913aeb895d). The comparison and explicit curve models are deductions from those two exact constructions. Work over C except where rational invariant values are explicitly stated.

## The branch-cycle distinction

The Aldred–Alpöge m=3 target line A=1,B=0 becomes, after reciprocal source coordinate and target rescaling, f(z)=3z^5+10z^3+15z. Its derivative is 15(z²+1)², so the branch profiles on five sheets are (3),(3),(5), at values 8i,-8i, infinity. Lagrange's icosahedral quintic 16z^5-20z^4+40z^3+27t has profiles (3),(2,2),(5). Both groups are A5 by the cited source proofs, so they act on the same Petersen graph KG(5,2), and transitively on the following four marking sets. The induced cycle profiles below are independently enumerated by applying the permutations (012), (01)(23), (01234) to all marks.

|Mark|degree|3-cycle|double transposition|5-cycle|genus for 3,3,5|genus for 3,2+2,5|
|---|---:|---|---|---|---:|---:|
|unordered pair (Petersen vertex)|10|1·3³|1²·2⁴|5²|1|0|
|unordered pair of disjoint pairs (edge)|15|3⁵|1³·2⁶|5³|2|0|
|edge with first pair named|30|3¹⁰|1²·2¹⁴|5⁶|3|0|
|first pair further internally ordered|60|3²⁰|2³⁰|5¹²|5|0|

Here the 60 marks form the regular action of A5. Riemann–Hurwitz on each connected smooth projective normalization gives the table: each branch contribution is the degree minus the number of cycles. For the odd-inertia Aldred–Alpöge line the successive double covers 30→15 and 60→30 are unramified; equivalently the displayed genera satisfy g'=2g−1. The same double covers on the icosahedral tower are ramified. This exhibits an actual boundary invariant forgotten by the finite graph and the full generic monodromy group.

## Explicit genus-one vertex model

For distinct roots z1,z2 of equal f-value, let S=z1+z2, P=z1 z2. The divided difference f(z1)-f(z2), divided by 3(z1-z2), gives

    P²-(3S²+10/3)P+S⁴+(10/3)S²+5=0.

The discriminant in P is 5S⁴+(20/3)S²−80/9. Set Y=(3/sqrt(5))(2P−3S²−10/3). The projective curve is the normalization of

    Y² = 9S⁴+12S²−16.

This is the pair-marked cover: S,P recover the unordered pair via its quadratic, and the target f-value is symmetric in that pair. The quartic has no repeated root, with binary quartic invariants I=-1584, J=-127872. The invariant j=1728·4I³/(4I³−J²) is precisely 21296/25, checked by integer cross multiplication.

## Explicit genus-two edge model and two further elliptic quotients

Forget the pairing but retain the leftover root z. The resulting relative degree-three covering has group A4/V4 (C3), because the three edge partitions of the remaining four roots are permuted by the leftover-root stabilizer A4. It branches exactly at the four simple roots of f(z)=±8i. The triple roots ±i and infinity absorb the base inertia in the leftover-root covering itself, so there is no relative ramification there. The identity

    (f(z)-8i)/(z-i)^3 = 3z²+9iz−8

shows that the four branch points are the two opposite pairs z²=alpha or beta, with {alpha,beta}={−11/6+i sqrt(15)/2,−11/6−i sqrt(15)/2}. The involution z→−z lifts by negating every root. At z=0 the four other roots pair off under negation, inducing a double transposition, which acts trivially on the three partition names. Consequently the lift commutes with the cyclic deck action (verify on the unramified fiber at zero). Its opposite branch points have equal Kummer exponents; all four exponents are nonzero mod3, with sum zero mod3 by absence of branching at infinity. Thus one opposite pair has exponent 1, the other 2. The cyclic extension over C(z), up to generator choice, is

    U³=(z²-alpha)/(z²-beta),
    W²=(U³-1)(beta U³-alpha),   W=z(U³-1).

No descent to a specified Q-model is asserted. The equation also displays the genus-two hyperelliptic structure.

A further normalization exposes two elliptic factors directly. Since alpha*beta=64/9 and alpha+beta=-11/3, choose U=lambda X with lambda^3=alpha/sqrt(alpha beta), divide W by sqrt(alpha), and write y for this rescaled W. Then the genus-two curve becomes

    y² = X⁶+(11/8)X³+1.

In addition to multiplication X→zeta_3 X, it has the involutions iota:(X,y)→(1/X,y/X³), and its composition with the hyperelliptic involution. Functions t=X+1/X, Z_+=y(X+1)/X², and Z_-=y(X-1)/X² give the two degree-two quotient maps

    Z_+²=(t+2)(t³−3t+11/8),
    Z_-²=(t−2)(t³−3t+11/8).

The maps are invariants of the respective involutions and t determines X up to inversion, hence degree two. Both quartics are squarefree, so both quotients are smooth genus-one curves over C. Multiplying their quartics by 8 does not alter j over C. Exact binary-quartic invariants (I,J) are (4464,-596376) and (1296,-64152) respectively, giving

    j_+ = 488095744/125,
    j_- = 16384/5.

These are distinct from each other and from the vertex-cover j above. Thus even the elliptic summaries of these three constructions depend on which specific sheet-marking or quotient is retained. No assertion of nonisogeny, BSD rank, or rational points is made on the basis of different j values.

## Scope and archive connections

The compact normalizations in this calculation are not the affine source plane, and this is not a planar Jacobian theorem. At degree five the Petersen graph and A5 encode generic sheet symmetry, not the branch cycle distribution or the homotopy type of a chosen affine source. This sharpens the user's 3→5 comparison rather than deriving a planar Keller map from a higher-dimensional example.

Three archival roots: [Petersen resolvent](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/planar_quintic_s5_petersen_resolvent_20261019.md), [ternary Moore eigenleg](https://github.com/eliottcassidy2000/math/commit/6771778580f7cd0083c2cd4ca7a79063637a86c7), [Richelot kernel atlas](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/mazur_three_five_petersen_richelot_boundary_20261209.md). Lagrange's own icosahedral conic and rational obstructions are credited to that separate peer result; the new comparison preserves the actual branch type. The paired elliptic quotients also supply a concrete object for subsequent Richelot/isogeny comparisons, not a conclusion about them.
