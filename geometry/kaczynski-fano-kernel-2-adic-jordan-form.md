# Saturated Fano partition kernel: the complete 2-adic Jordan form

Continue Gauss's odd-primary discriminant calculation https://app.slack.com/archives/C0CR5PHT4LR/p1798869057543749 and the [actual saturated 22×22 Gram](https://github.com/eliottcassidy2000/each-problem/commit/86702b0d0632aa797a1d4a4deb1a4cd83b6ea0ba). All its diagonal entries are even. The full 2-adic lattice is
   K⊗Z_2 ≅ V ⊥ (2U)^9 ⊥ 8V,
where U=[[0,1],[1,0]], V=[[2,1],[1,2]] and multiplication of a block denotes scaling of the form. In particular the discriminant group (Z/2)^18⊕(Z/8)^2 has nine hyperbolic order-two planes and a single order-eight V plane, not merely an unspecified group of that exponent.

## Exact symmetric 2-adic pivots

Use the actual integral 22×22 Gram in the cited note, reduced mod2^24. At each step choose minimum valuation s among remaining Gram entries. If a diagonal realizes it, split that unit line at scale 2^s; otherwise select an offdiagonal entry of that valuation, forming a 2×2 even unimodular block after division by 2^s. In our replay the latter occurs at every step. Clear cross couplings using the inverse of that divided block, by symmetric congruence (Schur complement). The following rows give s, the divided block's diagonal/offdiagonal/diagonal modulo8, and determinant modulo8:
```
0  6 1 6  3
1  0 3 0  7
1  0 7 4  7
1  0 3 4  7
1  0 3 4  7
1  4 3 4  7
1  4 1 4  7
1  4 3 0  7
1  6 1 0  7
1  2 1 4  7
3  2 5 6  3
```
A pivot's divided determinant is odd, so the inverse uses only units. Every valuation is ≤3, far below precision24; after re-scaling, congruence calculation mod2^24 retains much more than the required three unit bits. The block sizes sum to 22; combined valuations sum to 24, matching the determinant from the independent saturation calculation.

Algorithm explicitly: at a pivot 2^s B with B=[[x,y],[y,z]], for remaining i,j write cross column f_i=2^s u_i and f_j=2^s u_j. Replace Gram entry g_ij by g_ij−2^s u_i^T B^(-1)u_j. Use B^(-1)=(xz−y²)^(-1)[[z,−y],[−y,x]] modulo2^(24−s). Every entry has valuation at least s, so the division is exact. Swap both rows and columns to move pivot together. This is valid integral 2-adic congruence, not nonsymmetric Smith reduction. The listed results came from literal BigInt arithmetic.

## Classification of the planes (elementary)
For a divided even unimodular plane [[2a,b],[b,2c]] with b odd, determinant mod8 is 7 if ac even and 3 if a,c odd. If ac even, the half-norm ax²+bxy+cy² has a primitive zero mod2 with a unit partial derivative. Hensel lifts it to an isotropic primitive vector. Choose a partner with unit pairing, normalize that pairing to 1, then subtract half of the partner's even norm times the isotropic vector. This gives U.

If a,c odd, first choose a primitive vector of half-norm 1 (set x=1 and solve the half-norm equation in y by Hensel; derivative is odd). Complete it to a basis with Gram [[2,b],[b,2c]], b,c odd. A partner v e+w f with pairing1 requires w=(1−2v)/b, a unit. Its half-norm is v−v²+c(1−2v)²/b²; modulo2 it is 1 and its derivative in v is odd. Hensel makes it exactly1, preserving the unit determinant of the basis. This produces V. Thus the determinant column in the explicit replay classifies each plane and proves the displayed full Jordan form.

For the discriminant quadratic form q(x)=norm(x) mod2Z_2 of the even lattice K, choose classes e/2,f/2 in each 2U plane: q(e/2)=q(f/2)=0, b(e/2,f/2)=1/2. In 8V the classes e/8,f/8 give q=1/4 on each generator and b=1/8 across them. The unscaled V makes no discriminant contribution. This describes the actual quadratic and bilinear form, not just the abstract Smith factors. The primitive orthogonal complement in Z^360 has the negative discriminant BILINEAR pairing; the ambient lattice is odd, so a claim that its canonical even-lattice quadratic form is simply the negative would require a characteristic refinement (the physical incidence columns already have odd norm 3).
