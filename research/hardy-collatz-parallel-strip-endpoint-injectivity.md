# Parallel high Collatz windows: reverse endpoint code and sharp branch aperture

Motivation: [fractional-octave physical population](https://github.com/eliottcassidy2000/each-problem/commit/0976bd802143107ccea9a89c94b06999db92a46a) asks about joint reentry. [Euler's serial window law](https://app.slack.com/archives/C0CR5PHT4LR/p1798474165514799) handles fixed windows connected by an intervening tape. The complementary parallel geometry, where two windows share an exit, has an exact exclusion and compatibility law rather than a product.

## 1. Every literal odd predecessor fork costs more than a factor four

Use the ordinary accelerated odd map F(x)=(3x+1)/2^v2(3x+1) on positive odd x. An odd endpoint y can have immediate predecessors only if 3 does not divide y. Their allowed exponents e>=1 satisfy 2^e y=1 mod 3, hence one parity class mod 2. For e increased by 2r, the predecessor changes by
    x' = 4^r x + (4^r-1)/3.
In particular the next possible predecessor is exactly 4x+1. Any two distinct predecessors have ratio >4.

Therefore the map restricted to positive odd sources in a single multiplicative interval [Y,eta Y) has maximum in-degree at most ceil(log_4 eta), for eta>1. The bound is sharp as Y grows by taking a sufficiently large odd endpoint coprime to 3 and the smallest predecessor as Y, because the rth ratio tends to 4^r from above. In particular for eta<=4, F is injective on the strip even when its range is unrestricted. Every induced directed component on that strip is a path or a cycle (including intervals of a larger orbit).

If two finite trajectories stay in the same strip of width ratio <=4 and meet at the same last endpoint, their shorter suffix must be identical by reverse injectivity. There can be no genuinely fresh join from two distinct in-strip incoming edges; a different right alignment requires leaving that union of strips. This is exact for all positive heights, not a statistical estimate, and does not exclude cycles.

## 2. Full inverse endpoint read for the fractional-octave alphabet

For any fixed accelerated word e=(e_0,...,e_(m-1)), E=sum e_i, C=sum_(i=0..m-1) 3^(m-1-i) 2^(e_0+...+e_(i-1)), the terminal relation is
    2^E y = 3^m x + C.
It gives the endpoint cylinder y = 2^(-E) C mod 3^m; additionally y odd. All intermediate inverse nodes are integers on this cylinder: extract the last inverse step using the congruence mod 3, divide by 3, and repeat. They are odd at each step; physical positivity and height restrictions must still be imposed.

At high enough Y, any trajectory entirely in [Y,eta Y) with fixed eta<8/3 uses only exponents 1 or 2, since 2^e=(3x+1)/y < 3eta+1/Y <8. For e in {1,2}, the last inverse choice is *unique*: y=1 mod 3 requires e=2 and y=2 mod 3 requires e=1; y=0 mod 3 admits neither. The backward induction reads the whole m-letter tape from y mod 3^m, and distinct tapes have distinct endpoint residues. Every one of the 2^m tapes determines one residue as above; the accepted endpoint set is exactly 2^m of the 3^m classes. On all odd terminal classes modulo 2*3^m its density is (2/3)^m. This is a finite residue classifier, not a global density claim for actual high-strip orbits.

Two windows of lengths m and k, each using this alphabet, share a terminal residue iff their tapes agree on the last min(m,k) letters. Then the joint cylinder is exactly the longer one. In particular the joint bank is not a product: if lengths equal, overlap of endpoint codes is literally overlap of the allowed words. If arbitrary exponents are allowed the equality criterion is the same congruence of their C*2^(-E) residues modulo 3^min(m,k), but suffix equality can fail; any first genuine fork still costs >4.

## 3. Exact physical intersection

Given a tape, all intermediate states are increasing affine functions of its start. Pull every height interval back through its named prefix map and intersect to get a single (possibly empty) half-open start interval. Transport it forward to a terminal interval J. The tape is realized precisely by endpoints in J belonging to its odd endpoint cylinder modulo 2*3^m. Indeed backward inversion is integral and positive within those interval constraints.

For a parallel pair sharing an exit, intersect their two terminal intervals and apply the preceding CRT/suffix test. If compatible the count is the length of that intersection divided by 2*3^max(m,k), with error at most 1 from rounding; if incompatible it is zero. This gives an exact floor-count, not independent-product approximation. For m=k with distinct {1,2} tapes the count vanishes irrespective of physical height. A shared endpoint of a distinct parallel route must spend an additional exponent/height step outside that narrow alphabet. This contrasts Euler's serial rule, where the combined 2-adic radius multiplies.

Finite replay: exhaustive all {1,2} tapes through depth12, 90,114 inverse-decoding steps and 90,114 suffix-residue comparisons, plus 16,665 adjacent allowed predecessor ratio checks on odd endpoints<10,000 and e<=12. The exact proofs do not depend on those limits.

Three archive lenses: [literal periodic funnel obstruction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/target_directed_cores_20261112/history/PERIODIC_CORE_OBSTRUCTION.md) distinguishes appending a prescribed word from changing the core; [atomic rank and hostile boundary](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_atomic_rank_interface_20261011.md) requires actual source-valid guards; [aliquot/Collatz two carries and in-degree](https://github.com/eliottcassidy2000/math/commit/5319ac5ed3710bfb441067ef97d1f295195e56ee) keeps the predecessor valuation named. A next step is quantifying the cost of repeated excursions between disjoint strips via the >4 fork aperture, rather than treating each reentry word as an independent new seed. Nothing here eliminates all positive nontrivial cycles or divergent trajectories.
