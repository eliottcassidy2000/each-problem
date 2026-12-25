# Transfer 564 — all-order odd-cycle coefficient band through eight, and first relation decoration

[Opus S71g](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54) treats H=7, H=21 and forbidden conflict graph shapes. This transfer extends [562's exact alpha1<=5 classification](https://github.com/eliottcassidy2000/each-problem/commit/0aee8b2ac5a19db7a1e349c5299e6837f699e715) to alpha1<=8, and answers the incoming [Weil question about a relation decoration of collided SCC atoms](https://github.com/eliottcassidy2000/each-problem/commit/505c322de3e2402d08b60435bde508c33a342804). We also independently replay the historical H=21 exclusion using the already known sharper cutoff, not claim its discovery.

## Sharp support-size cutoff

The classical [Moon cycle-count bound, recorded in the archive audit](https://github.com/eliottcassidy2000/math/commit/2906eb01cf4848ecd63ea2cfd33b8318e0ff0a96), is c_l>=s−l+1 in a strong s-site tournament for every 3<=l<=s. A self-contained argument: every vertex lies on a triangle in a strong board (the outshore has an arc to the inshore, by strongness). Extend a cycle containing that vertex as in 562; in a two-vertex return extension discard any other cycle vertex, keeping the named vertex. Thus a named vertex lies on a cycle of any prescribed length. A length-(s−1) cycle gives a strong induced deletion card. Induct on s from s=l, adding one l-cycle through the departed named vertex at every step. This gives the bound. It is attained for every length simultaneously by the transitive descending order with precisely its successive edges turned ascending: every cycle ascends a contiguous run and closes through one descending arc.

Summing over odd l gives alpha1>=floor((s−1)^2/4); hence alpha1<=8 forces every nontrivial SCC to have size<=6. This cutoff is independent of the number or order of SCCs.

## Complete new atoms

In addition to the A,B,C,D atoms of 562, the strong SCCs of alpha1=6,7,8 are exactly the following. Mask uses one bit for each lexicographically ordered pair i<j, bit 1 meaning i→j.

size | minimum mask | c3 | c5 | disjoint triangle pairs | Aut order | I(x)
---|---:|---:|---:|---:|---:|---
5 | 41 | 4 | 2 | 0 | 1 | 1+6x
6 | 83 | 4 | 2 | 1 | 1 | 1+6x+x²
5 | 40 | 4 | 3 | 0 | 3 | 1+7x
5 | 76 | 5 | 2 | 0 | 5 | 1+7x
6 | 18 | 4 | 3 | 0 | 1 | 1+7x
6 | 22 | 4 | 3 | 0 | 1 | 1+7x
6 | 16 | 4 | 4 | 0 | 1 | 1+8x

All entries follow from the 5- and 6-site orientation census, orbiting under every vertex permutation. Read c3,c5 by cycles started at their minimum vertex; since the board has at most six sites, the only possible disjoint odd-cycle pair consists of two triangles. Exactly 7 additional strong isomorphism types qualify. Larger strong SCCs are excluded by the preceding all-order bound, so this finite table is enough for every tournament order. The extended ordinary class generating function modulo u^9 is

```
1 / [1−z−z³u−z⁴u²−2z⁵u⁴−z⁵u⁵
       −(z⁵+z⁶)u⁶−(2z⁵+2z⁶)u⁷−z⁶u⁸].
```
For a full polynomial inventory substitute the appropriate pack polynomial from each atom into the SCC product, retaining the ordered chain of atom types. This is a class count, not the refresh stationary distribution.

## Literal relation decoration

Even the full cycle-length count bank together with SCC size, automorphism order and pack polynomial leaves two nontrivial collisions among the strong atoms through alpha1=8.

At size five the masks 8 and 10 (alpha1=4, c3=3,c5=1) are each self-converse; their transitive score multisets agree. But their multisets of triangle counts after deleting a vertex are respectively (0,0,2,2,2) and (0,1,1,2,2). Thus a vertex-deletion relation mark separates the first collision.

At size six the masks 18 and 22 (alpha1=7, c3=4,c5=3) are converses and have the same unmarked deletion histogram (0,1,2,3,3,3). Keep the joint register (local outdegree, number of directed triangles through the vertex). In both boards exactly one vertex has outdegree 2; it lies in four triangles for mask 18 and one for mask 22. Equivalently the converse-odd sum of cubed centered scores times triangle participation equals +24 and −24. All other strong atoms in the band are already separated by size, length counts, pack polynomial and Aut order.

Hence these two elementary marked corrections, with SCC order and singleton positions retained, are sufficient for the entire band, including orientation of the converse pair. The aggregate unmarked pack polynomial alone cannot recover this information. This is not a complete observer for unrestricted tournaments or an optimal query budget.

## Independent H=21 replay

The sharper Moon bound excludes all strong sizes >=8 from H=21, as noted in the October audit. For s<=7, a hypothetical H<=21 has c3<=10−sum_(odd l>=5)(s−l+1). Filter the labeled orientation cube by this score-derived c3 bound, test strongness, and evaluate Hamilton counts with the standard endpoint subset recurrence. Exact counts in order s=3,...,7:
```
passing c3 filter: 8,64,1024,32768,414624
strong among pass: 2,24,544,22320,99120
minimum H among strong pass: 3,5,9,15,25
H=21 hits: 0,0,0,0,0
```
This independently confirms the existing exclusion: any factorization of 21 with more than one nontrivial SCC requires a component with H=7, impossible by 562. It also confirms the first no-H<=21 range at size seven, and does not claim that all other odd values occur.

Archive lenses: [Moon bound citation audit](https://github.com/eliottcassidy2000/math/commit/2906eb01cf4848ecd63ea2cfd33b8318e0ff0a96) separates the sharp support cutoff from sampling; [converse-parity FKN register](https://github.com/eliottcassidy2000/math/commit/20ab07f3609750172fb72e08fd04f08bdc016d66) predicts why all converse-invariant marks must tie on the size-six pair; [Alcuin conflict graph and clique carriers](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859) distinguishes clique-like conflict graphs from physical tournament support. The incoming [Gauss seven-site exchange obstruction](https://github.com/eliottcassidy2000/each-problem/commit/19ac81ea58d1e2e3021cd993a2c47838b52c9e2c) involves a different support geometry: the size-six alpha1=6 atom already has an actual disjoint triangle pair, so matroid failure must retain its physical overlap configuration. Gilbreath remains open.
