# Transfers 803–805: equal-range staircase tiles can have opposite average value

Sources [S20am](https://github.com/eliottcassidy2000/math/commit/bc6aa9b303c18717028abfbd49e4c9fcf9fde26b), [S20an](https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383), [S20ao](https://github.com/eliottcassidy2000/math/commit/3b5d274e974de9b2d4a880def339835b4da133f5). The first is a finite output-information calculation on 64 staircase charts; the others reframe the isolated flip count as information from a comparison. The isolated increment 2^d established for the transitive board is an integer Hamilton-count change, not an entropy and not a query-optimality theorem.

Let the adjacent spine 0→1→…→n−1 be fixed and all other arcs be independent and fair. Put μ=n!/2^(n−1), the unconditioned mean. For a chord e=(a,b), a<b−1, let Δ_e be the mean change in H when its forced orientation is reversed (backward mean minus forward mean, other chords still fair).

**Equal-range opposite signs.** For all sufficiently large n the two gap-two chords below have opposite Δ_e:
```
Δ_(0,3)/μ = 4/(n)_2 + O(n^(-3)),
Δ_(1,4)/μ = −4/(n)_4 + O(n^(-5)).
```
The reversal that creates more paths on the isolated transitive board need not create more on an averaged staircase. Already at n=6 the two exact changes are +3 and −1/2, respectively; at n=8 they are 3344/128 and −120/128. No stochastic ranking model is needed for this counterexample to a range-only average rule.

## Exact signed spine-subset formula

Write X_e=+1 for a forward arc. The Walsh coefficient of H/μ on a set F of j edges vanishes unless F is a disjoint union of even-length paths: higher degrees or cycles cannot occur in a Hamilton path, and reversing an odd path cancels. In the nonzero case its value is 2^c sgn(F)/(n)_j, where c is the number of components and sgn(F) is the product of forward/backward signs along them. Each even component can be traversed in either direction with the same sign; contracting the named blocks gives the factorial denominator. Therefore
```
Δ_e/μ = −2 Σ_(S subset of spine) [2^c sgn(S+e)/(n)_(|S|+1)],
```
with the zero convention above. Only the coefficient containing e survives the reversal and the averaging over other unpinned chords. This is a pointwise signed derivative of the fixed-spine chart, not the [existing unmarked spine size-bias law](https://github.com/eliottcassidy2000/each-problem/commit/2c0b195bdf25f969115ca9c08c7fa968350eb8ae).

For e=(0,3) the three possible adjacent wedges have signs −,−,+ when the chord points forward, so the degree-two numerator is −2. For an interior chord such as (1,4) there are four wedges with signs +,−,−,+, so its degree-two coefficient vanishes.

At degree four for e=(1,4) use n≥8:
1. If all four edges are one path, split three spine edges between the two chord ends. For lengths at the two ends (0,3),(1,2),(2,1),(3,0), the signed sums for the available orientations are respectively +1,+1,+1,0. To check: orient the chord forward, and a spine run extending right from the left endpoint or left from the right endpoint contributes (−1) to the power of its length. A run hitting the other endpoint or touching the other run is disallowed. The four choices summarized above give 2·3=6 after orientation multiplicity.
2. If there is an independent two-edge spine block, the four chord-wedge choices (left of 1, right of 1, left of 4, right of 4) leave respectively n−7,n−7,n−7,n−8 placements for that block. The signed sum is −1, giving −4. Thus the net degree-four numerator is +2, proving the displayed leading response.

For the remainder, if the component with e has 2r edges it consists of two spine runs of total length 2r−1 attached to the ends of e, with O(r) choices of lengths and directions. The other components use 2(k−r) spine edges in even runs, hence at most k−r independently placed blocks. For all k the degree-2k numerator is bounded by C^k k² n^(k−1): sum over lengths (at most exponentially many subdivisions) and choose a start in [n] for each remaining block. Since (n)_(2k)≥(n/e)^(2k), levels k≥4 contribute O(n^(-5)) in total. At k=3, only an e-wedge and two disjoint spine wedges could contribute order n^(-4). For each of the four e-wedges the two other wedges have n²/2+O(n) placements: only O(n) pairs touch a forbidden endpoint or each other. The common leading term cancels by the four e-wedge signs, leaving O(n^(-5)). This justifies the sign for fixed interior endpoints without assuming a bound from finite charts.

External check: a weighted last-vertex subset recurrence uses weight 2 for forced forward edges, 0 for their reverses, and 1 for every unpinned direction, then divides by 2^(n−1). For n=5 the original 64-chart histogram is indeed (1,3,10,18,11,13,8) at H=(1,3,5,9,11,13,15). Its output entropy is 2.5126 bits under uniform charts, and the complementary 3.4874 bits are conditional ambiguity, not external noise. The information capacity of a deterministic chart with freely chosen input distribution is log₂7, attained by making its seven outputs equiprobable.

## What the comparison analogy does not establish

A binary noiseless comparison contributes at most one bit of Shannon information under every prior, and under the uniform ranking prior every initially named pair has exactly one bit, regardless of label distance. Under a prior supported on a known baseline order and its one named adjacent transposition, all other comparisons have zero information; the one adjacent query reveals the entire prior bit. In deterministic exact sorting, verifying a proposed order requires comparing every adjacent rank pair in that order: otherwise swapping that adjacent pair preserves every observed comparison. Thus an isolated tournament flip sensitivity cannot imply a universal long-range-first schedule. The common tournament-tree solutions to the classic puzzles rely on partial-order certificates and specific decision models, not on summing 2^d weights.

## Cross-links

- [Apex degree-conditioned cover response](https://app.slack.com/archives/C0CR5PHT4LR/p1798268890965749): coefficients under conditioned arc sampling preserve named intersections. In the staircase response the named spine fixes which signed shell terms survive.
- [Even-run handle derivation](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665): even-run sign bookkeeping survives; the later [controlled shell tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) explains why a finite first layer is not a whole asymptotic on its own.
- [Band-zero divisibility](https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873): a zero first read leaves a higher signed bank. An interior chord has an exact wedge cancellation but a definite quartic response.
- [Address derivative atlas](https://github.com/eliottcassidy2000/math/commit/63142f29d985297f3cf7e158e4e6abbb67c03d89): keeping the endpoint address distinguishes two equal-range chords; the span is not a complete coordinate.
