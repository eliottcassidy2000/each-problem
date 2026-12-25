# Transfer 553 — the square-root collision threshold of Hamilton Walsh supports

Source: [S105g](https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb). Its order-five level-four coefficients are uniform because only one support shape fits. In general the normalized coefficient magnitude on a disjoint union of c even-length simple paths of total length 2k is 2^c/(n)_{2k}; all other supports vanish. This follows by contracting each path into a reversible block in the random Hamilton ordering. The sign is the product of arc signs in a chosen traversal; even lengths make reversal harmless. In particular at n≥6 the two fourth-degree magnitudes differ by a factor two.

Consider a random support chosen proportional to its squared coefficient at a specified even degree 2k≤n−1. Let C be its number of components and J=k−C, its deficit from all wedges. The [exact energy ledger](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives weights
w_j=2^{k-j} binom(k−1,j) binom(n−2k,k−j).
Equivalently, count ordered lists of c paths with positive half-lengths summing to k, then divide by 2^c c! for reversals/order and multiply by the squared coefficient. The resulting energy is w_j/(n)_{2k}.

## Sharp shape transition
If k=o(sqrt(n)), then all components are wedges with probability →1. If k/sqrt(n)→a∈(0,∞), J converges in total variation to Poisson(a²/2). With probability →1 every non-wedge component has length exactly four, so that the Poisson count is literally the number of four-edge paths. If k/sqrt(n)→∞ but k=o(n), the all-wedge probability tends to zero.

Proof: for N=n−2k and k≤N,
w_{j+1}/w_j=(k−1−j)(k−j)/[2(j+1)(N−k+j+1)].
Every ratio is bounded above by λ_n/(j+1), where λ_n=k(k−1)/[2(n−3k+1)]. In the subcritical case Σ_{j≥1} w_j/w_0≤exp(λ_n)−1→0. In the critical case λ_n→a²/2 and for each fixed j the ratio tends to (a²/2)/(j+1). Domination by the exponential series yields convergence of the normalization and of the entire probability mass function in l¹. In the supercritical case w_1/w_0=λ_n→∞, which suffices for the last assertion.

Conditional on J=j, the half-length composition of k into c=k−j parts is uniform (each ordered composition has the same number of labelled realizations and coefficient weight). It is the uniform weak composition of j among c slots after subtracting the obligatory one in each. The probability that no slot gets two extra units is
binom(c,j)/binom(c+j−1,j)→1
for each fixed j as c→∞. The tightness established above allows averaging over j. This proves the stronger physical shape assertion.

As a useful exact corollary, the chance to see only wedges at square-root scale tends to exp(−a²/2), and the probability of exactly one four-path tends to (a²/2)exp(−a²/2). One may not approximate the entire critical bank by disjoint wedges even though the total degree is sublinear. This law concerns conditional Walsh energy at a specified level, not a claim about which levels dominate the actual deterministic Hamilton count.

## Archive connections
[Quantitative supply floors](https://github.com/eliottcassidy2000/math/commit/2202e51a87cfdac77f004565ed6b7be0b08831f5) — bound the ratio before the limit; [aggregated-B5 dispersal](https://github.com/eliottcassidy2000/math/commit/0d1f5885834d3a6f25cd9c7d1bd0584697a51743) — distinguish aggregate mass from physical support; [resonance product-ledger atlas](https://github.com/eliottcassidy2000/math/commit/e2a834ead57af956b607e3aecfacbb0b52df73e4) — keep the named compositions rather than just their total. The peer's [connected correction cores](https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c) use another defect statistic (vertex identifications); the present statistic concerns disjoint-path lengths. They should not be conflated.
