# Even cycles add a separate top Walsh sector

Source [THM-081](https://github.com/eliottcassidy2000/math/blob/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac/01-canon/theorems/THM-081-walsh-cycle-formula.md) provides the directed-cycle indicator expansion. Complete its support description as follows.

For any k≥3, a proper subset of a simple k-cycle is a linear forest. Its coefficient is zero if an odd-length path occurs, by reversing that component inside the contracted cyclic order. For an even-path forest with 2a edges and r nontrivial components, the [closed odd-cycle formula](https://github.com/eliottcassidy2000/each-problem/commit/e902bfc3184926dc8325cc3aa2a5adfc0c4ca75a) works identically for even k≥2a+r:
epsilon·2^r (k−2a−1)! binom(n−2a−r,k−2a−r)/2^k.
If the selected set is the entire undirected k-cycle, its two oriented cyclic orders give cancellation for odd k and coefficient 2^(1−k) epsilon for even k. No other support survives. Empty coefficient is (n)_k/(k2^k).

In particular the degree-k Walsh part of c_k for even k equals (1/(k·2^k)) times the squarefree degree-k part of tr(S^k) projected onto **connected degree-two edge supports**, with S the skew adjacency in formal independent edge variables. A closed walk using k distinct undirected edges can have several circuits; it need not be one simple cycle. On each such support the trace coefficient is exactly 2k epsilon. The projection condition is essential at k≥6 (a figure-eight of two triangles can produce squarefree trace walks; for skew signs the particular terms may cancel but the support test is still the safe identity). This is a typed trace projection, not an identification of all squarefree traces with cycles.

At fixed even Walsh degree 2a≥2, including all lengths k≥2a+1 supplies l=k−2a=1,...,B=n−2a. After dividing nonzero row/column factors, forest coefficients again evaluate (l−1)_{r−1}/(B−1)_{r−1}. The rank now is min(a,B), rather than min(a,ceil(B/2)) for odd lengths alone. For a≥2, k=2a supplies a separate nonzero top-cycle row, orthogonal in Walsh support to every forest column; longer lengths cannot contain a complete cycle properly. Therefore dimension of the full length bank at this degree is min(a,B)+1 if 2a≥4 (and ≤n), including B=0; at degree two it is min(1,B), no two-cycle term.

A caution about the old THM-081 final displayed identity: at n=6 take two disjoint wedges. Their four-edge forest has six occupied vertices; no odd simple cycle on ≤6 vertices contains it. Yet its Hamilton coefficient has magnitude 1/4 (2²·2!/2⁵). The missing term is the pack of two triangles. The [weighted packing EGF](https://github.com/eliottcassidy2000/each-problem/commit/9a3a33dccae245faa31fb96b6a212f7262f84e59) restores all pack channels.

This says exactly what information cycle-length reads recover on the formal Walsh bank; neither simple-cycle count nor the rank is a graph reconstruction theorem.

Replay: 14 exact full-cycle orientation sums for orders through 7; all agree. The forest rank follows from the falling-factorial polynomial basis.
