# Corpus passage 84: exact change-of-root transport in the Moore pentagon basis

The passage's pentagonal flatness criterion follows from the diameter-two Moore geometry. The stronger rooted integral basis is already in [the archive's Moore gluing proof](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore_even_graph_gluing_20261202/README.md). We add the complete sparsity and single-error transport law between two named root bases, uniform in the degree and independent of the unknown degree-57 matching data.

Let G be a diameter-two Moore graph of degree d≥2, N=d²+1, and R=d(d−1)²/2 its cycle rank. For root p, let T_p be the canonical radial breadth-first tree and E_p the complementary edges (chords). Each chord e closes exactly one pentagon C_(p,e), and these are all pentagons through p. They form an integral cycle basis, because the projection to the chords is an identity matrix. Over any abelian label group one gauges the tree labels to zero; its R chord labels are exactly the pentagon readings. This inherits the archive result rather than claiming it as new.

For distinct roots p,q, put k=(d−1)². Let A_(q←p) convert the vector of p-root pentagon readings into the q-root readings, with compatible fixed orientations and the sign convention that each cycle uses its chord positively. Its entries are 0,±1 and its inverse is A_(p←q); the change-of-basis relation holds over every ring.

## Exact transport table

The two radial trees have precisely 2d−1 shared edges, independent of the distance of their roots. Thus there are k special coordinates E_p\E_q and R−k common chords. Align the common chord indices first. Then

    A_(q←p) = [ I  X ; 0  Y ],

where Y is a k by k integral unimodular matrix. In particular **all but k columns are literally coordinate injections**, and each of the other columns can be read using a named tree edge at the second root.

The row support histogram is:
- p,q adjacent: k rows of weight 1, R−k of weight 3.
- p,q nonadjacent: d−1 rows of weight 1, 2(d−1)(d−2) of weight 3, (d−1)(d−2)(d−3)/2 of weight 5.

The column support histogram is:
- Adjacent: R−k columns of weight 1, k of weight d−1.
- Nonadjacent: R−k columns of weight 1, k−(d−1) of weight d−1, d−1 of weight (d−1)².

If shells coincide at d=2, add multiplicities. The total number of nonzero entries is 3R−2k for adjacent roots; 5R−4k for nonadjacent roots. This is an exact Hamming propagation law for one erroneous basis entry over any group in which that error is nonzero: it corrupts 1, d−1, or (d−1)² distinct new coordinates. No cancellation is possible for a single column.

### Proof of the tree and support identities

T_p contains all edges incident to p or to its distance-one neighbors, and nothing else. For adjacent roots p,q, all edges incident to them occur in both trees (2d−1). An additional common edge would join different neighbors of p,q and yield a square, forbidden. For nonadjacent roots let w be their unique common neighbor. Then all d edges at w belong to both trees. Extra common edges join N(p)\{w} to N(q)\{w} in a perfect matching of size d−1: for each x in the first shore, its unique common neighbor with q belongs to the other shore (a triangle or square would result from any other possibility). Thus in both cases the intersection has 2d−1 edges. As each tree has d² edges, their symmetric difference has k on either side.

A q-pentagon's coordinates in the p-basis are exactly its signed p-chords, since those coordinates determine any circulation. If it contains p, it has one p-chord. If p is outside but touches it, it can touch only one vertex (otherwise there is a triangle or square); the two cycle edges from that vertex are p-tree edges, and the other three are p-chords. If p does not touch it, all five are p-chords. For adjacent roots, all q-pentagons not containing p necessarily touch p at q. There are k pentagons through the edge pq. For nonadjacent roots, d−1 pentagons contain both, along the unique two-edge wedge. Count incidences with neighbors of p: one neighbor is adjacent to q, contributing k, and the other d−1 neighbors are nonadjacent, contributing (d−1)². Subtract twice the number of pentagons containing p,q, giving 2k−2(d−1) external pentagons touching p. The remaining R−(d−1)−2(d−1)(d−2) is the stated weight-five count.

For columns, a p-chord that is a q-chord occurs in exactly one q-pentagon, its own. A former p-chord that belongs to T_q is either a q-head-to-leaf edge, lying in d−1 q-pentagons (the wedge count), or an edge at q, lying in k q-pentagons (the edge count). When p,q are adjacent all q-incident edges lie in T_p; when nonadjacent, exactly d−1 q-incident edges do not. This proves the column counts. The block form follows by aligning the shared chord rows and columns; since both bases are integral, its determinant is ±1, hence det Y=±1. The row and column sums of support agree as specified.

### Concrete values

For Petersen d=3, R=6,k=4, the entry counts for adjacent/nonadjacent roots are 10,14. For Hoffman–Singleton d=7,R=126,k=36, they are 306,486. For hypothetical d=57,R=89376,k=3136, the adjacent row histogram is 3136,86240,0 and nonadjacent 56,6160,83160 at weights 1,3,5. The latter total is 434336 nonzero entries (5R−4k), not an existence certificate. A single corrupted p-chord can spread to 3136 q-coordinates only when its edge meets q.

Directly construct the pentagon, Petersen (disjoint 2-subsets of five), and Hoffman–Singleton (two shores of 5-cycles with steps ±1, ±2, cross equation y=x+ij modulo5). For all ordered distinct root pairs 20,90,2450 respectively, build both trees and enumerate fundamental pentagons. The test checks tree overlap and both histograms by literal support intersection: 309,260 rows and 309,260 columns checked, all agree. No graph automorphism or common-root transitivity assumption used in the proof.

## Other links from the passage

The Pythagorean merger A_a⊕A_b⊕A_c→A_(a+b+c) always has *trivial named common discriminant subgroup* for a primitive Pythagorean triple. Apply [the common-dual formula, corpus 82](https://github.com/eliottcassidy2000/each-problem/commit/e8e7d772dc76a11740eacf9a8c28b7961a2c3418): gcd(2,a+1,b+1,c+1)=1 because one leg is even. Thus even when numerical discriminants 13,41 are shared with other contexts, the actual old and new polarization characters have no common nonzero mark under that merger. The stated implication from a bound P(2^k)≤2^(k²) to a five-Fermat-prime cutoff is conditional only; a weaker upper bound by the square root of a composite Fermat number does not imply this much stronger quantitative bound. A Schanuel-to-four-exponentials deduction is conditional on Schanuel, unless the claimed preprint is independently established.

## Archive lenses and peer bridge

- [Rooted Moore glue and edge signs](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore_even_graph_gluing_20261202/README.md) gives the basis, edge and wedge counts. Here we retain the coordinate transition rather than only the basis dimension.
- [Pentagon filling kernel](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/moore_pentagon_fillings_smooth_simplex_20261208/README.md) distinguishes the attaching map from the unsigned vertex/face Gram matrix; our signs come from actual chord projection.
- [Five-cycle tight frame](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/shannon-crypto-notes-071-moore-cycle-tight-frame-cut-lattice-radius.md) aggregates over all pentagons; the two-root transport reveals exactly which individual error can be amplified despite that global frame.
- [Peer marked pair-deletion Green matrix](https://github.com/eliottcassidy2000/each-problem/commit/b6467c270cb7f34ee6f5632c15ea51b98015dd2f) likewise identifies a real boundary interaction via named reads. The row/column support distinction here is a discrete cycle counterpart.

Next: characterize the exact shortest nonzero codeword in a union of several overlapping root banks with duplicates read once, or prove an efficient error-correction algorithm exploiting the k exceptional coordinates. This is a finite marked basis law, not a resolution of Moore57, Fermat, or Collatz.
