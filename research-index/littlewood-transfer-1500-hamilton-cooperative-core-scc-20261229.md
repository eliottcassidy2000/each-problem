# Transfer 1500 — Hamilton cooperative game: exact core criterion

Source: [Opus S24, 2026-04-05](https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030), especially tournament_game_theory_s24.py and its four/five-site census. Here the finite crossover is explained at every order.

Let H(T[S]) count directed Hamilton paths on the induced tournament. Define the transferable-utility game v(∅)=0, v(S)=H(T[S]) otherwise. Then for n≥2 the core is nonempty **if and only if no strongly connected component is a singleton**. Moreover whenever it is nonempty it contains an integral allocation. For n=1 the allocation (1) is the core.

## Proof

Use the Rédei–Berge odd-cycle expansion (the archive's OCF): for nonempty S,
v(S)=1+Σ_P 2^{|P|} 1[supp(P)⊆S],
where P ranges over nonempty unordered packs of pairwise vertex-disjoint simple directed odd cycles of length≥3 in T, counted up to rotation. The same formula with baseline 1[S≠∅] works for all S.

Necessity: if vertex i is a singleton SCC, no directed cycle uses i. Hence v(V−i)=v(V) for n≥2. Every core allocation satisfies x_i≥v({i})=1 and x(V−i)≥v(V), contradicting efficiency.

Sufficiency: the connected components of the undirected hypergraph of directed triangles (include isolated vertices) are precisely the SCCs. Every triangle lies in one SCC. For a vertex outside a triangle component, all arcs between it and any triangle in that component point the same way, since a mixed orientation would yield a directed triangle joining the two. Overlapping triangles propagate this common direction. Consequently arcs between every two distinct components are uniform; the quotient is a tournament with no directed triangle, hence transitive. This proves the claim, including isolated vertices.

Construct an ordinary spanning tree E and assign every tree edge to a pack containing both endpoints. Inside each nontrivial SCC grow a tree from a vertex by repeatedly using a directed triangle that meets the visited set and adds one or two new vertices, attaching each new vertex to an old vertex in the triangle. A triangle is used at most once and supplies at most two edges, paid for by its singleton-pack weight 2. Join the resulting trees across SCCs by selecting a directed triangle in each SCC and linking the first SCC to each other via an ordinary edge between two selected triangle vertices: assign this edge to the pack of those two disjoint triangles, weight 4. These packs are distinct and have not been used inside components. We now have a global tree such that the number of edges assigned to any pack is at most its weight.

Root E at r. Allocate the baseline 1 to r; allocate one unit of each assigned pack's weight to the child endpoint of its assigned tree edge. Allocate each remaining unit of each pack to an arbitrary vertex of that pack. All allocations are nonnegative integers, and sum to v(V).

For a nonempty coalition S every fully contained pack pays its entire weight to S. If r∈S, S additionally receives baseline 1. Otherwise, follow a parent chain from some vertex of S toward r; the first edge exiting S has child in S and parent outside. The unit assigned to that child belongs to a pack not fully contained in S, so S additionally receives at least 1. Thus x(S)≥v(S) for every S, including empty, proving core feasibility.

## Shapley formula and normalization

The normalized surplus game u(S)=Σ_P 2^{|P|}1[supp(P)⊆S] has u(∅)=0 and u(S)=H(T[S])−1 for nonempty S. Every unanimity term is supermodular; their positively weighted sum is supermodular, and allocating each pack's weight among its support produces a core point of u. The Shapley value of v, by random arrival order, is
φ_i(v)=1/n+Σ_{P:i∈supp(P)} 2^{|P|}/|supp(P)|.
The baseline goes to the first arrival, and every pack pays the last arrival in its support. This formula does not assert that φ(v) itself lies in the core. For v the subtraction of the baseline is essential: two distinct singleton coalitions already violate supermodularity, since v({i,j})=1<2.

Three archive links:
- [Unique SCC with three odd cycles and product decomposition](https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030): S24's cooperative finite observations.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): pairs in separate SCCs are exactly the bridge packs.
- [Hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5): keeping actual support rather than an aggregate allows tree-edge assignments.

Peer comparison: [named cycle entropy and squarefree determinant](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). Here the support of a cycle pack is enough for the unanimity payment, but arbitrary unmarked totals are not.

Scope: constructive unconditional cooperative-game theorem using the standard odd-cycle expansion, not a Chan–Pak, Collatz, OCF real-rootedness, or Hamilton extremal theorem.
