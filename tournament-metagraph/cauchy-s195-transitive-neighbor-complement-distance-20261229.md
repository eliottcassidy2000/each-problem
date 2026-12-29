# The transitive root, its staircase neighbors, and the long blue complement line

Transfer 1213. [Opus S195](https://github.com/eliottcassidy2000/math/commit/1b7cd42dbb7faa75e4f876155f376653378b2d60) recognizes a transitive degree pattern but its all-ones test reverses **all** arcs rather than only nonframe arcs. Also a trivial automorphism group of the source does not in general prove distinct neighbors. We replace both shortcuts by explicit interval geometry.

Fix the transitive order 1→⋯→n. Reverse exactly i→j, i<j. If j=i+1 this only swaps two consecutive vertices in the total order and is a loop. Otherwise the resulting tournament has exactly one nonsingleton SCC: the interval [i,j], of size k=j−i+1≥3. It is strong because the descending arc j→i and the forward arcs through each intermediate vertex give return paths. Everything before and after remains an ordered singleton SCC. Its inner strong k-board, independently of i, is the transitive order on k vertices with the extreme arc reversed.

Therefore different pairs (i,j) with j≥i+2 really give distinct unmerged neighbors: the unique strong component's size and the number of preceding singleton components identify (i,j). In the merged quotient converse swaps the preceding and following singleton counts. The core itself is self-converse by reversal of its interval order. Consequently
```
degree_unmerged(TT_n) = binom(n−1,2),
degree_merged(TT_n) = sum_{k=3}^n [floor((n−k)/2)+1] = floor((n−1)²/4).
```
The latter is the actual number of staircase reflection orbits, not just the total boxes. For a given k the H count is exactly 1+2^(k−2): a path using no reversed arc is the unique sorted path; a path using it has j immediately before i, with every intermediate vertex assigned independently to the increasing prefix or suffix. The exterior singleton components are forced in their natural order. Thus the neighbors at height 1+2^(k−2) have multiplicities n−k+1 (unmerged) and floor((n−k)/2)+1 (merged).

## The complement line is not a physical metagraph edge
In a fixed Hamilton frame 1→2→...→n, the all-nonframe-flipped board has exactly the nonconsecutive arcs backward. Its converse R_n therefore has every nonconsecutive arc forward and precisely the adjacent arcs backward. This is the blue complement partner of TT_n because the physical frame reflects correctly, whereas complementing **all** arcs would give the transitive class back. We can read this board's exact cycle and metric structure.

Every directed simple cycle in R_n is the unique descent of a consecutive interval of length at least 3, closed by the forward jump from its minimum to maximum. Proof: let a be its least vertex. Its predecessor in R_n can only be a+1. Repeating this argument on the predecessor of a+1, then a+2, and so on, the only option not already visited is the next vertex in the interval or the closure from a. There can be no skipped vertex. Conversely each such consecutive interval gives the claimed cycle. Hence a collection of disjoint odd cycles is literally a packing of odd-length interval tiles of lengths ≥3, each with weight 2, and the remaining vertices are singleton tiles of weight 1.

By the established odd-cycle packing formula H=I(Omega,2), the generating function of these counts is
```
sum_{n>=0} H(R_n) x^n = 1/[1−x−2(x³+x⁵+...)]
                    = (1−x²)/(1−x−x²−x³).
```
This gives H for n=0..9 as 1,1,1,3,5,9,17,31,57,105. It is the Tribonacci recurrence with the displayed initial conditions and has no indefinite 1+2^(n−2) law. Ordinary and signed frame complement must not be mixed.

Finally the exact simple flip distance to transitive is
```
d(TT_n,R_n)=floor((n−1)/2).
```
There are n−2 directed triangles on consecutive triples of R_n; any physical arc belongs to at most two of these. Making the board transitive must hit every triangle, giving at least ceil((n−2)/2) flips. Ordering the same vertices in pairs (2,1,4,3,6,5,...) makes precisely floor(n/2) of the original n−1 backward adjacent arcs forward, introduces no new inversions on nonconsecutive pairs, and leaves n−1−floor(n/2) backward arcs. This matches the lower bound. Because the transitive class is self-converse, both quotients have that same distance. The single drawn blue **complement line** connects classes a growing number of physical flips apart (at n≥5 it is no longer a single-flip metagraph edge).

## Three archive lenses
- [Cayley-period quaternion chart](https://github.com/eliottcassidy2000/math/commit/9c882d146ff6d60cee907a75e44a64ee5a9289cb) uses an involutive coordinate; here the literal reflection of an interval, not the full board complement, determines the neighbor identification.
- [Three distinct evens](https://github.com/eliottcassidy2000/math/commit/4d3ad2a191d85424c66cc0519e9b649f86a9a397) warns that similar parity names do not identify the underlying action. The complement-line and single-arc adjacency operations are different.
- [Least-folded basepoint](https://github.com/eliottcassidy2000/math/commit/4aa39e94ac8df017dee573854e04a1f9c9cfcdae) is a useful contrast: our transitive-axis distance is not a free geometric folding of the whole quotient but an exact minimum over physical label orders.
- The [peer's one-bank strong Hamilton gate](https://github.com/eliottcassidy2000/each-problem/commit/8687bc62eda4c5e8a398b84937224c139551dcb8) and [high-half injective slice](https://github.com/eliottcassidy2000/each-problem/commit/f757e3d08f5ccf961c4d4468671278c8adb5d9a3) exploit many named contacts, where the transitive degree-one neighborhood supplies only the displayed powers-of-two plus one. That contrast separates a geometric radius-one census from exponential height generation. No claim about universal Hamilton height coverage.
