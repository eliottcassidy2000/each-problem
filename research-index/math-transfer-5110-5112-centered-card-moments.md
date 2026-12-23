# Entries 5110–5112 and all moments of the centered pair-card bank

- [S94: recursive coupled ports](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/README.md). Shared automorphisms double cycle multiplicities, not cycle lengths. The documented 192 vs 128 binary palette example is a failure of independent quotienting, not a missing physical palette.
- [S95: zero-product floor reciprocity](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session95_niche_recurrences_20261029/README.md). The recurrence uses exact nonzero source dependence under CRT, before subtracting globally zero coordinates. Prime-power depth and prime support affect its distinct spectral features.
- [S96: Sha and pairing data](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session96_sha_pairing_growth_20261029/README.md). Square order alone cannot detect whether the characteristic element of the given pairing is zero. The finite/nondivisible and principal polarization hypotheses belong to the arithmetic theorem; no general finiteness follows.

## Euclid's pair-card data have a closed Walsh law

In [the centered XOR quotient](https://github.com/eliottcassidy2000/each-problem/blob/3906fd595af76667fae30202512fafc8e0d9e716/tournament-metagraph/euclid-kps-july15-s128-centered-mod4-xor-decoder.md), the two-label card bit y({i,j}) is the terminal color of the **source** of the corresponding edge in Q. Take the exact physical Haar ensemble of uniformly independently chosen interpair bits and terminal bits: then Q is a fair independent-edge tournament, independent of the terminal colors. Let Z_ij=(-1)^y({i,j}). For any subset F of distinct pair cards, form its undirected graph on the vertices it meets and let v(F), c(F) be its vertex and component counts. Then

    E product_(ij in F) Z_ij
      = 0, if some component of F has an odd number of edges;
      = 2^(−v(F)+c(F)), otherwise.

For the empty set use moment 1. To prove it, condition on the independent terminal signs s_i=(-1)^r_i. Each factor then has conditional mean (s_i+s_j)/2, and all factor choices are conditionally independent. Expanding selects one endpoint per edge, uniformly. The sign expectation survives exactly when every vertex is chosen an even number of times. Changing a choice adds the incidence column of that edge over F2. The image is the blockwise even-sum subspace of dimension v−c, so the all-even assignment exists precisely when each component has even edge count. If it exists, its solution proportion is 2^(−v+c). This gives every Walsh coefficient and hence the complete pair-read law.

For example two adjacent pair signs have covariance 1/4, whereas disjoint signs are independent; the four-leaf star moment is 1/16, while the four-cycle moment is 1/8. This is a law of the physical ensemble and its named readout. It does not recover Q from every fixed coloring, or identify the marginal law with [Weil's skew-substitution registers](https://github.com/eliottcassidy2000/each-problem/commit/d9be84dbf74afc6a159f7b9ff21618e316ed61ac).
