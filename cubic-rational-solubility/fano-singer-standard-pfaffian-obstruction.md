# Fourier monomial obstruction to the standard Singer-equivariant Pfaffian

This is a restricted obstruction to a proposed *universal equivariant* Pfaffian representation, not a rational-point obstruction. Let G be the [Fano basis cubic](https://github.com/eliottcassidy2000/each-problem/commit/9b985f9bb2bdbee57e9307d473843848dc0464ac), with labels Z/7 and translated Fano triples {0,1,3}. Over an algebraically closed field of characteristic zero diagonalize the Singer 7-cycle using y_j=Σ_{k=0}^6 X_k ζ^{jk}. A six-dimensional Singer module with the six distinct nontrivial characters (the standard trace-zero module) has the following most general equivariant skew linear matrix, up to changing all weight signs: M_ij=c_ij X_(i+j mod7), 1≤i<j≤6. Each entry has a unique allowed weight variable; coefficients c_ij arbitrary. This applies over the splitting field and allows all coefficients, not just cyclically constant ones.

Write P_ijk for the coefficient of X_i X_j X_k in Pf(M). The unique matching terms give
```
P_115 = c14 c26 c35
P_223 = c12 c36 c45
P_446 = -c13 c24 c56
P_124 = -c13 c26 c45
P_133 = -c12 c35 c46
P_266 = c15 c24 c36
P_455 = c14 c23 c56
P_356 = -c15 c23 c46 .
```
Consequently, identically,
P_115 P_223 P_446 P_356 = P_133 P_266 P_455 P_124.
Both sides are the same signed product of all twelve off-antipodal entries. No division or nonzero assumption is needed.

For G/7 its corresponding coefficients are
```
P115=P223=P446=1-r; P124=r;
P133=P266=P455=2+r; P356=r'=-1-r,
r=ζ+ζ²+ζ⁴, r²+r+2=0.
```
These follow by direct character expansion of 28 triple monomials (or the incidence identity 6G=(Σy)^3+2Σy³−Σ_L(Σ_{i∈L}y_i)^3). Their difference in the displayed matching identity is (1−r)^3 r'−(2+r)^3 r. Since (1−r)^3=−7−5r and (2+r)^3 is its conjugate, the difference is 7(r−r') ≠0. The polynomial identity is homogeneous of degree four in the target coefficients, so an arbitrary overall scalar or a rescaling of each Fourier variable cannot repair it. Indeed the variables occur with the same total exponents on the two sides. Changing all weight signs merely interchanges the two groups.

Thus NO Singer-equivariant linear Pfaffian on this particular standard six-character module can equal the universal Fano cubic, even over an algebraic closure. This does not exclude a different Singer module (possibly repeated or trivial characters), a non-equivariant Pfaffian representation, a representation of a special weighted hyperplane slice rather than the parent, or rational lines by other means.

Three convergent ideas: the [rank-six Fano coefficient bank](https://github.com/eliottcassidy2000/each-problem/commit/9b985f9bb2bdbee57e9307d473843848dc0464ac), [literal symmetric determinant deletion](https://github.com/eliottcassidy2000/each-problem/commit/ec850c6c697e2a7d7014e18f192771904e7acd7b), and the [Paley cyclic Fourier spectrum](https://github.com/eliottcassidy2000/each-problem/commit/047b0d59c6fa52c9c9f6c6733636e7e262fbdcd2). The obstruction reads full monomial support rather than pointwise spectral magnitudes.
