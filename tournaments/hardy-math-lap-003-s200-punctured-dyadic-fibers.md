# Archive rotation 3/367 · S200 — punctured dyadic word fibers

Pinned [S200](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S200.md) and [sharp dyadic fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/sharp-dyadic-fibers/PROOF.md) prove the sharp contiguous O/Z word fiber parity by matching counts in the square of a path.

**New:** allow arbitrary fixed O/Z slots (a named puncture mask), with free index set I along a retained-root block. For either physical closure F or G and precision r≥1, put L=2^r−2. On the induced square-path graph on I, join free positions of difference 1 or 2. If |I|=L, every odd residue fiber modulo 2^r has the same parity, namely the perfect-matching parity of that induced graph. With |I|>L, all residue fibers have even size. Furthermore if the binary adjacency matrix of this induced graph has rank at least L, all residues occur, regardless of prescribed letters at the other slots.

Proof: the odd quadratic coefficients of P=(H−H(0))/2 in the inherited physical polynomial are exactly the square-path edges. Fixing bits outside I changes constants and linear terms but not the free-variable quadratic support. The top-degree residue-indicator argument in S200 applies directly: at critical L, coefficient of all free variables is the perfect-matching parity; above L it is zero. Over F2 the adjacency matrix is alternating, and elimination by paired pivots gives a nonsingular principal submatrix of every even size ≤ rank. For detail, a nonzero off-diagonal pair gives an invertible 2×2 principal block; take its alternating Schur complement, recursively select the remaining principal pivots, and use the block determinant identity to recover a nonsingular submatrix on the selected original indices. Fix all other free slots. Its L×L determinant equals the square of its Pfaffian; over F2 this is exactly odd perfect-matching parity. The critical subcube therefore hits every residue, certifying nonemptiness of the full cube.

## Linear-time parity check on ordered free slots

Write a_0<...<a_(k−1) for the free positions. Let f(i) be perfect-matching parity on the suffix starting at i; f(k)=1, f(k+1)=0. The only possible mates of the first position are the second (if gap≤2) or third (if both first gaps are 1). In the latter case the second has to pair with the fourth, which exists and must be immediately consecutive. Consequently

```
f(i) = [a_(i+1)−a_i≤2] f(i+2)
       XOR [a_(i+3)−a_i=3] f(i+4),
```

with terms omitted when indices are absent. In the unpunctured case this is the familiar Fibonacci perfect-matching count parity; it retains spatial holes on general masks. Tested all critical masks of sizes 2 and 6 within length 2..12 with alternating fixed letters, both physical closures F and G: **4,004 full word-bank replays**, all residue fiber parities match.

## Scope and bridges

The [abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md) distinguishes marked coordinates from information lost in a quotient. The [numerology 43 rebasing entry](https://github.com/eliottcassidy2000/numerology/blob/main/43/README.md) gives a related caution about physical source address changes; it is not a second proof. The [translation: dual divisor incidence to one-error read](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/dual-divisor-incidence-to-one-error-read.md) is a separate rank-with-named-cells motif. The explicit alternating quadratic support here gives a concrete dictionary from punctured dyadic source words to binary principal-minor certificates. This is not arbitrary-tournament rank equivalence.

Rank is a sufficient modular-surjectivity certificate, not claimed necessary for actual presence of every residue. The ordinary-height barrier from S200 remains in force; no exact odd-count coverage or unlabelled multiplicity theorem follows. Next S201, index216.
