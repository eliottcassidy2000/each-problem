# The exceptional nearest pairs of the labeled two-endpoint skew code

This completes the small-order case of the [distance-three classification](https://github.com/eliottcassidy2000/each-problem/commit/7be20ede76c4481956ba8280f510a5b3ad112961). As there, let x be the signed difference of two tournament boards divided by two, s=Dx, b=(D^tD−2I)x, and write entries skew-symmetrically. A nearest difference has exactly three nonzero entries of b, one per unordered pair. Counts below distinguish x from −x; each such x is realizable by two sign boards, with arbitrary common signs off its support.

| Order | Type | Labeled signed differences | Physical changed edges |
| --- | --- | ---: | ---: |
| 6 | directed triangle reversal | 40 | 3 |
| 6 | triangle report, score change, abs(b)=(4,4,4) | 120 | 8 |
| 6 | triangle report, score change, abs(b)=(6,2,2) | 120 | 7 |
| 6 | matching report, score change | 120 | 9 |
| 7 | directed triangle reversal | 70 | 3 |
| 7 | triangle report, score change, abs(b)=(6,4,4) | 210 | 11 |

## Proof and reconstruction

Let G=supp(b). When G misses a vertex, the sparse-support argument in the linked proof gives s_i in {−2,0,2}, and rules out leaves. A three-edge G with no leaves is a triangle. If s vanishes, b=−2x and Db=0 forces one of its two directed circulations. Otherwise its vertices are a,z,c with scores +2,0,−2. Set B=b_ac. The divergence equations Db=(n−2)s force b_az=b_zc=2(n−2)−B. The sign constraints on x=(D^ts−b)/2 require B in {2,4,6} and b_az in {0,2,4}; the value zero is excluded by the prescribed support. This leaves B=4 or 6 at n=6 and only B=6 at n=7. Conversely these choices give x in {−1,0,1} on every edge, and Dx=s follows from DD^ts=ns and Db=(n−2)s. There are six assignments of the three named scores to each triple. There are 2(n−3) nonzero x edges going outside; the nonzero internal counts are respectively 2, 1 and 3 in the three exceptional triangle rows.

The only remaining G has no missed vertex; with three edges and n≥6 it is a perfect matching at n=6. The zero-report complement is connected, so s_i have one common parity by s_i−s_j=2x_ij on that complement. Matched endpoints have scores +a and −a by the divergence equation; a is a positive integer since its b edge is nonzero. For two distinct pairs with amplitudes a,a', the edge from the positive vertex of one to the negative vertex of the other is unreported, hence a+a'≤2. All three amplitudes therefore equal one. Conversely b has value +4 oriented from the plus to the minus endpoint on each matched edge, and zero elsewhere. Its reconstructed x is −1 on those three oriented edges and +1 on every other plus-to-minus edge, with all same-sign edges unchanged. This gives 9 changes and exactly 15·2³ signed differences.

Thus the order-six report can hide a whole signed bipartite pattern on nine edges; at seven it can hide eleven edits despite a triangular report. Neither phenomenon survives at order eight. This refines the ambiguity at three wrong or missing symbols; it does not weaken the distance-three decoding guarantee.

## Archive parallels
- [Flip witness cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): a sparse reported obstruction can require a witness on edges outside its support.
- [Fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9): the exact remaining margin matters; here the largest two-edge divergence is 10, attained at seven and insufficient at eight.
- [Prime-determinant collision](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): naming support does not recover the signed allocation; the same six-site triangle can carry two different magnitude profiles.

An independent exhaustive replay enumerated the three reported edges and their nonzero integer values in [−2(n−2),2(n−2)], used s=Db/(n−2), and kept exactly the ternary inverse vectors. It returned the table above and 112 triangle-only signed differences at order eight. The bound on b follows from the row of L: one ±1 term per adjacent edge and zero diagonal.
