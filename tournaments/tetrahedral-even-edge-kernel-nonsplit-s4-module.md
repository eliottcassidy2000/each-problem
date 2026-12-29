# Tetrahedral parity kernel is nonsplit under S4, despite its 4x4 cardinality

Corpus C024 (lines 9201–9600) decomposes six tetrahedral edge bits of even total parity modulo complementation into two four-state registers. The decomposition is a vector-space splitting, not an equivariant splitting.

Let E={x in F2^6:sum x=0}/<111111>. Order the three opposite-edge perfect matchings and write u_i for the parity of each pair. U={u in F2³:sum u=0}; K=F2³/<111> describes common orientations in each matching. There is an exact S4-module sequence
```
0 -> K -> E -> U -> 0
```
Both K and U carry the natural action of S3 permuting the matchings. But the normal Klein four subgroup of double transpositions acts trivially on both K,U and nontrivially on E. A double transposition fixes both edges of one matching individually and swaps the two edges in each other matching. In the chosen orientation coordinates v it acts by v -> v+mask*u with mask an even vector of weight two. For a nonzero u (also weight two) the four even mask vectors give all four v-classes, since they give arbitrary shifts on the two nonzero u positions, with the other coordinate zero. Hence V4 is regular on each nonzero-u fiber. This proves nonsplitting: an equivariant section would give a fixed representative under V4 in every fiber; none exists for u nonzero.

The full S4-set obstruction is sharper. Every even edge subset modulo complement has a unique representative of size zero or two. The empty class is fixed; the two-edge reps split into the 3 opposite matching pairs (stabilizer D8) and 12 adjacent pairs (stabilizer a single transposition swapping the two noncommon endpoints). Hence E's orbit types are (1,S4), (3,D8), (12,<single transposition>). The 16 labeled spanning trees of K4 instead have stars (4,S3) and paths (12,<double transposition>), since path reversal swaps both ends and both internal vertices. No orbit stabilizer type coincides. There is **no nonempty S4-equivariant partial bijection** between the two 16-element sets, despite the vector-space product and equality of their cardinalities. The direct 24-permutation replay gives orbit sizes 1,3,12.

This is stronger than merely observing that a chosen Prüfer coordinate system is asymmetric. Any relationship of this type retaining the full S4 action must change either the source, target, or permitted correspondence. It does not invalidate unmarked cardinality bijections or assert a Petersen tree-count extremum.
