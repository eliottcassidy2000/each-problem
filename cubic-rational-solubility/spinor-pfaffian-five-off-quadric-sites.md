# The first-order spinor obstruction has five actual off-quadric rank-two sites

Follow-up to [the graph-chart obstruction](https://github.com/eliottcassidy2000/each-problem/commit/80cee85a0c46703f6fef750d9a9fdeb29b281a9f). For that exact rational Lagrangian graph, the 15 four-Pfaffians do not merely span a ten-dimensional space abstractly. Their projective common-zero scheme is **five reduced linearly independent points, all off the tangent quadric**. This gives a geometric explanation of failure of the missing derivative equation. It remains a statement about the given graph chart, not a certified exact 12-node example or a uniform assertion about all spinor carriers.

Let U be the ten-dimensional space of cofactor quadratics in variables a,b,c,d,e. Write their coefficients with monomials x_i x_j (0<=i<=j<5, no extra 2 on mixed terms). Identify the annihilator U^perp with a five-dimensional space of symmetric matrices S by assigning the dual tuple's ij entry to S_ij and S_ji. A projective vector x is a common zero of the cofactors iff xx^t is in this space.

The following five integer rows form a basis of U^perp in that monomial order; the final five columns are a nonzero diagonal, hence independent. The exact elimination from the preceding replay proves rank ten, and direct contraction with each cofactor coefficient vector gives zero.
```text
79333000136 -417371932632 -570183840624 17420126784 -1822192946832 2247717972471 1652382383010 934627783512 10547948337768 3701442254076 659149461600 0 0 0 0
-2242877464 8268689868 9840463176 -646571616 -2542051632 -34120451979 -10835375490 -15765186888 -52767738432 -43771502124 0 141246313200 0 0 0
1037023856 -6801138672 780231096 -1001450136 -38529165072 40115647791 43431152910 -25205553948 -3511002672 23949892596 0 0 23541052200 0 0
49142506712 -292964700144 -891749253408 -17940075072 -1314138079344 2161148649057 2086955964270 1667450048904 12513751788456 5293082509092 0 0 0 3954896769600 0
-177900056 1004287152 943651104 600380736 -1462277328 -4205303001 -6246238590 133660728 21197202552 1542756924 0 0 0 0 112997050560
```
Denote their symmetric matrices S_1,...,S_5 and put T=ΣS_i. Exact calculations give
```
det(T)=366819528025060140812143707350627062181376025905063528121565184
S_i adj(T) S_j = S_j adj(T) S_i   (all ten pairs)
```
Thus the five matrices S_i T^(-1) commute. For A=(Σ i S_i)adj(T), its characteristic polynomial mod 1009 has coefficients (1,884,200,523,432,560), in descending order. The Euclidean remainders for this polynomial and its derivative are (607,85,127,702), (312,613,889), (173,831), (115), 0; the polynomial is squarefree, hence A has five distinct eigenvalues also geometrically in characteristic zero.

Diagonalize A over the algebraic closure, with eigenvectors the columns of P. Since S_i T^(-1) commutes with A, all are diagonal in this basis. Furthermore these operators are self-adjoint for the symmetric form T^(-1): (S_i T^(-1))^t T^(-1)=T^(-1)(S_i T^(-1)). In particular the simple-eigenvalue basis is orthogonal, and P^(-1) T P^(-t) is diagonal. Therefore P^(-1) S_i P^(-t) is diagonal for every i. They span the full five-dimensional diagonal space (by dimension and independence). It follows that x x^t lies in their span exactly when P^(-1)x is supported at one coordinate. Scheme-theoretically the cofactor ideal is the ideal of off-diagonal monomials in those coordinates. Those five coordinate points are reduced, noncollinear as a set, and exhaust the rank<=2 locus.

To check NONE lies on q=ae+b^2+cd, use the trace functional ell(B)=B_04+B_11+B_23 on symmetric matrices. Let C=(Σ i S_i) T^(-1); its eigenvalues are distinct and it spans the commuting algebra via powers 0..4. The moment matrix J_{ij}=ell(C^(i+j) T), i,j=0..4, has determinant 109 mod 1009; the nine moments are (693,1005,373,834,160,66,660,27,262). Here det T mod 1009 is 386, so modular inversion is legitimate. In diagonal coordinates J is a Vandermonde times the diagonal of the five ell(eigenprojector times T) values times the transposed Vandermonde. Its invertibility proves those values all nonzero. Each value differs from q at its corresponding rank-one point by a nonzero scalar, so all five points are off q.

Verification recipe: use the previous note's mat and pf functions. For each monomial x_i^2 take the 15 cofactor values at e_i; for each x_i x_j take values at e_i+e_j minus the two pure values. Multiply this coefficient matrix transposed by each displayed dual row and require zero over Z. Form T and its cofactor adjugate and verify the ten exact identities. Compute the characteristic polynomial of A and the moment matrix over F_1009. No approximated eigenvalues, roots, or numerical rank tests enter the proof.

These five marked off-quadric directions prove directly that no linear x0 correction to the projected Pfaffian can produce the missing q coefficient: every possible first derivative vanishes at each such site, while q does not. The degree-five finite scheme over the projected base gives a sharper structural register than the scalar rank 10. A possible next test is whether the five marks exist on the actual isolated twelve-node spinor carriers and, if so, how they change when a different singular point supplies the projection. A degree-five orbit over the degree-twelve projection field alone does not give a rational seed on the original parent.