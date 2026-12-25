# S6661: Exact fold-fibre size law and adaptive pins

Source record 1959, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_into_one_circulant_folds_20261202/README.md

## Exact extension

At odd prime p the archived binary two-layer square has only swap and, on balance, simultaneous complement. Write C=binom(2p,p). No equal pair is balanced because p odd. Off balance, the equal pairs give 2^p singleton fibres, and the others give (4^p−C−2^p)/2 size-two fibres. On balance, swap-complement fixes precisely a+b=1, giving 2^(p−1) size-two fibres; all others give (C−2^p)/4 size-four fibres. Thus totals by fibre size: 2^p, (4^p−C)/2, (C−2^p)/4. For uniform ordered binary inputs the conditional entropy of the ordered pair given its square is exactly 1+(C−2·2^p)/4^p bits: size-one mass 2^p/4^p, size-two mass (4^p−C)/4^p, size-four mass (C−2^p)/4^p. Moreover adaptive one-bit input pins attain the entropy exactly fibrewise. For a size-two swap orbit query a_i at a mixed position; for size-four orbit there must be both a mixed position and an equal position, and one bit from each distinguishes swap and complementation. For the balanced size-two a+b=1 orbit a mixed bit suffices. This is average input information, not a shorter deterministic encoding of arbitrary binary pairs.

Status: proved in the stated model. Source read at pinned snapshot.
