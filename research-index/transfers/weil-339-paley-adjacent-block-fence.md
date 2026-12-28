# Transfer 339 — adjacent-block fence for the natural Paley order

Source: [Opus Oct17 S40, HYP-9287](https://github.com/eliottcassidy2000/math/commit/e4316b29f4b8c5f0857637277ecbf79ab5edd196), index 4984.

For primes p≡3 mod4 put χ=Legendre, P(j)=∑_{1≤k≤j}χ(k), W(j)=∑_{i=1}^j P(i), W(0)=0. Swapping consecutive increasing blocks of lengths a,b in the natural order, with a+b≤p, changes excess by −2Q(a,b), where

    Q(a,b)=W(a+b−1)−W(a−1)−W(b−1).

This is independent of location: only cross pairs flip, differences are i+j+1, 0≤i<a,0≤j<b. Sum the rectangle by telescoping prefix sums. Necessary and sufficient for no improving adjacent-block move is Q≥0 for every such a,b. The a=1 case is exactly P(b)≥0, i.e. the insertion condition (moving one site forward/backward uses antisymmetry and the same consecutive differences). Thus this is a stronger exact local fence than insertion. It also rules out any improved permutation of three contiguous increasing blocks: the nontrivial permutations are adjacent block swaps, cyclic shifts (one block swapped with two), and reversal of the three blocks. The latter's reversed cross sum equals Q(a,b+c)+Q(b,c), which is nonnegative.

Independent finite replay: primes p≡3 mod4 ≤3000 with P(j)≥0: 98. For 24 of them Q<0 at a,b≥2. First p=83, a=b=5, Q=−1; an explicit 2-point excess improvement. The following rows are the first failures under a increasing, b≥a increasing:
[[83,5,5,-1],[103,3,5,-1],[131,17,19,-1],[251,7,57,-1],[419,7,99,-1],[563,5,5,-1],[607,3,5,-1],[659,5,7,-1],[863,7,21,-1],[971,28,219,-2],[1063,3,5,-1],[1091,137,160,-2],[1103,3,21,-1],[1427,5,5,-1],[1447,3,5,-1],[1811,219,307,-1],[1879,10,23,-2],[1931,13,479,-1],[1979,246,331,-2],[2287,3,5,-1],[2383,3,5,-1],[2411,48,585,-2],[2543,3,45,-1],[2939,370,492,-2]]
Checked 47,250,469 rectangles with early exit. All 19 archived rotation survivors through 2999 passed (6,065,618 rectangles incl a=1). No claim for other orders or an infinite inclusion.

Replay (integer arithmetic): generate χ by marking nonzero quadratic residues; construct W from running P; discard primes with negative P, then loop a=2..floor(p/2), b=a..p−a and record first negative Q. Symmetry Q(a,b)=Q(b,a). For direct witness flip the order of [0,a−1] and [a,a+b−1] while preserving each internally. This retains the actual interval cuts rather than just h(−p). Connection to archive Farey jumps: two different lengths need the joint prefix area; the class number alone forgets it.
