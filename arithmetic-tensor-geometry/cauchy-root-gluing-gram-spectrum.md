# Root identification changes the forest Gram form by a finite named spectrum

Let F be a disjoint union of c trees T_i on n_i≥2 vertices. Choose one root of each and orient each edge arbitrarily; each tree's incidence columns form a basis of its root lattice A_(n_i−1). Identify the roots to one common vertex, obtaining a tree on N=Σ n_i−c+1 vertices. This preserves the edge basis but not its Euclidean Gram form.

Write G=⊕ G_i for the original edge Gram matrix, r_i for the incidence row at root i (a column after transposing), and r=(r_i)_i. In the same named edge basis the new Gram is exactly
```
G' = G + r r^T − ⊕_i r_i r_i^T.
```
This follows because all other incidence rows are unchanged while the c root rows merge into one.

**Theorem.** The generalized eigenvalues of (G',G) consist of 1 with multiplicity N−1−c and the c eigenvalues of
```
D+v v^T,   D=diag(1/n_i),  v_i=√((n_i−1)/n_i).
```
In particular one eigenvalue is strictly greater than one and c−1 are strictly below one when c≥2. The determinant ratio is exactly N/∏ n_i. This depends only on component sizes, not the tree shape or root choice, although the eigenvectors in the physical edge basis retain the marks.

Proof: the incidence matrix B_i of a tree has image equal to the zero-sum subspace on its vertices. Thus B_i G_i^(-1) B_i^T is the orthogonal projection I−J/n_i. Its root diagonal is ρ_i=r_i^T G_i^(-1)r_i=(n_i−1)/n_i. Conjugate G' by G^(-1/2). The c vectors G_i^(-1/2)r_i have disjoint support and squared norms ρ_i; on their orthogonal complement the correction vanishes. In their normalized orthogonal frame the correction is diag(√ρ)(J−I)diag(√ρ), so the matrix on the marked root span is I−diag(ρ)+v v^T=D+vv^T. Sylvester inertia of the correction yields exactly one positive and c−1 negative eigenvalue changes. The determinant lemma gives det(D+vv^T)=det D(1+v^T D^(-1)v)=(1+Σ(n_i−1))/∏ n_i=N/∏ n_i. This proves the ratio without a path or spanning-tree census.

If all sizes equal m, the marked spectrum is exactly 1/m with multiplicity c−1 and N/m with multiplicity one. For n_i=(4,5,6) the rank is twelve and determinant changes 120→13; the characteristic polynomial of the three nontrivial generalized eigenvalues is
```
120 t³ − 360 t² + 133 t − 13.
```
The omitted nine eigenvalues are one. This is a change of Gram metric, not an isometry between A3⊕A4⊕A5 and A12.

An exact rational form of the marked secular matrix is I−diag(ρ)+1·ρ^T, similar over R to D+vv^T. It has the same characteristic polynomial and can be replayed with rational arithmetic even for nonuniform sizes. No assertion is made that the resulting critical-group or determinant ratio is physically realized by a tournament Hamilton count; the calculation identifies exactly which small root span must be transported by such a proposed construction.

The [equitable refinement exterior comparison](https://github.com/eliottcassidy2000/each-problem/commit/74e645ac9e51baf542233db72146e3cde505c7fb) provides a different arithmetic quotient when fibers are collapsed. Here a rank-preserving gluing changes the metric through one marked direction per component. The two should not be conflated.
