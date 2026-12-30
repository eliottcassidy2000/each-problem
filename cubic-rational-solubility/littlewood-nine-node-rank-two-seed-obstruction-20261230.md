# Rank-two seed obstruction on soluble nine-node cubic fourfolds

This answers the rank-two-chart question following the [Gale–Veronese binary pencil](https://github.com/eliottcassidy2000/each-problem/commit/f39b46cd5aa099e36605591360c8de425bb60b62) and [explicit full-rank countermodel](https://github.com/eliottcassidy2000/each-problem/commit/88a122b65f968062a5b6934add391c2f6f954d30). The arithmetic obstruction is stronger than failure of the rank-one Veronese roots: there exist smooth-away-from-nine-nodes, rationally soluble cubic fourfolds of this literal tensor form with **no rank-at-most-two point over Q_p** for a specified p≥5. Thus the determinant-rank-two carrier cannot universally supply the initial seed.

## Setup and weighted local obstruction

Let g,h be ternary homogeneous cubics, with symmetric coefficient tensors T_g,T_h. For a symmetric 3×3 variable matrix M put
C_{g,h}=Σ T_g(i,j,k)T_h(l,m,n)M_il M_jm M_kn,
D_{g,h}=Σ T_g(i,j,k)T_h(l,m,n)M_ij M_lm M_kn,
J_{g,h}=(3D_{g,h}−C_{g,h})/2.
Then J_{g,h}(vvᵗ)=g(v)h(v). At a rank-one matrix vvᵗ its derivative in symmetric direction W is (3/2)[g(v)T_h(v,W)+h(v)T_g(v,W)], by expanding the contractions.

Fix p≥5. Let g₀=x₀³+p x₁³+p² x₂³ and choose ANY g,h congruent coefficientwise to g₀ modulo p³ over Z_p. For M∈Sym²(Q_p), let π³=p in the totally ramified cubic extension, and N_ij=π^(i+j)M_ij for i,j=0,1,2. Rescale the tensors as T̃_g(i,j,k)=π^(−i−j−k)T_g(i,j,k), similarly h. These tensors are integral and reduce to the tensor of x₀³+x₁³+x₂³: perturbing a coefficient by p³ costs valuation at least 9, while the normalization costs at most 6. The symmetry convention divides monomial coefficients only by 1,3 or6, units since p≥5. Every contraction is invariant under these opposing scalings, so J_{g,h}(M)=J_{g̃,h̃}(N). Rank is unchanged.

For nonzero M, let s=min v_π(N_ij); since M is rational over Q_p, v_π(N_ij)≡i+j mod3. Divide N by π^s. Its nonzero reduction is supported on one anti-diagonal residue class i+j≡s mod3, hence has precisely two POSSIBLE independent entries, one diagonal a and one symmetric off-diagonal b in the complementary two rows. All other entries vanish. Determinant of that reduction is −a b². If rank M≤2 then det M=0, so at least one of a,b is zero. As the reduced matrix is nonzero, exactly one is nonzero.

For the reduced diagonal tensor with all coefficients 1, the cubic is
J(N)=Σ_i N_ii³ + Σ_{i<j}(3N_ii N_jj N_ij−N_ij³).
On this sparse reduction it is a³−b³, a nonzero residue when exactly one entry is nonzero. Homogeneity now implies J_{g,h}(M)≠0. Consequently every projective cubic
X_λ: λ det M + J_{g,h}(M)=0
has no Q_p-point on det M=0, for EVERY λ∈Q_p. In particular no rank-one or rank-two rational seed exists. The argument uses the true matrix Rank constraint, not only the individual insolubility of g,h.

There is an elementary soluble member: choose rational g,h in this coefficient ball, M₀=I and λ=−J_{g,h}(I), giving a rank-three Q-point. One can also impose exactly nine ordinary nodes, as follows.

## Generic nine nodes and rational full-rank seed simultaneously

Over an algebraically closed field of characteristic zero the rank-two locus in P(Sym² k³) is smooth of dimension4. At a rank-two M, change linear basis so M=diag(1,1,0). For a binary restriction g=a u³+3b u²v+3c uv²+d v³, the quadratic J_{g,g}(M)=a²+3ac+3bd+d² is nondegenerate in four coefficients. Its polarization J_{g,h}(M) is a nondegenerate pairing of the two binary restrictions. Both restrictions vanish simultaneously only in a locus of codimension8 in the twenty-dimensional coefficient parameter space for fixed M. As M ranges over a four-dimensional rank-two locus, generic pairs avoid this exceptional set.

The universal zero incidence of J_{g,h} on rank two is smooth wherever the two restricted tensors are not both zero (its parameter derivative is nonzero). By characteristic-zero generic smoothness, for a Zariski-open nonempty set of coefficient pairs, the restriction hypersurface is smooth on the rank-two locus. At its points the gradients of det and J_{g,h} are independent, so no member of λ det+J_{g,h} is singular there. Outside det=0, the pencil is the level set of the nonconstant regular ratio −J_{g,h}/det; generic smoothness gives smoothness for generic λ. At rank one, the restriction is gh; smooth transverse plane cubics g,h give exactly nine common zeros, and the derivative formula shows those and only those are singular. At such a mark the Hessian tangent to the Veronese is that of gh, a nondegenerate two-dimensional block. The determinant has nondegenerate quadratic Hessian on the three-dimensional normal slice (the determinant of a 2×2 symmetric Schur complement). Therefore the full Hessian has determinant polynomial in λ with nonzero leading cubic coefficient. Excluding finitely many λ ensures all nine are ordinary nodes. This proves the claimed generic open conditions and excludes all extra projective singularities. The fourfold is geometrically integral and nonconical: a reducible cubic would have a positive-dimensional singular intersection, and a cone with nonempty isolated singular locus cannot have nine isolated points (the join of a vertex and another singular point would be singular).

The p-adic coefficient ball contains rational pairs in these nonempty Zariski opens: a polynomial that vanishes on the entire p-adic open set is identically zero, and rational tuples are dense. For such a pair, choose rational full-rank M₀ avoiding the finite excluded set of λ values under λ=−J_{g,h}(M₀)/det(M₀); this is possible because that ratio is nonconstant (J restricts to gh≠0 on rank one), and rational points are Zariski dense in the full-rank matrix space. This yields actual soluble nonconical nine-node fourfolds with no rank≤2 point even over Q_p.

The reduction does not assert transitivity of the nine singular marks over Q for every chosen pair. The obstruction holds regardless of their Galois action; imposing an additional transitive nine-point condition would require a separate specialization argument. It does not exclude effective descent through other geometric carriers. It proves that an initial rational seed cannot in general be found on this determinant hypersurface, even when the supplied fourfold is soluble.

Three archive lenses: [marked support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [polar tensor peeling](https://github.com/eliottcassidy2000/math/commit/2cb6244c97c2031ce37b2a6fef240372d8d0de4a). The single mod-three valuation residue selects a named diagonal/off-diagonal pair; determinant vanishing forbids both surviving, while the cubic permits neither alone. No unconditional general cubic decision or witness algorithm follows.
