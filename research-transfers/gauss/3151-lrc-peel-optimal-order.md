# Optimal ordering of the conservative multi-comb peel

Source [S14](https://github.com/eliottcassidy2000/math/commit/6e316ece814f1aa7b9916963b7fa1ec9e16baeac) gives formal damped peel. Let p=1-2h in (0,1), c>0, initial live mass L and K interval components. At each new speed w, safe mass is at least pL-cK/w, and the component cap grows by at most w: on the circle each of the w new danger arcs can split a component into at most two, increasing count by at most one. This holds with degenerate components omitted when measuring positive mass. The sharp per-interval constant c=2h(1-2h) is available from the oscillation of the periodic centered-comb primitive; the archived 4h is also admissible.

For a prescribed list w_1,...,w_m, iterating this pessimistic component cap gives
 L_final >= p^m L - c sum_{i=1}^m p^{m-i}(K+sum_{j<i}w_j)/w_i.
**The conservative bound is maximized by ascending speeds**, with strict improvement for each inverted distinct adjacent pair. For u<=v at any adjacent positions, given current cap K', the two-step error difference (u then v minus v then u), after removing the common positive scaling, equals
 c[(p-1)K'(1/u-1/v)+u/v-v/u] <=0.
The later component cap is independent of pair order, so adjacent swaps prove global optimality.

This differs from assuming actual intermediate components are independent. It is an exact optimization of the scalar pessimistic tariff only. If actual physical endpoint counts are available, use them with the exact boundary intersection ledger instead; that may select another order because this proof only compares the universal cap. This explains precisely why choosing the far peel schedule in order of increasing velocity is sound when using the archive's recursive worst-case estimate, but does not establish positivity of the finite core or all mixed-height cases.
