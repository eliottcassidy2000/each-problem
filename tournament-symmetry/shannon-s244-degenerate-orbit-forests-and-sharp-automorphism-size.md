# S244: automorphism groups of hereditary outdegree-one and outdegree-two tournaments

**Proved all orders.** Source [S244 six-core grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session244_even_gap_anchoring_20261110/logic/ROUND3.md) proves that free-reroot sole-exit births, sink births and ordinal joins generate precisely the hereditary outdegree-1-degenerate tournaments. Here D_d means every nonempty induced subtournament contains a vertex of outdegree <=d. We classify automorphism symmetry for D_1 and D_2. Nothing here asserts the scalar spectrum of either class is complete.

## 1. Small orbit law

Let G=Aut(T). Since an involution would transpose an arc, G has odd order. Every G-orbit O is vertex-transitive as an induced tournament, hence internally regular of outdegree (|O|-1)/2. For T in D_d this forces |O|<=2d+1. In particular all orbit sizes for D_1 are 1 or 3, and for D_2 are 1,3,5.

For any two distinct orbits, the cross adjacency matrix has constant row and constant column sums, by transitivity on each. If the orbit sizes are coprime, the action on ordered cross pairs is transitive: the size of any cross-pair orbit is divisible by both sizes because each projection is onto and has equal-size fibers. Thus all cross arcs agree. If two equal-size orbits have nonuniform cross arcs, every vertex of either sends at least one arc to the other orbit. More generally the graph of nonuniform contacts on same-size r orbits is (d-(r-1)/2)-degenerate in the ordinary undirected sense: otherwise choose a subgraph of contact minimum degree greater than that, and its union is an induced tournament with minimum outdegree >d. The internal regular degree and one extra outgoing arc per incident contact give the contradiction.

## 2. D1: exactly independent triangle modules

The nonuniform contact graph on 3-orbits is empty for d=1. Distinct 3-orbits therefore see each other uniformly, and so do 3-orbits and fixed vertices. Each 3-orbit is a literal directed-triangle module. Its internal rotation extends independently to an automorphism of T. Since every automorphism preserves each of its own orbits, restriction to their internal automorphism groups gives

    Aut(T) ~= C_3^a,

where a is the number of 3-orbits. In fact these are exactly the directed-triangle modules: any such module has an independent rotation, so it belongs to an orbit of size >=3, and the size fence means exactly 3. Hence the modules are pairwise disjoint.

It follows that the largest group order in D1 on n vertices is exactly 3^floor(n/3). Attainment: an ordinal sum of floor(n/3) triangles and enough singletons. For strong D1 at n>=4, at least two vertices must be fixed. Indeed every moving module in a strong graph with another block has an outgoing external arc, so its internal outdegree1 becomes >=2. If there are no fixed vertices this contradicts the degree-one condition. If there is just one fixed vertex, strongness forces that vertex to beat an entire triangle and have outdegree >=3, also a contradiction. Thus the exact strong maximum is 3^floor((n-2)/3), attained by wrapping an ordinal sum of triangles and singleton fillers in A->b->c->A. The wrapper preserves D1: for any induced subset containing both apices, b has at most one out-neighbor; with only b it is a sink, and with only c the old block supplies a low-degree vertex (or the subset is singleton). Small cases n=1 and3 have maxima 1 and3; no strong order2.

## 3. D2: coupled-triangle forest and independent 5-orbits

The 5-orbits cannot have any nonuniform mutual contacts because their internal degree is 2. They also see 3-orbits and fixed vertices uniformly by coprimality. Every moving 5-orbit is therefore a module. Its automorphism group is C5: the internal group has order an odd divisor of 120, divisible by 5, so 5 or15. An order-three automorphism on a regular five-tournament would rotate a triangle and fix two sites. Neither fixed site can beat all three triangle sites (outdegree2), so the triangle beats both fixed sites and has outdegree at least3 at each of its vertices, impossible. Hence order5.

Form the graph F on the three-orbits, with an edge precisely for a nonuniform cross contact. Section1 forces F to be 1-degenerate, i.e. a forest. For an edge of F, the action restricted to these two directed triangles is a subgroup of C3 x C3 surjecting on both factors. The full product would force uniform cross arcs; thus the subgroup is a diagonal graph of an isomorphism (the slope is +1 or -1 in arbitrary cyclic labellings). Along a connected component every rotation of one block therefore determines the rotations of the others. Conversely an existing group element rotating that block, restricted to its component and fixed elsewhere, remains an automorphism: all cross arcs to other components, 5-orbits and fixed vertices are uniform. Independent restrictions are possible for each component and each 5-orbit. Consequently

    Aut(T) ~= C_3^c x C_5^b,

where c=#components of the actual contact forest F (including isolated 3-orbits), b=#5-orbits. This is the full group, not just a subgroup or an order divisibility statement.

**Every finite forest occurs** as F. Take one directed triangle for each forest vertex. Choose a chronological leaf-stripping order. For a forest edge between an earlier (leaf at deletion) and a later block, orient three matching cross arcs from the earlier to the later (all six remaining arcs back), using fixed cyclic labels. For every nonedge orient all cross arcs later->earlier. At each leaf deletion its vertices have at most two outgoing arcs in the remaining board: one internal and at most one along the surviving forest edge. Peel the whole leaf block and repeat. This proves D2 by an actual elimination order. Independent simultaneous rotations on each component are automorphisms. The actual orbit fence is <=5, so no two of the specified 3-blocks can merge into one orbit (size>=6). Thus the constructed contact graph is exactly F. Add 5-modules by ordinal joins if desired. A two-apex cyclic wrapper yields strong examples with the same forest and 5-modules; the two new sites remain fixed since an orbit extending a 3-block to 5 would have an order-three action on a regular five-tournament (impossible), and extending a 5-block would exceed the size fence.

## 4. Sharp group-order maxima in D2

For arbitrary T in D2, |G|<=3^a 5^b with 3a+5b<=n, since c<=a. Equality is attained by ordinal sums of independent triangle and regular-five modules. The maximum over that elementary inequality is

    M(3u)=3^u, M(3u+1)=3^u,
    M(3u+2)=5*3^(u-1) for u>=1, M(2)=1.

Reason: three 5-blocks can be replaced by five triangles at strictly higher product; comparison for b=0,1,2 gives the formula.

For strong D2 beyond n=5, if there are no fixed vertices and every 3-contact singleton, all orbit blocks are modules. There must be at least two blocks (since n>5), and every one has an outgoing external block by strongness. Each such block has >=3 vertices, so every outdegree >=4, violating D2. Thus a strong D2 tournament with no fixed vertices loses at least one factor3 from the unconstrained orbit-product bound. If at least one fixed vertex, the order bound is M(n-1).

These two upper bounds give the following exact strong maxima (n>=7):
- n=3u (u>=3): 5*3^(u-2).
- n=3u+1: 3^u.
- n=3u+2: 3^u.

Attainment for the first two: use one triangle B, a singleton x, and an ordinal bank A of all remaining triangle/five modules; orient A->B->x->A. Vertices of B have outdegree2, so peel B; then the remaining board is x->A, which is D2. Strongness follows from the quotient triangle. At n=3u choose one five-module in A and u-3 other triples; at n=3u+1 choose u-1 other triples in A. Independent block rotations realize the bound. Last residue: wrap u triangles with two singleton apices as in D1. The small n=3,4,5,6 strong maxima are 3,1,5,3 respectively; n6 attains C3 using two triangles with a matching cross contact. The upper bound at n6 needs one additional observation: if there is a fixed vertex, a moving 5-orbit cannot coexist strongly with just that singleton (the cross is uniform). Otherwise the orbit product is at most3. If no fixed vertex, the coupled-factor upper bound gives3. n=1 has maximum1.

These exact maxima describe a bounded-degeneracy graph class; they are not estimates for all tournaments or for iterated automorphism groups of arbitrary finite groups.

## Exact controls and historic lenses

Enumerated all 33,867 labelled tournament boards of orders1..6, enumerated their score-preserving automorphisms, extracted actual orbits, and checked the group-order and forest criterion. All pass. Of these 27,795 are D1, matching the archived sizes; all 33,867 are D2 by min-degree size. This is a finite control, not the proof. In particular D1 maxima by n are (1,1,3,3,3,9), and strong ones where nonempty (1,3,1,3,3) at n=1,3,4,5,6.

Three prior lenses:
- [March S90ab polygon/simplex/dihedral work](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293) distinguishes polygon rotations from simplex orientation. Here the triangle and pentagon are literal moving orbit blocks and reflections cannot be tournament automorphisms.
- [July S27 scale-independent CRT correction](https://github.com/eliottcassidy2000/math/commit/2dce9d454c14d8191f92d600569147bbe01fbfd4): checking individual blocks misses a jointly constrained bank. Here the contact forest captures the actual simultaneous rotation, not independent local automorphisms by assumption.
- [July S163 additive/multiplicative log-derivative bridge](https://github.com/eliottcassidy2000/math/commit/ea5a24e767c7761b4a194dfbb83bd7b2eebec94c): methodological analogy, sum/component data vs product/group order. Our group product is justified by explicit independent restrictions.
- [Peer S244 minimal core one-component test](https://github.com/eliottcassidy2000/each-problem/commit/baced9d9ace31afb07561f1ed10b29a013f670c0) also turns a graph obstruction into a named component question. Our restriction is at the level of automorphism orbits rather than the degree-k peeling SCC.

Next: at degeneracy three, the orbit of seven sites can have a nonabelian group of order21. Classify the 3-contact 2-degenerate graphs and the new five-contact forest with mixed stabilizers, and compare graph-grammar Hamilton spectra by symmetry type.
