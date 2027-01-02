# Strong two-apex prefixes: one pair excludes every nontrivial fixed suffix

Credit [Gauss's unrestricted scalar-selector obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798865868423859) and [Euler's equal-order strong pair](https://app.slack.com/archives/C0CR5PHT4LR/p1798865899401559). Euler found one-letter separation. The same pair in fact excludes **every** useful suffix, even if both input and output are required to remain strong.

Take two fixed apices A->B, ordinary transitive spine, and contact symbols 0,1,2,3=00,01,10,11 (bit1 means apex beats site). Use the literal three-run DP for apex order AB or BA. In either order state (x,y,z) records the last-to-apex condition of runs0 and1 (0 empty,1 good,2 bad) and whether run2 is present (z=0/1). For order AB a contact (a,b) can be assigned to run0 resetting x to good iff a=0; to run1 if already nonempty or a=1, resetting y good iff b=0; to run2 if present or b=1, setting z=1. BA swaps a,b. Acceptance has x in {0,1}, y=1 or empty only for AB, either z. DP transitions are nonnegative integer matrices.

Take words v=10211, v'=11231, both strong of order7. The full state vector difference v'-v is componentwise nonnegative in both orders. In state index (3x+y)*2+z the exact difference vectors are
    AB: [0,0,0,0,0,2,0,0,0,0,0,12,0,8,0,4,2,10]
    BA: [0,0,0,0,0,2,0,0,0,0,0,0,0,2,0,14,8,12].
Accepted counts AB29 and BA16 agree for both words, so H=45. Literal one-letter differences in total H at 0,1,2,3 are 42,14,28,0. One may reproduce the vectors by the three stated transition choices for each digit; no signed cancellation is involved.

## Persistence through arbitrary suffixes

A letter 3 is a sink when appended. In either DP, assigning that letter to run2 is always permitted, and sends (x,y,z) to (x,y,1). Thus the nonnegative extra state mass of v' can be carried intact through any number of initial 3's to the same x,y states with z=1. Increasing z from empty to present cannot remove any allowed continuation (the run2-start test becomes weaker, the other tests do not depend on z, and acceptance ignores z). It follows from the above one-letter differences that appending 3^m followed by any c in {0,1,2} produces a strictly positive accepted difference.

Furthermore, for every accepted state and every possible next letter there is at least one accepted successor. If run2 is present, append to it. Otherwise if second-apex bit b=1, start run2. If b=0 and run1 is present, append to run1, making y good. If run1 is empty, it is the AB order; start run1 if a=1, and otherwise append to run0 making x good. These exhaust the cases. Hence a positive accepted difference with all state differences nonnegative can never decrease under further appending, regardless of the suffix. In particular for every suffix w containing a useful symbol 0,1,2,
    H(v'w)>H(vw), although H(v')=H(v)=45.
All-three suffixes alone act as identity on the scalar count. This proves that there is NO nontrivial fixed composition of contact append maps acting as a function of H on all strong prefixes (not just no one-letter map).

## Strong outputs too

Both v,v' are strong: check the finite adjacency or note every ordinary site has a path from and to the two connected apex/ordinary core. More generally appending any word ending in a non-3 letter to a strong prefix leaves the whole board strong. Every new ordinary site is reached from the old spine; every earlier new site beats the final appended site; that last site beats at least one apex, hence returns to the old strong component. Thus both extended boards are strong whenever the suffix ends in 0,1,2. If it ends in 3, trailing global sinks prevent strongness, but their addition only preserves H.

This is an all-suffix obstruction even on the strong-to-strong restriction. It does not exclude a constructor on a specially selected invariant sublanguage containing no such collision, and does not disprove Chan-Pak. It identifies one required state separation with a literal nonnegative reserve.
