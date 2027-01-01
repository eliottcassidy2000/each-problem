# The twelve exceptional normals and twelve five-tournament classes: a marked A4 bridge and a seven-class obstruction

Following the [72/84 equality classification](https://github.com/eliottcassidy2000/each-problem/commit/688bb9e82973d2e3aab56327a7af627faff713db), compare the 12 single-center normals to the 12 unlabeled tournaments on 5 vertices. The numerical equality alone is not a structure-preserving bijection. Here is a precise connection to the archive and the new papers.

## 1. Commuting finite carrier

The 84-vertex marked sphere has rotational symmetry group G of order 12, the stabilizer of a four-face partition of the icosahedron. It acts faithfully on the four selected faces: a rotation fixing every face fixes each face center, hence fixes at least two non-antipodal points and is the identity. Embedding into S4 gives the index-two subgroup A4. The action on exceptional normals is regular: the stabilizer of a selected face has order 3 and rotates its three vertices; only the identity fixes one of those vertices. The normals correspond to the vertices of the pre-surgery dual icosahedron, one per selected-face incidence.

On an A4 torsor choose one exceptional normal as origin and let H=C3 be the stabilizer of its patch. Four patches are left cosets gH, i.e. fibers of the right H action. Write A4=V4⋊H, where V4 is the normal Klein subgroup. Left translations by V4 move freely between the four patches; right translations by H cycle the three normals within every patch. They commute, generate a regular action of V4×C3, and can be represented by three commuting permutations of orders 2,2,3. The right C3 is a uniform **local** face rotation, not generally a globally geometric rotation. If one insists on globally geometric symmetry alone, no abelian subgroup acts transitively: every abelian subgroup of A4 has order at most 4; one commuting with the geometric C3 is contained in that C3.

This is a finite example of the distinction between generation by commuting maps and geometric action, suggested by Gao–Hu–Zou [Strong Borel Asymptotic Dimension and Commuting Function Graphs](https://arxiv.org/html/2612.49509v1), Theorems 1.2–1.3. The finite carrier makes its ordinary and strong Borel asymptotic dimension zero; it is not an application of their infinite free-part theorem to an A4 action. The explicit local/global separation is the transferable content.

## 2. Four cyclic expansions on five vertices

Exactly four of the twelve 5-vertex tournament types have a 3-element automorphism group. They are the four ways to replace a marked vertex in a 3-vertex tournament by a cyclic triple: source, middle, sink of the transitive triple, or any cyclic-triple vertex. Conversely a nontrivial order-3 automorphism of a 5-vertex tournament cycles exactly three vertices, which form a directed triangle and a module because the remaining two vertices are fixed. The quotient has precisely these four marked types. Their three cyclic ports can be identified with the three normals in each selected face, making a 4×3 torsor after assigning the four quotient types to the four faces. An orientation of the directed triples specifies the local cycle. This is an actual 3→5 substitution dictionary, not a canonical bijection of all twelve *unmarked* types to the exceptional normals.

The full 5-type census, bit convention: for pairs (i,j), i<j in lexicographic order, a bit is 1 iff i→j; a type is the minimum mask under 120 permutations. Columns: mask, sorted scores, cyclic triples, Hamilton paths, automorphism order, converse mask.

    0   01234  0  1  1   0
    2   11134  1  3  3  11
    4   11224  2  5  1   9
    5   02224  1  3  3   5
    8   11233  3  9  1   8
    9   02233  2  5  1   4
    10  11233  3  9  1  10
    11  01333  1  3  3   2
    12  12223  4 11  1  12
    40  12223  4 15  3  40
    41  12223  4 13  1  41
    76  22222  5 15  5  76

Reversal has eight fixed classes and two transposed pairs, whereas any nonidentity physical A4 stabilizer element acts fixed-point-freely on the normals. Thus no correspondence intertwines converse with a nontrivial geometric rotation. Nor is a class label based on H constant along a transitive geometric orbit unless the label is trivial. This sharply separates the two uses of 12.

## 3. The archive's literal A5 switching frame gives exactly seven types, not twelve

The earlier [12-site A5 projective switching frame](https://github.com/eliottcassidy2000/math/blob/32d83987990be57eb4816d2ae17ea1a70977bb2a/research/a5_minimal_switching_tournament_frame_petersen_darts.md) identifies the rotational icosahedral vertices with P¹(F11) as A5/C5. Transfer this frame to the twelve singleton-marked centers / exceptional normals, tracking the underlying dual icosahedron (the full A5 need not preserve the chosen four-face partition). The archived skew signs are χ(det(v_i,v_j)). Normalize the switches so every arc from a chosen root is outgoing. At root infinity choose v∞=(1,0), v_x=(x,1), so the remaining eleven vertices carry the Paley11 tournament or its converse, with differences the quadratic residues 1,3,4,5,9. For an arbitrary root the same result follows by projective transport and normalization. A root stabilizer C5 acts on the remaining eleven by ordinary automorphisms after normalization, with one antipode and two 5-orbits, the geometric neighbors and second ring. Both induced 5-cards are regular and therefore have the unique regular type 76. Every actual immediate icosahedral link read thus returns the SAME type.

Allow all 5-subsets of the other eleven vertices. Exact 462-card census for the Paley sign convention gives seven types, with multiplicities
    mask   4  9  10  12  40  41  76
    count 55 55 110  55  55 110  22.
The two converse-paired masks 4 and 9 have equal counts, so changing the Paley orientation does not affect the result. Five missing types are 0,2,5,8,11. Consequently even allowing all 5-card choices at all twelve normalized roots cannot cover the twelve classes.

For a compact reproducible certificate, use the affine group x↦ax+b modulo 11, with a in {1,3,4,5,9}, b arbitrary. It has ten orbits on 5-subsets. In increasing least subset-bitmask order the representative masks and (orbit size, canonical tournament type) are:
    31 (55,12), 47 (55,10), 55 (55,9), 59 (55,4),
    61 (55,10), 79 (55,41), 87 (55,41), 93 (55,40),
    151 (11,76), 233 (11,76).
Each subset mask encodes membership on 0,...,10. To replay enumerate all 2^11 masks of weight five, take each least uncovered one and its 55 affine images, then for its induced tournament minimize the 10-edge mask over all 120 vertex permutations. The orbit totals are 8*55+2*11=462. The two small orbits are the translates of the two multiplicative residue classes. This is a checked finite obstruction to a natural equivariant twelve-class decoder, not a Chan–Pak integer-realization theorem.

## 4. Finite stabilization versus actual objects

Prunescu–Negulescu [Eventual truth and Collection in the cumulative hierarchy](https://arxiv.org/html/2612.49117v1), especially their distinction between sentence realization and containing actual stabilized values, suggests retaining the coding rank. A precise toy model uses the 10-edge bitsets above as subsets of the fixed ordinal 10; interpret a missing high bit as 0 externally. The available boards in V_h for h=1,...,11 are exactly masks below 2^min(10,h-1). Their numbers of distinct isomorphism types are
    1,1,2,4,9,9,11,12,12,12,12.
This follows by the twelve minimum masks in Section 2. All types are represented at V_8, since max canonical mask is 76, but the full labeled board set first appears elementwise at V_11; the complete sets of all boards in each isomorphism class first appear together at V_12; the set of the twelve complete classes appears as an element in V_13. Indeed rank of a subset containing edge 9 is 10; a class containing such a board has rank 11, and the full quotient set rank 12. All these ranks refer to this specified finite encoding and an externally supplied edge index; the counts for low h are not satisfaction assertions in a hierarchy lacking that parameter. This is a concrete encoding-dependent distinction between early type realization, all actual boards, and the collected quotient, not an ordinal reflection or Collection lower bound for the original set-theory paper.

The recurring mechanism is precisely the retained witness register. Twelve physical normals carry a regular A4 torsor, twelve abstract types have heterogeneous automorphisms, and seven are recoverable by the natural projective marked-card observation. The commuting lift and collection ladder tell us what has to be added before treating these three counts as interchangeable.
