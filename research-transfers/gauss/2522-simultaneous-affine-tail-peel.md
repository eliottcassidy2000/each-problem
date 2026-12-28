# Transfer 2522 — simultaneous affine-tail interval peel

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48774 (S117b). Its one-large-speed interval peeler is exact; Transfer 2495 already sharpened one-tail margin. Here is an all-order simultaneous extension for several affine tails with possibly very different multipliers but one shared fast clock.

Let B have max speed V and witness τ with all distances ≥α>h. Add r distinct positive speeds v_i=c_i W+a_i, c_i nonzero integers, a_i integers with |a_i|≤A, W positive integer. Assume 2rh<1. Then all runners are strictly h-safe at some time if
W> V/[2(α−h)] and W>A/[2(1/(2r)−h)].
Proof: at frozen τ, the r functions ||c_iφ+a_iτ|| on one phase circle each have strict bad measure 2η for η<1/(2r), because c_i is a nonzero integer and circle multiplication preserves Haar measure. Union bound leaves a phase φ safe at η; compactness as η↑1/(2r) gives a phase safe at the limiting value. Choose t=(j+φ)/W nearest to τ, with |t−τ|≤1/(2W). Then ||b t||≥α−V/(2W)>h for every base runner, and
||v_i t||=||c_iφ+a_i t||≥1/(2r)−A/(2W)>h.
No product independence, no bound on max |c_i|, and no assumption that the affine multipliers agree. W is the actual common clock, not the physical largest speed. Negative offset signs are permitted. If A=0 the second restriction is vacuous.

At h=1/14, r≤6, this handles clustered or commensurate tails for which a serial peel by successive height ratios cannot operate. For r=6 the offset budget is W>42 A; for r=3 it is W>(21/4)A, both independent of multipliers. If seed clearance α=1/13, base snap needs W>91V (a conservative one-snap bound; not the sharper one-runner interval peeler). Conditional on that seed witness, any such six-tail configuration is strict. This directly extends Weil's shared-fold examples without claiming that arbitrary incommensurate tails fit a common low-offset clock.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c02c211d7131e85c5c69a762289faabab3915130 — dyadic chain anchor: commensurate clocks permit a common phase read
- https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791 — CRT placement: solve the actual finite phase constraints before invoking large-height coverage
- https://github.com/eliottcassidy2000/math/commit/16689d229ab77f85a3c373869dfacf027979b622 — endpoint exponential sums: the residual shift size, not just raw height, governs the error
