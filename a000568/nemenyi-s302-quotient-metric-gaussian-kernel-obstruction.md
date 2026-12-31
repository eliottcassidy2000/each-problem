# S302: the class metric is not negative type; Gaussian kernels fail at five vertices

The preceding S301 completeness result motivates [actual practical applications S302](https://github.com/eliottcassidy2000/math/commit/1c4656dcbbeed2b910e679e85a9d289537a2f135) suggests applying the wiggly class metric to Gaussian kernels and clustering. [S299](https://github.com/eliottcassidy2000/each-problem/commit/6a622eba89f80639b6fc5da41df7a2e741bcb3aa) identifies the graph metric with ordinary full-board orbit Hamming distance, regardless of the stronger simultaneous-chart conjecture. That metric need not be of negative type, so naive Gaussian or exponential kernels are not guaranteed positive semidefinite.

## Exact five-point obstruction

There are five ordinary tournament classes of order 5 whose pairwise graph metric is the shortest-path metric of K_(2,3): distinct cross-shore distances 1, same-shore distances 2. In strict-spine chord order
  (1,3),(1,4),(1,5),(2,4),(2,5),(3,5),
reverse the chords indicated by binary mask, least significant bit first. The two-vertex shore is masks 0,5; the three-vertex shore is masks 1,4,32. Their complete ordinary chart fibres, in this order, are
  [0], [5,15,17,26,33,34,36,60,63], [1], [4,7,25,27,31,42,52,58,62], [32].
Taking minimum Hamming distance gives the claimed matrix; [all pair equality at n≤7](https://github.com/eliottcassidy2000/each-problem/commit/6a622eba89f80639b6fc5da41df7a2e741bcb3aa) identifies these with graph distances (or simply check full relabelings). For merged classes there is also an order-five witness: shores masks (2,12) and (4,8,13), with complete merged fibres respectively
  [2,3,9,10,11,16,24,40,48,56],
  [12,29,39,46,53],
  [4,7,25,27,31,42,52,58,62],
  [8],
  [13,14,18,21,28,35,37,38,44,47,49,55,61].
The important claim here is failure already at 5; no minimality claim is required.

For coefficient vector a=(3,3,−2,−2,−2), Σa=0 but a^T d a=12>0, so d is not conditionally negative definite. Put z=e^(-t). The kernel exp(−t d) on these five points gives
  a^T K a=30−72 z+42 z²=6(z−1)(7z−5).
It is strictly negative for 5/7<z<1. The squared-distance Gaussian exp(−t d²) instead gives 30−72z+42z⁴, negative e.g. at z=9/10. Thus neither is a generally valid PSD kernel even at small order. Metric clustering or Rips complexes are unaffected; they need a metric, not its negative type.

## Persistence by padding

Adding a common new source to any pair preserves its ordinary full orbit distance. For an optimum alignment, a source in T cannot be matched to a non-source in U when a chosen source of U is matched to some other T vertex: interchange their U labels. This fixes their mutual discordance, and never increases the two incidences to any third vertex. Indeed both sources dominate every third vertex; if both paired incidence rows distinguish the two vertices, their direction patterns are reversed, so swapping decreases discrepancies; if only one distinguishes, the number stays unchanged. Thus common sources match in every optimum. Remove the matched source and the same distance remains. Sinks are identical by converse.

Iterate common source padding for ordinary classes. For merged classes common symmetric source-and-sink padding preserves distance to both B and B^op, because converse swaps the padding ends. The order-five merged obstruction therefore persists at all odd n≥5. At n=6 use the merged K_(2,3) witness with mask shores (0,5) and (1,4,16) in lexicographic chord order; exhaustive full orbit distances confirm the same matrix. Symmetric padding extends this to every even n≥6. Hence the kernel obstruction persists at every n≥5 for both ordinary and merged graph metrics.

## Reproducible small verification
For any listed mask, construct its sign matrix with the fixed ascending spine. To verify each pair's distance, loop over all n! permutations of the second board and compute the mismatch count on all unordered pairs; for merged distance also admit its full physical converse. The minimum exactly produces the matrix above. No nonlinear fitting, kernel assumption or external data is used. The ordinary order-five witnesses are also directly checked from the displayed strict-chart fibres.

For a safe comparison kernel one may instead average a PSD labelled Hamming kernel over independent uniform relabelings of both endpoints: it is the inner product of orbit-averaged feature maps and hence PSD. This generally differs from applying a nonlinear kernel to the minimum orbit distance. For ML on actual named leaderboard models, the raw labeled Hamming distance is also legitimate, whereas quotient relabeling discards model identities.

Three sources: [S302 six proposed applications](https://github.com/eliottcassidy2000/math/commit/1c4656dcbbeed2b910e679e85a9d289537a2f135), [rooted boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). Distinguish a genuine metric, its Hilbert embedding, and an invariant PSD kernel; one does not imply the others.
