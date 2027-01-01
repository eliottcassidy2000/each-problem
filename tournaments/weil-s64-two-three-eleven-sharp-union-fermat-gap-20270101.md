# S64 — the true 2–3–11 product inequality and exact first-gap classification

Actual [S64 source receipt](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) compares I(2)I(3) to I(6) using a quadratic truncation. The stronger comparison naturally produces 11, and holds in all degrees. It addresses the older {2,3,11} motif without making a numerical identification.

Let I_G(t) be the independence polynomial of a finite graph G, and for a tournament take G to be the conflict graph of named simple odd directed cycles, so I_G(2)=H. Let x,y>0. In the product I_G(x)I_G(y), label a vertex in a pair of independent sets by membership in the first set, second set, or both. For each fixed union U which is itself independent, all three choices are free and their weights sum to (x+y+xy)^|U|. Therefore
I_G(x) I_G(y) >= I_G(x+y+xy),
with equality iff G is edgeless. The gap is at least 2xy |E(G)|, since each incompatible unordered pair gives two independent-set pairs consisting of a singleton each.

There is also an exact correction, not just a lower bound. For a possible union U, every edge must connect exclusive first-membership to exclusive second-membership; a vertex with both memberships must be isolated in G[U]. Hence G[U] must be bipartite. If it has h isolated vertices and nontrivial connected components with bipartition sizes (a_j,b_j), its contribution to the product is
(x+y+xy)^h ∏_j (x^{a_j}y^{b_j}+x^{b_j}y^{a_j}).
Sum over ALL induced bipartite subsets U. The isolated-only part is exactly I_G(x+y+xy); the other summands are the explicit positive defect. More generally for k positive fugacities t_i, union membership is a nonempty subset of [k] at every vertex, and adjacent vertices must have disjoint membership subsets. Independent unions give I_G(∏(1+t_i)−1); equality holds for k≥2 iff G is edgeless. This preserves the actual shared-cycle obstruction instead of treating the probes as independent.

At x=2,y=3:
H I_G(3) − I_G(11) >= 12 |E(G)|.
If positive its minimum is 12, attained for G=K2 (exactly one conflict edge and no other nodes). Indeed when |E|>1 the inequality gives >12. If there is one conflict edge and any isolated vertex, the defect gets multiplied by 1+x+y+xy>1. If |E|=1 with no isolates the two singleton terms are the entire correction. Thus the first gap is sharp even at actual tournament order four.

## Tournament equality and first-gap strata, all orders

Equality iff every nontrivial strongly connected component of the tournament is a directed triangle.

Proof: if the conflict graph is edgeless, every cyclic triangle is a module. Any external vertex mixed relative to its cyclic triple produces another cyclic triangle sharing two of its vertices, impossible. Distinct triangles are disjoint, and the quotient by all these modules and any leftover singleton vertices is transitive: a cyclic quotient triple could be lifted to an additional cyclic triangle, contradicting either the unique triangle of a nonsingleton module or the definition of the remaining singletons. Thus the ordered SCC list consists only of singletons and cyclic triples. The converse is immediate because a directed cycle cannot cross SCCs, and each cyclic triple contains only one simple odd directed cycle.

If the positive gap equals 12 then the conflict graph is K2. Every vertex in a strong tournament of size≥3 lies on a cyclic triangle (if not, its in-neighbors dominate its out-neighbors, contradicting strongness). Thus the only nontrivial SCC must contain at least two cyclic triangles: they have to be the two odd cycles of the entire tournament. They intersect; if they share only one vertex, their exclusive vertices outside either triple cannot have any mixed relation to that triple, as it would create a third cyclic triangle sharing two vertices, so the orientations of the second triple force a third triangle using another vertex of the first triple. Hence they share an edge and their union has four vertices. Strongness and the per-vertex triangle fact force exactly this four-vertex SCC. Conversely any strong four-vertex tournament has precisely two directed triangles sharing an edge, and no larger odd cycle; ordered singleton SCCs contribute nothing. This also follows by the elementary enumeration of the 64 labeled four-vertex boards (24 strong). Therefore the exact first positive gap stratum consists of one strong four-vertex SCC and singleton SCCs, in any order.

## Exact labeled census

The equality stratum on n vertices has
E_n=n! Σ_{k=0}^{floor(n/3)} binom(n−2k,k)/3^k.
Indeed order the n−2k SCC blocks, choose which k have three sites, assign labels to them in n!/(3!)^k ways, and choose one of the two cyclic orientations in each block. In generating functions E_n/n! has rational OGF 1/(1−z−z³/3). The first positive gap (12) stratum has exactly n!(n−3) boards for n≥4: choose the four labels, one of 24 strong internal orientations, and order the resulting n−3 SCCs.

Every labeled board on n=3,...,6 was enumerated (33,864 in total), simple odd cycles and conflicts extracted by exact DFS, and both strata checked:
    n          equality     gap12     positive(total)
    3             8            0             0
    4            40           24            24
    5           240          240           784
    6          1760         2160         31008
For every board the bound 12 times the conflict-edge count held. The proof is all-order, not just these finite checks. It strengthens the source's H I(3)>I(6) arithmetic, but does not resolve forbidden H beyond the established results.

Three archive lenses: [2/3 arithmetic](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The peer HN fixed-rim capacity obstruction similarly needs the literal overlap graph rather than a product of separate projected reads; here the same distinction yields an exact polynomial correction and a full equality classification.
