# Monad-compute S5: cyclic-triangle shadow of Moon-minimal tournaments is a 2-tree; bounded excess has bounded width

Actual source [S5](https://github.com/eliottcassidy2000/math/commit/50d183c6b52607f113f0d1d2ce9317205efc955d) exhausts the strong low-triangle window. The primary [Moon 1966 Theorems 1–2](https://doi.org/10.4153/CMB-1966-038-7) give a strong induced subtournament of order n-1 and c3>=n-2. We give a structural consequence directly from these facts, independent of the finite H census.

For a strong tournament T, define the shadow G(T) to contain exactly the unordered pairs that are in a directed cyclic triangle. A 2-tree is obtained from a triangle by repeatedly adjoining a new vertex adjacent to exactly the two endpoints of an existing edge.

**Theorem.** If c3(T)=n-2 then G(T) is a 2-tree. The actual cyclic triples are exactly its graph triangles, its edge count is 2n-3, and its filled triangle complex is collapsible. For every n>=4, the vertices whose deletion leaves a strong tournament are exactly the vertices occurring in a single cyclic triple. More generally, if c3(T)=n-2+e, the triangle shadow has at most 2n-3+4e edges and has treewidth at most 2+3e. In fact deleting at most 3e explicitly marked vertices leaves a partial 2-tree.

## A unique new triangle has an old support edge

By Moon choose a strong induced chain of lengths 3,...,n. Every vertex added has both an outneighbor A and an inneighbor B in the old strong board. Strong connectivity of the old board forces some arc A->B. Such an arc completes a new triangle with the added vertex v, so each step introduces at least one triangle.

If exactly one new triangle appears, there is exactly one A->B arc a->b; all other crossing arcs point B->A. We claim a->b already belongs to an old cyclic triangle. If |A|>1, some w in A beats a: otherwise no other element of A could reach a within A, and could not leave A except through a itself, contradicting old strong connectivity. Since b->w, the old triangle a->b->w->a exists. If |A|=1, then |B|>=2 as the old strong board has at least three vertices, and b must beat some w in B: otherwise b cannot reach the rest of B except through the sole point a, which only reaches B through b. Then a->b->w->a again forms an old triangle. Thus the old support edge is already in G, and the only new shadow edges are va,vb, joining the endpoints of that edge.

For equality c3=n-2, the chain starts with one triangle and every later step contributes exactly one. The shadow construction is literally a 2-tree and creates one graph triangle per new vertex. Reversing the construction gives elementary simplicial collapses of each new filled triangle along its exposed edges, and the last triangle contracts. All claims on edge and triangle count follow.

## Intrinsic removable vertex criterion

If T-v remains strong, minimality implies c3(T-v)>=n-3; every strong vertex belongs to a triangle, so the loss is exactly one. Conversely, suppose v lies in a single cyclic triangle but T-v is not strong. Order its SCCs; v must beat some a in the first and lose to some b in the last. Their crossing edge a->b produces a cyclic triangle. Any intermediate component vertex w creates another triangle, either v->w->b->v or v->a->w->v, depending on its contact with v. Therefore there are only two components. Uniqueness implies v has only one outneighbor a in the first and only one inneighbor b in the last. If the first component were nontrivial, its strong connectivity supplies another outneighbor of a inside it, making another triangle through v. If the last component were nontrivial, its strong connectivity supplies an inneighbor of b inside it, likewise. Thus both components are singleton and n=3, excluded. The criterion follows.

## Bounded excess width

Keep the same strong induced chain. If its step adds k_i triangles, let e_i=k_i-1>=0. Their sum is e. A good step e_i=0 adds only the two shadow edges to endpoints of an existing edge. A bad step k_i>=2 adds at most 3k_i new edges, of which at most k_i join two older vertices. Relative to two edges per step this is an excess no greater than 3k_i-2=3e_i+1<=4e_i. Hence the edge count bound.

Mark all bad-step vertices (at most e). For every old-old edge first introduced at a bad step, mark one of its endpoints as well; this costs at most sum_bad k_i<=2e. Delete the at most 3e marked vertices. All old-old edges introduced by bad steps have disappeared. Every remaining new vertex was a good step and has at most two earlier neighbors, which are adjacent if both remain, because their supporting edge existed earlier. Thus the reverse insertion order is a perfect elimination order with clique sizes at most three: the surviving graph is chordal of width at most 2. Adding the marked vertices to every bag gives a tree decomposition of width at most 2+3e for the original shadow. This is a finite structural certificate for near-minimal cyclic triangle counts, not a bound on the entire underlying complete tournament graph.

## Exact small replay

Full labelled enumerations through n=6 found 2,24,240,2880 strong minimum-triangle boards at orders 3,4,5,6 respectively. Each one had exactly 2n-3 shadow edges and passed iterative simplicial degree-two deletion to a triangle. The proof is not empirical.

Archive lenses: [S4 low-H SCC census](https://github.com/eliottcassidy2000/each-problem/commit/bad10f5e947dc848edd91daa7c424e42f395bd0c), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [rooted carousel deletion kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0), and the [weighted Banach ternary construction](https://github.com/eliottcassidy2000/each-problem/commit/c7b3831a110b58b32fe7830b4db7be01f2cb51de). The 2-tree is forced by a strong-extension condition and sharp triangle count; it is not an arbitrary numerical resemblance between trees, tournaments and polygonal carriers.
