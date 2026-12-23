# Sharper induced-gap kernel and complete gain-six endpoint classification

Chronological sweep 24, [S134 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session134_constructive_spectrum_frontier_20261101/descent/THEORY.md). The archive gives core size≤Δ+2 for positive induced gap Δ, endpoint classification at Δ=2,4, and explicitly leaves Δ=6 open. We improve the all-order bound and close gain six exactly.

## 1. One extra odd-cycle charge at every affected SCC of order at least six

Use the inherited deletion law
K_C=(H(C)−H(C−x))/2=Σ_{odd directed cycles D containing x} H(C−V(D)).
Every term is a positive integer. Moon vertex-pancyclicity gives one at every odd length3,…,m for a strong component C of size m, hence K_C≥floor((m−1)/2).

**Lemma.** If m≥6, then K_C≥floor((m−1)/2)+1. More precisely, if c is the number of triangles through x, K_C≥floor((m−1)/2)+max(1,c−1).

Proof. If c≥2, the c triangles already give the extra c−1. It remains c=1. Write S=out-neighbors of x and O=in-neighbors. The directed cut S→O has exactly one arc s→o, since each such arc produces a triangle through x. Both shores are nonempty because C is strong. Every vertex in S can reach s by a path entirely in S (the unique exit from S is s→o, while x points to S), and every vertex in O is reachable from o within O (the unique entry into O from S is s→o, while O points to x). Thus s belongs to the terminal SCC of the induced S and o to the initial SCC of induced O. Each such shore has a Hamiltonian path with prescribed endpoint s or start o, by its ordered SCC decomposition and the existence of a Hamiltonian cycle in each nontrivial strong SCC.

If both shores have at least two vertices, and |S|+|O|≥5, at least two distinct choices of positive lengths a,b with a+b=4 fit their sizes. Taking a suffix ending s and a prefix starting o of those Hamiltonian paths gives two distinct directed 5-cycles through x, an extra term.

Otherwise by converse symmetry suppose S={s}; O has size≥4. Take the first four vertices o,v₂,v₃,v₄ of a Hamiltonian path starting o. There is already a 5-cycle through x using o,v₂,v₃. If v₂→v₄ then o,v₂,v₄ gives a second; if o→v₃ then o,v₃,v₄ gives a second. If neither and o→v₄, then v₄→v₂ (since the first failed), giving o,v₄,v₂ as a second. If all these possibilities fail, the vertices v₂,v₃,v₄ form a directed triangle: v₂→v₃→v₄→v₂. This triangle survives deleting the unique triangle x,s,o, so that term H(C−{x,s,o})≥3, contributing at least two extra units. In all cases the lower bound is strict by at least one. QED.

## 2. Improved global kernel and endpoint bound

For one-vertex deletion with half-gap K>0, the archived factorization K=a K_C has a an odd positive integer, the product of H of other SCCs. For a=1, the lemma shows m≤2K+1 whenever m≥6, and for m≤5 the only case violating this with K≥2 would have m≥6 anyway. For a≥3, the archived other-core order bound a plus m≤2K/a+2 is at most2K+1, since K≥a gives 2K(1−1/a)−a≥a−2≥1. (At K=1 the archived sharp bound4 remains.)

For arbitrary induced A⊂T with gap Δ≥4, choose an omitted vertex of the nonsingleton SCC core; its single deletion half-gap k≤Δ/2 is positive. If k=1, the core order is at most4≤Δ+1. Otherwise the preceding result bounds it by2k+1≤Δ+1. Removing the singleton SCCs preserves both counts and the actual induced relation, as in S134. Therefore

**For every positive even Δ≥4, the canonical simultaneous induced-pair kernel has order≤Δ+1.**

This is sharp for Δ=4 and6 (core orders5 and7 respectively).

The reduced old tournament is smaller, hence has order at most Δ. Partition its vertex words into classes under independently swapping disjoint consecutive-position pairs (1,2),(3,4),… . At most one word per such class can be a directed Hamiltonian path, since all these internal arcs must have correct direction. Consequently H(U)≤r!/2^floor(r/2) for an r-vertex tournament. The expression is nondecreasing with r, giving the strengthened endpoint bound

**H(A) ≤ Δ! / 2^(Δ/2)** for Δ≥4.

This improves the archived (Δ+1)!/2 by a factor (Δ+1)2^(Δ/2−1). It preserves the finite gain-based obstruction and does not claim a changed asymptotic order of the nested-ray density estimate.

## 3. Complete gain-six classification

**Theorem.** Every actual induced pair with H(T)−H(A)=6 has endpoints exactly one of

(3,9), (5,11), (9,15).

All occur; the largest canonical core order among them is seven. By Section2 it suffices to enumerate cores through order7, not all possible large tournaments. We independently enumerated all **unlabelled tournament classes** through order8 as a control: orders1…8 have counts1,1,2,4,12,56,456,6880, matching the inherited A000568 values. Vertex addition is surjective on types; canonicalization first refines invariant outdegree partitions by color-specific out-neighbor counts, then enumerates every permutation within the resulting ordered groups. Thus equal keys imply actual isomorphism and isomorphic graphs obtain the same key. No SAT heuristic or approximate hashing is needed for completeness.

On each nonsingleton-SCC core compute all induced subset Hamiltonian counts by directed subset-path DP. The counts of gain-six marked subsets over these representatives by order are:

| n | core classes | positive gain-six subsets |
|---:|---:|---:|
|3|1|0|
|4|1|0|
|5|6|12|
|6|36|20|
|7|355|4|
|8 (redundant control)|6021|0|

The only three endpoint pairs above occur. Explicit out-neighbor row masks and induced vertex mask S (0-based bit indices):
- (3,9): rows (8,1,3,22,7), S=11.
- (5,11): rows (2,20,9,3,13), S=15.
- (9,15): rows (4,1,18,7,43,15), S=31.
An order-seven witness is the archived C3 ordinal strong4, with induced count9 and full count15. The included replay independently verifies the complete small core census.

Reproduce: `node s134-gain-six-replay.js`. The proof of the upper cutoff is the new structural lemma, not the empirical lack of order8 cases.

## 4. Consequences and archive transfer

The fixed gain 6 is now as completely classified as2 and4. In particular h≥11 and h+6 cannot be nested induced witnesses, even though both may be globally attainable. The theorem concerns actual induced inclusion, not scalar numerical proximity. The source's authenticated fresh-block migration changes old marked state; the two-apex decoder retains neighborhood codes rather than only count; its marked-word entropy shows why a bounded additive grammar cannot reach every large target. The new extra-cycle charge reinforces that distinction with a local positive geometric certificate. Our previous signed reflection packing and near-core floor similarly keep physical multiplicity rather than identifying equal scalar labels. Global realization of all odd H except7/21 remains open.

## 5. Further sharpening and complete gain eight
For K≥4, if a=1, the extra-cycle lemma gives m≤2K (when m≤5 this is trivial). If a≥3 divides K, either a≥5, giving 2K(1−1/a)−a≥a−2≥3, or a=3 and K≥6, giving the left side≥5. Hence in both cases the outside-core estimate a+2K/a+2 is ≤2K. For an arbitrary induced gap Δ≥8, the selected single deletion either has k≥4 and core size≤2k≤Δ, or k≤3 and core size≤7<Δ. Thus **the canonical pair kernel has order at most Δ for every Δ≥8**, and H(A)≤(Δ−1)!/2^(Δ/2−1). At Δ=8 the complete unlabelled core census through order8 is therefore sufficient. It gives the following exact endpoint pairs:

(1,9), (3,11), (5,13), (9,17), (11,19).

All are attained; the largest core order is6. There are 56 gain-eight subsets at order5, 57 at order6, and zero at orders7,8. Minimal recorded row-mask witnesses are (8,1,3,22,7) S=0; (2,20,9,3,13) S=7; (2,12,17,5,11) S=15; (16,1,3,7,46,15) S=31; (2,20,9,3,45,15) S=31, respectively. The first witness uses the empty induced subset convention; any one vertex also has count1 and witnesses that pair with a nonempty smaller tournament. An independent extension of the replay verifies the list and maximal order. This is an additional exact classification, not a conjecture based on the shape of the gain-six list.
