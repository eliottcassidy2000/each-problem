# Global exact shear repair can fail even under a uniform all-word vanishing defect

2027-01-02. Actual source pass constantterm/gln pinned [Challenge.lean 28061–28260](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L28061-L28260), through the literal definitions of shear, Fibre.Same, Mor, Box, Bdd and IsLattice. The following is a finite quotient-subgroup model of the peer's shear tariff, not a claim about the full Gaussian flag formalization.

For a homomorphism f:X→Y of finite abelian groups with designated subgroups D⊂X,E⊂Y, define e(f;D,E)=log|f(D)/(f(D)∩E)|. As Hadamard observed, it is the one-direction conditional entropy for the coset partitions of D×E and shear_f(D×E).

## Exact defect identities

For f:X→Y, g:Y→Z and W⊂Z write U=f(D), V=E, h:Y→Z/W for g followed by the quotient. Then the triangle inequality has the exact nonnegative defect
e(f;D,E)+e(g;E,W)−e(gf;D,W)
=log |(U∩ker h)/(U∩V∩ker h)| + log |h(V)/h(U∩V)|.
Indeed [h(U):h(U∩V)]=[U:U∩V]/[U∩ker h:U∩V∩ker h]; multiplying by the second displayed index telescopes. Equality holds exactly if the failed first-stage lines survive h injectively modulo U∩V (U∩ker h⊂V), and all h(V) already comes from the shared image U∩V. The first term charges erased earlier defects; the second charges downstream defects not reached by the earlier map.

For two maps f,g with common domain D and common target quotient Y/E, write U,V for their quotient images and J for the joint image of (f,g). Then
e(f)+e(g)−e(f+g)=log[U×V:J]+log|J∩{(z,−z):z∈U∩V}|.
The first term is dependence of the two reads, the second is actual cancellation. Equality holds iff the quotient images are independently populated and intersect trivially (J=U×V and U∩V=0). These separate local defects are exact, not a replacement for multiway marks.

## The maximal coherent shrinking repair across an entire diagram

Let a finite directed graph have finite abelian group X_i and chosen subgroup D_i at each vertex, with homomorphism f_e:X_i→X_j on each directed edge e. An exact repair shrinks each D_i to K_i such that f_e(K_i)⊂K_j for every edge. The unique componentwise maximal repair is
K_i= intersection over all directed walks w starting i of f_w^−1(D_end(w)),
including the length-zero walk. Necessity follows by composing any repaired edge maps; sufficiency follows by prefixing any test walk at j by e.

The recursion K_i^(0)=D_i, K_i^(r+1)=D_i∩ intersection_e f_e^−1(K_j^(r)) computes the walks of length at most r. It stabilizes after at most Σ_i floor(log₂ |D_i|) strict steps, since each strict step reduces the product of their orders by at least two, and one equality implies a fixed point. In finite-dimensional F_p models the better exact dimension horizon is ≤Σ_i dim D_i. At each depth the repair loss is the log of the image size of the joint map to the product of all terminal quotient groups along those walks.

Dually, over F_p, write E_i=D_i^⊥⊂X_i*. Then the annihilator K_i^⊥ is the smallest family of spaces containing E_i and closed under every backwards pullback f_e*. Equivalently sum the pulled-back rows of all terminating walks. This is the missing joint observability register; every distinct row must be retained until its actual span stabilizes. It is neither the largest individual path tariff nor a sum of pairwise scalar correlations.

## Uniform all-word vanishing defect still does not imply a small joint repair

Take one vertex X=F_p^N, D={x_0=0}, and f the cyclic coordinate permutation. For **every integer power** f^k, e(f^k;D,D)=0 when k≡0 mod N and log p otherwise. Thus, even uniformly over an arbitrary number of steps, normalized tariff e/N→0. Nevertheless the unique maximal coherent exact subgroup is K=∩_k f^(-k)D=0. Its tariff is (N−1)log p and the relative retained fraction is p^(1−N). At depth r≤N−1 the exact subgroup is given by r+1 independent zero coordinate constraints, so the dimension drop is exactly r; this attains the stabilization horizon dim D=N−1. The example is invertible, and the one-edge loop can be viewed as a finite Frobenius-like transport. It shows that pointwise or even uniform pathwise small defect alone cannot guarantee a coherent globally repaired local lattice.

This does not disprove the source's Fibre axioms, which impose other compatibility and asymptotic conditions. It prices precisely the missing common repair in this finite subgroup interpretation.

## Archive lenses
- [finite joint Kummer chart](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) distinguishes individual panels from simultaneous integral compatibility.
- [tower memory and sign-bit lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) similarly separates levelwise reads from actual compatible lifts.
- [joint mixed Pfaffian register](https://github.com/eliottcassidy2000/math/commit/ed5ae779827a87785c3b5317b7bf6fa275898b76) retains complete marked constraints before scalar projection.
The mathematical identities follow from subgroup index formulas; the links are structural transfer lenses.
