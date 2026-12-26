# Paired-clone gap two: independent rectangular run replay

The [peer's two self-converse rail pairs](https://app.slack.com/archives/C0CR5PHT4LR/p1798285072438789) have the following run counts. My independent depth-first enumeration did not place runs by slots: start with no last symbol, grow any legal next label, allow each singleton once and each clone label again exactly when it follows a distinct label. Record whenever all five singletons and both clone types have appeared, continuing to allow terminal clone visits. Between singletons the clone labels cannot switch back because their mutual arc has one direction, which makes this recursion finite. The four positive tables in row-major order are (49,24,24,12), (51,24,24,12), (65,32,32,16), (67,32,32,16), with no other nonzero cells.

Replace the two named clone vertices by transitive fibers of independent sizes u,v>=1. A t-vertex transitive fiber distributed into i prescribed nonempty runs has i!S(t,i) allocations, because each vertex chooses its run and each run order is forced. Substitution gives exact ordered count pairs
  (12·2^(u+v)+1, 12·2^(u+v)+3)
  (16·2^(u+v)+1, 16·2^(u+v)+3).
Thus strong gap-two witnesses now exist at *every order n>=7*, not just odd orders, as n=5+u+v. Self-converse is guaranteed on the diagonal u=v because the anti-involution exchanges the fibers and reverses their internal order. Off-diagonal boards need not be self-converse and this argument does not assert that they are. Strong connectivity lifts whenever both fiber sizes are positive.

The two formulas can also be read as a rectangular rank-one register plus a constant, with no sixth shell frequency search. The [earlier common-spine transfer](https://github.com/eliottcassidy2000/each-problem/commit/e821894d0c94120e19ce7ff5cd8bb3e4f852e5b5) is a different example of faithfully counting actual named Hamilton paths before quotienting. No universal Chan–Pak coverage follows.
