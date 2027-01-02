# S81 exact unresolved bridge: mixed trees and the Petersen graph

The actual S81 session close (math commit 1c6cd7737fa1bdb611c720e3950099d686f591ef, HYP-1122..1141 marked opus-S81; IDs 1122..1130 collide with a separate earlier kind-pasteur session) asks whether T(4)=10=V(Petersen) has a structural bijection. Yes, after specifying a natural adjacency on the two tree types.

The ten planar binary/ternary rooted trees with four ordered leaves split into five fully binary trees and five trees with one ternary node. The five binary parenthesizations form the vertices of the associahedron pentagon, edges corresponding to one association move. Contracting the reassociated internal edge of either endpoint produces the same partially parenthesized tree (one ternary node); this bijects the five mixed trees to the five pentagon edges. For example the five partially parenthesizations are precisely the common contractions of the five standard binary rotation pairs; each ternary node admits exactly two binary refinements.

Label the pentagon vertices v_i, edges e_i={v_i,v_(i+1)}, i mod5. On the ten trees define adjacency:
- fully binary vertices adjacent when one associativity move relates them (outer pentagon);
- mixed trees adjacent when their pentagon edges are disjoint (inner pentagram);
- a binary vertex joined to the unique opposite pentagon edge e_(i+2) (the reflection-fixed opposite edge, not an incident contraction).

The D5-equivariant identification with Kneser KG(5,2) is
    v_i → {i−1,i+1},
    e_i → {i,i+1}.
Images of binary vertices are the five diagonals, mixed edges the five sides, all ten 2-subsets. Two binary images are disjoint exactly for adjacent pentagon vertices. Two mixed images are disjoint exactly for disjoint pentagon sides. A diagonal {i−1,i+1} is disjoint from precisely one side, {i+2,i+3}. Therefore adjacency is exactly disjointness, proving the graph is Petersen. The opposite-edge matching is the unique D5-equivariant perfect matching between vertices and edges: the stabilizer of any vertex is a reflection fixing only its opposite edge. This is a literal structure-preserving answer, not a claim that the ordinary binary rotation graph itself is Petersen or that the usual contraction-incidence graph equals it.

The same archive's Stern position hypothesis HYP-1138 can be corrected at all orders. Stern's s(0)=0,s(1)=1 with s(2n)=s(n), s(2n+1)=s(n)+s(n+1) satisfies, for every fixed m≥2,
    {n≥1:s(n)=m} = disjoint union of phi(m) rays n_j·2^a, a≥0,
where n_j are odd. For the proof, pairs (s(k),s(k+1)), k≥1, enumerate all ordered coprime positive pairs exactly once: the binary children send (x,y) to (x,x+y) and (x+y,y), invert by subtracting the smaller from the larger until (1,1). Each primitive ordered summand pair x+y=m corresponds to exactly one k, hence odd founder n_j=2k+1. There are phi(m) such pairs; even scaling preserves the value, and every index has a unique odd part. Therefore # {n≤X:s(n)=m}=phi(m) log_2 X+O_m(1). In particular s(n)=2 exactly on 3·2^a (all a≥0), not just a finite Coxeter ladder. The two founders for s(n)=3 are 5 and 7. This separates the actual binary tree dynamics from naming a few initial values.

These exact transfers close the two named source questions about the mixed-tree Petersen carrier and Stern positions. They do not imply Chan–Pak, Moore degree57, or a forbidden Hamilton count.
