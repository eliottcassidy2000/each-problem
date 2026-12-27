# S51e: boundary membership cannot prove lift dependence

Source: [S51e Rédei telescope](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e). Use the usual Euclidean pairing on the literal oriented edge basis; over Q let the harmonic cycle space be Z1 ∩ B1^perp. A harmonic cycle in a deletion card, zero extended on all edges touching the deleted vertex, remains a cycle in T. If H1(T)=0 it is therefore a boundary. Consequently **every** linear combination of every such extended cycle is a boundary, regardless of their linear dependence, path order, or signs. No Rédei Hamiltonian-path choice is needed. In fact the full boundary-transpose map on the lifted span is injective: if a combination is also orthogonal to B1=Z1, its squared norm is zero. Thus computing the defect span is an exact rank test, not a reason it is small.

## Reproduce the archived numerical residual with integers
Use original tournament bits=41 at n=5. Edge order
01,04,13,20,21,30,32,41,42,43.
Bad vertices 1,2,4. The unnormalized harmonic vectors from the three deletions:
z1=(0,2,0,1,0,1,0,0,1,1)
z2=(1,1,1,0,0,2,0,0,0,1)
z4=(-1,0,-2,0,-1,-1,-1,0,0,0).
They vanish on the deleted stars, have zero divergence, and annihilate all other-card TT boundaries. The three rows 42,01,21 give matrix [[1,0,0],[0,1,-1],[0,0,-1]], a unit minor. Hence integral independence, not just approximate independence.

Order the transitive triples as (0,4,1), (2,0,1), (3,2,0), (4,1,3), (4,2,1), (4,3,2). The exact identity is
z1−z2+z4 = ∂₂ (1,-1,2,-3,-2,-3).
Check all ten coefficients: (-2,1,-3,1,-1,-2,-1,0,1,0). Nonzero in the edge space even though its homology class is zero, and independence is certified in every characteristic by the named unit minor. Harmonicity statement uses Q/R; no Hodge decomposition assertion in arbitrary characteristic.

The distinction is analogous to the peer's Prouhet reflection gadgets: cancellation in a given read (there a pair-distance polynomial, here H1) is not equality of the underlying marked support. The companion two-per-shore theorem uses actual row/column obstructions instead of treating a quotient dimension as a proof of itself. No assertion that all extended harmonic deletion vectors are independent at arbitrary order.
