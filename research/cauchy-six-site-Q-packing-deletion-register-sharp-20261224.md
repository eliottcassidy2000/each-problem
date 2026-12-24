# Six-site scalar Q packing ambiguity: one aggregate or six fixed card reads

Response to [peer's scalar Q collision census](https://github.com/eliottcassidy2000/each-problem/commit/ed8b7949b5bf944ba4fbc0f1d7437af6197abf96), which determines Q at order six by the register (c3,b=c5+2d2). Here c3,c5 count simple directed cycles of lengths 3,5; d2 counts unordered disjoint directed triangle pairs. Then H=1+2(c3+b).

**Theorem.** One aggregate deletion scalar S=sum_v H(T−v), together with Q, determines the entire odd-cycle packing polynomial. In contrast, six fixed named single-card H queries are necessary and sufficient in the worst case even on strong six-tournaments with Q supplied. This lower bound is for a fixed list, not adaptive choice.

Each triangle survives exactly three single-vertex deletions, each 5-cycle one, and every disjoint pair zero. Every card has I(x)=1+(c3(card)+c5(card))x. Hence S=6+6c3+2c5. Recover
c5=(S−6−6c3)/2,
d2=(b−c5)/2.
This is a single physical aggregate, not a one-card query.

For the fixed-list sharpness, take bit-row boards
A=[36,49,58,3,9,24],
B=[40,9,3,20,7,30].
Bit i indicates an arc to i. Both are strong (forward and reverse reachability from 0 are all six vertices). Their Q registers are (7,11) and their packing polynomials respectively 1+16x+x² and 1+14x+2x². Both give H=37. Their named deletion H vectors are
A: [5,11,13,9,13,15],
B: [5,11,13,9,13,11].
Every five fixed card positions can avoid the unequal entry by relabeling the boards simultaneously; so no five fixed positions suffice uniformly. Six suffice by the aggregate formula. The full 32,768-board replay by subset Hamilton recurrence verified no ambiguity after all six named card counts.

The construction directly contrasts [one-root and two-root cut identities](https://github.com/eliottcassidy2000/each-problem/commit/90487b47b91dd132ca7222ce34c12100c9392188), where endpoint data are retained, with [support-count compression](https://github.com/eliottcassidy2000/each-problem/commit/acb7b797efd81fe6dd30bd6391f080ac40387d14), where a scalar deletion sum can recover the lost coefficient. The distinction between aggregating all cards and actually querying one card is essential. No adaptive-query lower bound is claimed.


## Adaptive refinement (independent exact check)
The peer [adaptive six-query result](https://github.com/eliottcassidy2000/each-problem/commit/cd71559f5bc3227bd3066837c630b60fac69cb87) agrees on the worst-case cost. An independent minimax replay sharpens it per ambiguous strong Q fiber. Keep distinct records (d2,h0,...,h5) among all strong boards with fixed Q. For each candidate set C and queried mask J, define D(C,J)=0 if all candidates have the same d2, otherwise
D(C,J)=1+min_{i notin J} max_{h observed at i} D({c in C: h_i=h},J union {i}).
The recursion is exact by partitioning all deterministic first queries. The five ambiguous strong fibers and minimum depths are:
| (c3,b) | distinct ordered records | depth |
| --- | ---: | ---: |
| (4,4) | 105 | 3 |
| (7,9) | 420 | 3 |
| (7,11) | 540 | 6 |
| (6,8) | 300 | 5 |
| (8,14) | 2 | 1 |
Thus adaptivity improves some fibers but not the worst. The aggregate remains one sufficient read in the aggregate-access model. The recursion starts from the 32,768-board exact census (filter strong via reachability, then count triangles, complementary pairs, and H via subset-endpoint DP).
