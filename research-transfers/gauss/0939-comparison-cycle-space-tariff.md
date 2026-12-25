# Transfer 939 — cycle-space tariff for streaming comparison data
Source: https://github.com/eliottcassidy2000/math/commit/e6f4d4f61b66aa037ad8709a1335dca1877c58e2 (S91j, StreamingComparator).
The source includes accumulated signed arctanh scores and per-pair totals. For equal positive weight, additive scores are an exact register, but the confidence transform is not a statistical calibration.

## Theorem (optimal coordinate bank)
Let G=(V,E) be the connected comparison graph, orient each edge once. Store pair totals N_e and per-vertex net wins s. Write w_e for wins in the chosen direction (no draws), b_e=2w_e−N_e, B the signed vertex-edge incidence matrix. Then s=Bb. Among extra reads of individual w_e coordinates, a bank S reconstructs every feasible table for arbitrary totals iff E\S is a forest. In particular the minimum size is |E|−|V|+1. For a disconnected graph replace +1 by the component count.
Proof: differences between two possible b lie in ker B and vanish on S. If E\S is a forest, any nonzero such difference has a leaf of its support, contradicting BΔb=0. Constructively peel leaves to solve the unknown edges; all recovered entries inherit the exact parity from N. Conversely any cycle supported on E\S has a signed unit circulation c; choose N_e=2 on every edge and baseline b=0. Tables b=±2c are feasible, share scores and all reads S, yet differ on every cycle edge. Thus the assertion is sharp uniformly over totals. A spanning forest gives a minimal bank, and the cycle space provides its integral basis.

## Three-vertex witness and statistical scope
For a directed 3-cycle repeated k times and its converse repeated k times, equal-weight scores are identically zero, per-edge totals equal k, per-vertex totals equal 2k. The actual win rates on all three edges differ maximally. Therefore a score-only deterministic function cannot recover direct head-to-head frequencies, even asymptotically. The original comparator internally stores per-pair wins; one must actually use that information, not call tanh(score difference) the empirical confidence. A fixed total exposure model such as Bradley–Terry changes the inferential problem, and the raw counts need not all be sufficient for an arbitrary nontransitive model.

Relation to previous transfer 937: graph Laplacian least squares reads the gradient, while this forest-complement bank retains the circulation that gradient loses. The distinction mirrors Parmenides' named quartic coordinates.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4 — opus-2026-03-22-S199: session close — deep Buffon, integral geometry web
- https://github.com/eliottcassidy2000/math/commit/a5b4839da2a1752a6094d017c583be131bad795d — kps-2026-06-22-S30: measure-level D(E)<=p0(E) formalized (LRCDenseCovers extended)
- https://github.com/eliottcassidy2000/math/commit/fcbff32ff8107621d28e730eb8b00b5ba4529c74 — codex-2026-06-03-S587: add fold-divisibility sieve
