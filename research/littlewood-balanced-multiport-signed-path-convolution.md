# Balanced multiport signed convolution: full polynomial symmetry

Littlewood transfer 326, [Opus March S4](https://github.com/eliottcassidy2000/math/commit/c44b89e5ac70399cf68a7601470f98f7d9c934d5). INV-001 asked for a conceptual all-order proof of the alternating subset transfer symmetry, already checked symbolically through order 7. The archive also contains a script that subsequently substitutes ordinary start-to-end Hamilton counts for M; those are different quantities. We keep the actual subset convolution.

## Exact multiport theorem

Take k distinct named roots r_i in an n-vertex weighted tournament, T[u,v]+T[v,u]=1. Partition the n−k other vertices into k ordered cells, each containing a directed spanning path with its designated root at a specified end (start or finish independently). Sum the products of edge weights, multiplying each cell by ε_i^{number of nonroot vertices}, with ε_i=±1. Call this Q_T(ε). Empty cells are permitted. If k=2b and exactly b signs are positive, then

  Q_{T^op}(ε)=(-1)^{n-k} Q_T(ε).

The identity is polynomial, valid for all rational/real tournament weights; its integral form after T[v,u]=1−T[u,v] is an identity over every commutative ring. No positivity is needed. The endpoint directions are arbitrary.

For k=2, with root a a finish bearing −1 and root b a start bearing +1, Q is exactly M[a,b]. Reversing paths and complementing the subset gives M_{T^op}[a,b]=(-1)^{n−2} M_T[b,a]. Combining proves M_T[a,b]=M_T[b,a] at every order. This is not an identity for ordinary Hamilton endpoints.

## Exact Walsh coefficient proof

Set T[u,v]=(1+X[u,v])/2 where X is skew. Expand the product for each rooted path cover in the skew variables, choosing either 1 or X from each of its n−k actual edges. Each nonzero candidate monomial is a forest F consisting of disjoint paths, at most one root per component, and any root in its component is an endpoint. Include isolated sites, so there is one rooted path-block per cell, and c unrooted blocks. Write l_i for the number of selected edges in root block i. Choose a reference orientation of each block, fixing the rooted one in its prescribed cell direction.

A free block with an odd number of selected edges cancels coefficientwise: reverse it, keeping all other blocks and placements. Its length sign and cell size are unchanged while the skew product changes sign. This is an involution, valid even if the cell contains other blocks (connecting arcs were chosen as constant 1). Thus only even-edge free blocks survive. They contain odd numbers of sites, with two orientations for every nontrivial block and one for a singleton. Let u count nontrivial free blocks.

After contracting selected edges each free block is a distinguishable object. Rooted blocks occupy the prescribed ends of their respective cells. Fix cell block counts c_1+...+c_k=c. Ordered placement of the free blocks contributes exactly c!, irrespective of the counts. Each free block contributes ε_i because its size is odd. Each rooted block contributes ε_i^{l_i}. It follows that the coefficient of the chosen reference monomial, for surviving forests, is precisely

  2^{-(n−k)} · 2^u c! · (∏ ε_i^{l_i}) h_c(ε_1,...,ε_k),

where h_c is the complete homogeneous polynomial; a different chosen orientation just changes the appropriate reference sign. Every other forest coefficient is zero.

For balanced ε, ∑ h_c z^c=(1−z)^{-b}(1+z)^{-b}=(1−z²)^{-b}. Hence odd c disappears, and for c=2j the coefficient factor is binom(b+j−1,j). Since n−k = ∑l_i + ∑free-block sizes and total selected degree d=∑l_i+∑free-block edge counts, n−k=d+c. Thus all nonzero monomials have parity d≡n−k mod 2. Converse is X→−X, proving the theorem.

Conversely, balance is necessary for a uniform parity theorem across orders: take n=k+1 and all T[u,v]=1/2. The sole spare singleton gives Q=(∑ε_i)/2, unchanged by converse, whereas the expected parity sign is −1. More generally the exact complete-homogeneous factor diagnoses which free-block degrees fail for every imbalance. This is a literal port-count condition, not an averaged statistical symmetry.

## Replay
Direct rooted subset DP checked 5,186 converse identities: all labeled tournaments at n=2,3,4,5 and 200 deterministic pseudorandom boards at each n=6,...,10, for k=2,4,6 where feasible, roots 0,...,k−1, alternating root direction and sign. Counts by n: 2,8,128,2048,600,600,600,600,600. Zero failures. For each root independently count paths starting there on all spare-vertex subsets (transpose weights for the finish convention); multiply by its ε to subset-size power; convolve the k tables disjointly and read the full mask. Repeat with T transposed.

## Historical connections
- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): the surviving even blocks are coefficientwise, not graph-count parity.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): prescribed endpoint directions retain roles lost by an unmarked total.
- [Complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2): literal disjointness makes the factorial factor exact.
- [Peer orbit-cover formula](https://github.com/eliottcassidy2000/each-problem/commit/2caf301a8cb5bd312397d9d93366ca6d3cd8ab86): marked components can be separated before the remaining scalar product is taken.
- [Our prior exact endpoint parity cuts](https://github.com/eliottcassidy2000/each-problem/commit/e35b9a5802bf4068c3ce21d0c04f7d4f62edb4c6): the same free-block mechanism now obtains a full multiport parity law.

The Fano-Paley and SC extremal statements in the source are not prerequisites. In particular symmetry of the signed transfer by itself must not be confused with a per-path Claim A, or with a proof of the global Hamilton-maximizer conjecture. The old finite extremal extrapolations have counterexamples; see the previous audit. Next direction: choose a non-binary root-of-unity port bank or introduce marked site fugacities, and identify which physical size grades can still cancel.
