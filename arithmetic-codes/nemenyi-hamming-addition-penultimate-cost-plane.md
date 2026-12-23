# Hamming prime-bank addition cost: exact penultimate layer geometry

Source: [S85 arithmetic free bits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session85_arithmetic_codes_free_bits_20261028/ARITHMETIC_FREE_BITS.md). Use the abstract bank of every nonzero vector of F2^r, r>=3, each available once. This theorem concerns additions only, with selected complement fixed. No general prime availability for arbitrary r is assumed.

Let U be the unused columns. The syndrome of the selected columns equals sum(U) since the sum of every nonzero vector is zero. The addition cost is the minimum size of a subset B⊆U with sum B=sum U. S85 proves the bound r and its equality case (U a basis). Here is the exact geometry of cost r-1.

**Theorem.** With k=r-1, cost k occurs precisely for either
1. U is an independent set B of size k, or
2. U=B disjoint union (v+P), where B is a basis of a hyperplane H, v outside H, and P is a two-dimensional subspace of H of one of the following two types, in the coordinates of B:
   * span of two coordinate vectors;
   * the even-weight plane on three coordinate positions.

In the second case U has r+3 columns, and the extra four form an affine plane outside the selected minimal-basis hyperplane. No other sizes can have penultimate cost. The second type needs k>=3.

## Proof
Any minimal representing subset B is independent: a nonempty zero-sum subsubset can be removed. If |B|=k, no vector of U\B can belong to span B=H, because it has coordinate weight at least two (zero isn't available and basis vectors are distinct) and replacing its support in B by that single vector shortens the representation. Thus all extra vectors belong to the one other coset of H. If two extra vectors have XOR of coordinate weight at least three, replace those basis coordinates by the two extra vectors, again shorten. Hence the extra set E has all pairwise differences in H of Hamming weight at most two. Also sum E=0, so its cardinality is even. If empty we are in case 1. Two distinct vectors cannot sum zero, hence |E|>=4.

Translate E by one of its members v, so D=E+v contains zero. Because |E| is even, sum D=0. Every element of D has weight <=2. Its weight-two supports intersect pairwise (otherwise distance four). Any singleton in D must lie in all the weight-two supports (otherwise distance three). A pairwise-intersecting family of two-element sets is a star or the three edges of a triangle: take two overlapping edges; any edge missing their shared center must be the edge joining their two other endpoints, after which no additional edge can intersect all three.

If there are no weight-two supports, the XOR of distinct singletons cannot vanish unless none occur, impossible here. If there is a single weight-two support {i,j}, zero XOR requires the singletons i,j both present, giving the coordinate plane. If there are two or more weight-two supports forming a genuine star, each leaf occurs once in their sum and no leaf singleton is allowed (only the center could belong to all edges), so zero XOR is impossible. In the triangle case all three weight-two supports occur and no singleton is permitted; their XOR is zero, yielding the three-coordinate even-weight plane. These exhaust D.

Conversely either plane has four elements of sum zero and all pairwise differences of weight<=2. Thus sum U=sum B. Any alternate representation must use an even number of outside vectors (projection to H quotient). Pair those outside vectors; their XOR in H has coordinate weight <= number of outside vectors. To compensate by dropping basis coordinates therefore cannot reduce the total size below k. This proves both cases and the classification.

## Exact small controls
At r=3, exhaustive subset dynamic programming gives 21 cost-two banks of size2 and seven of size6. At r=4 the 65536 subsets give 420 cost-three banks of size3 and 960 of size7. For each subset, initialize dp[0]=0 and every other syndrome infinity, and for every available vector v update dp[s XOR v] from the old dp[s]+1; read dp[sum U]. The proof applies at every r, beyond the finite arithmetic realizations.

Historical links: the prime89 missing Fano coordinate and four-vertex hyperedge, Petersen's three matching seams, and S75's hidden four-charge parity are three distinct manifestations of the two plane types. Here pairwise Hamming diameter and zero total prove the exact geometry, rather than a shared numeral. The result does not extend to arbitrary duplicate columns or arbitrary coprimality conflict complexes.
