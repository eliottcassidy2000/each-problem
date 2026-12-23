# Erdős #151: exact two-vertex tariff and fourth-gap peeling at nonincreasing Ramsey jumps

2026-12-23. Continue [the actual singleton Ramsey-gap bound](https://github.com/eliottcassidy2000/each-problem/commit/d921308cfbdba234ca3aa4b632b9d804ac5bd962) and [gap-plus-four exclusion](https://github.com/eliottcassidy2000/each-problem/commit/409b0cfb493bf61c070bd88f4d740c4fd2d1cd9e). Important additional archive input found in current duplication search: [Shannon's stronger all-three-page theorem](https://github.com/eliottcassidy2000/math/blob/96c90237a604ebd875d9570f9c980a1c19e62928/research/shannon-erdos151-all-three-page-graphs-heawood-fragment-exclusion.md) removes ALL cubic degree restrictions using the primary det-extremal Heawood-fragment theorem. In particular a minimum counterexample of ANY clique number must have an actual ≥4-page edge; our former connected-ten-link alternative is unnecessary once that theorem is used. The following new pair tariff then attacks the next genuine four-page case.

Let G be a minimum-order counterexample, n=N(b)+1, N(j)=R(3,j+1)−1 and b=beta(G), Δ=N(b)−N(b−1), Δ_-=N(b−1)−N(b−2), δ=Δ−Δ_-. We may take b≥4 from previous bounds. Put s_v=d(v)−Δ and C_v the nonisolated part of the link G[N(v)]. Previous result:
    beta(G[C_v])≤s_v, |C_v|≤N(s_v), and each edge's page count≤min(s_u,s_v).
For any safe pair A we have a minimum literal maximal-clique fragment hitter t(A)≥Δ+Δ_-−1, by applying the minimum-counterexample property on G−(A∪hitter).

## 1. Exact adjacent safe-pair price, K4-free

Now assume G is K4-free. A pair of adjacent vertices u,v with q≥1 common neighbors W is safe (its edge is not itself maximal). Every triangle uvw is maximal, so each w∈W is a compulsory singleton fragment. Apart from these, private neighbors outside W are disjoint between the two endpoints. Write
    P_u=C_u\(W∪{v}),   P_v=C_v\(W∪{u}).
Neighbors of u not in C_u correspond to bare maximal edges and also are compulsory. A private triangle vertex of u is usable without paying a hit exactly when selected into an independent set of G[P_u]: every triangle fragment with two private neighbors requires covering that link edge, and every one touching W is already covered. No triangle of G contains both a private u-neighbor and a private v-neighbor together with either endpoint unless both are neighbors of that endpoint (contrary to privacy), so these two fragment subproblems really are independent. Consequently the exact minimum is
    t({u,v})=d(u)+d(v)−q−2−α(G[P_u])−α(G[P_v]).
All component graphs here are induced and triangle-free. Substituting the minimum-counterexample tariff gives
    q+α(G[P_u])+α(G[P_v]) ≤ s_u+s_v+δ−1.      (1)
In particular replace either α by H(|P|) for an entirely numerical consequence. This is stronger than simply counting shared neighbors or assuming that two singleton fragment hitters combine freely.

## 2. Exact nonadjacent-pair price, K4-free

For nonadjacent u,v, let W=N(u)∩N(v), q=|W|, U=N(u)∪N(v). Force every site that is the other endpoint of a bare maximal edge at u or v; remove those sites from U leaving a residual set C. On C form the union L of the two literal link graphs G[N(u)] and G[N(v)], restricted to C. This graph is triangle-free: in any triangle of L two of its three edges come from the same one of the two links; then all three triangle vertices are adjacent to that center in G, giving a K4, impossible. All remaining fragment constraints are exactly edges of L, including cases where a private or common residual neighbor is isolated. Thus
    t({u,v})=d(u)+d(v)−q−α(L).
This yields
    α(L)≤s_u+s_v+δ+1−q,
    |C|≤N(s_u+s_v+δ+1−q).                     (2)
A negative right side is impossible, and at zero it means no residual site whatsoever. A three-center union need not be triangle-free (rainbow triangles can occur), so this genuine pair simplification should not be blindly propagated to larger A. Here the compulsory bare edges remain separate from shared neighbor count.

## 3. Fourth-gap exclusion at nonincreasing adjacent Ramsey gaps

**New theorem:** A K4-free minimum counterexample with max d≤Δ+4 must have δ≥1. In other words if successive Ramsey jump sizes satisfy Δ≤Δ_-, the first possible maximum-degree gap for a K4-free minimum counterexample is at least FIVE.

Proof. Every edge has ≤4 pages by the singleton tariff. For an edge uv with exactly four pages, s_u=s_v=4 necessarily. Since q=4, (1) gives α(P_u)+α(P_v)≤3+δ. If δ≤0 and BOTH endpoints have at least eight triangle-participating neighbors, each P has at least 8−4−1=3 vertices; every triangle-free graph on ≥3 vertices has an independent pair. Then the left hand α sum is ≥4, contradiction. Thus each four-page edge has at least one endpoint with original triangle-support degree≤7.

Remove all untriangulated edges temporarily (they will be marked red at the end). While a four-page edge remains in the current graph, select such a low-support endpoint v. Its current link has at most seven vertices, is triangle-free, and contains a vertex u of degree4. A=N_link(u) is independent with four vertices, while B outside A∪{u} has at most two vertices. The partition A versus {u}∪B is bipartite after at most one deleted edge (the edge inside B). Consequently ANY already colored G−v with no monochromatic triangle extends to v: color the spokes by this partition, complement the new spoke colors if necessary to make the single within-shore link edge nonmonochromatic. This is the exact local escape from [the earlier endpoint-page tariff](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/research/erdos151-degree-eight-analytic-endpoint-page-tariff.md).

Each recursive deletion preserves the global original link-support upper bound. A four-page edge surviving still has all its original four triangles and hence still has a low-support endpoint, whose current link has the same degree-four witness. After finitely many deletions the remaining graph has page cap3, colorable by Shannon's cited theorem even at arbitrary order. Reverse the deletions using the universal extension just proved. Restore all original bare edges red. Red is triangle-free, and every maximal clique contains a red edge (bare edge or maximal triangle). Its independent set is safe in G and has size ≥H(n), contradiction. This is an actual minimum-counterexample theorem, not only a new graph-coloring family.

The argument gives finer conditional restrictions without assuming δ≤0. E.g. if δ≤2 each four-page edge at s_u=s_v=4 has at least one endpoint with |C_v|≤10: otherwise both P contain≥6 vertices and α≥3 by R(3,3)=6, contradicting α sum≤3+δ. If δ≤−2 then α sum≤1 so one P empty and the other has at most2 vertices; the two triangle-support sizes are at most5 and7. These sharpen the actual four-page core inventory, not the all-order Ramsey jump behavior. K4-containing gap4, positive second-gap δ and the unrestricted degree frontier remain open.

## 4. Archive bridges

[March separate face cancellation](https://github.com/eliottcassidy2000/math/commit/cb0d5a925b373db2e2d2d13a7abba26dd771c1a9): common face fragments must be charged before fusing two sides; here W is entirely compulsory for adjacent safe pairs. [Typed-row Hall transport](https://github.com/eliottcassidy2000/math/commit/fffc3e363f67cff9054c1d8dd9ded28ec0661b24): separate literal ownership from a pooled coefficient; the two private independence budgets reflect named disjoint shores. [Counter-only Pascal boundary mixtures](https://github.com/eliottcassidy2000/math/commit/b92c07a9bd5a8680e86d017377f303b796df275e): two local budget rungs combine with a discrete derivative; here δ is the true difference of successive Ramsey gap prices. Shannon's all-three-page physical Heawood exclusion is the decisive peer input replacing the bounded cubic enumeration. The pair union's special triangle-free property gives a new avenue for overlap Ramsey bounds, distinct from the false universal edge-selector conjecture.

## Independent pair audit
Enumerate every labelled K4-free graph on 2,...,6 vertices and every safe pair. Construct its literal maximal triangles and bare edges, remove the pair, and brute-force every subset of its external neighborhood for the minimum hitting number. The adjacent formula and the nonadjacent formula agree in all 347,911 checks (123,046 adjacent safe pairs, 224,865 nonadjacent pairs). The proof does not need this finite check.
