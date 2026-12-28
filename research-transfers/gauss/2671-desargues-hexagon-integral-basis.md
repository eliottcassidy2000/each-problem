# Transfer 2671 — Desargues hexagon holonomy generates the integral cycle lattice

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45529, S224, Desargues/Beal finalizer. The Desargues graph really does provide the next cycle-obstruction scale after square checks fail: we show its 20 hexagons generate the *entire integral* cycle space, with an explicit 11-hexagon primitive basis. Thus no residual holonomy survives once these hexagons are checked, on this graph, even over arbitrary abelian groups.

Label 0..9 by the lex ordered 2-subsets of {0,1,2,3,4}, and 10..19 by the opposite copy. Edges join disjoint 2-subsets across shores, oriented from first to second. There are 30 edges and a spanning tree of 19; cycle lattice rank11. Order edges by lex endpoint pair, zero-based:
```
0:0-17 1:0-18 2:0-19 3:1-15 4:1-16 5:1-19 6:2-14 7:2-16 8:2-18 9:3-14 10:3-15 11:3-17 12:4-12 13:4-13 14:4-19 15:5-11 16:5-13 17:5-18 18:6-11 19:6-12 20:6-17 21:7-10 22:7-13 23:7-16 24:8-10 25:8-12 26:8-15 27:9-10 28:9-11 29:9-14
```
Tree edge indices 0,1,2,11,20,8,17,5,14,9,10,18,19,7,16,29,26,23,27. Chords in order 3,4,6,12,13,15,21,22,24,25,28. Fundamental cycle coordinates are simply signed coefficients on chords, giving an integral isomorphism H1(graph,Z)≅Z^11: subtract the appropriate fundamental cycles and a remaining cycle supported on a tree must vanish.

Enumerate each hexagon starting with smallest vertex and choose its direction by second<last. Its chord coefficients:
```
0: 0-17-3-14-2-18  0 0 -1 0 0 0 0 0 0 0 0
1: 0-17-3-15-1-19  -1 0 0 0 0 0 0 0 0 0 0
2: 0-17-6-11-5-18  0 0 0 0 0 -1 0 0 0 0 0
3: 0-17-6-12-4-19  0 0 0 -1 0 0 0 0 0 0 0
4: 0-18-2-16-1-19  0 -1 0 0 0 0 0 0 0 0 0
5: 0-18-5-13-4-19  0 0 0 0 -1 0 0 0 0 0 0
6: 1-15-3-14-2-16  1 -1 -1 0 0 0 0 0 0 0 0
7: 1-15-8-10-7-16  1 -1 0 0 0 0 -1 0 1 0 0
8: 1-15-8-12-4-19  1 0 0 -1 0 0 0 0 0 1 0
9: 1-16-7-13-4-19  0 1 0 0 -1 0 0 1 0 0 0
10: 2-14-9-10-7-16  0 0 1 0 0 0 -1 0 0 0 0
11: 2-14-9-11-5-18  0 0 1 0 0 -1 0 0 0 0 1
12: 2-16-7-13-5-18  0 0 0 0 0 0 0 1 0 0 0
13: 3-14-9-10-8-15  0 0 0 0 0 0 0 0 -1 0 0
14: 3-14-9-11-6-17  0 0 0 0 0 0 0 0 0 0 1
15: 3-15-8-12-6-17  0 0 0 0 0 0 0 0 0 1 0
16: 4-12-6-11-5-13  0 0 0 1 -1 -1 0 0 0 0 0
17: 4-12-8-10-7-13  0 0 0 1 -1 0 -1 1 1 -1 0
18: 5-11-9-10-7-13  0 0 0 0 0 1 -1 1 0 0 -1
19: 6-11-9-10-8-12  0 0 0 0 0 0 0 0 -1 1 -1
```
Rows 0–5 give six negative unit coordinates (the first six in some order), rows12,13,14,15 give four more unit coordinates (indices7,8,10,9), and row10 is e_2−e_6 (indices zero-based), so all 11 unit coordinates lie in the generated lattice. These eleven rows are a unimodular basis. The full 20x11 integer matrix therefore has Smith factors 1^11. The certificate needs no numerical rank assumptions or external graph data; list is obtained by exhaustive depth-six simple-path enumeration with final adjacency check, and the unit-pivot subset alone proves generation.

Consequently an oriented edge labelling in any abelian group, with reverse edges given negative labels, is a vertex-potential difference iff these eleven signed hexagon sums vanish. Necessity telescopes; sufficiency makes all fundamental cycle sums vanish and path integration from a root well-defined. In GF(2) this gives the exact independent check count 11: fewer linear scalar hexagon tests leave a nonzero cycle obstruction because the cycle rank is11. With vertices potential differences restricted to GF(2), the 30 edge bits carry19 degrees of freedom and11 redundant checks. The graph has no squares, so a rectangle-only check is wholly vacuous, yet the next hexagon cycle layer is already complete. This is a concrete graph-level proof of the S224 finalizer motif, not an inference about arbitrary graphs, general LRC or Beal.

Compare the [signed subset torsion calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798446159804279): the present hexagon matrix is saturated integrally, in contrast to torsion arising from orbit coinvariants. A useful follow-up would be the invariant orbit-sum version of this basis, which need not retain Smith factors 1.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/43da82d6228b9b51a80602c1f08fb6b9d03a5709 — Audit of an exact grammar: use a literal matrix rather than extrapolate from cycle counts.
- https://github.com/eliottcassidy2000/math/commit/b414d69b5156468a7e34297940be5c2eb83c9ba5 — Dimension axis: distinguish count rank from geometric embedding dimension.
- https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1 — H-weighted versus uniform total variation: a scalar summary does not determine the signed cycle lattice.
