# Erdős #151: endpoint-independent two-free-edge boundary

[Exact problem](https://www.erdosproblems.com/latex/151): is the maximal-clique transversal number at most n−H(n), where H(n) is the minimum independence number among n-vertex triangle-free graphs? The full question remains open.

[Proved restricted theorem](https://github.com/eliottcassidy2000/math/commit/b151390efc9f53909dd76e9dc53af39292372406): a graph with at most two edges in no triangle, maximum degree d≥8, and n≥floor(d²/2) has a safe (d+1)-set. This gives a ten-set at n=40,d=9 with no restriction on the free endpoints or clique number. The directed receiving-link charge is the new ingredient. [Atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/receiving-link-defect-digraph.md). The next local test is whether three free edges still force a receiving-charge imbalance, and separately whether the small d=6,7 residual cases can be closed when no free endpoint has degree d.

[Degrees six and seven](https://github.com/eliottcassidy2000/math/commit/8a1d80a0efc91c3c2df90d59944052154d9b6acf) close the same endpoint-independent theorem at every d≥6, with an [independent proof](https://github.com/eliottcassidy2000/math/commit/93067f8c2c78955bd1ebfdd6592b85f3f5fdaa12). The remaining next local test is three free edges.
