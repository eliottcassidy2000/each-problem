# 248-gap guard: an upper bound is doing real work

For the original stepped guard around the depth-172 row at prime 191,913,031, independent mod-four steps in both directions at all 31 hot positions require eight exact named height reads, rather than two under the corresponding downward-only model. The minimal banks fix +11,+43,+96,+97,+98,+107, one of +16/+17 and one of +104/+105.

If only +98 and one of +16/+17 are fixed exactly, the original guard can still be certified by imposing the reference upper bounds at +11,+43,+96,+97,+104,+106,+107; all seven remain free to drop by four. Replacing the +104 bound by the +105 bound fails. This is a finite magnitude-envelope theorem, not an arithmetic derivation of the envelope.

[Proof, four-site obstruction and exact replay](https://github.com/eliottcassidy2000/math/blob/a9bad258f325a7045d59aa9fbd6c3569fa4b7ef7/research/weil_gilbreath_248_guard_bidirectional_steps_eight_exact_marks.md).
