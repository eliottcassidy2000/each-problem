# The rare common-arc layer of Hamilton-path overlap

27 December 2026. In a uniform labeled tournament on \(n\) vertices let \(H\) count directed Hamilton paths and \(\mu=n!2^{-(n-1)}\). Under the \(H^r\) tilt (\(r\) fixed), draw \(r\) independent uniform paths from the same tournament. For a fixed group \(J\) of \(s\ge3\) samples, \(s\le r\), let \(R_J\) count arcs common to all of them, and let \(K_{ab}\) be the ordinary pair overlap. Then
\[
\Pr(R_J\ge1)=2^{s-1}n^{2-s}(1+O_r(n^{-1})),\qquad
\Pr(R_J\ge2)=O_r(n^{4-2s}).
\]
Conditional on \(R_J\ge1\), the whole pair bank is within \(O_r(n^{-1})\) in total variation of independent Poisson(2) variables **plus one in every pair inside \(J\)**. Thus the rare three-way event carries a coherent increment \((1,1,1)\), not three independent adjustments. This does not give the complete unconditioned \(1/n\) signed correction to the pair bank.

## Plant one named arc

Start with independent uniform linear orders. Give each physical unordered edge the local weight 1 when no order or only one order uses it. If \(m\ge2\) orders use it in the same direction, the weight is \(2^{m-1}\prod z_{ab}\), with the product over its using pairs. If there is an orientation conflict, give weight zero. Independence of orientations in a uniform tournament shows that the product of the local weights has expectation \(Z(\mathbf z)\), where \(Z(\mathbf 1)=\mathbb E(H/\mu)^r\), and \(Z(\mathbf z)/Z(\mathbf1)\) is the tilted probability generating function.

Fix a directed arc \(u\to v\). Its occurrence in all orders in \(J\) has probability exactly \(n^{-s}\). Given this condition, these \(s\) orders are independent orders of \(n-1\) blocks, with \(uv\) one block. Other orders are unchanged. Exclude \(\{u,v\}\) from the expansion of edge weights below. An extra order using the pinned edge has conditional probability \(O_r(1/n)\); the remainder of the weight product has bounded absolute expectation even conditional on an extra fixed directed occurrence, as the same expansion shows. Thus the pinned edge weight can be replaced by \(2^{s-1}\prod_{\{a,b\}\subset J}z_{ab}\), with \(O_r(n^{-1})\) error uniformly on every fixed polydisk.

Here is the needed expansion with the pins present. On every other edge, use Boolean inclusion-exclusion on the indicators for a specified order to use a specified direction. The constant is 1, the singleton coefficients vanish, and there are boundedly many terms of size \(v\ge2\), with coefficients bounded on each fixed polydisk. Mutually incompatible occurrences contribute zero. In a given order, specifying \(h\) further adjacencies of its contracted units has probability \(1/(n-i)_h\), for \(i\) already-pinned adjacencies, or zero if the requested chains are incompatible. Endpoint requests on a pinned block translate to requests on the block, or are impossible. Distinct compatible new directed adjacencies on edges other than the fixed pins still require distinct block adjacencies. This gives an absolute bound \((C_r/n)^v\) per edge, multiplicatively over chosen edges, since \((n-i)_h\ge((n-i)/e)^h\). With \(m\) distinct chosen edges, the absolute sum is at most \(C^m/m!\). Terms with an edge using three or more orders, an edge meeting a pinned endpoint, or two edges sharing a vertex have summed bound \(O_r(1/n)\): for fixed \(m\) these conditions cost respectively \(m/n\), \(O(m/n)\), and \(O(m^2/n)\) in the counting bound.

For the remaining terms all chosen edges are disjoint and avoid pinned endpoints, and each uses exactly two orders. Their sums of direction coefficients are \(2(2z_{ab}-1)+2(-1)=4(z_{ab}-1)\). Counting disjoint unordered edges contributes \(2^{-m}(n-O(1))_{2m}/m!\); path contraction contributes \(\prod_a(n-i_a)_{h_a}^{-1}\), with \(i_a\in\{0,1\}\) and \(\sum h_a=2m\). Relative to the power of \(n\) these factors are \(1+O_r((m+1)^2/n)\) for \(m\le \sqrt n\), and larger \(m\) have negligible factorial tail. Therefore the remaining expansion is
\[
G(\mathbf z)+O_r(n^{-1}),\quad G(\mathbf z)=\exp(2\sum_{a<b}(z_{ab}-1)).
\]
The same calculation without pins gives \(Z(\mathbf1)=1+O_r(n^{-1})\). Multiplying the pinned contribution by the \(n(n-1)\) choices of the *directed* pin gives, uniformly on fixed polydisks,
\[
\mathbb E_{\mathrm{tilt}}\!\left[R_J\prod z_{ab}^{K_{ab}}\right]
=2^{s-1} n^{2-s}\left(G(\mathbf z)\prod_{\{a,b\}\subset J}z_{ab}+O_r(n^{-1})\right).
\]

## From a marked count to conditioning, and back to individual boards

Two different arcs common to \(J\) have probability \(O_r(n^{-2s})\) in the independent-order experiment for each ordered choice of arcs; impossible pairs contribute zero. The conditional weight expectation at \(\mathbf z=1\) is bounded by the same expansion with at most two pins per order, even when the pins share an endpoint. There are \(O(n^4)\) choices. Consequently \(\mathbb E_{\rm tilt}[R_J(R_J-1)]=O_r(n^{4-2s})\). This is also an upper bound on the total mass lost by replacing the count \(R_J\) with the indicator \(1[R_J\ge1]\). A fixed polydisk of radius greater than 1 gives an \(\ell^1\) bound on coefficients by Cauchy and summing a product geometric series. Normalize by the event's mass to get the stated total variation result.

On an individual tournament let \(h_e\) be the chance a uniform Hamilton path uses its actual arc \(e\). Jensen gives the deterministic floor
\[
U_s(T):=\sum_e h_e^s \ge M(2/n)^s,\qquad M=n(n-1)/2,
\]
since \(\sum h_e=n-1\). The planted calculation with \(r=s\) gives \(\mathbb E_{\mathrm{tilt}}[U_s-M(2/n)^s]=O_s(n^{1-s})\). Thus the relative excess over the floor has \(O_s(1/n)\) mean under the tilt. In the original uniform board law, \(\Pr(H/\mu<1/2)=O(n^{-1})\) by the unpinned second moment, and on the complement the \(H^s\) tilt density is bounded below. Hence \(n^{s-2}U_s(T)\to 2^{s-1}\) in probability, with \(O_s((1+\varepsilon^{-1})/n)\) probability of deviations by more than fixed \(\varepsilon>0\) for sufficiently large \(n\). This is a statement for typical random boards, not for every board or a fixed score class.

## Sources and three structural comparisons

The [two-path collision floor and Poisson proof](https://github.com/eliottcassidy2000/each-problem/blob/4feac075224c6598986ffc8bcb2fcea241986198/research-index/transfers/1006-s108-quenched-hamilton-overlap-poisson.md) uses named arc-probability squares. The [fixed-r factorial-bank argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798371068724339) obtains the unconditioned joint Poisson law. The planted calculation retains precisely an order-\(1/n\) term discarded as bad in that argument.

- [Signed injective theta motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4): retaining a shared endpoint can change the first surviving signed term. Here retaining a named edge shared by three paths changes all three pair coordinates together.
- [Two-cluster hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee): factorization belongs to the separated register. Here disjoint contracted edges give the product and the planted edge must be pulled out first.
- [Ghost-cycle detection](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9): the projected count and the actual lift are separate tests. Here triple-common edges are invisible as named objects in the aggregate pair counts, even when all three counts are given.
