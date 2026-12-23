# Math archive transfer 5188–5190: a physical four-level Bayes obstruction

- **5188 / S168:** [scheduled reversible cellular lift](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S168.md). A six-state physical cover retains a controller and a marked module order; it is not an autonomous tournament dynamics.
- **5189 / S169:** [quadratic guard collision lattice](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S169.md). Six literal evaluation states give an index-64 lattice and an optimal local test over characteristic zero and odd characteristic, not a global inverse.
- **5190 / S170:** [primitive reset gaps](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S170.md). The inherited C/D guard has two primitive rank-losing gap lengths; full pointed derivatives can retain information erased by the three-coordinate transfer.

## A genuine four-cycle is required

The [three-level sign theorem](https://github.com/eliottcassidy2000/each-problem/commit/e71746cf47b3eb469be255b416b95124385db649) does not extend to a decoder that optimizes through score-preserving triangles, even with plateaus. For the labelled score vector (1,2,2,3,3,5,5) there are 96 boards. In increasing score-level order A,B,C,D the posterior-mean numerators (denominator 96) are

    W_AB=−40, W_AC=−64, W_AD=−88, W_BC=−36, W_BD=−80, W_CD=−68,

with W antisymmetric. The board of mask 1032 (zero-based names, lexicographic unordered pairs and bit 1 for the forward arc) has cross-win matrix

    [0,0,1,0; 2,0,0,1; 1,4,0,0; 2,3,4,0].

A gain cycle lists directions to *add*, requiring at least one existing opposite arc on each step. The only feasible triangles on three distinct levels are A→B→C→A and B→C→D→B, with signed gains −12 and −24 on the numerator scale. Triangles on fewer levels preserve the entire cross-win matrix and hence may never change those feasible gain options. But there is a literal directed four-cycle 0→4→1→6→0. Reversing it yields mask 288 with the same scores, realizes the gain directions D→B→C→A→D, and improves expected Hamming loss by 20/96=5/24. Thus no monotone triangle path ever takes the first improving step. This strengthens [Heraclitus's distinction between objectives](https://github.com/eliottcassidy2000/each-problem/commit/4b497c60049de1f12e48236ae7d8cb17f65aedbb): the posterior objective itself has a triangle obstruction, not only the separate Hamilton objective.

Even the sign of the same physically feasible four-level cycle can go either way. For gain directions A→B→D→C→A, sorted scores (1,2,2,2,4,5,5) and feasible source mask 524424 have numerator gain +4 over 56, whereas (1,1,3,3,4,4,5) and feasible source mask 528400 have gain −12 over 96. Direct enumeration of all 2^21 orientations, selecting exact labelled scores then summing the sign of each representative pair by class, gives these integers. This rules out a direction chosen solely by the relative order pattern of the four scores. It does not rule out a rule using magnitudes or class sizes.

The standard residual circulation decomposition gives the natural exact test: on L score levels a feasible class flow is optimal iff no positive gain residual directed cycle of length ≤L remains. A better flow differs by a balanced circulation which decomposes into simple cycles, and each residual step is feasible by the cross-total lifting theorem. The witness shows that when L=4 the upper length cannot be replaced by three. This is a typed instance of the three archives' distinction between the compressed observer, the controller moves, and a legal physical lift.
