# A local turn forces a threshold collision in the adjacent Gilbreath row

This complements the [fixed-depth full-rank sweep on actual consecutive primes](https://github.com/eliottcassidy2000/math/blob/c1cb7acdd937b7555611f332f23533f4a21ef324/research/gilbreath_one_prime_run_joint_fold_threshold_full_rank_20261215.md). That construction builds monotone fold rows by geometric placement before applying its sieve. Here monotonicity is shown to be structurally necessary, and the first branching row has an exact generic cost.

## Every strict turn gives a separate lost comparison

Let R_(t+1)(i)=|R_t(i+1)−R_t(i)|. Sweep one common positive threshold on all within-row distances through row D, retaining names (t,i,j). The rank of the sweep is exactly the number of distinct positive distances: consecutive transition vectors have disjoint supports, the names that change at each distance, and the final empty flag vector allows the transitions to be recovered from the sweep.

If a=R_t(i), b=R_t(i+1), c=R_t(i+2) and b lies outside the closed interval with ends a,c, then

    ||c−b|−|b−a|| = |c−a|.

Thus the long edge (t,i,i+2) and the short edge (t+1,i,i+1) change together. Each strict turn gives a distinct pair of names, and **these pairs share no names** even across different rows: one member has index gap two and is used only as a lower-row member, the other has gap one and is used only as an upper-row member. Each pair therefore costs at least one independent direction. A distance zero cannot restore a direction: it contributes no transition. The exact rank is at most the total number of named edges minus the number of strict turns before depth D. Verified the loss bound on 2000 deterministic integer tapes. In particular if all named distances are positive and the joint rank is full, each row before D is strictly monotone. This is a necessary condition on actual prime rows as well as on abstract arrays.

## Exact generic defect when only the last input row can branch

Fix a nonempty open sign chamber of initial real tapes. Suppose rows 0 through D−2 are monotone (they may have different directions), and row D−1 has a fixed pattern of nonzero adjacent signs. Then, outside a finite union of proper hyperplanes in this chamber, the rank defect is **exactly** the number of turns in row D−1; there are no further forced collisions.

Indeed earlier rows have coefficient forms ±(Z−1)^t times their translate differences. Pairs within and across these rows have distinct forms up to sign, by exact order at Z=1 and then by the endpoints. Treat the variables in row D−1 as an intermediate tape U. Since the earlier rows are monotone, U is a global sign times the forward difference of order D−1 of the original tape. Comparing forms in U therefore corresponds to multiplication by (Z−1)^(D−1), which is injective on coefficient polynomials.

In U coordinates each lower distance is |U_j−U_i|. The final row entries are ε_i(U_(i+1)−U_i), where ε_i is the sign of this difference. A final-row distance between disjoint input pairs has four endpoint terms, all of magnitude one; its support determines the two pairs uniquely. A final-row distance between adjacent input pairs has a three-term coefficient of magnitude two at the middle if the signs agree, and collapses to the two outer endpoints if they disagree. Thus the only identities up to sign between the last two rows are precisely the turn pairs. No final-row form can coincide with an earlier-than-penultimate form: before reinstating the common factor (Z−1)^(D−1), its coefficients sum to zero, whereas each such earlier-row edge has total vanishing order at most D−1. All other equalities of absolute values or zeros are proper linear hyperplanes. This also gives full generic rank if all rows before D are monotone.

For a concrete increasing input, (0,8,11,18) has gaps (8,3,7) and row two (5,4). The one turn forces the only joint collision through row two: the distance 1 between outer gaps equals the distance 1 between the two row-two entries. The monotone chambers are not asserted typical under prime sampling.

## Readout boundary

The [parity cut-space obstruction](https://github.com/eliottcassidy2000/each-problem/blob/cfaf231228a26f4c721d03d1e78a9bbff47e72b4/gilbreath/overlapping-difference-flags-exact-cycle-obstruction.md) applies even at a fixed input with monotone rows; extra magnitude marks can break it. The obstruction here is different: a turn identifies two **magnitude transitions**, so making the threshold mesh finer cannot repair it. One must change the retained sign branch, label the threshold by row, or add a genuinely different read. No universal prime monotonicity or prime-2 wall result is claimed.
