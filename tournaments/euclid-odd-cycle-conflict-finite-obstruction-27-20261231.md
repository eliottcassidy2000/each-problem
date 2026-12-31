# A 27-vertex forbidden induced basis bound for claw-free perfect odd-cycle conflict graphs

This answers the concrete question following [Weil's S5 theorem](https://github.com/eliottcassidy2000/each-problem/commit/74b53385aabe42fc4e2986490388197d25c4dea6) and complements the [literal overlap-degree rigidity](https://github.com/eliottcassidy2000/each-problem/commit/2cc07dad6e6b96c9956019c37659825f920cf0b5).

**Theorem.** A tournament T whose full directed odd-cycle conflict graph is not both claw-free and perfect has an induced subtournament on at most 27 vertices with the same failure. Consequently the class has a finite induced-forbidden basis, all members of order at most 27. This is a size bound, not a census of the basis.

## Audit of the triangle criterion

I checked the actual proof of Weil's theorem. Each directed odd cycle contains a directed triangle, and disjoint cycles yield disjoint triangles. Within one strong component, triangle-disjointness bipartiteness is therefore equivalent to full odd-cycle-disjointness bipartiteness; a fixed triangle choice is a graph homomorphism, and triangles themselves induce the smaller graph. If bipartite, full conflict graph is co-bipartite and perfect by König's matching/cover theorem, and three pairwise disjoint cycles cannot lie there. If it is not bipartite and there is no disjoint triple, the shortest odd cycle of disjoint triangles has length at least five and is induced. Its complement is imperfect (clique number k and chromatic number k+1 for length 2k+1). Three disjoint triangles within one SCC yield a claw using an odd directed cycle spanning all but at most one vertex, by the elementary cycle extension construction. The SCC guard is essential. These arguments validate the conjunction, not a perfection-only characterization.

We now bound the witness for either mode.

## 1. Exterior-power rank bounds a shortest odd cycle of disjoint triples

Let A_0,...,A_(m−1) be distinct triples, with m≥5 odd, whose disjointness graph is an induced m-cycle. Assign to each ground site x a vector v_x on the rational moment curve (1,t_x,...,t_x^5) in Q^6, with distinct rational t_x. Every six distinct sites give a nonzero Vandermonde determinant. Form w_i = exterior product of the three v_x for x in A_i, in any fixed order. These vectors belong to the 20-dimensional space Λ³ Q^6.

The bilinear pairing w_i∧w_j in Λ⁶ Q^6 is a skew form. Its matrix M has nonzero entries exactly at the consecutive pairs of the cycle (because repeated sites vanish, disjoint triples give a nonzero determinant). Its rank is at most 20, by factorization through the exterior coordinate space. On the other hand any vector z in its kernel satisfies, at each i,
     
    M_(i,i−1) z_(i−1) + M_(i,i+1) z_(i+1) = 0.
     
Both coefficients are nonzero. Step by two visits all positions when m is odd. Thus z is determined by one coordinate and nullity is at most one. The lower rank bound m−1 gives m≤21.

This is a general algebraic disjointness-cycle bound: for k-sets on a ground set, use Λ^k Q^(2k) with Vandermonde vectors, giving odd induced cycle length ≤ binom(2k,k)+1 (for even cycles, nullity ≤2). No unproved structural assertion about tournament cycle intersections is used.

Now choose adjacent A_0,A_1, which are disjoint. All A_i with 3≤i≤m−2 intersect BOTH of these three-sets, so each adds at most one new site to their initial six-site union. A_2 and A_(m−1) add at most two each. Total union size is at most 6+(m−4)+4=m+6≤27. The intersection graph of these triangles is the complement of C_m and connected for m≥5. Since intersecting strongly connected subtournaments have strongly connected union, the union is itself connected strongly in the original tournament. Their disjointness odd cycle survives unchanged. Its corresponding odd antihole remains in the conflict graph of the induced union, giving a nonperfect witness.

## 2. Three disjoint directed triangles under one SCC

Suppose the local disjointness graph has a triangle: three pairwise disjoint cyclic triples in one SCC C. If there is any directed shortest path of length at least eight in C, its first nine vertices make a strong induced tournament: consecutive arcs point forward and all nonconsecutive arcs backward (else shorten the path). The consecutive path and the last-to-first arc form a directed nine-cycle. The consecutive blocks (p0,p1,p2), (p3,p4,p5), (p6,p7,p8) are three disjoint directed triangles. The nine-cycle is a center meeting them all, an induced claw on nine sites.

Otherwise every ordered pair in C has directed distance at most seven. Choose one vertex from each disjoint triangle and concatenate shortest paths between these three representatives cyclically. Retain the nine triangle vertices and every path vertex. At most 3·6 additional vertices occur, so the total is at most 27. The union is strong: the three representatives lie on a common directed closed walk, every retained path vertex lies on that walk, and the triangle vertices are mutually reachable from their respective representatives. The three disjoint triangles still give a claw (choose the odd Hamilton or near-Hamilton cycle on this induced strong tournament). Thus also this mode localizes to ≤27 sites.

## 3. Finite basis and scope

Every failure of the audited triangle criterion is either a triangle in a local disjointness graph or a shortest induced odd cycle of length≥5 there; Sections 1–2 cover both. The conflict graph on an induced subtournament is the induced subgraph on its surviving named odd-cycle occurrences. Claw-freeness and perfectness are hereditary, so minimal forbidden tournaments exist and each has order ≤27. No necessity of all orders up to 27 is asserted; the actual smallest bound may be much lower. This result does not imply unrestricted Hamilton counting, perfectness alone, or wall-realizable tournament classification.

Three independent archive mechanisms: [exterior-power lift rank](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [literal contact constraints](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). In contrast to a bare moment rank, the exterior pairing forces actual disjointness by its zero pattern. This is a scoped finite basis proof, not a completed census or a priority claim.
