# S240: sharp all-order strong order-77 Hamilton floor

Status: PROVED for every strong tournament admitting an actual automorphism of order 77. This closes the explicit all-order gap in [THM-5102](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5102-minimum-order-seventy-seven-symmetry-and-exact-mixed-path-cost.md), using [S238's weighted mixed-triangle tax](https://github.com/eliottcassidy2000/each-problem/commit/95ac357c9750cb42df4e9167b26ebcfabf65eb38) and a physical return-path insertion argument. The source's finite core census is an inherited independently audited dependency. We do not claim a result from divisibility of an abstract automorphism-group order by 77 without the indicated element.

**Theorem.** If T is strong and admits an automorphism of order 77, then

   H(T) >= 3,049,061,631 = 77 * 39,598,203.

Equality occurs precisely at order 19, for the minimizing C3[A,B,1] inflations of THM-5102: A a minimizing seven-carousel and B an eleven-circulant simultaneously minimizing H and F2. For the specified permutation profile (7)(11)(1), the inherited 120 labelled minimizers are therefore the all-order equality family at that profile. No statement about the full automorphism group or number of isomorphism classes is asserted.

## 1. Two simple physical extension principles

A module is a nonempty vertex set seen uniformly by every outside vertex. It need not be a singleton.

**Return-path inflation lemma.** Suppose a strong tournament contains disjoint strong modules A,B, with all cross-arcs A→B. Then
  H(T) >= H(C3[A,B,1]).
If equality holds, T must consist of A,B and one singleton c, with A→B→c→A.

Proof: choose a shortest directed path from a vertex of B to a vertex of A, with interior vertices c1,...,ck outside both (k>=1 since A→B). Such a path exists by strongness; endpoint minimality excludes interior vertices from A and B. Modularity implies every vertex of B beats c1 and ck beats every vertex of A. Consider U induced by A,B and these k named singleton vertices. Replace the singleton in each Hamilton path of C3[A,B,1] by the entire ordered chain c1,...,ck. All other adjacencies remain legal, because only B can precede the singleton and only A can follow it. This is an injection into Hamilton paths of U, with the contiguous chain as exact image marker. If k>=2 there is an additional Hamilton path: c2,...,ck, any Hamilton path of A, any Hamilton path of B,c1. It follows the same macro directed cycle cut between c1 and c2, so the singleton chain is not contiguous in its original order. Thus strict inequality for k>=2. U is strong, as its macro directed cycle and its internally strong A,B give paths between every pair of vertices. Adding vertices cannot decrease H (ordinary Hamilton insertion).

For strictness if U is proper we use the following elementary lemma. If V is a proper induced strong subgraph of a strong tournament T, then H(T)>H(V). If an outside vertex z has both an in- and an out-neighbor in V, take a directed Hamilton cycle of V and cut a cycle edge u→v with u→z→v; such an edge exists because both neighbor types occur. The resulting Hamilton word starts at v and ends at u. Inserting z at either end is legal, giving two distinct extensions of this word. Every other Hamilton path also has at least one valid insertion position; deleting z identifies its source word. Thus H(V+z)>H(V). If there is no mixed outside vertex, all outside vertices either dominate V or are dominated by V. Strongness forces both parts nonempty and a return edge from the dominated part to the dominating part (otherwise the three blocks are ordinal). With these two vertices V forms a directed-triangle inflation giving at least 3H(V) paths. In either case further insertions preserve strictness. This also applies if V is a singleton, using the second case directly. The directed Hamilton cycle fact for strongly connected tournaments is standard and explicitly proved in S234's inherited [DG4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/PROOFS.md). This completes the return-path inflation equality statement.

## 2. All orbit profiles reduce to the sharp floor

Only orbit sizes 1,7,11,77 can occur under an element of order 77. The orbit-size lcm is 77. Use the inherited OCF internal product lower bound ([THM-5094](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session238_planar_chanpak_20261110/cyclic_cost/PROOF.md)).

- If a 77-orbit occurs, restrict to its elevenfold subgroup (the seventh power of the specified automorphism). On that orbit there are seven cyclic eleven-orbits, each with H>=92411. Hence H(T)>=92411^7, strictly above the claimed floor.
- Otherwise there is at least one 7-orbit and at least one 11-orbit. If at least three 7-orbits occur, then H(T)>=175^3*92411=495,265,203,125. If at least two 11-orbits occur, then H(T)>=175*92411^2=1,494,463,761,175. Both are strict.
- The only possible moving profiles for equality are (7,11) or (7,7,11), with any fixed points. In the second profile, if the two seven-orbits have nonuniform cross arcs, S238's weighted one-mixed-triangle OCF bound gives at least 70805 for their induced union. The internal OCF product with the eleven-orbit gives H(T)>=70805*92411=6,543,160,855, strict. This step is why the previously quantified mixed tax is needed: the bare orbit-product floor 175²*92411=2,830,086,875 is below the desired answer.
- In every remaining case cross arcs between any distinct orbits are uniform. Coprime sizes force this for cross 7/11 and any fixed site; the only same-size moving pair was either absent or just handled. Therefore each orbit is a module. Choose a seven-orbit A and an eleven-orbit B and apply the return-path inflation lemma (swap names if the cross direction is reversed). It gives H(T)>=H(C3[A,B,1]), strict unless n=19 and the quotient is a triangle.

Finally the exact formula in THM-5102 is
 H(C3[A,B,1]) = 3ab+xb+ay+xy,
where a=H(A), b=H(B), x,y are ordered nonempty two-cover counts F2. In the inherited complete census, a>=175,x=1638, b>=92411,y>=1571526 with simultaneous equality available. Substitution gives 3,049,061,631, attained by the specified source witness. Strictness of all other cases and positivity of the kernel classify equality as claimed.

## 3. Scope, arithmetic replay and archive anchors

Arithmetic upper-profile controls, in order: 3,049,061,631; 495,265,203,125; 1,494,463,761,175; 6,543,160,855; 57,552,698,189,747,572,769,884,205,806,101,971. Every except the first strictly exceeds the first, and the first divides by 77 to 39,598,203. The source's 19-vertex direct DP already certifies attainment; we did not reinterpret that finite test as an all-order proof. The infinite proof instead uses the subgroup decomposition, weighted mixed triangle bound, and explicit return-path injection plus strictness of induced strong extension.

Three archive lenses: [literal path overlaps](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b), [component seams](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059), [named endpoint spans](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Hardy's [Paley apex complement budget](https://github.com/eliottcassidy2000/each-problem/commit/21c2d73c5e289a1254c19d6d5fa56da8f6d59aaf) similarly keeps the whole complement count and not just triangles. The proof provides a reusable all-order joint-symmetry minimization template whenever additional moving-orbit profiles can be charged above the candidate floor. This closes the specified order-77 minimum, not the Chan–Pak conjecture.
