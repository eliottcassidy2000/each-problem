# A dyadic zero row has an exact local-window threshold

[The earlier linear-window obstruction](https://github.com/eliottcassidy2000/math/blob/c2e895e4589b0e9a80dfac90fb4dae9f8637b6a5/research/gilbreath-linear-window-order-barrier-at-dyadic-depth.md) changes a positive fraction of a dyadic fold row while keeping every short word count. There is a different, exact endpoint: for deciding whether the whole row is **zero**, measuring through length one less than the fold depth can still fail, but at the depth itself a support test suffices.

## Rigidity and a stability bound

Let d≥2, and let V be any d-periodic tape over a finite alphabet. Call a d-window legal when it occurs in V. Every legal d-window contains exactly the same multiset of letters. Therefore if two legal d-windows slide into one another, the newly added letter equals the one removed. For an arbitrary tape U, write W_i for its window at i. Then

    U_i ≠ U_(i+d)  ⇒  W_i or W_(i+1) is illegal.

This holds without assuming U cyclic; count only sites where both windows exist. On a cyclic tape with B illegal windows, at most 2B of its lag-d comparisons differ. For a binary tape and dyadic d the exact integer adjacent-absolute-difference row is U_i XOR U_(i+d), so this is an integer row bound, not merely a parity argument. Adding one to each input to obtain positive half-gaps leaves that row unchanged. For nonbinary input the lag implication still holds but the fold identity is not asserted.

If B=0 the tape is d-periodic and one window identifies it as a rotation of V. One can even recover the phase up to actual rotational symmetry from d−1 initial letters: those letters determine the remaining letter by the known multiset; equivalent rotations are identical as periodic tapes. Hence a histogram of length-d words that agrees with a d-periodic reference forces the entire zero-row conclusion, though in fact only the reference support, or the common window multiset, is needed.

## One fewer letter is insufficient at every depth

Use circumference 2d. Put the two ones at positions {0,d} in V and at positions {0,d−1} in U (indices modulo 2d), with zeros elsewhere. For every length j≤d−1 no cyclic window of either tape contains both ones. For each possible position of a one in a length-j word, its singleton word occurs twice. The all-zero word occurs 2d−2j times in both. Nevertheless V is d-periodic and U is not: the supports of U and its d-shift are disjoint, so its lag-d row contains four ones. For dyadic d this proves sharpness of the threshold d for deciding whether a row vanishes in the cyclic binary model. The four exceptions here do not claim the positive-density loss of Shannon's shorter-window construction.

A finite noncyclic test with the same sharp threshold is also possible. For d≥3 read each clock as a linear word of length 2d+d−2 by appending its own first d−2 letters to a complete period. Then the ordinary length-(d−1) window multiset is exactly its cyclic one. The shorter window counts need not match in this representation because the extra boundary windows can differ; the length-(d−1) histogram itself suffices to exhibit the information loss. The first 2d lag outputs can always be obtained by reading the clocks periodically.

## What remains arithmetic

This pins down the window length needed by **this zero-row test**, not a sufficient level of word statistics for Gilbreath. Actual gaps are nonbinary, and even binary output would need the appropriate boundary read. The proof uses the [staircase address versus survival atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md) to keep the lag and the height separate. The older [clock versus cokernel example](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) likewise distinguishes returning marks from an apparent period; here the additional multiset is sufficient in a marked window. In the [tournament chronology sidecar](https://github.com/eliottcassidy2000/math/blob/a5c745fecc97e15773713438c51ffc787ff4f615/research/tournament-circulation-entropy-and-gilbreath-order-sidecar.md), the transition counts alone leave many lag reads unresolved; the sharp threshold here supplies a concrete example of the necessary increase in order. None of these supplies a real-prime frequency estimate.
