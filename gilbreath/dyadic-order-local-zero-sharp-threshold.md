# Exact local-word threshold for the zero dyadic row

At depth d=2^r, integer absolute differences of a binary tape reduce to x_i XOR x_(i+d). [Hadamard's linear-window construction](https://github.com/eliottcassidy2000/math/blob/c2e895e4589b0e9a80dfac90fb4dae9f8637b6a5/research/gilbreath-linear-window-order-barrier-at-dyadic-depth.md) shows that many short ordered statistics can miss that comparison. The zero-row question has a different sharp threshold from recovery of the row density.

## Exactly d for recognizing zero against a d-periodic reference

Suppose the reference is d-periodic. Among its length-d words, a prefix of length d−1 has a unique completion: every length-d word has the same letter multiset, so the first d−1 letters determine the final one. In particular the graph that joins length-(d−1) words by a shift and appending one permitted letter has outdegree one on the reference states. The successive length-d windows of any candidate with support contained in the reference d-word support follow that deterministic graph. Its first window occurs at some reference phase, and every later letter is then forced at that same phase. This works on a finite candidate with at least d letters too: it is a segment of a shift of the reference. It applies to any alphabet as a word fact.

Therefore among cyclic binary tapes, the complete length-d word bag decides whether the dyadic row is identically zero. In fact sharing just the support with a zero-row reference suffices. Equivalently each length-d window has the same number of ones iff the row is zero: the window count changes upon a one-position slide by x_(i+d)−x_i. This gives a cheap single-statistic criterion from the full bag without reconstructing the phase.

**Sharp threshold.** For d≥2 use two clocks of length 2d, each with exactly two ones. In B put them at positions 0 and d; in A put them at 0 and d−1. Circular distances between successive ones in A are d−1 and d+1. Every window of length at most d−1 contains at most one one for both clocks. For length k≤d−1, each pattern with a one at a specified position is seen exactly twice, and the zero word occurs 2d−2k times. Yet B yields a zero row, whereas A yields four ones at depth d. Thus d−1 does not suffice, even though it is one short of the full lag.

## At d, general nonzero density still is not determined

Use clocks of length 2d+2. In C put ones at 0 and d; in D put them at 0 and d+1. All successive-one distances are at least d in both clocks. Hence their word counts through length d coincide by the same single-pulse count. At lag d, C has one ordered equality of ones across the lag, and D has none. Consequently C yields two ones at depth d and D yields four. Length d+1 is always sufficient to count the number of ones in the output by tallying the endpoint disagreements of each word. So d+1 is the sharp general frequency threshold.

The examples are synthetic half-gap tapes (translate symbols to 1 and 2 if desired); no consecutive-prime realization is asserted. Near the longest unresolved window, the displayed mismatch is sparse; it does not replace the separate linear-fraction, positive-density obstruction.

## Robust corollary from the same local bag

If all but ε of the d-windows have one common Hamming weight, the depth-d output has at most 2ε fraction ones. Indeed each output one is a change between adjacent window weights and touches an exceptional window. Equivalently, every change connects even and odd window weights, so the bound can also be written 2 times the smaller of the two parity masses. The factor two is sharp: on the length-2d clock A above, precisely one window has weight 0 and one has weight 2, while the other 2d−2 have weight 1, and the output contains four ones. This is a sufficient estimate from local weights, not a recovery formula for arbitrary word bags of length d.
