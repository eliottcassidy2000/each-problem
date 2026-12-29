# Named H₁ deletion inclusion separates six neutral lifts at H=23

Complement to the [neutral transport subgroup](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a) and [marked parity test](https://github.com/eliottcassidy2000/each-problem/commit/f9ff6f323aea2f9227696864d1c507be231bef42). Use the distinct-vertex path model, with integral coefficients. The question is whether the same SCC partition and relabeling parity can conceal different actual vertex-deletion inclusion maps. The answer is yes, at order six, for a named observer.

## Exact physical component census

Enumerate all 2^15 labeled tournaments of order six, with bits indexed by lexicographic pairs i<j on 0,...,5 and bit 1 reversing the initially forward arc. Compute H by subset-ending Hamilton DP, then connect single-bit flips with equal H. Exactly six strong H=23 components of size 240 have the following marked profile. Every one of their 1,440 boards has H₁=Z. In each component one vertex v is critical: H₁(T−v)=0 on *all* 240 boards. For every other named vertex, the integral H₁ of the deletion is Z and its inclusion into H₁(T) is an isomorphism. The six critical vertices are:

```
minimum mask  critical vertex  row bitmasks of founder
24        0       [14,60,56,48,33,1]
270       1       [34,28,57,49,33,2]
272       5       [30,28,56,48,32,3]
476       2       [6,4,56,51,35,3]
954       3       [10,8,51,52,35,3]
5494      4       [18,16,43,35,44,3]
```
For instance the even relabeling (0 1 2) sends founder mask 24 to mask 387, in the component whose minimum is 270, moving the critical vertex from 0 to 1. Both boards are strong, so have the same single named SCC label set, and have the same orientation-mask parity (even); the transporting permutation is also even. Nonetheless the named deletion inclusion at site 0 is zero for the first component and an integral isomorphism for the second. This gives an invariant of these physical components beyond SCC partition and parity. The *unmarked sorted* deletion profile is identical in both, so no isomorphism-invariant scalar separates relabelings of the same quotient component.

## Integer replay and saturation certificate

Use the natural edge lattice on unordered pairs with orientation i→j for i<j; write [a,b] with sign when a>b. The actual arcs are signed basis vectors in this lattice. To build B₁=im ∂₂, enumerate allowed directed two-paths a→b→c. If a→c is allowed, include column [a,b]+[b,c]−[a,c]. If not, group the columns [a,b]+[b,c] by the ordered forbidden endpoint (a,c); for every group choose its first column v₀ and include v−v₀ for each remaining column. The forbidden boundary rows are disjoint and carry the same unit sign within each group, so these exactly span the integral Ω₂ image.

For each parent and card, its cycle lattice has rank binom(|V|−1,2). Compute H₁ rank as this number minus the rank of B₁. For the child's integral cycle basis choose root r in V\{v} and all natural signed triangles [r,i]+[i,j]−[r,j] on the surviving unordered pairs not touching r. No directed-path condition is required for these 1-chains: this is the ordinary complete-graph cycle lattice, expressed in the signed actual-arc basis. Include them in the parent edge lattice. The inclusion rank equals
`rank([B_parent | Z_child])−rank B_parent.`
The replay eliminates integer columns by least occupied row: if there is already a pivot in that row, subtract that pivot column times the integer quotient of the leading entry; otherwise install a new pivot. Every nonzero pivot was ±1 in the parent, child, and combined matrices throughout the six components (1,440 parents, 8,640 named deletions). The corresponding unit triangular minor shows saturation of the image in the natural-edge lattice. Thus B₁ is saturated in the cycle lattice, giving genuinely free H₁ groups; the combined image is saturated there too, giving primitive inclusion. A rank-one inclusion between the two free rank-one groups is therefore an integral isomorphism, not just a rational nonzero map.

The finite computation can be reproduced by the following pseudocode:
```
for mask in [0, 2^15):
 build adjacency on lexicographic-pair reversal bits
 dp[{i},i]=1 for every i
 for S,i→j, j not in S: dp[S∪{j},j]+=dp[S,i]
 H[mask]=sum_i dp[ALL,i]
run BFS on mask↔mask xor (1<<e) edges with equal H
retain H23 components of size240 and check strong connectivity
for every retained component C and mask x∈C:
 B=integral_boundary_columns(x, all_six_vertices)
 for v=0..5:
   D=integral_boundary_columns(x, all_except_v)  # same natural index lattice
   Z=integral_fundamental_cycles(all_except_v)
   parent_beta=10-rank(B)
   child_beta=6-rank(D)
   inclusion_rank=rank(concat(B,Z))-rank(B)
   assert all nonzero pivots are units
 assert the one zero child/inclusion entry is constant over C
```
The actual test used the formulas parent cycle rank10 and child cycle rank6; all membership and arithmetic are on named labels. The neutral components also match the previously observed weighted flip-frequency pivot; this supplies a homological characterization of the same mark in this finite case. No classification at higher order is claimed.
