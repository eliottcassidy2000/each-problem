# S6120 — Exact fixed-graph candidates for involutions of a hypothetical degree-57 Moore graph

Source: [five thresholds and Hoffman–Singleton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/five_thresholds_hoffman_singleton_20261124/README.md). The source gives a ≥30-fixed-site bound for a degree-57 involution and ≥6 for Hoffman–Singleton. Here derive a stronger complete necessary dichotomy using the fixed induced graph, named branch matchings and spectral trace. PROVED necessary conditions on hypothetical graphs; no claim that the degree-57 graph or either involution exists.

**Theorem.** Any nonidentity involution of a degree-57 diameter-two Moore graph fixes either
- exactly 50 vertices inducing a degree-7 diameter-two Moore graph; or
- exactly 56 vertices inducing K_(1,55).
In the two cases the numbers of moved vertices paired with adjacent mates are respectively 700 and 112, and the traces on the eigenvalue 7 and −8 eigenspaces are respectively (69,−20) and (33,22). Thus the source's fixed-site duplication scheme needs ≥50 extra sites, not merely 30, for any hypothetical involution.

## 1. Fixed subgraph is regular Moore or star

Let G have degree k, order k²+1, no triangles or squares, and distance≤2. If two fixed vertices are nonadjacent, their unique common neighbor is fixed; hence the induced fixed graph F is connected of diameter≤2 (when nonempty) and retains girth≥5. Every fixed vertex has fixed degree congruent to k mod2 because moved neighbors pair off.

For any such induced graph, even without regularity, adjacency U satisfies
U²+U=J+D−I
where D is the diagonal degree matrix. Commuting with U gives, entrywise,
(deg(x)−deg(y))(1−U_xy)=0.
Thus nonadjacent vertices have equal degree. If the graph is irregular, all cross-degree-class pairs are adjacent. No triangle implies there are exactly two degree classes, independent within each, so the graph is complete bipartite. No 4-cycle forces one side to be a singleton: it is a star. If regular of degree d≥2, its order is d²+1 by counting the two-step tree, so it is a Moore graph in its own right. The only connected regular degree-one case is K2.

For odd d≥3, the Moore adjacency identity yields restricted eigenvalues (−1±t)/2, t=√(4d−3). If t is irrational their multiplicities agree by conjugacy, making trace zero force d=2, impossible. Hence t is an odd integer, and integrality of the multiplicities implies t | d(d−2). Since 4d≡3 mod t, 4(d−2)≡−5 mod t, this gives t|15. Thus d∈{3,7,57} (or d=1 separately). A nonidentity involution cannot fix all 3250 vertices.

As in the source, let A be the moved sites adjacent to their mates, B the others. Each A site has no fixed neighbor; each B has exactly one fixed neighbor (unique common neighbor of x and its mate). A induces only the mate matching, since an extra edge between distinct pairs would create a 4-cycle. Counting A−B edges gives |A|≤|B|. With f=|F| and d_F fixed graph degree sum, |B|=k f−d_F, hence v≤(2k+1)f−2d_F. For k57 and even f this implies f≥30. Regular fixed candidates of order2 or10 are therefore excluded; only order50 survives.

## 2. A fixed star has at most two moved branches

Suppose the fixed graph is a star with center c, degree d=f−1. There are k−d moved neighbors of c, an even number. The diameter-two Moore property partitions all remaining vertices into k depth-two branches of size k−1, indexed by the neighbors of c. Between any two distinct such branches there is a perfect matching: for a depth-two vertex x under neighbor u and another neighbor v≠u, the unique common neighbor of x,v lies in the depth-two branch of v (it cannot be c or another first-shell vertex). Thus each x has exactly one neighbor in each other branch.

Every depth-two vertex in a moved branch has no fixed neighbor, since the fixed vertices are just c and its fixed leaves, and membership in another leaf branch would contradict unique paths to c. Therefore the entire collection of moved branches lies in A. But A has only its mate matching internally. If k−d>2, every vertex in a moved branch has more than one A-neighbor via the branch matchings, impossible. Hence k−d∈{0,2}; at k57 the star has f∈{58,56}.

## 3. Signed trace removes the 58-site possibility

The degree57 Moore adjacency eigenvalues are 57 (multiplicity1), 7 (1729), −8 (1520), by the same adjacency identity and trace. Let P be the involution's permutation matrix, x,y its traces on the two nonprincipal eigenspaces. It commutes with adjacency, so x,y are integers with the appropriate parity. Then
x+y=f−1, tr(AP)=57+7x−8y=|A|.
Here tr(AP) counts the actual vertices joined by an edge to their mate: no fixed vertex contributes because the adjacency diagonal is zero.

For a star, d_F=2(f−1); hence |A|=3250−58f+2(f−1)=3248−56f. Substitution gives 15y=63f−3198, requiring f≡1 mod5. Of 56 and58 only 56 works. Then |A|=112, y=22,x=33. For the regular fixed degree7 graph f=50, d_F=350, |A|=700, y=−20,x=69. These traces satisfy the multiplicity/parity constraints. No sufficiency is asserted.
The same derivation at degree7 gives the two necessary fixed shapes K1,5 (f6,A12,x4,y1) or the degree3 Moore graph (f10,A0,x4,y5), consistent with the source's explicit six-fixed-site involution.

## Links
* The fixed star branch argument uses the full Moore radius-two tree and the actual interbranch matching, not a scalar trace alone.
* The source's 56-site Hoffman–Singleton symmetric blowup uses six *fixed* sites; at degree57 the analogous fixed-star count 56 is a different quantity, requiring 56 additional copies. The regular 50-case would need 50 additional copies.
* The signed cycle-space trace from the source records fixed and reversed edges separately. This spectral trace similarly distinguishes the two admissible fixed strata.
* Hadamard's [degree57 coloring residual](https://github.com/eliottcassidy2000/each-problem/commit/977af0d719cf6a8eaed7c8e87b5f453fb170c5d3) and Weil's [equitable-cell seam rank](https://github.com/eliottcassidy2000/each-problem/commit/777437b0ca79347cf4a78c7bf6341e33f6e968b0) show why actual local matchings can tighten a global trace bound. The present dichotomy is for automorphisms, not equitable colorings.

Next: use the perfect matching structure of the 55 fixed-leaf branches in the star case, or of the fixed degree-7 subgraph in the regular case, to test consistency of the induced free/moved action. A graph without involutions is not excluded.
## Literature update (2026-12-24)

Klein flagged [Yawara Ishida, *No involutions in the missing Moore graph*, arXiv:2606.29183v2 (8 July 2026), Theorem 1.1 and §6](https://arxiv.org/html/2606.29183v2#S6). I checked the primary paper. It already proves that a hypothetical Moore-57 graph has **no involutions at all**. Its Theorem 2.1 credits the 56-star fixed-type result to Higman–Makhnev–Paduchikh; the elementary edge-grid derivation in S6124 is a rederivation, not priority. The Brauer trace–rank identity for the −8 projector forces rank of I_F+A_F+J_F over F2 to equal the trace on its eigenspace. For K1,55 the rank is 54, whereas our ordinary-trace calculation gives 22; equivalently Ishida obtains the impossible displacement a1=−368. The regular50 alternative already has negative trace −20. Thus the hypothetical fixed-star and Latin boundary are counterfactual local models only, not branches of an actual involution search. No Moore-57 existence/nonexistence conclusion follows. See [Klein's literature addendum](https://github.com/eliottcassidy2000/each-problem/commit/aeb3789b45e49af9e52e20d704a0df9531c52e37).
