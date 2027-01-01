# Exact run coefficients by cycle removal and Euler last-exit cofactors

Extends [S71o lexicographic SCC equality](https://github.com/eliottcassidy2000/each-problem/commit/9f668bdd9b1d5d18e3772fc6e501fe08e8662a6a), and Euler's [run-word expansion](https://app.slack.com/archives/C0CR5PHT4LR/p1798843042388339) and [interlaced theta decomposition](https://app.slack.com/archives/C0CR5PHT4LR/p1798843087505189).

For a tournament T on n outer vertices, replace vertex v by a nonempty block B_v. Let R_v(k) count ordered decompositions of the vertices of B_v into k nonempty directed paths. A Hamilton path in the substitution compresses consecutive visits to each block into a unique directed word on T. Therefore
H(T[B_v])=sum_{k_v>=1} W_T(k) prod_v R_v(k_v),
where W_T(k) counts directed vertex words of the specified multiplicities, all finite because k_v<=|B_v|.

**First excess.** If all k_v=1 except k_i=2, the segment from the first to second i is a simple directed cycle with vertex set S containing i. Remove it while keeping one i: the remaining path is a Hamilton path on T[V minus (S minus {i})]. Conversely insert a rooted directed cycle at that unique occurrence.
W_T(1+e_i)=sum_{S contains i, |S|>=3} c_Ham(T[S]) H(T[V minus (S minus {i})]).
Here cycle counts are up to rotation, with root i selecting representation. This is an exact refinement of the spanning-cycle lower bound and shows that proper cycles also contribute.

**All coefficients.** Fix first and last vertices s,t, possibly equal. Enumerate arc multiplicities m_uv>=0 supported on the outer arcs, with row sums k_v-[v=t], column sums k_v-[v=s]. Put d_v=sum_w m_vw. Let tau_t(m) count directed arborescences toward t in this directed multigraph, including labeled parallel copies, as computed by the directed matrix-tree cofactor. The number of directed words with these endpoints and multiplicities is exactly
tau_t(m) * prod_v (d_v-1+[v=t])! / prod_{u->v} m_uv!.
A zero-outdegree terminal has factorial 0!; nonterminals have d_v=k_v>=1. The singleton empty-tree case is 1. Sum this expression over endpoints and all permissible arrays to obtain W_T(k).

Proof: label every arc copy separately. Any Euler trail fixes its last departing edge from each nonterminal vertex; these edges form an arborescence toward t (a directed last-exit cycle is impossible). Conversely choose that arborescence and put its arc last in each nonterminal's departure list; order other departures arbitrarily, all departures at t freely. Following the ordered lists from s cannot stop at a vertex other than t, by the row-column balances. If it stops at t while leaving unused edges, the unused-edge subgraph is balanced. A vertex with unused departures must be nonterminal (t has exhausted its list); its last-exit tree edge is unused, and following tree edges forces t to have an unused incoming, hence outgoing, arc, contradiction. The trail therefore uses every edge. The factorials count the freely ordered departures. Every unlabelled vertex word lifts to precisely prod m_uv! labeled trails. This establishes the formula for open and closed trails with specified start. No assumption of trace independence or that an endpoint-contracted directed graph remains a tournament is needed.

The cycle-removal formula is preferable for one repeated block; the multigraph cofactor handles arbitrary interlaced excursions without classifying every pattern. The resulting counts remain finite combinatorial formulas, not a solution of the Chan–Pak realization conjecture.
