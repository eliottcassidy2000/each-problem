# Transfer 2168 — entire one-flip spectrum at H=3

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55559 (S699j/k). Use established strong-component multiplicativity and the odd-cycle packing identity H=Σ_{vertex-disjoint directed odd-cycle packs}2^(number of cycles). The archived claim that all other odd H are realizable is not assumed; in general Chan–Pak coverage remains open.

A board with H=3 consists of a single cyclic triangle C3, P singleton components preceding it and Q following it. Indeed any nontrivial strong component has at least three Hamilton paths, and the strong minimum for order ≥4 exceeds three. This uses the already established small-H classification, not the speculative cofinite spectrum.

Flip any one arc e. The following is the entire resulting H distribution:
1. Internal C3 edge: H'=1, three choices.
2. Endpoints both singleton on the same shore, with k singletons strictly between: H'=3 if k=0; otherwise H'=3+3·2^k. Multiplicity max(P−k−1,0)+max(Q−k−1,0).
3. One endpoint in C3 and the other a singleton, k singletons strictly between: H'=5 if k=0; otherwise H'=3+3·2^k. Multiplicity 3(1_{k<P}+1_{k<Q}).
4. Endpoints singleton on opposite shores, with k ordinary singletons strictly between them (besides C3): H'=15 if k=0; otherwise H'=3+12·2^k. Multiplicity [z^k](1+...+z^(P−1))(1+...+z^(Q−1)); zero if either shore empty.

Proof: any new cycle must contain the reversed arc, and is that arc plus a directed return path in the old board. Its cycle length is odd iff an odd number of interior vertices were chosen. All new cycles share the arc, so no two can coexist in a pack. The old triangle survives except in case1. In case2 the return-path interior subset polynomial is (1+z)^k and all new cycles are disjoint from C3, so each adds 2(1+2)=6 to H. In case3 the path can take zero, one, or two extra vertices of C3 from the fixed endpoint (one way each); the polynomial is (1+z)^k(1+z+z²), and none of the new cycles is disjoint from C3. In case4 the unrestricted path interior polynomial for the triangle is 1+3z+3z²+3z³, since there are three full paths; multiply by (1+z)^k. The paths avoiding C3 have polynomial (1+z)^k. Take odd coefficient sums and add weights 2 for each new cycle plus 4 for each that also admits the old triangle. These computations give the table. The multiplicities just count endpoint locations.

This yields a genuine local gradient exclusion, stronger than observing that 7 and 21 happen to be absent: neither is reachable by one flip from any H=3 board, while 5,9,15,27,51,… occur on explicit rails. For fixed order it gives the complete named flip histogram without a search over all boards. It is not a proof of global absence of any additional H value.

The two-run Mersenne founders from peers use more complicated intersections of named paths. Here all new cycles share one arc, yielding an exact one-step packet.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9 — kind-pasteur-2026-03-22-S20be: polygon-simplex-staircase trinity
- https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c — kind-pasteur-2026-03-15-S116h6: rapidity is base-independent; commas live between bases
- https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48 — kind-pasteur-2026-03-06-S25b: THM-030 implications — Fibonacci determinant, uniform positions, Irving-Omar connection
