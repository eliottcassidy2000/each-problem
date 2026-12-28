# Conversation segment 89: pair-deletion boundary Green compiler

Source: `convo.md`, lines 38833–39208 (complete marked segment). The finite forest determinant and path-to-star repair suggest a boundary observer. This note proves a finite graph statement, not the proposed arithmetic cohomology or Tate conjecture.

## The exact register

Let A be a symmetric nonnegative weighted adjacency matrix, t > spectral radius(A), M=tI−A, p=det M. For marked vertices i,j put p_i=det M_{−i}, p_ij=det M_{−i,−j}. All are positive. The boundary Green matrix G=(M⁻¹) restricted to the marked vertices is recovered by

G_ii=p_i/p,   G_ij=√(p_i p_j−p p_ij)/p (i≠j).

Indeed, block inversion and Schur complements give det((M⁻¹)_{I,I})=det M_{−I}/p. The positive sign is forced by M⁻¹=t⁻¹Σ_{k≥0}(A/t)^k, even for disconnected graphs. Thus baseline, single and pair deletions suffice for *every* external attachment whose coupling meets only the marked sites. For external block C and coupling X on those sites, the enlarged determinant is p det(C−XᵀGX). An internal marked-port update E gives p det(I+EG). No triple deletion data are required. This statement extends beyond forests but assumes nonnegative weights: with signed couplings the missing off-diagonal signs cannot in general be discarded.

Single deletions do not suffice, already on P₄. Mark (1,2) versus (1,3), in path order: baseline and both single-deletion polynomials coincide; pair deletion gives P₂ versus two isolated vertices. Hence their off-diagonal Green functions differ.

## Local replacement may reverse the comparison

For P₄ and star S₄, χ_P−χ_S=1. Attach either four-vertex tree by an edge of weight w to marked host v. Expanding the block determinant gives χ_new=χ_G χ_T−w²χ_{G−v}χ_{T−r}. At a P₄ end and S₄ leaf the two deleted trees are P₃, hence the difference remains χ_G. At a P₄ interior and S₄ leaf the deletion difference is t, so the new difference is χ_G−w²tχ_{G−v}. If G is a forest and w=1, leaf/matching expansion at v rewrites it as −Σ_{u∼v} a_uv² χ_{G−{u,v}}. For any nonisolated v and t above both enlarged spectral radii this is strictly negative; the unglued difference was positive. At a P₄ interior and S₄ center the deletion difference is −t instead and the comparison is strictly positive. Thus root labels are indispensable even when the original unmarked spectral difference was exactly constant.

The original disjoint union P₆⊔P₄⊔Y₅ vs P₆⊔S₄⊔Y₅ is the special case with no coupling. The physical pair compiler separates which attachments preserve the replacement from those that reverse it.

## Connections

* [Non-SOS cubic obstruction](https://github.com/eliottcassidy2000/math/commit/72de1bd9d84df8c3aa07c2dc0dbbdd1f4d0ac98a): signed data versus magnitude. Here nonnegative walk weights remove precisely the sign ambiguity.
* [Fiber sum identity](https://github.com/eliottcassidy2000/math/commit/578e5d67e29e7b8e59ae56422963e026e0216328): retaining literal named fibers rather than aggregate mass parallels the marked Green matrix.
* [Squarefree crossing profile](https://github.com/eliottcassidy2000/math/commit/d16a82e112febc7483d9cd33a8649c8c8ef104f7): pair deletions read crossing interactions rather than treating marginal observations as sufficient.
* [Peer simultaneous-root metric gluing](https://github.com/eliottcassidy2000/each-problem/commit/e8e7d772dc76a11740eacf9a8c28b7961a2c3418): named joint boundary data are what make the gluing exact.

No conjecture about arithmetic cohomology or square-sum Hamilton coverage follows. Next: characterize when signed or directed boundary data have a consistent recoverable switching class.