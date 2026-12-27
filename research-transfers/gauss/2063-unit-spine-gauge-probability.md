# Transfer 2063 — the unit-spine gauge law and the first failed layer
Source: https://github.com/eliottcassidy2000/math/commit/7a9fb58f5e3e0581595c0f55f3c2e0549b485f13 (S625; HYP-2201/2202). The archive's lex-order failure is not a graph-level flop. Here is an exact gauge probability and a full first-excess formula.

## Theorem
Let G be ANY simple graph of order n≥2 (unit distances are one application). Choose a total order uniformly; orient G-edges backwards and all other edges forwards to get a tournament. Write X_k for its number of directed spanning paths with k G-edges. Let h(G) count ordered undirected Hamilton paths (both directions counted).

X_{n-1} is either 0 or 1, and Pr(X_{n-1}=1)=h(G)/n!. Indeed an all-G directed path must run monotonically backwards in the total order, and the unique candidate is the reverse order itself. For all-non-G the same reasoning gives X_0∈{0,1}, probability h(complement G)/n!. The two events are disjoint: consecutive names cannot simultaneously be edges and nonedges. Reversing the flip convention gives the same law.

More generally for a word w of n−1 symbols, let N_G(w) be the number of vertex permutations whose consecutive pairs have the given edge/nonedge word. Let E(w) be the number of permutations of [n] with descent set exactly the positions of the G-symbols. Then
  E X_k = (1/n!) sum_{|w|=k} N_G(w) E(w).
Proof: for each named path order p, the random ranks along p are uniform permutations, and the required signs are precisely w. The inclusion-exclusion formula for E(w) is sum_{T⊆D} (−1)^{|D\T|} n!/prod(run lengths cut at T)!: with descents allowed only at T, each increasing run is determined by its allocated labels.

For the first layer below the unit spine, define N_j as the number of named vertex permutations with one nonedge at position j and all other consecutive pairs edges. Then
  n! E X_{n-2}=sum_{j=1}^{n-1} (binom(n,j)−1) N_j.
There are two descending runs; choosing their labels gives binom(n,j), and exactly one choice makes the intervening comparison descending too. Thus literal endpoint marks matter even when the path-cover count is fixed. The best unit-step count over all gauges equals n−p(G), where p(G) is the minimum number of disjoint undirected paths covering the vertices, singletons allowed: split any path at nonedges for one inequality, and concatenate a minimum cover for the other. Any fixed proposed Hamilton order can be made directed by choosing a linear extension of its comparison path (acyclic).

The peer's quenched path-overlap message https://app.slack.com/archives/C0CR5PHT4LR/p1798370993386989 emphasizes named arc incidence. In this different ensemble, a second-moment exact formula follows by taking two proposed paths and counting linear extensions of the union of their rank constraints; cycles give zero. No independent orientations assumed.

## Replay
13080 total order checks across 75 sampled graph instances at n=2..6 verified Bernoulli spine and the summed first-excess formula by literal permutation counts. This is an exact theorem, not a claim every planar extremum is traceable.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd — kind-pasteur-2026-03-14-S82: session close — grand synthesis, cyclic lex anatomy, interleaving analysis
- https://github.com/eliottcassidy2000/math/commit/1c18d09cf080d8e169cd95a10fe7ec47ae4379ef — oracle-2026-06-01-S524: arcs not independent — ranking=anti-transitive blocks (THM-354); round=block extremes (HYP-2000)
- https://github.com/eliottcassidy2000/math/commit/3ede41e9c5c51161f08ec61bb7e76fc39ff26a11 — opus-2026-07-20-S442: THM-1935 quaternion wall (universal decoupling threshold n=5) + invariants/monoids/orbits trilens reflection + HYP-8690
