# S80: spectral composition retains an exact integral split

Actual source read to EOF: math/04-computation/spectral_composition.py at 7aa86d85a019c1b5744e217af7c38e608234b470. Its f(z)=(z−2)(z−3) applied to Petersen A has eigenvalues 0,2 (5),20 (4). The source's spectral gap comment should read the guaranteed LOWER bound for a Ramanujan cubic graph, not the best possible gap. Only nontrivial Ihara poles lie on the Ramanujan circle; the explicit other factors are not on it.

## Unit-difference factors split over Z
For any integral square matrix A, B=A−2I and C=A−3I satisfy B−C=I and commute. BZ^n+CZ^n=Z^n; their intersection is BCZ^n: if v=Bb=Cc, then v=(B−C)v=BC(c−b). Therefore the natural map
  coker((A−2I)(A−3I)) → coker(A−2I) ⊕ coker(A−3I)
is an isomorphism, by the subgroup Chinese remainder theorem. This is integral and does not assume diagonalizability.

## All n Kneser graphs KG(n,2): one factor in closed form
Let n≥3, N=binom(n,2), u=n−1, v=1−N, k=binom(n−2,2). Let B be the n×N incidence matrix of points in pairs. A=I+J−B^TB, so −(A−2I)=I+B^TB−J. Using the integral block matrix identity that I+UV and I+VU are stably equivalent, take U=[B^T,1_N], V=[B;−1_N^T]. Thus the cokernel is that of
  [ u I_n+J_n     u 1_n ;
    −u 1_n^T       v    ].
Indeed BB^T=(n−2)I+J and B1=u1.

In the presentation by variables x_i,z, put y_i=x_i−x_1 for i>1 and Y=sum y_i. Subtract the first row from every other top row, giving u y_i=0. The first relation becomes (2n−1)x_1+Y+uz=0. Add u times that relation to the bottom row, giving u²x_1+(v+u²)z=0. Eliminate y_n using its unit coefficient, and use the remaining u y_i=0 to remove their contribution from the eliminated torsion relation. Hence
  coker(A−2I) ≅ (Z/u)^(n−2) ⊕ coker([[u(2n−1),u²],[u²,v+u²]]).
The 2×2 determinant is −u(k−2); k−2≠0 for integral n≥3. The entry gcd is g=gcd(u,v)=2 if n≡3 mod4, 1 otherwise. So the closed direct-sum description is
  (Z/(n−1))^(n−2) ⊕ Z/g ⊕ Z/((n−1)|binom(n−2,2)−2|/g).
This is an actual integral shift calculation rather than the numerical spectral product.

For Petersen n=5, k=3, u=4, g=1, giving (Z/4)^4. The other factor A−3I is minus the ordinary graph Laplacian. Exact integer Euclidean Smith reduction of the actual Kneser matrix gives invariants [1,1,1,1,1,2,10,10,10,0]. The resulting f(A) invariants are [1,2,2,2,2,4,20,20,20,0]; nonzero product 2^12·5^3 agrees with the rational pseudodeterminant divided by 10. Independent direct Euclidean pivot reduction on f(A) gives the same list. In particular the single spectral null direction does not make the torsion read scalar: it has four cyclic 2-primary 2-lines and four 4-lines, plus three 5-lines.
