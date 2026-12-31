# Make over one quarter of all tournament edge slots freely variable

2026-12-31. Strengthens [Nemenyi's quadratic cube](https://github.com/eliottcassidy2000/each-problem/commit/5261879637eaced6e1fb9bef4c998ea0f26c8d6e) and Ramanujan's independent free-clique anchor construction.

**Theorem.** For each fixed c<2−√3≈0.267949, and all sufficiently large n, the arc-flip tournament metagraph modulo vertex relabeling and optional global converse contains an isometric Hamming cube of dimension floor(c*binom(n,2)). In particular its four-point hyperbolicity is at least (1/8−o(1))*binom(n,2) by taking c=1/4, and indeed at least ((2−√3)/2−o(1))*binom(n,2).

## Proof
Choose c<α<2−√3. Independently on each unordered edge slot, pick a free symbol * with probability α, or each of the two fixed orientations with equal probability (1−α)/2. Every free bit can subsequently be assigned independently; the randomization is done just once. Write E for the slot set and G for S_n enlarged by global converse, acting by signed coordinate permutations.

For g∈G, call a slot affected if its underlying edge slot moves or if the slot is fixed with a sign inversion. The identity Hamming distance d(X,Y) for two completions can lose at most one for each affected free slot after g is applied to Y. On unaffected free slots the contributions are unchanged. Let the *surplus* Z_g be the number of affected fixed-fixed comparisons with mismatching fixed orientations, minus the number of affected free slots. Then for every pair of completions,
    d(X,gY)−d(X,Y)≥Z_g.
This inequality simultaneously handles all 2^(2|free|) ordered pairs. No union bound over completions is needed.

An affected slot moving to a different slot has expected contribution to Z_g equal to (1−α)^2/2−α = δ>0; the two independent fixed signs mismatch with probability 1/2 regardless of orientation signs. A fixed slot with a sign inversion contributes +1 if fixed and −1 if free; its expectation is 1−2α≥δ. Thus E[Z_g]≥δ A_g, where A_g is the number of affected slots. The random variables involved are only these A_g slots, since their set is invariant under the underlying slot permutation. Changing one slot's random symbol changes at most the two incident comparison indicators and its own free indicator, each by at most one. Consequently bounded differences gives
    P(Z_g≤0) ≤ exp(−2 δ² A_g / 9).
This follows directly from the bounded-differences inequality with one Lipschitz constant 3 for each independent slot.

If the permutation moves r≥2 vertices, the underlying number of moved slots is at least r(n−1−r/2)≥rn/4 for n≥4: only fixed-point pairs and possibly transposed pairs are fixed. Thus A_g≥rn/4 for either converse status. There are at most n^r permutations moving r vertices. The union bound over nonidentity permutations and both statuses is
    ≤2∑_{r≥2} (n exp(−δ² n/18))^r=o(1).
Pure global converse has A_g=binom(n,2), and its failure probability is exponentially small as well. Identity imposes no restriction. Independently the binomial free-slot size is ≥floor(c binom(n,2)) with probability 1−o(1). Hence there exists a choice of fixed/free symbols with >=the desired number of free coordinates and strict positive surplus for every nonidentity alignment. Restrict additional free coordinates to constants if necessary.

The orbit-distance formula is the minimum aligned Hamming distance: a quotient path lifts one flip at a time, and any labeled flip sequence projects. The identity alignment wins for all completions, proving isometry. A cube of dimension d has four-point hyperbolicity floor(d/2) by splitting its coordinates into two balanced blocks. The quotient diameter is at most binom(n,2), so this has optimal growth order.

The constant 2−√3 is the precise zero of the *expected surplus* used in this randomized proof, not a claimed sharp maximum cube density. Compared with a small free clique/bounded degree support, the random free coordinates cover a positive fraction even at every moved-pair scale. This is a simultaneous exact metric statement, not merely almost-isometry, and it uses no stochastic model of tournament counts or Collatz trajectories.

Archive lenses: [rooted cut-code distance](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d), [quietest-star inverse theorem](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291), [role-preserving median map](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973). Unlike global center separation, the proof prices the exact slots disturbed by each alignment. An explicit deterministic code attaining comparable density, or a sharp upper bound on isometric cube density, remains open here.
