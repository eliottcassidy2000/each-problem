# Separate cycle and unused marks as a nearest-neighbor dimer decoration

Use the [weighted bridge bijection](https://github.com/eliottcassidy2000/each-problem/commit/dfe50b9afe840504ad2ba738212760a7252cd4c7), with the following choice of its fixed-order matches. Decode an ordinary tiling of length 3k−1 from its final boundary using the two nominal states Q (length L) and E (length L−1). Each row's old carrier determines the previous nominal state: O is read as nominal Q. The tag requested at the previous block is O precisely when the old carrier is O, independent of whether the current nominal Q is actually Q or O. Thus the tag need not be stored in the tiling; it is the instruction of the immediately newer block.

For each block let a=1 if its old carrier is O, let b=1 if changing current Q to actual O loses one cycle, and let c be the raw cycle increment at nominal state (all E increments are zero). With M monomino and D domino, the exact decoding table is:

| New nominal state | Boundary extension | Old carrier | a | b | c |
|---|---|---|---:|---:|---:|
| Q | MMM, no crossing | Q, unused triangle | 0 | 0 | 0 |
| Q | MD, no crossing | Q, local triangle | 0 | 1 | 1 |
| Q | DM, no crossing | O, odd return | 1 | 1 | 1 |
| Q | crossing D then MM | E, short return | 0 | 0 | 1 |
| Q | crossing D then D | E, long return | 0 | 1 | 1 |
| E | MM, no crossing | Q | 0 | 0 | 0 |
| E | D, no crossing | O | 1 | 0 | 0 |
| E | crossing D then M | E | 0 | 0 | 0 |

At the base block a=0, Q uses b=c=1 for the dimer and b=c=0 for the two monominoes, and E uses b=c=0. At the terminal block there is no actual O request; set a_(k+1)=0. In the long return branch the matched odd port is a path through all the new vertices, so changing Q→O removes a cycle. In the short return case the odd port starts with a singleton and leaves the crossing cycle intact, so Q→O consumes an unused vertex instead. The other branches follow immediately from the explicit match table.

The exact separate marks of the pack encoded by a tiling are
`cycles = Σ_i (c_i − b_i a_(i+1));  unused = 1 + number of monominoes − cycles.`
This is a radius-one rule on the aligned block instructions (not on individual monomino tiles). It sharpens the minimal-hidden-tag observation: one does not assign extra decoration choices to tilings; the decoration is derived from a nearest-neighbor interaction. An independent monomino weight, or an independent dimer weight, cannot capture that contact. The rank-three transfer with generic weights is consistent with a two-state tiling with a one-block lookahead, not with independent tile weights.
