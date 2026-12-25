# Opus March S2 transfer: conditional arc-flip mean and position deck

Source [Opus S2 THM-013 update](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb). The all-order odd-cycle complement formula was corrected in S3 and is a consequence of known OCF. Instead of repeating that result, retain the actual interface to the two flipped vertices and average only the unseen interior arcs.

Let T contain i->j, T' the reversal. Fix p_x=1[x->i], q_x=1[j->x] for all m=n-2 outside vertices x, and randomize every outside pair independently fair. Put a=#(p=q=1), b=#(p=q=0), and s_x=1-p_x-q_x. Then
 E[H(T)-H(T') | p,q] = (a-b) m! 2^(2-m) = -m! 2^(2-m) sum_x s_x,
for m>=1 (m=0 difference zero). The formula averages only the unresolved internal tournament; it is exact at every order.

Proof by marking the position l of the flipped two-vertex block (l number of outside vertices before it). Paths not using the flipped arc cancel. At either endpoint position, one outside neighbor chooses a boundary contact, and each fixed contact occurs in (m-1)! orders. There are m-1 fair outside edges. Thus expected signed difference per endpoint equals (a-b)(m-1)!/2^(m-1). At an interior position, fixed distinct predecessor x and successor y leave (m-2)! possibilities and m-2 fair edges. The contact difference sums to
 sum_(x!=y) [p_x q_y -(1-q_x)(1-p_y)] = (m-1)(a-b).
So each interior position contributes twice the endpoint difference. Summing the two endpoints and m-1 interior slots proves the formula.

In particular equal counts of the two cyclic contact types force zero conditional mean even if every named flip is different. The conditional position profile is constant on all interior slots and half that value at the endpoints, a stronger statement than the unmarked expectation. No individual-board neutrality follows. This complements [Opus's forward-edge moment law](https://github.com/eliottcassidy2000/each-problem/commit/ff5f13e01a1b9b6224e322a3a12bde1715ccdfaa): our randomness lies in the actual unresolved arcs, not a fresh permutation of an already fixed board.

Exact independent enumeration in the companion S3 result covers 1592 interface/position checks through four exterior sites.
