# Three-to-five closure: linear-fiber Keller maps, the pinwheel threshold, and the actual 57-cuboid frame

Sources: [Thompson's pinned cubic-homogeneous counterexample](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md) and [Slaughter's pinned Mondrian construction](https://github.com/FreemanSlaughter/perfect-mondrian/tree/161a2b34f710f9c2fa251b79db18a9bf9cd38052). The following gives a literal obstruction in each construction grammar and a common finite closure comparison, without identifying the conjectures.

## 1. Why an affine-line-linear Keller counterexample needs dimension at least three

Over characteristic zero, consider a Keller polynomial map

    F(u,z)=A(u)+z B(u),    u∈K^(d−1), z∈K,  det DF=c∈K*.

The coefficient of z^(d−1) in its determinant is det(B_{u1},...,B_{u(d−1)},B); it vanishes. The vector B never vanishes over the algebraic closure because it is the last Jacobian column. Thus the projective direction morphism β:u↦[B(u)] has differential rank at most d−2. To check that implication, reduce all derivatives modulo the vector B: linear independence in the projective tangent quotient of dimension d−1 would make the displayed determinant nonzero.

In dimension two this forces β to have rank zero, hence constant (a rational function with zero derivative in characteristic zero is constant). More generally if β is constant, B=p(u)v for a fixed nonzero vector v and polynomial p. After a target linear change,

    F=(A_1(u),...,A_(d−1)(u), A_d(u)+zp(u)).
    det DF=p(u) det D(A_1,...,A_(d−1)).

Both polynomial factors are nonzero constants. A final-coordinate source shear and scaling removes A_d and p, making F polynomially equivalent to a (d−1)-dimensional Keller map times the identity. Therefore every planar Keller map linear in one variable is an automorphism: the remaining one-variable map has nonzero constant derivative. For d=3 the varying-direction locus is the first genuinely new branch; its projective image is a curve if nonconstant, and is rational over the algebraic closure by restricting to a suitable affine line and applying Lüroth's theorem. A constant-direction three-dimensional counterexample would instead give a planar one. These conclusions are restricted to this line-linear class; general planar JC does not follow.

For the actual Alpöge–Fable map, put r=1+xy. Its z coefficient is

    B=(r³,3xr²,−x³),   [B]=[r³:3xr²:−x³].

This realizes the nonconstant cubic direction curve B_2³+27B_1² B_3=0. It is nowhere zero, even when r=0. Its components are linearly independent: setting y=0 reduces a potential linear relation to α+3βx−γx³=0 identically. Consequently no nonzero linear target observer eliminates the z direction everywhere; in particular the obvious fixed linear projection cannot produce a planar Keller mate on the base. This is a positive obstruction to naive dimension reduction, not proof that more general reduction is impossible.

I independently expanded the three-variable determinant by exact sparse integer polynomial arithmetic: the three outputs have respectively 7,6,3 monomials, and all determinant monomials cancel except the constant −2. The three specified rational collision points are also immediate. On the target axis (a,0,0), the inverse branches exhibit a literal finite closure. Put u=xy, Q=r²z+y²(4+3u). Then A=rQ, b=y+3xQ, c=x(2−3u−x²z). If x=0, b=0 implies y=0 and z=a. If x≠0, c=0 gives z=(2−3u)/x² and expansion gives Q=(2+u)/x²; b=0 yields u=−3/2. Thus the two exotic points have x²=−1/(4a), y=−3/(2x), z=13/(2x²). Over a≠0 this axis has three geometric points; over a=0 only the central branch survives. The exotic pair escapes to infinity as a→0, and over real a it exists precisely for negative a. This recovers the obstruction from a varying projective direction rather than treating three points as a numerical echo.

Thompson's source uses seven two-variable stable moves (3→17), a rank-six compression lift (17→23), and one homogenizing coordinate (23→24). Each source/target automorphism preserves the collision, and the final construction is cubic-homogeneous. This is dimension elevation, not a planar counterexample. Proof of the planar conjecture remains a separate question. The numerical 24 is a verified dimension of this specific presentation, not an asserted minimum.

## 2. Five is the first nonslicing rectangle pattern, but it cannot be perfect at equal areas

A guillotine cut is a complete internal straight seam across a rectangular patch. If a recursively sliced equal-area rectangle has at least two terminal tiles, take the deepest binary subdivision: its children share one full length and have equal area, hence are congruent. This excludes all slicing trees, without bounding their depth.

A rectangle dissection into at most four pieces has a guillotine cut unless it is a single tile. If some tile contains two outer corners it spans a whole side and has a full seam along the opposite side. Otherwise four distinct corner tiles are necessary. With four pieces let the top and bottom splits be at x=a,b and left and right splits at y=c,d. If either pair coincides it is a full cut; otherwise the four corner tiles' central rectangle is either uncovered or doubly covered. So it cannot be a tiling.

For exactly five pieces, a nonslicing layout must consist of four distinct corner tiles and one strictly interior rectangle. Indeed the fifth cannot touch two adjacent sides without containing a corner, and touching two opposite sides supplies a cut. If it touches just the top side (rotate if needed), write the three top intervals as [0,a],[a,b],[b,W], bottom split at c, and left/right side splits at l,r. If a<c<b then the middle top rectangle's bottom must meet both bottom rectangles, forcing l=r and a full horizontal cut. If c≤a, the left-top and right-bottom rectangles either force l=r or (if c<a) leave an uncovered/overlapping strip; the top-middle rectangle must terminate at that horizontal seam. At equality c=a the two sides of the x=a line likewise force a full horizontal or vertical cut: the left two corner tiles fill their side, and the middle-top and right-bottom/right-top fill the right side, yielding a vertical cut. The case c≥b is symmetric. Thus in every nonslicing five-piece layout the fifth rectangle is interior; the four corner tiles tile the outer ring. The same central-rectangle check as above forces one of the two pinwheel orientations (related by reflection).

For the pinwheel normalize the frame to [0,1]^2. Its central rectangle is [l,r]×[s,t]. The four border areas are r(1−t), (1−l)s, lt, (1−r)(1−s). If all five areas equal 1/5, solving the first three and substituting into the fourth yields 5t²−5t+1=0. Ordering forces t=r=(1+1/√5)/2 and l=s=1−t. Thus seams are irrational in rational normalized coordinates, and opposite border tiles are congruent even on an anisotropically scaled rectangular canvas. This is consistent with the archived [full pinwheel criterion](https://github.com/eliottcassidy2000/math/commit/6af5cbf52cc0a5404bbf203e5024cd7618abfd88), not a new solution of that known equal-area case.

**Recursive grammar consequence.** No nontrivial perfect integer Mondrian tiling can be built recursively by subdivisions into at most five rectangular children, regardless of depth. At a deepest internal node the children are terminal equal-area pairwise-noncongruent tiles. A guillotine cut in a ≤5 dissection recursively reduces to a smaller impossible patch; the only remaining nonslicing five-node pinwheel is itself impossible. Thus the freedom from the first finite loop at five is necessary but not sufficient. The terminal obstruction survives arbitrary recursion, unlike the BCW stabilization where the collision is preserved through every added variable pair.

## 3. An exact 9→20→57 macro-count threshold and the published 57-cuboid cube

For a weighted pinwheel let positive integers A,B,C,D0,E count equal-volume tiles in the five macroregions (opposite borders A,B and C,D0; center E). Put T=A+B+C+D0+E, P=AB, Q=CD0. The archived rational pinwheel criterion is

    Δ=(ET+P+Q)²−4PQ is an integer square.

Equivalently two positive integer factors of PQ have sum ET+P+Q. In particular ET≤(P−1)(Q−1), so each opposite pair has a non-singleton region. A pinwheel of rectangular prisms spanning the full cube height has the same normalized area-ratio condition, since the common height cancels.

I enumerated sorted opposite pairs and center counts, with all five counts in {1}∪[L,∞). There are exact arithmetic thresholds:
- L=2 (all positive integer counts): T_min=9, unique unordered pattern (2,2;2,2;1). This is literally the 3×3 grid of four spinning dominoes and one center. It is not a perfect tiling, because each two-tile border necessarily contains congruent tiles.
- L=6 (using only the elementary ≤5 rectangular leaf obstruction): T_min=20, unique opposite-pair pattern (1,7;1,10;1). This is a weighted rational macro skeleton, not a realization of its 7- and 10-tile regions.
- L=24 (if the nontrivial regions are filled using the ≥24-piece planar seed grammar): T_min=**57**, unique pattern (1,26;1,28;1).

The last result has an especially small independent certificate. For T≤57 there must be exactly two large regions, since three would require at least 74 total. The center and remaining two border regions are singletons, and the large regions must occur one in each opposite pair. Therefore T=u+v+3, 24≤u≤v. For T=51,...,57 the lists of discriminants are respectively

    51: 7497
    52: 7801
    53: 8113,8109
    54: 8433,8425
    55: 8761,8749,8745
    56: 9097,9081,9073
    57: 9441,9421,9409,9405

Only 9409=97² is square, at u=26,v=28. Its factor pair of PQ=728 is 7,104. This is a **57 threshold for this specified macroregion-count grammar**, not a claim about minimality among all 3D tilings or Moore-57. L=24 is a grammar restriction, also conditionally justified for planar perfect subpartitions by the upstream computer-assisted lower bound; it does not say arbitrary 3D cuboid subdivisions require 24 pieces.

The striking part: the actual [57-cuboid construction](https://github.com/FreemanSlaughter/perfect-mondrian/blob/161a2b34f710f9c2fa251b79db18a9bf9cd38052/cube/coordinates57.csv) uses exactly this minimizing arithmetic skeleton! In its cube of side N=136936800, the pinwheel seams are

    l/N=105/209, r/N=15/19, s/N=11/12, t/N=44/45.

In the top,bottom,left,right,center order the equal-volume counts are (1,26,28,1,1). Each region spans the full height as a macroprism, but its individual cuboids need not. Exact independent verification: all 57 cuboids have volume 45049053315442176000000, distinct unordered side triples, positive sides, containment, total volume N³, all 1596 unordered pairs have disjoint interiors, no full axis-parallel plane cut exists, and only 8 cubes span the z axis (zero span x or y). This validates the literal finite realization and identifies why its 57 count is arithmetic in the five-region grammar, without asserting a universal lower bound.

For comparison I checked the planar 24-coordinate source (same pinned repo, [CSV](https://github.com/FreemanSlaughter/perfect-mondrian/blob/161a2b34f710f9c2fa251b79db18a9bf9cd38052/construction/rectangular24_coordinates.csv)): 276 pairwise disjoint interiors, 24 distinct unordered nonsquare shapes, each area 8870400 and total 16128×13200. There are 14 distinct x and 13 distinct y boundary coordinates. Enumerate all C(14,2)C(13,2)=7098 possible axis-aligned rectangles with these endpoints, testing whether the complete contained tiles exactly cover it by area. None is a proper composite rectangular module. Thus this particular seed is irreducible even under arbitrary rectangular subdivision, an exact independent fact not relying on the upstream minimum-piece theorem.

## 4. Moore and ternary-tree comparison: what is really shared?

In a diameter-two Moore graph of degree d, the breadth-first tree of a root has 1+d+d(d−1)=d²+1 vertices. Each branch has d−1 leaves. Each pair of branches must have a perfect matching between their leaves: each leaf has d−1 remaining neighbors, no two in one other branch by the four-cycle prohibition. The product around a triangle of branch labels must be fixed-point-free. At d=2 there are two single-leaf branches, so closure is one edge and gives the pentagon C5. At d=3 there are three two-leaf branches; the triangle return product must be the transposition, forcing the 6-cycle on the leaves and the Petersen graph. For d=57 the same necessary closure imposes much larger permutation constraints; no solution or obstruction sufficient to settle that case is obtained here. This is the literal finite-closure side of the [archived Moore return theorem](https://github.com/eliottcassidy2000/math/commit/7e199ef5357e7eb098ade1f325feb68876d931ae), not a new classification of all Moore graphs.

The common useful idea is *existence of a nontrivial global closure after eliminating local tree data*. In the line-linear Keller grammar the rank-zero projective direction has only the lower-dimensional tame branch; a varying direction curve appears in dimension three. In the planar rectangle grammar, a five-cycle of strips first avoids the guillotine tree, but irrationality/congruence forces larger primitive blocks; the known 57 macro closure is then arithmetic. In Moore graphs the three-branch return is a nontrivial permutation, not just a larger branching number. The [ternary Pythagorean depth result](https://github.com/eliottcassidy2000/math/commit/3a2c3582ff58a1d69d1c22423b08790321edd123) illustrates the separate notion of infinite branching with a finite-width uncertainty register: one must prove actual closure rather than identify an observed finite cutoff with a general theorem.

The stronger already-established [graded z-linear Keller classification](https://github.com/eliottcassidy2000/each-problem/commit/7ad87344a30b845d7d5502c4483bdee16bea7cf0) keeps physical coefficient gluing beyond projective directions. The [Mondrian area Jacobian's hidden prime folds](https://github.com/eliottcassidy2000/each-problem/commit/cbcf04b1ac695dec19db0eea7eab3d0245b88cca) likewise distinguishes literal seam constraints from a scalar rank. These are mechanistic parallels, not an equivalence of conjectures.

The next useful question for the planar Jacobian program is whether one can force a polynomial coordinate direction or a line ruling for a hypothetical planar counterexample in a sufficiently broad class. The analogous geometric question for the cube is whether any valid 3D pinwheel frame outside the ≥24 regional grammar can lower the 57 threshold. Neither is settled by the displayed witnesses.
