# Four congruent pentagon pieces: common fixed-point obstruction and two-reflection orbit certificate

Source under review: [Cinna Davis's linked animation](https://x.com/1337isnot1337/status/2138395666435190946), [indexed caption mirror](https://xitter.cf/1337isnot1337/status/2138395666435190946), and [parent Kirov discussion](https://xitter.cf/radokirov/status/2138026726706102578). Collaborators recovered the caption: it claims a regular pentagon divided into four **congruent simply connected** pieces. Direct X playback returned HTTP 403, but the [official embed](https://platform.twitter.com/embed/Tweet.html?id=2138395666435190946) subsequently worked in the cloud browser. I inspected the frames: the claim uses 13 zero-width straight strokes to connect 11 polygon groups per color, says 2,300 triangles collapse along exposed edges, and finishes with a tree. The exact new coordinate/triangulation certificate was not available in the pinned public repository; the results below give independently proved restrictions and certificate formats, not verification of the specific construction. The claim is closed contractible sets, not topological disks with connected interiors. The author's [interior obstruction](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/Interiors.md) separately claims the latter is impossible for finite polygonal pieces.

## A. Common fixed center classification

Let P be a regular n-gon, n>=3. Suppose it is partitioned (up to a null boundary) into k positive-area congruent copies h_i(T), all h_i fixing one common point O. Normalize h_1=identity by changing T. The h_i must be distinct, and we may take a full-measure subset of T on which every image belongs to P. The following hold even for disconnected measurable pieces.

1. If O is the polygon center, every h_i belongs to D_n. Indeed radius is preserved, and radii arbitrarily close to the circumradius must occur on T since the copies cover P almost everywhere. Choose such a sequence in the full-measure subset and pass to a limit vertex v. Each h_i(v) is a vertex (the only points of P at maximal radius). An orthogonal map about the center sending one vertex to another preserves the regular polygon.
2. For any x in P outside the finite union of all relevant null exceptional sets, sum the tiling indicators over its D_n orbit, counting group elements with multiplicity:
       2n = sum_(g in D_n) sum_i 1_(h_i T)(g x)
          = k * sum_(g in D_n) 1_T(g x).
   Thus k divides 2n. If all motions preserve orientation, use C_n instead, so k divides n.
3. These central criteria are sufficient. For k|n use the rotation subgroup of order k; for an even k=2d dividing 2n use D_d inside D_n. Intersect a fundamental angular wedge with P. Its congruent copies cover P, and the wedge piece is a convex polygon, so simply connected. Odd k|2n divides n. This proves an exact central classification.
4. If O is not the polygon center, the set of farthest points of P from O consists of at most two vertices: strict convexity of squared distance excludes nonvertices, and the circle about O at the maximal radius intersects the polygon's circumcircle at at most two points. Take the same maximal-radius sequence in T. Every image of its limiting vertex v is among those at most two vertices. For distinct rotations about O, each target can occur at most once; for arbitrary orthogonal maps about O it can occur at most twice (one preserving and one reversing orientation). Hence all-direct common-point partitions have k<=2 off-center; mixed orientation has k<=4. If k=4 off-center, exactly two farthest vertices and precisely two direct/two reversing motions occur, exhausting both signs for both targets.

Consequently **no regular pentagon into four congruent pieces can use four rotations about any common point**. Nor can it use four motions, including reflections, fixing the polygon center. The only remaining common-point configuration has two farthest vertices and an exact two-reflection structure; arbitrary motions without a common fixed point are not restricted by this theorem.

## B. The four-motion mixed case has an exact even-run receiver

Assume P is symmetric under reflection S, and S_v is another reflection with the same fixed point O on its axis. Suppose the proposed four motions are {1,S_v,S,S S_v}. This is in fact the only possible common-point four-tile case after the normalization above: v,w are the two farthest vertices, O lies on their perpendicular bisector through the polygon center, S is that global symmetry swapping v,w, and S_v fixes O and v. They must be adjacent, since farthest vertices of a regular polygon maximize the linear functional -O·v. Each of the four target/parity combinations has its unique isometry.

Write T for the common tile, U=T ⊔ S_v T, A=1_U, P=1_polygon. Then A(S_v x)=A(x), A(x)+A(S x)=P(x). Put R=S S_v (the rotation through twice the angle between the axes). Evaluate at S_v x and use P(S x)=P(x):
       A(x)+A(R x)=P(R x).
Along a rotation orbit x_i=R^i x, the actual binary equation is
       A_(i-1)+A_i=P_i
with ordinary integer addition, not merely mod2. If R has finite order ell, this is a cyclic equation of length ell.

**Exact orbit law.** If P_i has a zero, every maximal cyclic run of ones must have even length. Indeed a zero pins both adjacent A values to zero; each succeeding one forces alternation, and the next zero is compatible iff the run length is even. The solution is then unique. If every P_i=1, the equation has two binary solutions iff ell is even, and none iff ell is odd. This is stronger than aggregate parity: two odd runs give even total occupancy but still fail.

For finite R, these conditions are also sufficient for an almost-everywhere **measurable** four-copy partition with those motions. Outside the finitely many reflection axes (a null set), the R-orbits occur in distinct pairs exchanged by S_v. Choose a lexicographic representative from each finite dihedral orbit and solve one cyclic equation. Transport to the reflected orbit by A(R^i S_v x)=A(R^-i x); since P(S_v y)=P(R y), the transported values satisfy exactly the shifted recurrence. The resulting U is S_v-invariant and U plus S U covers P disjointly. Select T as one side of the S_v axis inside U to divide U into two congruent measurable halves. If P is polygonal, the selection can instead be made on finitely many orbit-refined open cells; boundaries can then be recorded separately. This proves existence up to null boundaries, not that the four sets or their interiors are connected.

**Interior common point obstruction.** If O lies strictly inside P, all sufficiently small circles about O have P_i=1. An odd finite rotation order is impossible. If the rotation angle is an irrational multiple of 2pi, then (on almost every such circle) 2A-1 is a measurable +/-1 function satisfying f(theta+angle)=-f(theta). Its Fourier coefficients must vanish since no integral frequency has multiplier -1, contradiction by L² completeness. Thus the relative rotation for any such interior-point construction must have even finite order. In particular a 144-degree rotation (order five) and a global reflection cannot have a shared interior fixed point in this two-reflection scheme. The actual clip's centers have not been read, so this is an exclusion test, NOT a refutation of the clip.

**Counts.** The image of the binary map A↦P consists of independent-set selectors on a cycle (adjacent A ones are forbidden); the all-one pattern has two preimages only for even ell, all other feasible patterns one. If L_ell is the Lucas number counting independent sets of C_ell, the number of allowed P patterns is L_ell − 1[ell even]. Exact independent enumeration for ell=3..14: 4,6,11,17,29,46,76,122,199,321,521,842. All 32,760 binary patterns pass the even-run characterization. Pseudocode:
    image={sum(((a>>i&1)+(a>>(i-1 mod ell)&1))<<i for i in range(ell))
           for a in range(2^ell) if a has no cyclic adjacent ones}
    for p in range(2^ell):
        test membership equivalence to all runs even (all-one: ell even)
This is the exact discrete cycle register behind the continuous orbit condition.

## C. What would certify the disk claim versus the actual closed-set claim?

Provide exact planar coordinates, a conforming triangulation (all seam crossings subdivided), four color memberships, and the three rigid maps carrying the reference boundary to the three other boundaries. An independent proof must check: positive signed triangle areas and no overlap of interiors; every exterior seam forms the five original edges; each color's positive-edge dual is connected; Euler V-E+F=1 for each color; and each color's vertex link is a single interval at boundary vertices or a circle at interior vertices. These last link checks exclude pinches (point-only contacts) that a bare Euler or component count can miss. A finite connected planar two-manifold with boundary having chi=1 is a disk. Equivalently, each color boundary is one simple polygonal cycle. Rigid maps must transport the whole marked boundary including any holes, not only the area or a list of triangle shapes. If curved arcs are used, an appropriate exact cell decomposition and arc matching replaces the triangulation. For the actual zero-width claim, do NOT impose the disk vertex-link condition: contractible closed sets may have cutpoints and empty-interior strokes. Instead subdivide all polygons and strokes into one finite planar simplicial complex; verify each elementary collapse removes a free face and its unique incident simplex, and verify the final graph is a tree. This proves contractibility without requiring connected interior. The published videos are visual evidence, not substitutes for the exact collapse list. The peers' exact prototype replays already found holes in the older 182-cut core (11 components, β1=3), so the new illustrated core cannot be assumed to be that exact file.

## D. History connections

- [S9 polygon-tournament dihedral bridge](https://github.com/eliottcassidy2000/math/commit/66ef67461d4085e7785039a87ccb9af3c0bd5ce1): distinguish geometric D_5 from multiplication or tournament converse actions; the divisor test here is on actual physical point-orbits.
- [Tournament equidecomposability S90k](https://github.com/eliottcassidy2000/math/commit/30c931d145aa0ecf08d9707aba388349da24f89a): a scalar volume-like count need not determine cycle obstruction, just as equal tile areas do not imply disk topology. That historical dictionary was a finite analogy, not a geometric equivalence.
- [Unit circle/dihedral S90ab](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293): common point and circle orbit geometry; no chemical interpretation is needed.
- Atlas [marked reflection axes](https://github.com/eliottcassidy2000/abstract-structures/commit/8c8ba94f52779d72efc1564d42b08bf74475e7eb) emphasizes retaining the actual two axes. Peers' [cyclic joint reflection mark](https://github.com/eliottcassidy2000/each-problem/commit/8c901e2952d67ea074be27fc2c855dbbecc40b67) is a complementary discrete example.

Next: obtain the actual coordinate certificate from the clip's authors or from an uploaded copy, check whether the common-fixed-point model applies, then run the full disk/congruence audit. No unrestricted obstruction to four-piece pentagon dissections has been proved here.

## E. Exact sourced off-axis displacement and dense translation subgroup

The published [182-cut input](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/exact/182.json) specifies center [0,0,0,1,4] and rotation_steps=2. Its [verifier](https://github.com/1337isnot1337/pentagon-dissection/blob/07c81cb6766727b7646cdd8455f4b54f67afec15/exact/verify.py) interprets this as c=tζ/4, ζ=e^(2πi/5), t=ζ+ζ^-1, t²=1−t, and uses complex conjugation S as the mirror. The rotation is R(z)=ζ²z+(1−ζ²)c. Thus the actual earlier motion pair does NOT share a fixed point: c is not real. The project README already uses the related blue-pair even-run constraint along the five-element R-orbits; that prior observation is credited. Section B above concerns the different common-point two-reflection factorization, plus the exact binary image count and interior irrational-order obstruction.

Keeping the actual names gives a stronger displacement law: S R S R is the translation by
    v=(1−ζ^-2)(bar c−c).
Its squared length is EXACTLY
    |v|²=(3+t)² t²/16=5/16,
using |1−ζ^-2|²=|ζ−ζ^-1|²=3+t and t²=1−t. Thus the residual translation length is √5/4 in circumradius-one coordinates. This applies to the pinned earlier motion certificate, not automatically to the new video's unknown coordinates.

Furthermore, the group generated by S and R contains translations ζ^(2i)v for every i (conjugate the displayed translation by R). Since ζ²+ζ^-²=−1−t, it contains translations by all (m+n t)v, m,n integers, dense along the real line spanned by v. A rotated copy supplies a distinct dense line. The closure of the translation subgroup is all of R². This is an exact finite-to-dense distinction, akin to the user's cyclic-only versus twisted-leg symmetry work: the four placement isometries are a finite list inside an infinite group, not a four-element symmetry group of the pentagon. No global group-equivariant tiling or global periodicity follows, and this does not obstruct the verified finite layouts. The dense group is generated by actual relative motions, not an assumed symmetry of the figure.

## F. Sharp word-length clearance for the dense subgroup

Density alone does not imply that a short word can produce arbitrarily close seam lines. For the same pinned R,S write |w| for the Euclidean length of a nonzero pure translation represented by a word of length at most L in R,R^-1,S. Then for L>=20,
    1/(16 C L) <= min |w| < 10 sqrt(5)/L,
where C=φ |1−ζ⁴|/4 and φ=1+t.

Lower bound: each affine constant is in (1/4)Z[ζ], and linear parts are roots of unity or a root times conjugation, so 4w is a cyclotomic algebraic integer. Under the other complex embedding σ:ζ↦ζ², each letter's affine constant has modulus at most C (for S it is zero). The embeddings still send all linear parts to Euclidean isometries, so |σ(w)|≤CL. The nonzero integer absolute norm |Norm(4w)|=256|w|²|σ(w)|²≥1 proves the lower bound. There is no appeal to a numerical tolerance or a rational approximation to 72 degrees.

Upper bound: the length-four word SRSR is T_v; its conjugates by R and R^-1 express T_(ζ²v) and T_(ζ^-²v) in six letters each. Since t v=−v−ζ²v−ζ^-²v, T_(tv) has a word of length ≤16. With F_k the Fibonacci numbers F_0=0,F_1=1, F_k t−F_(k−1)=(-1)^(k−1)t^k, so T_((F_k t−F_(k−1))v) has length ≤16 F_k+4 F_(k−1)≤20F_k. Choose maximal k with 20F_k≤L; F_(k+1)≤2F_k gives F_k>L/40. Since F_k≤t^-k and |v|=sqrt(5)/4, its nonzero length is at most |v|/F_k<10sqrt(5)/L. This proves sharp inverse-linear order, retaining the finite word budget lost by taking the group closure.

This estimate bounds actual pure translation words for the pinned old placement group. It does not bound arbitrary differences of seam endpoints, which may also depend on the selected cells. A finite geometric reconstruction can exploit this arithmetic separation only after specifying the initial endpoints and allowed words.
