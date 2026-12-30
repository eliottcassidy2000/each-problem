# Common shore plane is an exact plane norm equation; it can be genuinely smooth

This is a smaller arithmetic carrier inside the genuine rank-five chart after [the transverse identity](https://github.com/eliottcassidy2000/each-problem/commit/e612eec28a5bb2f8746f503a1d292e993ee96588). It is NOT a rational-point decoder.

Let z=(x1,x2,x3,y1,y2,y3) with sum z=0, and t the depressed vertical coordinate. The three row P3s, each spanned by v and the three cross nodes P_ij=(e_i-f_j,t_ij), share the common plane x=0, Σ y_j=0. On that plane the cubic is exactly
```
F(t,0,y)= product_i (t+Σ_j t_ij y_j) − κ_R y1 y2 y3.
```
Here κ_R is the common value of F at the three positive-oriented row sums.

Proof without interpolation: restrict to each of the three lines y_j=0 in this plane. On y=f_k−f_l the three same-row singular secant differences supply three distinct roots t=t_il−t_ik. The leading coefficient is one, so the restriction equals the displayed product on each of the three lines. Their equations are pairwise distinct on Σy=0; the cubic difference is therefore a constant times y1y2y3. To read that constant put t=−Σ t_ij y_j for a chosen row i. This vector is −Σ_j y_j P_ij, with no v component. F on that row node-plane is κ_R times the product of its coordinates, hence −κ_R y1y2y3. One factor of the displayed product is zero; choose y with all three coordinates nonzero. This determines the coefficient exactly. The common column plane has the corresponding transposed formula with the coordinate signs exchanged. These planes are defined over the ordered partition field; the pair is preserved over the unordered one. In genuine irreducible row/column orbit sectors the product is a literal cubic-field norm after normalization of the named coordinates and the second term is the other cubic-field norm on its trace-zero space.

The common plane does not have to degenerate to a triangle or singular cubic. In [Euclid's actual rational fifteen-node smooth-contact example](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52), T=[[0,4,5],[4,5,0],[5,0,4]], κ_R=−2025, y3=−y1−y2. Put y1=u,y2=w. Then the plane equation is
```
t^3 −21 t(u^2+uw+w^2) −20u^3 −1974u^2 w −1914u w^2 +20w^3.
```
It is geometrically smooth: reduce mod 7; form the 18-by-15 matrix of its three derivatives multiplied by all six degree-two monomials, in the degree-four monomial basis. Exact rank is 15 over F7. The degree-four ideal component is all monomials, so the gradients have no projective common zero even over the algebraic closure, and the characteristic-zero cubic is smooth as well. It also has rank15 over F11,13,17,101. This is a direct rank test, not a rational sample count.

Thus the common plane can carry a genuine genus-one arithmetic problem, even when the parent itself is soluble. The norm identity may support a different arithmetic descent or surface family, but the paired quadratic Cayley root alone does not eliminate that arithmetic. No unconditional genus-one solver or global cubic PR theorem is asserted.