# Exceptional ±1 rainbow seams: temporal gaps and the optimizer census

Let N=qd+r, d≥2 and r∈{1,d−1}. For q≥1, among the optimal indexed d-label words with d−1 bad length-d windows, the exact number with k bad runs is

    (N d! / k) binom(d−2,k−1) binom(Q,k−1),

where Q=q if r=1 and Q=q−1 if r=d−1. For d=2 both formulas give only k=1. Thus the total is (N d!/(d−1)) binom(d+Q−1,d−2). In particular at fixed d≥3 and q→∞, the proportion of optima with all d−1 defects isolated is

    1 − (d−1)(d−2)/Q + O_d(Q^−2).

This independently gives the exceptional rows complementary to the [interior remainder rigidity](https://github.com/eliottcassidy2000/each-problem/commit/09a9ba44622a207e2e5e343831da480f4fc5459d), and agrees with the [peer exceptional census](https://app.slack.com/archives/C0CR5PHT4LR/p1798492483455149).

## Physical slot order and run timing

Cut the slot register at the [unique uncharged edge](https://github.com/eliottcassidy2000/each-problem/blob/dbddf4856f4de3e98e0f834768dd430b7e9aa685/research/exterior-clock-exact-cyclic-rainbow-defect.md). The k repair intervals partition its d−1 internal edges, sharing only endpoint slots. Use the map from index mod d to the label in each good window. Its successive transition permutations compose in chronological factor order (ordinary rightmost-first action) to slot shift −r.

Restricting the final cycle to one or two consecutive repair intervals by deleting off-interval entries from its cycle notation drops the other repair factors. To see this, remove the endpoint intervals of the path in order. Each endpoint factor shares only the hinge slot with the remaining factors, so its private slots are either an excursion out of and back to the hinge or disjoint cycles, both deleted by restriction. Thus each repair factor is the induced local ±1 cycle. Comparing two adjacent factors at their shared hinge forces their order: ascending spatial order for the positive final slot shift (r=d−1), descending for the negative shift (r=1).

Let e₁,…,e_k be the positive lengths in edges of the chronologically ordered repair intervals, with sum d−1. Let δ_i be the distance from the i-th pre-repair good start to the next, wrapping across N, so δ_i≥e_i+1; the repair itself consumes e_i+1 steps. In ascending spatial order the next interval starts at the last slot of the current one. Thus δ_i=e_i+d t_i with t_i≥1, including the wrap because r=d−1. The sum forces Σt_i=q. In descending spatial order the next interval starts e_(i+1) slots back. Thus δ_i=d t_i−e_(i+1), with t_i≥1 and Σt_i=q+1. For k≥2 the lower bound δ_i≥e_i+1 follows from e_i+e_(i+1)≤d−1; for k=1 it follows directly from δ₁=N.

Conversely these data determine actual word labels from any initial d-label permutation: between repairs append the departing label, and during each repair append the permutation of the departing run given by the corresponding local cycle. Every proper prefix of that run fails to preserve its prefix label set, giving exactly e_i bad windows. The composed slot shift gives the periodic closure. Choose any of N sites for the first pre-repair start, choose the alphabet permutation and edge-length composition, and choose the positive t-composition. Each word was counted once per selected first run, so divide by k. Vandermonde gives the sum. The stated asymptotic follows since the ratio of the k=d−2 contribution to the k=d−1 contribution is (d−1)(d−2)/(Q−d+3), with all smaller k contributing O_d(Q^−2) relative to the top term.

Independent replay enumerated 448,359 canonical suffixes with an initially specified good window for d≤7, N≤d+8 (limit 3 million suffixes per case). It agrees with the total formula in 21 tested pairs. This census does not optimize the joint lower-rank profile.
