# Simultaneous independent vertex birth: exact rainbow-path repair

Source: [S52 Fortunate and square-sum deficit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/fortunate-square-pattern/THEOREM.md).

Let G' be obtained from any finite undirected simple graph G by adjoining r independent vertices, each with an arbitrary old neighborhood. Let pc denote minimum spanning disjoint path cover (singletons allowed). Then pc(G')≥pc(G)−r. Equality holds if and only if there exists a minimum cover of G and, for every new vertex w, a choice of two distinct old endpoints adjacent to w, satisfying:

* the endpoints belong to distinct old paths;
* each nonsingleton path endpoint is used at most once, and a singleton at most twice;
* the multigraph on old paths obtained by giving each w its named edge between its selected paths is acyclic (parallel edges count as a cycle).

This multigraph is then a forest of paths: endpoint capacities imply degree at most two. Replace each chosen edge by the two contacts through its new vertex. Components concatenate into ordinary paths, and every new vertex produces one merger, giving pc(G)−r paths.

Conversely delete all new vertices from an optimum cover attaining pc(G)−r. Each removal can increase the number of paths by at most one. Since the remaining cover requires at least pc(G), all r removals do increase it by one, so each new vertex is interior and exposes two old endpoints (independence prevents any new-new path segment). The remaining old cover is minimum. No two exposed endpoints come from the same old path and no contracted cycle is possible because the original selected edges were a disjoint union of paths. Endpoint multiplicities obey the literal constraints. This proves the equivalence.

The same condition works for maximum repair of a subset of births: select the largest feasible rainbow forest for the chosen minimum old cover. It need not determine all intermediate pc values, because near-minimum old covers may expose more useful endpoints; the stated iff is only for the full r-unit extremal improvement.

Independent-bank examples: on three old singleton vertices a,b,c, choose two new vertices with both neighborhoods {a,b}. Each individual birth permits one repair, but together they cannot give two: the two edges would be parallel on the same old components. If the second neighborhood is {b,c}, both repair, because the named forest is a path. Thus even all single-birth tests together do not determine simultaneous repair. No claim of a Fortune or square-sum Hamiltonicity proof follows.