# S70: actual degree-three path chains are grounded graph circulations

Source: [S70](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391); [THM-154 computation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/betti_divisibility.py). The latter only enumerates paths whose adjacent two-step shortcuts exist and drops the endpoint deletions. It is not the GLMY chain computation. In particular its beta_0=n on connected tournaments cannot be the ordinary H_0. The following proves an actual Omega_3 formula with all forbidden faces retained.

## Integral graph theorem

Use allowed directed 3-paths as columns and forbidden regular 2-faces as rows. Deleting either endpoint always gives an allowed face. The two internal deletions have opposite signs. Consequently the forbidden matrix is exactly a reduced oriented incidence matrix: each path with two forbidden faces is an edge between the two rows, each with one forbidden face an edge to a ground vertex, each with neither a zero column. Use a separate ground for each ordered endpoint pair, since internal faces preserve endpoints. This works for distinct-vertex paths and ordinary regular paths (only consecutive repeats excluded; nonregular faces discarded). Include isolated potential forbidden rows if desired.

Hence over every field its rank is the sum, over endpoint pairs, of (number of nonground vertices minus number of connected components not containing ground). All nonzero integral Smith factors are 1: root a spanning forest at ground in the grounded component and at any vertex in each other component; remove the latter root rows. Peeling leaves gives a unimodular square minor of full rank. The kernel has a fundamental-cycle basis, including zero-column loops and parallel-edge differences. It is an actual integral result, not a homology assertion. It also proves that base change of Omega_3 from integers agrees with Omega_3 over every field.

## Doubly regular tournaments

Let n=4q−1, d=2q−1. Every pair has q−1 common out-neighbors and q−1 common in-neighbors; each directed arc is in q directed triangles. Fix distinct endpoints a,z. Partition the other vertices into B=common out-neighbors, C=common in-neighbors, M={u:a→u→z}, N={u:z→u→a}. Forbidden rows that can occur are precisely (a,b,z) for b∈B and (a,c,z) for c∈C (including zero rows if necessary). A b-row is connected directly to ground: common out-neighbors of a,b number q−1, none is z (z→b), and they lie in M∪(B\{b}). Since |B\{b}|=q−2, some u∈M has b→u. Path a,b,u,z makes the b-row forbidden and its other internal face allowed. Similarly common in-neighbors of c,z number q−1, none is a, and they lie in M∪(C\{c}); some u∈M has u→c. Thus path a,u,c,z grounds the c-row. For q=1 both row sets are empty. Each distinct endpoint pair contributes exactly 2(q−1) independent rows, with explicit unit coordinate pivots.

Distinct-vertex allowed path count is n d³−n d q. The only repeated vertex possible in a directed 3-path in a tournament is the first=last vertex; the repeated paths are directed triangle traversals, n d q. Therefore

dim Omega_3(distinct)=n d(d²−q)−2n(n−1)(q−1).

For ordinary regular paths, also include equal endpoints a=z. Nonground rows are (a,b,a) with b≠a, partitioned into out- and in-neighbors of a. Every column is a directed triangle traversing a, and has two forbidden faces. This is the bipartite graph from out-neighbors to in-neighbors, q-regular on each d-site part by the directed-triangle-through-arc count. It is connected because each component requires at least q vertices on each side and d=2q−1<2q. No ground edges occur, so its rank is 2d−1. The ordinary formula is

dim Omega_3(regular)=n d³−2n(n−1)(q−1)−n(2d−1).

The formulas differ by n[d(q−2)+1]. For Paley order seven the correct dimensions are 63 and 70, not the archive's 21. These statements concern the dimension of the invariant allowed chain space, not beta_3.

## Independent finite replay

For p=3,7,11,19,23,31 use quadratic residues, enumerate rooted allowed 3-paths and both internal forbidden faces in both conventions, and eliminate modulo 2. By vertex translation multiply counts and ranks by p. The graph proof makes this modular rank exact in every characteristic and over Q.

| p | distinct Omega_3 | ordinary Omega_3 |
|---:|---:|---:|
|3|0|0|
|7|63|70|
|11|770|836|
|19|10260|10792|
|23|24035|25070|
|31|87885|90706|

Replay pseudocode: for b,c,z in vertices with 0→b→c→z and (ordinary or all four distinct), append one column; for j=1,2 remove index j; if face remains regular but not allowed, add (-1)^j at its row; rank over F2 by binary elimination; dimension = p*(columns−rank). This is independent of the grounding proof.

Connections: [even-graph T-join component code](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/mmg_evengraph_tjoin_decomp_opus_20260701.py) retains a marked even-degree boundary at the physical sites; [grounded agreement spectrum](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-crypto-notes-136-grounded-agreement-spectrum.md) distinguishes grounded from free components; [runner 1247 incidence network](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/runner_1247_network_20261020k/check.py) uses the same literal root-deleted incidence chart. Peer [root decomposition](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) gives free orbit copies at general degree, but the new degree-three result additionally proves integral unit pivots. At degree four a column can carry three forbidden faces; the graph argument then genuinely needs replacement.