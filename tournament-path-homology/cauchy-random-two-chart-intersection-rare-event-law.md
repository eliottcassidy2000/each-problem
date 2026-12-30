# Two random path charts: exact first rare-event asymptotic

Euclid's [two-chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/bac1cf5faf809c348556b70f95f88c1f808f7f3b) identifies the dimension of the binary projected-star intersection for n>=9 as D=c(P△Q)−1. Here P,Q are independent uniformly random labeled Hamilton orders in the complete undirected graph (the orientation of an order does not matter to its edge set). Relabel, fixing P=(1,...,n). We prove

P(D=0)=1−2/n+O(n^−2),    P(D=1)=2/n+O(n^−2),    P(D>=2)=O(n^−2).

The leading obstruction is a single isolated vertex whose two incident P-arcs are both shared with Q. The count of common arcs alone does not read this.

## Shared edges and separated blocks

Let J=|P∩Q|. A specified set of j edges of P forms disjoint path segments, say b nontrivial segments. Contract them; there are exactly 2^b (n−j)! permutations Q containing these edges. Consequently P(J>=j)<=binom(n−1,j)2^j/(n)_j <=2^j/j!, with falling factorial. In particular J>=K=ceil(log n) has probability o(n^−2).

For actual J=j<K with j>=1, remove its common edges from P and let the resulting j+1 positive block lengths in P order be l_0,...,l_j. Define L_j=4j+4, and a short block by l_i<L_j. Every connected component of P△Q is a union of whole P blocks, since every noncommon edge of P belongs to P△Q.

### Two short blocks are already O(n^−2)

For j>=2 the number of possible j-edge sets with two short blocks is at most binom(j+1,2)L_j² binom(n−1,j−2): choose positions and their lengths, then compose the rest. For j=1 two short blocks are impossible for sufficiently large n. Multiply by the inclusion probability 2^j/(n)_j. For j<K the ratio binom(n−1,j−2)/(n)_j <= 1/((j−2)!(n−j+1)(n−j+2)), so the sum is O(n^−2) because the series of a fixed polynomial in j times 2^j/(j−2)! converges. This estimate needs no independence of common edges.

### No large separating cut, except with probability O(n^−4)

Fix a cut S with both sides at least L_j. If S separates P△Q and J=j, the cross-edge sets of P and Q coincide, so both P and Q orders have at most j color transitions across the membership word S / complement. The number of possible cut words along fixed P is <=2(j+1)n^j. For each such fixed S, its color word along random Q is uniform among binom(n,|S|) words of that content. Hence its probability of at most j transitions is <=2(j+1)n^j/binom(n,L_j). Union bound:

P(any such separating cut with J=j) <= 4(j+1)^2 n^(2j)(L_j/n)^L_j.

For j<K and sufficiently large n, L_j<=n^1/4. Substitution gives <=4(j+1)^2 n^(−j−3). Sum over j>=1 is O(n^−4). The case J=0 is connected because P is present.

Outside these errors and J>=K, a disconnected symmetric difference has a separating cut whose smaller side is a union of blocks of total size <L_j. At most one short block exists, so this side is exactly that block. There cannot be three or more components: the other two would contain long blocks and produce a large separating cut. Thus D=1 in this good regime.

## Which small block actually separates?

If the short block is a consecutive interior run of s>=2 P vertices, it has two specified crossing P-edges. For a separating cut, Q must have precisely these two crossings and no others; it must therefore traverse S as a single contiguous run, with its first/last labels fixed by the crossing edges. Including the two specified outside neighbors, the run is one ordered block, with (s−2)! arrangements of its middle and two directions. Thus its probability is exactly 2(s−2)!(n−s−1)!/n!. At s=1 the corresponding probability is 2(n−2)!/n!, the isolated-vertex event. For s>=2 up to L_K=O(log n), successive probabilities have ratio (s−1)/(n−s−1)<1/2 for large n. Summing over s>=2 and at most n run locations costs O(n^−2), dominated by s=2.

For an end run of length s>=1, Q must place S at one end, with its unique crossing edge fixed. Its probability is exactly 2(s−1)!(n−s−1)!/n!. There are only two locations of each s, and summing these through L_K costs O(n^−2), dominated by s=1. Thus the only first-order case is the isolated interior vertex.

For each interior vertex v, the event I_v that both its incident P-edges are shared has probability 2/(n)_2. It implies isolation in P△Q. For adjacent v,w, sharing the three incident edges has probability 2/(n)_3; for nonadjacent v,w, four distinct incident edges give probability <=16/(n)_4. The sum of all pair intersections is O(n^−2). The union probability is therefore (n−2)·2/(n)_2+O(n^−2)=2/n+O(n^−2), by the first two Bonferroni bounds. The large-cut and two-short-block estimates prove the claimed D distribution.

For contrast, J tends to Poisson(2): each fixed factorial moment is asymptotic to 2^k, since all but O(n^(k−1)) k-edge subsets are pairwise separated and then have inclusion probability 2^k/(n)_k. That standard factorial-moment criterion is not needed for the D theorem. Mere common-edge count stays O(1) even though the intersection is almost always zero; the rare event needs the two adjacent edge marks.

## Replay controls

Seeded randomized simulations, 20,000 at each n, distribution counts for D=0,1,2,>=3 (not the proof):
[
  {
    "n": 20,
    "ct": 20000,
    "hist": [
      18076,
      1700,
      203,
      21
    ]
  },
  {
    "n": 50,
    "ct": 20000,
    "hist": [
      19190,
      784,
      25,
      1
    ]
  },
  {
    "n": 100,
    "ct": 20000,
    "hist": [
      19581,
      410,
      9,
      0
    ]
  },
  {
    "n": 200,
    "ct": 20000,
    "hist": [
      19824,
      174,
      2,
      0
    ]
  }
]

## Archive bridges
- [Cyclotomic ideal and Joukowski projection](https://github.com/eliottcassidy2000/math/commit/a64ed8834343812b9854299cb3a6c5fe2ec8a452): distinguish the named geometry from the projected root statistic. Here two consecutive edges, not the scalar shared count, carry the first defect.
- [Finite 11-core census and local test soundness](https://github.com/eliottcassidy2000/math/commit/5ba04980206692e2ae9ce2f0504da4f2be46d938): a small local test detects a genuine rare core only with a global residual guarantee. Here the large-cut union bound handles that residual.
- [Coarse-scale reduction](https://github.com/eliottcassidy2000/math/commit/eaa355c090064a2571a465002fcc5aed4b09f9fd): separate the small-scale confinement proof from the large-scale regime. Here short block counting and large balanced cuts are separate bounds.

Atlas [missed interaction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) motivates keeping positions, not just number of shared edges. Euclid's component formula is the essential physical observation; the result is a probability law for random complete-graph path charts, not tournaments conditioned to admit particular paths, and not a Hamilton-count extremum or GLn rank bound.
