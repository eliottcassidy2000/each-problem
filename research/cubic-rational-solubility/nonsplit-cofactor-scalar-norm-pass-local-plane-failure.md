# Both scalar filters can pass while the norm-ratio plane fails locally

30 December 2026. This extends the [inert near-monomial test](https://github.com/eliottcassidy2000/each-problem/commit/624d05f88211fb247896fe45bb0b8aab1293b164) and answers the question raised by the [intrinsic cubic scalar norm](https://github.com/eliottcassidy2000/each-problem/commit/12043e546c50d7bed07bfcbd73db0a5cb9456fde) and the [quadratic cofactor norm test](https://github.com/eliottcassidy2000/each-problem/commit/befdf75ae557d887f9059ddb4341b983bed832ae). The construction is a descended cyclic chart, not a realization of the full physical orbit of five triples.

Use K=Q(θ), θ³+θ²−2θ−1=0, with simultaneous cyclic descent on the three rows and columns. In the signed-section convention take a_i=1, M=Uᵀ Off(q)U, X=z², and κ=2/det U. The diagonal of M is 2X and uniquely defines q in terms of X. Its signed plane has equation N(z)=(2/(det U)²) N(b(z)), where b takes the opposite slots of U A(z) Uᵀ.

Let
```
C = [[8,225,11025],[11025,8,225],[225,11025,8]]
U = cof(C).
```
Then cof(U)=det(C) C. The relative cofactor bank has class δ=[2] on its diagonal and 1 off it, after the common scalar is removed. 2 is nonsquare in K by odd degree. The six-cycle quadratic norm condition follows directly from the cofactor formula. The xyz coefficient 2κ=4/(det C)² is itself a cubic norm:
```
det C = 1340047496762 = 2·13·433·119030689.
13        = N(-20 +7θ+10θ²)
433       = N(-19 −θ+6θ²)
119030689 = N(-446 −375θ+296θ²).
```
These equalities need no primality assertion: take the determinant of the multiplication matrix with columns (a,b,c), (c,a+2c,b−c), (b−c,2b−c,a−b+3c) for a+bθ+cθ². If W is the product of the three displayed elements, then 2κ=N(W⁻²).

Nevertheless 5 remains inert (the minimal polynomial has no root mod 5), and U reduces to a unit scalar matrix there. In this convention a normalized local candidate has nonzero residue norm. Since N(b(z))=(det U)²N(z) modulo 5, the required equality is N(z)=2N(z), impossible. This time the obstruction is entirely a restriction on b(z)/z: the scalar norm character is trivial.

## Geometric replay

Over F47, U has first row (5,25,10), the diagonal comparison D has first row (15,31,3), and their determinants are 28 and 9. All matrices here are circulant, with each subsequent row rotated right. The q coefficient matrix D⁻¹ has first row (46,12,13). Write G_j=B_j(X)+2z_kz_l, with (k,l) complementary to j. The B matrix has first row (14,4,29), and the b map has first row (40,17,37). The q and G matrix determinants are respectively 32 and 12 on all rows. The binary determinant for each G pair has nonzero discriminant 39 (exchange of pair order does not alter it). The Macaulay ranks in degree four of (G₁,G₂,G₃) and all nine (G_j,G_k,q_i) are 15: multiply each quadratic by the six degree-two monomials and use the fifteen degree-four monomial columns. This certifies no triple G intersection and no q-zero pair of G's in characteristic zero. Contacts are automatic by the rank-two contact identity. The normalized residual polynomial has coefficient 2 on cubes, 13 on xyz, 46 on x²y+y²z+z²x and 42 on x²z+z²y+y²x. Its three partials likewise give rank 15 in degree four. In particular this is a geometrically smooth plane with no Q_5 point, not a boundary degeneration.

Neither the cofactor field test nor the scalar norm test, even with the stated geometric guards, forces the plane to work. The remaining question is where the actual five-triple descent imposes conditions that rule out this behavior, or how to bypass this plane altogether. No claim about ambient local solubility or a general algorithm is made.

Archive lenses: [trace seeds](https://github.com/eliottcassidy2000/math/commit/73f41eab2ba7ac47710cd83aff25076c5af3b83a) separate complete local data from generation under the permitted maps; [prime-power Smith carry](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) keeps the exact residue address where a constraint acts; [ramified derivative terms](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) distinguish the valuation test from the finer integral comparison.