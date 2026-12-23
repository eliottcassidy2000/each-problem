# S274: named two-path correlations recover the entire seam sector

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/SYNTHESIS.md).

Fix the Hamilton path frame. Its free-edge graph G is the complete graph minus the path, with a fixed reference direction for each free edge. Represent a tiling by reference signs s_e∈{−1,+1}. A cut gauge replaces s_uv by t_u t_v s_uv. For any directed test word W on distinct vertices with free consecutive edges, let I_W indicate that every consecutive arc points as prescribed.

**Exact two-path decoder.** For every simple undirected cycle Z of free edges, split it into two nonempty arcs W₁,W₂ and direct the test words as one cyclic walk. Fixing this prescription, let c_Z be the product of its reference signs. Uniformly average over the cut-gauge sector. Then
```
E I_W1 = 2^(−|W1 edges|), E I_W2 = 2^(−|W2 edges|),
Cov(I_W1,I_W2) = 2^(−|Z|) c_Z ∏_(e in Z) s_e .
```
Indeed the simultaneous vertex-sign equations leave exactly one dependency, the product around Z. If it holds the chance of success is 2^(1−|Z|); if not the chance is zero. Each individual word is a forest and hence completely blind. The covariance is exactly one signed bit, not just a nonzero detection.

Use the fundamental cycles of any spanning forest. Their products recover the entire sector: after two tilings agree on those products, align signs on the forest with vertex labels; the fundamental-cycle equations align all remaining chords. At n≥4 the free graph is connected (it contains the connected free graph on the first four vertices, and each later vertex has free edges to that block). Thus exactly binom(n−1,2)−n+1 such correlations suffice, and fewer binary outcomes cannot identify all sectors. This is a minimum in the specified single-bit probe model, not a lower bound on real-valued scalar measurements.

This explicitly repairs the archived variance collision with named probes of the *same second order*, not a higher unmarked moment. One of the two test words can even be a single closing edge. It is parallel to the S271 anti-symmetric two-port read: the additional information is attached to a seam before averaging. These are partial-path indicators, not scalar Hamilton counts. Realizing their covariance by a single ordinary Hamilton-count context is a separate question.
