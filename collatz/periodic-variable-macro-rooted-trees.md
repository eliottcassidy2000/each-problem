# Every rooted Collatz macro tree can even use an ordinary periodic coloring

This strengthens the [binary trailing-zero construction](https://github.com/eliottcassidy2000/each-problem/commit/a60f9647e41b18f6c3de4808aed3aba2ef2f49b9): one and the same coloring is automatic in every integer base, because its period is finite.

## Two colors modulo nine

Set A exactly when n≡3 mod9 and set B otherwise. Use clocks r(A)=1 and r(B)=2, with both transitions to B. An odd multiple of 3 exits to a 3-unit. Even halving interchanges residues 3 and 6 mod9, while two even halvings fix each of those residues and fix residue 0. A then reaches B by one step; B never reaches A in two steps (an intervening odd step already left the multiples of 3). So the transient color can have the ordinary density 1/9 and require no unbounded valuation test.

## A general periodic realization

Given a rooted tree on h≥2 colors, reserve j=h−1 for the root and number the nonroot parents before their nonroot children. Set q=2^h−1. Modulo q the powers 2^j, 0≤j<h, are distinct and halving lowers the phase by one modulo h. For 3|n, say n has phase j if n/3≡2^j mod q. For a nonroot phase j≤h−2 use color j **only if** v2(n)≥j; send all other integers to the root. This is periodic with period 3q2^(h−2). Every nonroot color occurs by the Chinese remainder theorem, and the root includes all 3-units.

Use the parent-map clocks as before: root clock h; clock j−k for nonroot parent k; clock j+1 for a child of the root.
- A color-j seed with nonroot parent k takes j−k literal halves, lands at phase k, and still has valuation at least k.
- A child of the root either takes an odd step after its j available halves and exits to a 3-unit, or makes j+1 halves to phase h−1.
- At the root, if an odd step occurs before the clock expires, the result is a 3-unit (or was one already). Otherwise h even steps preserve the phase. Phase h−1 and residues outside the phase orbit stay root. A suppressed nonroot phase has valuation below its threshold and cannot go up under even steps.

This realizes arbitrary depth and branching with a finite modular observer. The state transition is still not invertible, and this does not decide whether a macro factor can have a nontrivial recurrent cycle alongside transients. No conclusion about ordinary convergence.
