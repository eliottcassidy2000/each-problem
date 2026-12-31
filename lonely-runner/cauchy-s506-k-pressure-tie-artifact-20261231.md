# S506: the pressure-k2 cycles are entirely tie-completion artifacts

Read [S506](https://github.com/eliottcassidy2000/math/commit/57bb07dc9240e9772bd15bdf7e3dca3bc55e6071) actual gauge source. The earlier S504 strict k=1 forest theorem extends to EVERY nearest-k sum, including the reported k=2 pressure candidate.

For a symmetric dissimilarity matrix on N vertices, 1≤k≤N−2, let s_i be the (k+1)-st smallest off-diagonal entry in row i (with multiplicities). The archived nearest_sum uses the sum of the k smallest entries. Deleting j increases that sum by exactly R_i(j)=(s_i−d_ij)_+. This is true with repeated values: if d_ij is below s_i, one copy is replaced by s_i; otherwise no change. Therefore strict pressure j→i iff R_i(j)>R_j(i), equivalently s_i>s_j AND d_ij<s_i. In particular every strict pressure edge increases the SINGLE vertex potential s_i. Indegree ≤k, because positive relief requires a distance strictly below the (k+1)-st order statistic. Consequently the strict graph always is a DAG, even k=2 or higher. Completing all absent pairs by sorting (s_i, label) yields a transitive tournament with H=1; this completion preserves every strict pressure edge.

The S506 k=1 and k=2 boards instead complete relief ties by numerical speed order, which need not respect s_i. Every directed cycle must contain at least one strict edge (the pure tie order is transitive) AND at least one artificial tie edge (the strict DAG is acyclic). Deficit pressure with threshold deficit function f(x)=(h−x)_+ on the k smallest distances also has R_i(j)=(f(d_ij)−f(s_i))_+. Since f is decreasing, any strict arc again strictly increases s_i. All these strict graphs are incapable of detecting a pressure SCC in a single time slice, regardless of the truth of LRC.

Exact eight-row source replay using S505 rational midpoint chart. Each entry below is (strict arcs, cycles with one tie, cycles with two ties); all-zero initial rows omitted.
| n,d | k1 | k2 |
|---|---|---|
|14,7|(7,1,13)|(12,2,38)|
|14,14|(6,0,8)|(9,0,26)|
|14,28|(6,0,8)|(9,0,26)|
|18,9|(6,0,12)|(9,1,36)|
|18,18|(8,1,21)|(11,1,39)|
|18,36|(8,1,26)|(10,0,24)|
Total 284 directed triangles in completed boards, 277 with two tie edges, 7 with one. This reproduces the archived reported maxima 27 and 40, but none is an actual pressure cycle. A pressure SCC induced by numerical tie completion is a comparison-order artifact, not evidence for the THM-380 endpoint realization.

A separate exact fact about the source safe_phase_gate: partition vertices by safety at the fixed threshold. The mixed arcs all point from safe to unsafe, so the board is an ordered join of the two induced phase boards (or reverse join for unsafe-wins). Every Hamilton path concatenates one path in each shore; H is exactly the product, every SCC lies inside a shore, and every directed triangle lies inside a shore. This explains collapse without supposing a continuous entropy perturbation. Scalar rankers likewise always have H=1, independently of sampled geometry. Neither fact settles actual endpoint cover or the unrestricted LRC.
