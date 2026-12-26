# Common-label ascents: the fourth cumulant names a three-edge motif

This follows the [common-rank covariance identity](https://github.com/eliottcassidy2000/each-problem/commit/0926482e6ab3bf0ca236a599dfdbaa758c44a66c). Reversing the common total order negates every centered comparison, so every odd joint centered moment vanishes. The fourth *cumulant* removes all three products of pair moments; a disconnected edge-incidence motif contributes zero. In particular a fourth cumulant is additive across independent vertex blocks, while an uncentered fourth product is not.

Let \(Z_e=1[\operatorname{rank}(\mathrm{tail}(e))<\operatorname{rank}(\mathrm{head}(e))]-1/2\), and orient edges once. Let \(\sigma(e,f)\) be the product of the incidence signs at the unique common endpoint of distinct edges, and zero for disjoint edges. For three distinct edges,
\[
\kappa(Z_e,Z_e,Z_f,Z_g)
 =-\sigma(e,f)\sigma(e,g)/72 .
\]
Indeed \(Z_e^2=1/4\), so the fourth moment cancels its \(ee\mid fg\) Wick pairing exactly. The other pairings each give \(\operatorname{Cov}(Z_e,Z_f)\operatorname{Cov}(Z_e,Z_g)=\sigma(e,f)\sigma(e,g)/144\). Thus this coefficient isolates, in a marked edge-variable polarization, whether the repeated edge touches both other edges. For the directed path \(a\to b\to c\to d\), repeat \(b\to c\); the value is \(-1/72\), even though the outer edges are disjoint. The two incidences need not be at different endpoints; this coefficient does **not** distinguish the 3-star from the 3-edge path when the incidence-sign products agree.

There is also a genuine four-edge connected contribution. For a consistently oriented four-edge path the signed comparison product has expectation \(2/15\), by the five-label Eulerian row \(1,26,66,26,1\). The only nonzero pairing matches the first two and last two edges and gives \(1/9\) at sign normalization. Thus the cumulant for centered indicators is \((2/15-1/9)/16=1/720\). Comparison products on a general named motif can be replayed by summing signed linear-extension counts over each acyclic orientation of the underlying motif; cyclic constraints contribute zero. This is a local criterion, not a statement about extremal Hamilton counts or independence of all path statistics.

The [single-arc odd-cycle derivative](https://github.com/eliottcassidy2000/each-problem/commit/c3a7cb47842c939caaac427e697233cc64893bbb) is an analogous marked separation: keeping the affected carrier makes a cancellation exact before aggregating. Here the repeated comparison makes one pairing cancel identically.
