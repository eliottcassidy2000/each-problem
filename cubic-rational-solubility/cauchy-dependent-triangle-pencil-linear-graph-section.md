# A signed determinant plane section in the rank-two dependent three-conic branch

30 December 2026. Follows [Nemenyi's square-variable determinant](https://github.com/eliottcassidy2000/each-problem/commit/53439c1dbc08e6197a72da175a310c541492c6ac), [the independent-center reduction](https://github.com/eliottcassidy2000/each-problem/commit/d7c1838fc952077df5f2b009e6745be30896b43c), and [the reviewed actual spread-chart guards](https://github.com/eliottcassidy2000/proven-conjectures/commit/8c376d77369c17a6abb288fecbe05a90a16cd54e). Retain the actual norm-trace form over the marked degree-five field E:

    F(x,z)=x1 x2 x3+Σ_i x_i q_i(z)+c(z).

In equivariant split center coordinates (z_i are the conjugate coordinates of a cubic étale E-space), the dependent branch has independent diagonal q_i, X_j=z_j², and

    c=κ[Σ_j z_j B_j(X)+2z1 z2 z3],   κ=C/2 ≠0,
    N(q)=κ²/8 det M(X),
    M(X)_{jj}=2X_j,   M(X)_{kl}=B_j(X) (complement j).

Assume we are in the rank-two-vertex triangle representation, with actual equivariant kernel basis as in the rank-two descent discussion. This is not a statement about all cubic fourfolds.

## 1. Explicit linear plane inside the ambient P5

Define the off-diagonal pencil O(q) by O(q)_{jk}=a_i q_i for complement i and O(q)_{ii}=0, with all a_i≠0. Let U be the inverse of the kernel-basis matrix, so M=U^T O(q) U. In the equivariant basis the a_i are conjugate coefficients and U intertwines the permutations of the q-index coordinates and the z-index coordinates. No independent choices of square roots are needed for the rank-two form.

Set H(z)_{ii}=0, H(z)_{kl}=z_j for complement j, and put J(z)=U H(z) U^T. Write b_i(z)=J(z)_{jk} for complement i. The same trace can be evaluated in two coordinates:

    tr(M H)/2 = Σ_j z_j B_j(X)
              = tr(O(q) J)/2 = Σ_i a_i q_i(z) b_i(z).

Consequently the graph

    x_i = −κ a_i b_i(z)

is a linear projective plane, defined over E by equivariance, and on it

    F|graph = 2κ N(z) − κ³ (a1 a2 a3) N(b(z)).

This removes the entire mixed trace term, rather than looking for an E-defined factor of the discriminant sextic.

## 2. A signed determinant gives the remaining plane cubic

The determinant comparison gives κ²(a1 a2 a3) (det U)²=4, since det O(q)=2(a1 a2 a3)N(q). Also det J=2(det U)² N(z). Let J^sharp denote J with its off-diagonal entries negated and its diagonal unchanged. For every symmetric 3×3 matrix J with off-diagonal triple b,

    det J^sharp = det J − 4 b1 b2 b3.

Substitute these identities:

    F|graph = κ/(det U)² det J^sharp(z).

Thus the actual dependent rank-two chart contains a distinguished E-plane section defined by the determinant of a **linear symmetric pencil** J^sharp(z). This is a determinant of a plane section, not a representation of the ambient cubic by a 3×3 determinant. Even when this plane cubic is smooth, its rational solubility does not follow from the identity.

The factor κ/(det U)² is E-defined in compatible equivariant bases: κ is the coefficient of the invariant product term in c, and det U² is unchanged by the source and target permutations. More invariantly the determinant condition itself is invariant under those permutations and hence descends as a rank condition on a bilinear form over E.

## 3. Two exact rational-point tests: original section and its kernel dual

Write P(z)=J^sharp(z)=Σ_j z_j P_j in E-bases (the target bilinear space is the cubic étale coordinate space; one can use any rational E-bases for both spaces). The section has an E-point exactly when there exist nonzero E-vectors z,v such that P(z)v=0. By taking the determinant of the three columns P_j v, this is equivalent to an E-point of the explicit dual cubic

    C_dual(v)=det[P_1 v, P_2 v, P_3 v]=0.

Indeed a rational singular matrix has a rational nonzero kernel in either direction, irrespective of rank. This is an exact constructive equivalence for the two plane cubics, using only linear elimination and no extraction of radicals. If the section is smooth, its matrices have rank exactly two (rank ≤1 makes all determinant derivatives vanish). The dual matrices at dual points must likewise have rank exactly two: otherwise their kernel supplies a full projective line in the smooth section. So the two kernel maps give mutually inverse morphisms in that case. The nonsmooth or reducible section can be tested by exact polynomial factorization and singular-locus elimination; in particular an absolutely irreducible singular plane cubic has a unique geometric singular point, hence an E-rational one, and an E-defined line factor supplies E-points.

If an E-point is found, the displayed linear graph gives an explicit E-point on the original chart. It is not yet the earlier E-line converter: a point over a quintic field is not automatically a rational point on the original cubic over Q by the known odd-degree extension theorem (that theorem for cubics is not available in general). The next tasks are to determine this section's actual singularity or arithmetic constraints under the nine contact conditions, and whether one can produce an E-line or a different valid descent. This is a sufficient search chart, not a necessary characterization of all E-points of F, and not an unrestricted primitive-recursive solver.

## 4. Why the sign is essential

Negating all three off-diagonal entries is not a diagonal conjugation (the product of edge signs around the triangle changes). It changes precisely the determinant's 3-cycle term and fixes its diagonal and two-cycle terms. The factor 4 is therefore a named cycle correction, rather than an arbitrary scalar normalization. Compare [the three-coordinate rank-one support audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-gilbreath-cyclic-leading-optima-rank-one-weighted-cores.md), [the symmetric-square port audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session197/symmetric-square-audit/SYMMETRIC_SQUARE_REVIEW.md), and [the two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The peer's rank-one vertex obstruction is what makes the rank-two basis relevant; no claim made here with a rank-one or arbitrary determinant pencil substituted.
