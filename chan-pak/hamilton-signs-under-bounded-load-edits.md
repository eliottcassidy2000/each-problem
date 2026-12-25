# Hamilton sign stability under bounded vertex-load edit masks

The [full matching certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798209631629809) extends beyond matchings. With probability 1−O_A(n^−A) from a uniform founder (each fixed A), **every** edit graph of maximum degree D≤n^(1/12) preserves the strict Hamilton sign rule at every non-tied marked edge of the edited board. Here an edit graph is the arc set whose signs differ from their founder values. No independence of the chosen edits is needed. This controls up to Θ(n^(13/12)) edits when they are spread, but is not a full balancing run.

## Higher shells: pinned paths for arbitrary bounded load

Use the peer's ordered even-path forest expansion of the named derivative in degree 2r, coefficient 1/[c!(n)_(2r)] for c ordered paths of total length 2r. Expand the edit factors. The b chosen edit slots on the remaining paths consist of disjoint runs of edited edges, not necessarily disjoint single edges. Let t be the number of their components containing neither root. No edit run can contain both roots: removing the marked edge disconnects its original path. Because every selected run is a path, each free run has at most nD^(number of edges) geometric label assignments in a specific edit graph, and each rooted run has at most D^(number of edges). The total cost is n^t D^b. At the same time the runs pin exactly b+t labels beyond the two roots. Thus, if the original forest spans v=2r+c vertices, there are at most f=v−2−b−t free labels.

For a uniform random bound fix the pinned labels before handling the remaining founder polynomial. Every free vertex is on a remaining edge. Every surviving path segment produced by a cut has a pinned endpoint. Such a segment is determined by its named pin up to reversal; only wholly untouched paths can permute freely. The Walsh multiplicity is at most 2^(O(r)) c!, so the L² norm is at most 2^(O(r)) sqrt(c!) n^(f/2). In a specified edit graph, n^t n^(-(b+t)/2)≤1 because t≤b. This is the pinning cancellation extending the matching case; the only new factor is D^b≤D^(2r−1).

Use p=C_A r log n and union over pinned labels and slot types, not over edit graphs, for 3≤r≤√n. Summing component counts uses the same bound as the peer's matching proof:
```
Σ_c binom(r−1,c−1)(2n)^(c/2)/sqrt(c!)
 ≤ (2n)^(r/2)/sqrt(r!) exp(r^(3/2)/sqrt(2n)).
```
Indeed the c=r−d ratio is bounded by [r^(3/2)/sqrt(2n)]^d/d!. With (n)_(2r)≥(n/e)^(2r) this gives the uniform shell bound
```
D^(2r−1) C_A^r r n^(−1) [p/sqrt(nr)]^r.
```
Majorant ratios here are O(D² log n n^(−1/4))=o(1), so the low sum is O_A(D^5 n^(−5/2) (log n)^3)=o(n^−2).

For r≥√n use the original uniform-founder named derivative shell norm and p=η√(nr) with small η. As in the peer's high-shell proof the probability of exceeding n^−4 is exp(−c n^(5/4)) for a fixed masked board and mark. Every fixed mask preserves uniform measure. The number of candidate masks is exp(O(nD log n)), since they have at most nD/2 edges; this is safely smaller than exp(c n^(5/4)) for D≤n^(1/12). The complete high tail is O(n^−3) uniformly.

## Quartic and score shells

Use the peer's [exact shared quartic formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798209502224319), with the [untied constant](https://github.com/eliottcassidy2000/each-problem/commit/4f7e777bfbed7ad06fd93f5a63a1466280901760). Uniformly on the founder, |A|,|B|=O_A(√(n log n)), ||r||₂=O_A(n√log n), max|r_i|=O_A(√(n log n)), ||R||_op=O_A(√n), and |a·r|,|b·r|=O_A(n√log n). First-order contractions use conditioning on the two named rows and Hoeffding; ||R||_op follows from scalar Hoeffding on fixed bilinear forms and sphere nets for the full skew matrix. The founder's residual after removing the free wedge stock is O_A(n^(3/2) polylog n).

For any edit graph of max degree D, ||ΔR||_op≤2D, ||Δr||₂≤2D√n, row-score changes are ≤2D, and each marked row changes at most D sites. Expanding the componentwise square and Rr contractions shows their changes are O_A((1+D)n^(3/2) polylog n+D²n polylog n). For example the change of L·r² from changed r is bounded by a constant times (||r||₂+||Δr||₂)||Δr||₂, and from changed L by O(D)(max|r+Δr|)². The changes in a·r, b·r are O_A(Dn polylog n), and the linear correction K changes at most O(Dn) by support counting. The same bound covers the row-score products. The free nonroot wedge stock changes by O_A(D n^(3/2) polylog n+D² n) via its score-square expression, and remains o(n²). Thus the free multiplier stays 1+o(1) and the quartic residual is o(n^−2) after its normalization.

The minimum nonzero integral degree-two derivative is of order n^−2. It now determines the sign after every such edit. Tied edges and cumulative per-vertex loads above the bound are not controlled.

Three archive lenses: [placement rather than magnitude](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12408-L12418) suggests retaining the connected edit runs; [owner-current color routing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38603-L38612) distinguishes pinned roots from free components; [rank residue feedback](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60259-L60269) motivates charging every retained coefficient at its actual support rather than at a scalar defect.
