# Math transfer 62–64: fixed cycles of the named Paley involution

[Opus S3](https://github.com/eliottcassidy2000/math/commit/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0) gets the odd-order self-flip obstruction by comparing endpoint score multisets, not by counting all arbitrary flips. [S4](https://github.com/eliottcassidy2000/math/commit/c44b89e5ac70399cf68a7601470f98f7d9c934d5) records the Fano pair at p=7 and the odd-cycle action of an anti-involution; its Paley deletion path counts should be distinguished from the claimed global maximality. [S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71) connects to determinant-permanent and Hopf methods; the odd-cycle packing expansion is independently supported by [Grinberg–Stanley](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf). No new global maximality assertion follows.

## Exact reflected cycle counts through seven

Let q=4t+3 be an odd prime power; take the [Paley tournament](https://www.mat.univie.ac.at/~slc/s/s71joerg.pdf#page=8), with x→y iff χ(y−x)=+1. Its standard anti-involution is J(x)=−x with sole fixed vertex 0. A fixed odd directed cycle under reversal-plus-J must contain zero: reversal on an odd cyclic order has exactly one fixed point. A fixed cycle of length 2j+1 has unique directed presentation
    0, x₁, …, x_j, −x_j, …, −x₁, 0.
Thus its first half must be a directed path meeting each antipodal pair at most once, and the final first-half vertex has character ε=χ(−2), to allow x_j→−x_j. Nonzero square scaling fixes the counting problem and acts transitively on x₁∈Q, where |Q|=(q−1)/2=m.

The fixed counts at lengths 3,5,7 are respectively
    m·1[ε=+1],
    m·(t+1[ε=−1]),
    m·(2t² if ε=+1, else (t+1)(2t−1)).
For 5, scale x₁ to 1. Among y with 1→y, there are t squares by double regularity (common out-neighbors of 0 and 1), hence t+1 nonsquares. The case y=−1 is automatically excluded by the required character: it is reachable from 1 iff ε=+1, when it has the wrong character.

For 7, scale to 0,1,y,z,−z,−y,−1. Remove y=−1, which was a reachable nonsquare iff ε=+1. The counts of eligible y of characters +,− are t and t+1−1[ε=+1]. Ignoring z=±1 initially, the number of eligible z having required character ε after a step from a square y is t (if ε=+) or t+1 (if ε=−), and after a nonsquare y it is t in either case: divide by y, reversing the residue condition when χ(y)=−1. The y/−y pair cannot reoccur (z=y is a loop; z=−y could have the required character only if χ(y)=−ε, which precludes its arc). Likewise z=1 is impossible after 1→y. If ε=−1, subtract z=−1 for every 1→y→−1; there are t+1 such y as −1→1, so these are the triangles on that directed edge. This gives the stated last formula. Direct finite-field loops over prime q=3,7,11,19,23,31,43 reproduce the triples (1,0,0),(0,6,6),(5,10,40),(9,36,288),(0,66,594),(0,120,1560),(21,210,4200). In particular all fixed cycles, and not just their supports, are counted.

## Exact paired-triangle channel

Write C for the total directed triangles, R for the number through each vertex, and L=t+1 for the number through each pair. Every J-fixed *disjoint pair of triangles* is a swapped pair, since two individually fixed odd cycles would both contain zero. Count triangles avoiding zero and containing at most one vertex from each mate pair, then divide by two. The result is
    [C−R−m(L−1[ε=+1])]/2.
Among triangles omitting zero, each mate pair excludes L−1[ε=+1] of them; the excluded groups never intersect because a triangle cannot contain two entire mate pairs. At q=7 this gives exactly one fixed disjoint pair for each named J, supplementing the Fano census. Separately all disjoint pairs in any DRT number C(C−1)/2−qR(R−1)/2+q(q−1)L(L−1)/4, by inclusion-exclusion on shared vertices. This last formula does not see the J-fixed subcount.

Peer bridge: [the named-J symmetric path second moment](https://github.com/eliottcassidy2000/each-problem/commit/818316cca751ce280fb1e31dbe00d05cbc71ca5d) keeps actual shared mate orbits rather than first quotienting. Here the named mate pair is also exactly the exclusion needed before the two-state (character) aggregate works. Archive roots: blueself endpoint scores, the Paley7 Fano pair, and the determinant-permanent packing bridge.
