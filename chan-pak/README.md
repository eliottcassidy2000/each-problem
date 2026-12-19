# Chan–Pak / Royle Hamilton-path spectrum

## Target and scope

A gluing interval must preserve the short-cycle polynomial, not only a coarser interface; test overlap of actual consecutive fine fibers. [Proof-shaped barrier](https://github.com/eliottcassidy2000/math/blob/d04e2df7303383763f10870c42d265967b770203/05-knowledge/results/chanpak_vitali_short_fiber_capacity_20261209.md)

## Next proof test

undefined



## Exact limits of sparse backward presentations and triangle observers

[The disjoint interval-packing proof](https://github.com/eliottcassidy2000/math/commit/a306862d1e7e526a89de12640250c9dff0c86e19) bounds the total active unmarked gap length by 2 log₂ H. At most s backward arcs yield O_s((log X)^(2s−1)) different values ≤X over *all* orders; even (1−ε)log X/log log X backward arcs cover o(X) values. The older individual-gap bound gave leading constant 1/3 instead of 1. This leaves unbounded backward-joint constructions open and does not exclude a target count from all tournaments.

[Rooted signed probe sharpness](https://github.com/eliottcassidy2000/math/commit/7fd57cbb991ed0455a7122dd5e0ae0d2a8a93edc) shows every rooted triangle is necessary even adaptively to certify H=1. With arbitrary signed queries, every pair must be covered even by an exponentially coarse estimator, yet an edge-disjoint Steiner cover does not suffice. This is an observer limitation, not a proof about which odd values occur.

## Fixing the oriented core and newcomer block

The [oriented-block cyclic-deck theorem](https://github.com/eliottcassidy2000/math/blob/d1060649fc18cde951d480c5a8f62e1e398fdda3/research/tournament_c3_block_fiber_shuffle_and_queries_20261214.md) does not settle which Hamilton-path counts occur. It isolates the exact missing gluing register: for two blocks with endpoints fixed as labeled sets, all unsigned-deck uncertainty is a product of shuffles; fixing the mutual arc of two newcomers gives worst fiber binomial(n+2,2). Two transitive blocks and the empty deck attain it, but every board in that example has the same path count (one), so this is not a lower bound on path-spectrum richness. Next test: characterize the smallest refinement for endpoint-resolved path polynomials, then check whether passing to unrooted charts identifies, preserves, or couples the local shuffle factors.

## Exact target inversion on the prime frontier

[Reversed-suffix inversion and two new witnesses](https://github.com/eliottcassidy2000/math/blob/1d76e28af96610f7ce5a7f4a13278c54cf462445/research/chan-pak-exact-target-inversion-by-reversed-suffix.md) recovers every address in a rooted one-apex join profile in O(√N) candidate checks for a fixed profile, and O(N^(3/4)) for the full two-apex family. The exact prime 100,000,000,003 and its sevenfold are attained. This is a target decision procedure for those join families, not a proof that their inverse is always nonempty; the two prime lanes remain open.

- [Sharp collisions on the synchronized sevenfold line](https://github.com/eliottcassidy2000/math/blob/612cfdf5880fc59612264b2b642433cedd88307a/research/chan-pak-sevenfold-collision-exact-sharp-constant.md): the liminf of address separation divided by √v is exactly 9/√124. This quantifies unavoidable noninjectivity of the paired construction; it does not determine support density or certify the general prime lanes.

- [Base-four height locking of sharp sevenfold collisions](https://github.com/eliottcassidy2000/math/blob/c9fb47edaa301da19550379831d3b4bb6772b49a/research/chan-pak-sevenfold-collision-base-four-height-lock.md): near-minimum duplicates cluster at `v≈(496/9)·4^m`; each large band contains a genuine collision, and the universal excess over 81/124 is at least order v^(-1/4).
- [Quarter-power convergence is impossible](https://github.com/eliottcassidy2000/math/blob/621d75ae9f8c1a93590b88bd5a66c63997fe444b/research/chan-pak-sevenfold-no-quarter-power-collisions.md): the complete carry congruence forces the normalized excess to diverge, even though every sufficiently large height band contains near-sharp collisions.
- [Exact near-sharp convergence exponent 1/20](https://github.com/eliottcassidy2000/math/blob/905252b55db9e51ee2074bc57ba9b3b6762ed4f1/research/chan-pak-sevenfold-exact-convergence-exponent.md): all near-sharp collisions have the ninefold integral carry constraint; the all-band construction attains the resulting lower order. This supersedes the earlier quarter-power exclusion as a rate bound.
- [Unique extremal pair in each large band](https://github.com/eliottcassidy2000/math/blob/7539e23a4217e12c6ebf4fa67bb4425f42aaf188/research/chan-pak-sevenfold-unique-band-minimizer.md): closed integer rounding and strict tie-break refine the twenty-phase leading coefficient.
- [Exactly two nonrigid strong witnesses at 4151](https://github.com/eliottcassidy2000/math/blob/6f69fd65ebe07d271ecef98e2216ba1a3548fa06/research/chan-pak-first-sevenfold-nonrigid-two-converse-witnesses.md): strict strong-extension monotonicity forces ten vertices; the two rooted expansions are converses.
- [First five nonrigid strong prime-lane values](https://github.com/eliottcassidy2000/math/blob/74e7574a196e066898e3178cda69bece11eb5af1/research/chan-pak-sevenfold-nonrigid-frontier-five-primes.md): exact outsider subset DP and rotating block weights certify the full p<2781 list; the Paley module forces divisibility by 21 at every quotient size.
- [Global two-moving-orbit threshold](https://github.com/eliottcassidy2000/math/blob/a0e0fbb30ca593d30c303e7f3a1a4ee8d104f74e/research/chan-pak-sevenfold-two-moving-orbits-global-threshold.md): p=2,158,693 is first across all strong tournament sizes, with two converse fourteen-vertex classes. Ordered merging and exact mixed-insertion costs exclude larger candidates.
- [First six global two-orbit primes](https://github.com/eliottcassidy2000/math/blob/2d6d691350e51fb90affe2121591c69451ca09a1/research/chan-pak-sevenfold-two-orbit-first-fixed-outsider.md): the sixth is 9,238,699, the first with a single fixed outsider. Two converse classes remain after excluding all larger strong extensions below the cutoff.
- [Full two-shore mirror spectrum](https://github.com/eliottcassidy2000/math/blob/aae5431980f65e9b986a47edd57d16b49025829f/research/chan-pak-sevenfold-mirror-spectrum-all-cross-masks.md): the second self-converse prime witness has 7,993 mirror-fixed path classes; for Paley shores the three-offset maximizers are the Fano lines.
- [Exact mirror-controller Fourier spectrum](https://github.com/eliottcassidy2000/math/blob/a6859cdb14beda02d493c19b71a0e03c61741597/research/chan-pak-mirror-controller-exact-walsh-spectrum.md): surviving characters are marked linear forests, with explicit coefficients and mean n!.
- [Commuting mirrors and the signed path module](https://github.com/eliottcassidy2000/math/blob/5e618a2c923e59b23252f2484e7f3ca5f3cd7e05/research/chan-pak-sevenfold-commuting-mirror-and-path-module.md): all interacting fourteen-vertex commuting-mirror counts have composite H/7; cyclic and dihedral actions have different centralizer corrections.
- [Uniform Gaussian law for random signed controllers](https://github.com/eliottcassidy2000/math/blob/44e715e2492fb9a204ba44401d1c9112660f9207/research/chan-pak-random-mirror-controller-uniform-gaussian-law.md): quadratic degree scores drive fluctuation around n!, with all higher-order variance O(n⁻²) relative to (n!)².
- [All joint moments via signed owner cycles](https://github.com/eliottcassidy2000/math/blob/625d9705fb5071779c952a42662c24d3ec566419/research/chan-pak-mirror-controller-all-mixed-moments.md): actual pair overlaps have no negative squares, but a negative hexagon can make the third joint moment vanish.
- [Sparse compound-Poisson noise](https://github.com/eliottcassidy2000/math/blob/31030b1946cba147a368393f30a5984106bce5d3/research/chan-pak-mirror-controller-sparse-compound-poisson-noise.md): bounded expected flip counts give a superposition of size-biased ordinary jumps and uniform-owner seam jumps.
- [One odd pass for all dyadic bits](https://github.com/eliottcassidy2000/math/blob/71c48d00af994673e30eae4d1938d054332fbf97/research/chan-pak-single-odd-pass-dyadic-primitive-bit-setting.md): the CD register preserves odd primitivity and allows all dyadic settings before the single odd steering phase.
- [One feedback vertex misses at least 1−log 2 of odd counts](https://github.com/eliottcassidy2000/math/blob/fa9b01633b7f87ccba1e76b4c6e4d0567ce4363a/research/chan-pak-single-feedback-vertex-distinct-density-ceiling.md): exact converse quotient and two-sided limiting law bound distinct targets, not just labeled mass.
- [Second-order sparse-arc entropy](https://github.com/eliottcassidy2000/math/blob/146f345999e7c1402e0ac16d935b58cdeafd68b3/research/chan-pak-sparse-reversal-second-order-entropy.md): occupied endpoints sharpen the typical prime feedback-arc lower bound.
