# Pairwise ranking: named robustness is a score-gap/one-port law — transfer 1133

Source opus:2026-03-22:S168, math commit 24224de91482a3926095a2587652ae7f69e23355 (pairwise_ranker.py).

The archived ranking library calls H the number of total rankings consistent with every pairwise comparison. This is false: H counts orders with each consecutive comparison forward. On a complete tournament, an order with *all* comparisons forward exists iff the tournament is transitive, and then it is unique. A directed triangle has H=3 but zero completely consistent orders. With missing comparisons an empty digraph on n≥2 has H=0 and n! consistent orders. Counting actual consistent rankings on a partial digraph is counting linear extensions if acyclic.

For complete tournaments any minimum-feedback (Kemeny) order is a Hamilton path: a backwards consecutive pair can be swapped, reducing the objective by one while preserving every other pair order. The converse fails, and evaluating the Hamilton-count sensitivity is not the same as changing a chosen ranking or its optimum score. The archived `is_complete` only checks that every unordered pair was voted on; equal aggregate tallies can still create missing arcs. A strict complete-tournament certificate must check each vote comparison is unequal. In a partial board, ignoring missing/unresolved pairs gives the real disagreement objective; the archived penalty charges each missing unordered pair a constant one for every ranking.

## Exact adversarial Copeland robustness

Let score s_i be the number of wins. Fix a total tie-break priority, and let x be the chosen Copeland winner. For challenger y≠x define q_y=s_x−s_y+1[y has lower priority than x]. This is a positive integer and is precisely the required gain in y's score relative to x's. Put b_y=1[x beats y].

**Theorem.** The minimum number of distinct arc reversals needed to replace x as the chosen winner is

    R=min_(y≠x) (q_y− b_y·1[q_y≥2]).

Equivalently if x beats y the cost for this candidate is max(1,q_y−1), otherwise it is q_y. For an intrinsically unique winner, the robustness to losing uniqueness uses q_y=s_x−s_y; the robustness to losing the lead strictly uses q_y=s_x−s_y+1.

**Proof.** A flip avoiding x,y changes their score difference by zero. A flip with exactly one endpoint in {x,y} changes it by at most one; their mutual arc can improve y relative to x by two iff x currently beats y. The eligible improving one-unit arcs consist of x beating an outside vertex or an outside vertex beating y. Their number is

    L_y = s_x + (n−1−s_y) − 2b_y = n−1+s_x−s_y−2b_y.

They are distinct physical arcs. If b_y=0, then L_y≥q_y for n≥2. If b_y=1, then L_y≥q_y−2. Hence the necessary bound from the maximum possible score change is attained by choosing q_y one-unit arcs, or the beneficial mutual arc and max(0,q_y−2) one-unit arcs. The event that x ceases to be selected is precisely the union of these challenger events: it is irrelevant which of the challengers ends up selected.

This also gives an exact *weighted* version for arbitrary nonnegative per-arc reversal costs. For each y sort the L_y one-unit costs and compare the sum of the q_y cheapest with the cost of the beneficial mutual arc plus the sum of the max(0,q_y−2) cheapest. Infeasible options are assigned infinity; the minimum over y is the answer. No other edges can lower that minimum, since dropping a nonbeneficial flip cannot hurt attainment and cannot increase cost.

Thus score information plus a single named head-to-head bit per challenger suffices for the exact adversarial optimum, unlike a scalar H sensitivity. An arbitrary flip may change H without changing the winner, and converse boards can share H while having opposite winners.

## Exact independent replay

At all labeled complete tournaments of orders 2 through 5 (1,098 boards), computed the actual nearest board with a different Copeland winner by exhaustive Hamming-distance search over every possible orientation; the formula agrees in every case. The proof above covers all orders and all fixed tie-breaks. It does not assert that Copeland ranking solves Kemeny, or that a local Hamilton-count sensitivity orders those adversarial costs.

Related source charts: transfer 1126 (named score trajectory), transfer 1131 (true quotient Hamming metric); the present adversary is labeled rather than quotient-isomorphic.
