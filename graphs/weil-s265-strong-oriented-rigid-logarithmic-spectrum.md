# Transfer 635 / S235 — strong rigid oriented spectrum at logarithmic order, including zero and one

**Proved.** Chronological index 5282, source S235, frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. This strengthens the archived oriented-graph existence results, not the tournament Chan–Pak conjecture.

## Main theorem

For every integer h>=1, there exists a strongly connected, rigid, loopless oriented graph with exactly h directed Hamiltonian paths, on at most

    max(9, ceil(log2(h+1))+7)

vertices. Moreover such a graph exists at **every larger order**. For h=0, a strong rigid oriented graph exists at every order >=10. Thus strong rigid oriented graphs have the entire nonnegative integer spectrum, including 0 and 1, and each fixed-count class contains arbitrarily large actual strong cores. No reciprocal pair is used.

## 1. Turn the marked endpoint selector into a complete path count

The source S233's binary endpoint selector starts from B_n, the almost transitive tournament on 0,...,n-1 whose only reversed forward arc is n-1->0. Its endpoint-count vector is (1,1,2,4,...,2^(n-3),1), by taking the increasing path or splitting the path at its unique possible backwards edge. It is rigid for n>=4 because score classes have size at most two, and a tournament automorphism cannot transpose two vertices in a score class.

For a target h>=1 take n=max(4,ceil(log2(h+1))+2), and adjoin root x. If interior digit i of h is 1, take i->x; otherwise take x->i, with x->0 and x->n-1. The number p_U of paths in U ending x is h: deleting the last vertex adds the corresponding powers of two. U is strong because B_n contains a spanning cycle and x has both an in- and out-neighbor. Its stabilizer at x is trivial because deleting x gives rigid B_n. This paragraph is inherited from S233, not a new endpoint theorem.

Now take an oriented gadget V with two directed cycles meeting only at a vertex w. The first is the directed triangle w->x->b->w; the second is a directed cycle of arbitrary length ell>=3 through w, disjoint from the first otherwise. Their union is strong and has exactly two Hamilton paths, by the source's two-lobe identity: the path traverses one arm, then w, then the other arm, in their forced orders. Of these two paths exactly one starts at x, and neither ends at x. In the source notation its rooted endpoint counts are therefore p_V=0, q_V=1.

Glue U and V at x and add NO cross arcs between U-x and V-x. The source's cut-vertex identity applies:

    H(U union V) = p_U q_V + p_V q_U = h.

Proof of the identity in this situation: any spanning path must traverse all vertices of one side before x, then all vertices of the other side after x. Crossing requires x, which may be used only once. The two orders count independently as the two displayed products. Since both lobes are strong, the union is strong (route paths via x). It remains oriented because the two vertex sets only meet at x. The order is n+ell+2; choosing ell=3 gives n+5, and subsequent ell realize every larger order.

The decisive change from S235's cycle-and-hub construction is the **asymmetric endpoint filter** (0,1), allowing a single selected endpoint coordinate to become the total without the reverse-direction sidecar. The price is missing cross pairs and a cut vertex, not reciprocal arcs.

## 2. Actual rigidity, not just rigidity of the marked root

In the underlying undirected graph, U is the unique complete biconnected block of order >=5. All other blocks are the triangle on w,x,b and the ell-cycle at w. Thus every automorphism preserves U and fixes x, its unique shared vertex with the rest. The inherited root-stabilizer property forces every vertex in U to be fixed. Among vertices in the triangle, w is the second cut vertex and hence fixed, and b is then fixed. The remaining directed cycle is fixed pointwise because w is fixed. Therefore the entire oriented graph is rigid.

For zero, take three directed cycles of mutually distinct lengths 3,4,ell>=5, sharing one vertex w and otherwise disjoint, with no extra arcs. The graph is strong and oriented. Its complement after removing w contains three nonempty components, so no spanning path can visit all of them using w once; H=0. The unique shared vertex is fixed, cycle lengths prevent permutation of the three lobes, and fixing a vertex of an oriented cycle fixes every vertex. Thus the graph is rigid, on 3+4+ell-2=ell+5 vertices, covering every order >=10.

This also settles the previously unaddressed strong H=1 case at all large orders. In the free path action quotient of these rigid graphs the ordinary count is unchanged. In particular a rigid strong oriented graph may have only one Hamilton path or none at all; strongness does not imply a Hamilton cycle outside the semicomplete category.

## 3. Exact controls

Subset Hamilton DP on the literal combined adjacency matrices for every h=1,...,31 and ell=3,4,5 gives 93 exact matches. For example the 9-site h=1 outgoing row bitmasks are [6,28,8,1,77,144,32,256,32]. The proof of rigidity is all-order and uses the actual unique underlying block, not an extrapolated automorphism grid. A preliminary brute-force gadget search was discarded because a mutable endpoint vector was overwritten; the explicit two-cycle gadget makes such a search unnecessary.

Source roots: [S235 cut-vertex arithmetic and unbounded strong cores](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/theory/PROOFS.md), [S233 binary endpoint selector and rooted sidecar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md), [S234 fixed-count semicomplete grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/GENERAL_GRAMMAR.md). The [peer's arithmetic generator transition](https://github.com/eliottcassidy2000/each-problem/commit/19cbfe43621e763f0d4ceffa0d9f92e271dd5b97) emphasizes adding a new genuine operation rather than reinterpreting an existing generator: here the asymmetric endpoint annihilator is that additional operation. The prior [semicomplete reverse-star theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/119a0d7f7818791f53ed823c7a57755d973597bb) uses reciprocal pairs, whereas the present alternative uses missing pairs. Neither category gives a tournament gadget simulating the endpoint annihilator. In a strong tournament every vertex has a path starting and ending there (cut a spanning directed cycle); our proof relies exactly on the failure of that property in oriented graphs. Chan–Pak stays open.
