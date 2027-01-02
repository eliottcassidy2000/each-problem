# HN ordered reading 12: Queen rhombi as a marked simple dual graph and stable inverse

Personal ordered coverage: §15 pp85–89 of [pinned owner-supplied manuscript](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), PDF SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75. Fig.11 p87 visually inspected. This reads the authors' argument, not an independent lady.py SAT replay.

## Source logic retained

§15.1 Kings: type S unit neighbors cannot have the same remaining pair. Normalize after first test to blocker AB at x, EF at y, remaining CD, common mask 36 (reflection exchanges 18 and 36). The unit translation comparison forces both masks to agree at all angles. The second test confines the synchronized mask path to 36→0→18 (the sink cannot reach 18) with both bits constant while mask 0 persists. The third test forces a clash; by swapping centers take bit 0. Therefore same joint interpolation has singleton 0→1 jumps s before the first transition b, and t after second transition a, so 0<s<b<a<t<1. Test four uses these five phases, including slot indices 1 and 29; this is exactly Fig.11. Separate interpolation witnesses would not suffice. The initial letter normalization and all five ordered phases remain named.

§15.2 Queen: complementary live triples at t,u each multiplicity at most four, with 0<|t−u|<2, force both unit-circle intersections crowns, every rhombus edge active. Five gap cases use h=1,j=d/2 for even d, h=2,j=d for odd d, with actual phase; helm constraints use Kings, and live color masks 21,42 and negated m[5] are tested. The rejected clause is not-crown or not-active at one corner, and symmetry covers the other incidences. This supplies an actual conditional geometric implication, later used §16 and §28. The following Part III introduction explains why one simultaneous profile must be maintained at every incident edge. Our result uses Queen as stated, not the later Corollary 28.7 that rules out these close complementary triples entirely.

## 1. Exact local edge read, without a shadow multiplicity

Fix ONE complementary pair of named live triples (L,L^c). Let A,B be disjoint sets of points of multiplicity<=4 carrying the respective triples; if a point carries both, only use disjoint selections. Let C consist of all transverse circle intersections for pairs (a,b) with a in A, b in B, 0<|a-b|<2. Work with finite banks. By Queen, every member of C is a crown, and each pair contributes a marked rhombus and four active sides.

Make a graph on C, joined by an edge for every such A-B pair, with the two intersection points its endpoints. This graph is SIMPLE. Indeed the two original points are precisely the intersections of the unit circles centered at its endpoints: the rhombus swaps its diagonals. The two possible shore orientations are uniquely distinguished by the disjointness of A and B. Thus there is a bijection between the eligible A-B pairs and crown edges, retaining the marks.

At a particular x in C, let a_x,b_x count the A,B points on S(x), and z_x count their antipodal cross-pairs. Then

    degree(x)=a_x b_x-z_x.

For every such non-antipodal cross pair, with direction vectors u=a-x and v=b-x, the other intersection is y=x+u+v, nonzero displacement. Unordered pairs of unit vectors are uniquely reconstructed from any nonzero sum w with |w|<=2:

    {u,v}={w/2 ± sqrt(4-|w|^2) Jw/(2|w|)},

where J rotates by pi/2. This proves the same count even if different rhombi share active edges. The antipodal defect is a partial matching, never a many-way collision. In particular the total edge count is half the sum of these degree products; if there are M transverse A-B pairs, |C|≥ceil((1+sqrt(1+8M))/2). This does not assume every abstract bank is physically realizable.

Odd/even clock sharpening: if all m equally spaced directions at x are split into disjoint A and B shores with a+b=m, odd m has no antipodal pairs and exactly ab other-crown marks. For even m the exact possible counts are ab-z for z=a mod2,a mod2+2,...,min(a,b), since m/2 antipodal pairs split into z mixed pairs, (a-z)/2 pure A, (b-z)/2 pure B. At fixed angular gap h=1,...,floor((m-1)/2), all these crown marks are on the radius 2cos(pi h/m) about x; the number is the number of bichromatic unordered direction pairs at that cyclic gap, i.e. sum_i 1[A_i != A_(i+h)]. This is an exact discrete cross-correlation register. When m is even, h=m/2 is excluded and the same oriented sum counts each missing antipodal pair twice. These are ideal angular-bank formulas, not actual configurations of the full HN covering argument.

## 2. Sharp stable inverse of the rhombus port

For distinct nonzero sums w,z with r<=|w|,|z|<=R, 0<r<=R<2, define matching cost

    E(w,z)=min over the two matchings (|u-u'|^2+|v-v'|^2),

where {u,v} and {u',v'} are their reconstructed unit directions. We have

    |w-z|^2/2 <= E(w,z) <= max(2/r^2, 2/(4-R^2)) |w-z|^2.

Both inverse blowups are necessary: near 0 the perpendicular direction of the long difference vector is unstable; near 2 the two nearly coincident unit vectors have square-root separation.

Proof: put d=u-v=J(w) sqrt(4-|w|^2)/|w|, and likewise d' with z. Polarization gives E=(|w-z|²+min(|d-d'|²,|d+d'|²))/2. The lower bound follows immediately. Write w=s e, z=t f with unit e,f and L(s)=sqrt(4-s²). Then exactly

    |w-z|²=(s-t)²+st |e-f|²,
    |d-d'|²=(L(s)-L(t))²+L(s)L(t)|e-f|².

On [r,R], L has derivative magnitude <=R/sqrt(4-R²), and L(s)L(t)/(st)<=(4-r²)/r². Divide the preceding two expressions term by term and use the larger factor; after adding the w-z part this is the stated bound. If r<R the upper coefficient is sharp in the full annulus: infinitesimal radial motion at R approaches 2/(4-R²), infinitesimal angular motion at r approaches 2/r². In the degenerate circle r=R only the angular motion is needed, and the sharp constant is 2/r². The displayed bound is still valid.

Thus if output crowns are known to accuracy epsilon in a compact transverse annulus, the unordered original two endpoints are localized in joint Euclidean matching error at most epsilon times sqrt(max(...)). Assigning A and B separately requires a further orientation mark, or a separated shore bank. This is the quantitative version of the underlying involution; contrast §14's [transverse/tangent localization](https://github.com/eliottcassidy2000/each-problem/commit/5d0f6f5c15eb03f12a5deea6fcfa3737452c7bab), which fixes centers and localizes the crossing from approximate circle membership.

## 3. Exact replay and links

Rational unit-circle points parametrized by ((1-t²)/(1+t²),2t/(1+t²)) for integer t=-7..7 and (-1,0), with antipodes, give 28 distinct directions and 364 nonzero unordered two-vector sums; checked no duplicate. All 66,066 pairs of these sums satisfy the sharp bound with r²=min of two squared lengths and R²=max. Separately 21,840 binary angular-bank choices for even m=4..14 verify the antipodal parity range. The formulas themselves are proved, not inferred from these finite samples.

Three fresh archive lenses:
- [unordered lag-isogeny pair](https://github.com/eliottcassidy2000/math/commit/7d637970c82050b0f0844defb836b2200d5ac61c) has a scalar quadratic decoder plus a separate sign/physical lift. The rhombus sum is a two-coordinate version retaining an unordered pair but no color swap.
- [chord-circle quotient precision](https://github.com/eliottcassidy2000/math/commit/f9cc7e57de12dd9f2c36c70d8b5654eb632f79e2) distinguishes named crossings on common sum layers from scalar residue aliasing. The unit-circle norm here removes all nonzero sum-pair aliases geometrically.
- [distinct records versus unordered pair multiplicity](https://github.com/eliottcassidy2000/math/commit/a324aa32fd6dddc09c784fe0772d46e0b5cf8d99) motivates distinguishing actual graph edges from repeated representations.

The [curvature atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/curvature-and-duality/README.md) explicitly keeps degree, girth, root and curvature independent. Cauchy's [wheel shape freedom](https://github.com/eliottcassidy2000/each-problem/commit/c7023ec66e37c7d65e2f5db3a1235f65a0bb254e) likewise keeps a continuous geometry even for a fixed discrete label pattern. The Queen involution has exact discrete incidence and a separate transverse conditioning parameter. No new full-cover realization or SAT result; this is a conditional local geometric consequence of the source before the eventual exclusion.

Reading ledger after verified publication: 15/47, next §16 pp89–94.
