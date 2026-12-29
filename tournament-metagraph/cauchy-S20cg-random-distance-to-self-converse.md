# Distance to self-converse tournaments: typical quadratic repair radius

Transfer 1087, archived [S20cg](https://github.com/eliottcassidy2000/math/commit/10bb302f7fc328d8e115b2448900668942e16b6b). The historical conjectural n=7 merged vertex and edge counts are superseded by the signed census: 456 classes, 88 self-converse, 272 converse-merged vertices, 2123 merged edges, 550 mixed edges, 174 ordinary SC–SC edges. Self-converse does not mean a unique reversing permutation.

## Exact nearest-repair identity
For a labeled tournament T on n vertices, put N=binom(n,2), m=floor(n/2), and let I be the set of involutions with m transpositions. Write d for labeled edge Hamming distance. Then
`
dist(T,SC)=min_{tau in I} d(T,tau(T^op))/2.
`
Indeed any self-converse tournament has a reversing involution: a reversing permutation has even order (n>=2), and its square is an automorphism; tournament automorphisms have odd order because an involution would reverse a transposed pair. Raising the reversing permutation to its odd-order part gives a reversing involution, which cannot fix two vertices. Conversely, for such tau, its m fixed unordered pairs already satisfy reverse symmetry; every other pair belongs to a 2-orbit. In a mismatched 2-orbit exactly one of the two arcs must change, and one change suffices. An SC target is in the union of these affine bit subcubes. This identity also computes distance to the SC locus in the ordinary or converse-merged metagraph, where a path of edge flips with intervening relabelings can be lifted to the labeled cube.

## Uniform random board
For each fixed tau the number of required repairs has law Bin(L,1/2), L=(N-m)/2, from independent pair-orbit bits. In particular its mean is (N-m)/4, variance (N-m)/8. The number of possible marks is n!/(2^m m!). A union bound and Hoeffding give, for every u>0,
`
P(dist(T,SC)< L/2-u) <= (n!/(2^m m!)) exp(-2u^2/L).
P(dist(T,SC)> L/2+u) <= exp(-2u^2/L).
`
Taking u=sqrt(L n log(n)) shows dist(T,SC)=N/4+O(n^(3/2)sqrt(log n)) with probability tending to one. Thus the typical distance is asymptotic to n^2/8; this is unconditional uniform labeled sampling, not a statement about a uniformly sampled isomorphism class or a random board conditioned to be SC. The exact expected number of marked symmetry charts requiring <=r repairs is n!/(2^m m!) 2^(-L) sum_{j<=r} binom(L,j); it is not generally the probability of membership, since repair charts overlap. This complements the [paired matching overlap law](https://github.com/eliottcassidy2000/each-problem/commit/f41b360968af6f7c31a52959b56f0f883178c467), which computes the rare exact double-mark collisions, by fixing the distance scale before estimating chart overlaps.

This gives a genuine metric boundary rather than inferring distance from an unweighted count. Three archive lenses: [fixed-cut even-graph warning](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49502-L49510), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). No conclusion on Chan–Pak or Gilbreath follows.
