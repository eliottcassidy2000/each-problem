# S92 transfer 293: integral face obstruction and single-holonomy cube spectral gap

Source [S92 holonomy face carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session92_joint_order_carriers_20261029/geometry_operator/HOLONOMY_FACE_CARRIER.md). Its matching of m modules has 3^m feasible states and one exchange cube per occupied-module subset S. Spectator-dependent signs kill the single kernel line iff S contains a forbidden hyperedge. Let f be the number of surviving face sectors.

## Exact integral cokernel, invisible modulo two

For each cube the signed incidence equations identify all vertices with a single generator, up to signs, via a spanning tree. Balanced cubes (no negative holonomy after the ordinary bipartite gauge) leave a free generator; unbalanced cubes impose precisely 2x=0 and no other relation. Hence the feasible-space cokernel of Rᵀ is
 Z^f ⊕ (Z/2)^(2^m−f).
The Smith form has 3^m−2^m units, 2^m−f twos, and f zero rows. Every odd prime sees the same rank as Q; modulo2 all twists are *identical* even as literal boundary matrices and as Grams. No mod-two measurement of this operator can discover the forbidden face complex; only rank over odd characteristic or integral torsion does. The Gram itself can gain further prime factors, so this does not identify its entire Smith form.

## One full-support twist: exact determinant

In the source's single hyperedge [m], only the full occupancy cube is twisted and one exchange edge e has its sign changed. Apply the ordinary bipartite gauge to turn the untwisted signless Laplacian into the usual Laplacian L of Q_m. The twisted Gram is D'=L+2(e_u e_vᵀ+e_v e_uᵀ), m≥2, with exactly one formerly negative off-diagonal pair changed to positive.

By Cauchy–Binet, det D' is the sum of squared determinants of spanning square signed-incidence submatrices (one chosen edge per column). In a nonzero term, every connected component has equal vertex and edge counts, hence is unicyclic and must be unbalanced: after eliminating leaves, its cycle determinant is 0 if balanced and ±2 otherwise. Since only e has negative gain, only a connected spanning unicycle with e lying on its cycle can contribute. Removing e bijects these to spanning trees of Q_m−e. Therefore
 det D'=4 τ(Q_m−e)=4 τ(Q_m)(1−(2^m−1)/(m2^(m−1))).
For the final equality, edge transitivity implies each edge is in fraction (2^m−1)/|E| of all spanning trees (count tree edges). The Laplacian cube spectrum is 2j with multiplicity binom(m,j), from its binary characters. Matrix-tree gives τ(Q_m)=2^(−m)∏_(j=1)^m(2j)^binom(m,j). This is an exact determinant, not just a rank.

## The new eigenvalue is exponentially small

Let N=2^m, q=(e_u+e_v)/√2, a=(e_u−e_v)/√2. Reflection across the flipped edge coordinate splits the space into even and odd subspaces preserved by L. Then D'=L+2qqᵀ−2aaᵀ, with the positive and negative perturbations confined to the two subspaces.

The even subspace has the constant vector. Its smallest eigenvalue λ has Rayleigh upper bound 4/N. For m≥3 this eigenvalue is strictly below the first nonzero cube eigenvalue 2, so the rank-one determinant equation gives
 λ = (4/N)/(1+2 A(λ)),
 A(λ)= (2/N) Σ_(j=1)^(m−1) binom(m−1,j)/(2j−λ).
Indeed q has constant-mode squared coefficient 2/N and its remaining Fourier weight is 2/N on each character not containing the reflected coordinate. The above secular equation follows by separating the constant term from qᵀ(L−λI)^−1 q; all denominators are positive.

At λ≤1, A(λ)≤2A(0) and
 A(0)= (1/N) Σ binom(m−1,j)/j ≤ 2/m,
by 1/j≤2/(j+1) and summing binomial coefficients. Thus
 4/[N(1+8/m)] ≤ λ ≤ 4/N.

On the odd subspace, a is orthogonal to constants; Cauchy–Schwarz for the L energy gives |aᵀx|²≤(aᵀL⁻¹a) xᵀLx. Here 2aᵀL⁻¹a=R_eff(u,v)=(N−1)/(mN/2) (either Fourier sum or edge-transitive effective resistances). Consequently D' is at least (1−R_eff)L on this subspace, hence its minimum there ≥2(1−R_eff)>4/N for m≥3. The other eigenvalues of the even subspace are ≥2 by positive rank-one interlacing. The λ in the equation is therefore the **global smallest eigenvalue of the twisted cube** and λ~4·2^(−m).

This quantifies the cost of a single hidden full-support sign: nullity changes by one, determinant becomes nonzero, but the newly opened positive gap vanishes exponentially with the number of modules. Even a rank-complete observer may have exponentially poor conditioning.

## Independent exact determinant controls

Bareiss elimination on literal signed cubes m=2..6 gives:
[{"m":2,"det":"4","tree":"4"},{"m":3,"det":"640","tree":"384"},{"m":4,"det":"90243072","tree":"42467328"},{"m":5,"det":"50901248693099298816","tree":"20776019874734407680"},{"m":6,"det":"4454555778940906046027241654974171578368000000","tree":"1657509127047778993870601546036901052416000000"}].
The determinant comparisons used integer arithmetic. For replay, form the 2^m square integer matrix with diagonal m, entries −1 on Hamming-distance-one pairs, others zero; change the pair (2^m−2,2^m−1) to +1. Compute its exact determinant and compare the displayed formula. This is distinct from enumerating all forbidden hypergraphs.

Three archive lenses: [signed face carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session92_joint_order_carriers_20261029/geometry_operator/HOLONOMY_FACE_CARRIER.md), [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). The [peer's named cycle-sign decoder](https://github.com/eliottcassidy2000/each-problem/commit/865c661f50613048eb2aa4e2ccc99977132def76) similarly retains cycle flux rather than pair magnitudes, but this operator is different from Moore swaps. No actual experimental QCD/PXP spectral conclusion, physical square packing, or ordinary Collatz theorem.
