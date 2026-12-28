# Transfer 2584 — The 28-point unital block carrier has an exact 35-dimensional relation space
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48158 (S137 pi/unital/flower). Status: theorem conditional on a 2-(28,4,1) design, which the archive uses; not a realization in LRC or a pi-digit theorem.

Let B be the point-by-block incidence matrix for such a design. Every point lies in r=(28−1)/(4−1)=9 blocks and there are b=28·9/4=63 blocks. Distinct blocks meet in at most one point. Form the block intersection graph X on 63 vertices, edges for intersection. Then X is strongly regular with parameters (63,32,16,16). Its adjacency spectrum is 32^1,4^27,(−4)^35; the block incidence matrix B has rational rank 28 and kernel dimension 35.

Proof. Each block meets 4(9−1)=32 other blocks. Two adjacent blocks share one point; 7 further blocks through that point are common neighbors, plus 3·3=9 blocks through one nonshared point from each. These 9 are distinct and avoid the shared point by pair uniqueness. Two disjoint blocks have 4·4=16 distinct blocks through a pair of points, again by pair uniqueness. Hence A²=16I+16J and A1=32·1; on the zero-sum subspace the eigenvalues are ±4. Trace zero gives multiplicities 27 and 35. Exactly B B^T=8I+J (diagonal9, offdiagonal1), positive definite over Q. Also B^T B=4I+A. Its eigenvalues are 36^1,8^27,0^35. The kernel is the true named relation space, not an unexplained coincidence of counts.

The projector onto the point-generated block subspace is
P=B^T(8I+J)^−1 B = (1/8)(4I+A)−(1/18)J
since (8I+J)^−1=(I−J/36)/8 and B^T J B=16J. Thus 72P=36I+9A−4J is integral, giving a literal unit-preserving rational reconstruction register. The complement projector has rank 35, and A is invertible over every field of odd characteristic (indeed det A=32·4^27·(−4)^35). In characteristic two, A²=0 while the identity for P cannot be divided by 72. This is a specific integral warning for the archive's unital quotient: the pair-unique incidence graph is far richer than the scalar counts 28,63 or 31, and the characteristic is essential. It does not follow that a three-owner physical LRC residual admits such a design or representation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/33c96471c97fde55fb0b6b8b2f2edffae93b1188 — Toral nullcone: characteristic or support conditions can separate regimes that look alike numerically.
- https://github.com/eliottcassidy2000/math/commit/9b3dfa811be831a2fece8424b2608bd5a7a0face — Farey roof divisibility proof: an exact boundary relation is stronger than a symbolic analogy.
- https://github.com/eliottcassidy2000/math/commit/46f5149fa829be01217757fcb4c4e83414681e58 — Half-value ban clock: residue obstructions change when the coefficient field changes.
