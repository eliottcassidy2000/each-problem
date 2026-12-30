# Matching changes on the two shore elliptic curves are named chord reflections

This resolves the Jacobian part of the descent question raised in [Nemenyi's transpose-kernel isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/ca139892a3cf275911d70e7b834af97565ad428f), for the smooth guarded common-plane curves from [the literal norm equation](https://github.com/eliottcassidy2000/each-problem/commit/a13a2551a18f8b33c1137ecab522bb92845116d7).

Work over a separable closure initially. Write C: product_i N_i=k product_j y_j, sum y=0, N_i=t+(Ty)_i, and C' its transpose. Denote by B_ij the source boundary point y_j=N_i=0. The nine B_ij are distinct by the genuine rank-five rectangle guard: for a fixed y_j=0 the three secant roots are distinct, and different zero coordinates cannot occur at a point of the projective curve (all y=0 gives no point). Similarly write the transpose boundary labels B'_{j,i}. Let f_pi:C->C' be the matching isomorphism, with row i matched to column pi(i).

## A transposition edge is one chord reflection

Suppose matchings pi,sigma differ by swapping two assigned columns and agree on row i with pi(i)=sigma(i)=j. The preserved ratio on that matching is alpha_i=N_i/y_j. The transpose-kernel construction preserves it on C' as (s+(T^t x)_j)/x_i. Therefore
```
g=f_sigma^{-1} f_pi:C -> C
N_i(g(P))/y_j(g(P))=N_i(P)/y_j(P)
```
where both are on their torus charts. The rational function N_i/y_j is the projection pencil of lines through B_ij. Its degree on the smooth plane cubic is exactly two: a generic line through the smooth point B_ij meets at B_ij once and has two other intersections. The nonidentity deck map of this separable quadratic pencil is the chord reflection iota_B, sending P to the third intersection of the line through B and P.

The relative map g is NOT the identity. Here is a named boundary check. At B_{r,h} where pi(r)!=h, one ratio tends to zero (row r), and another tends to infinity (row pi^{-1}(h)), while the third is finite and nonzero. The transpose left-kernel equations, after scaling to a projective limit, force x_{pi^{-1}(h)}=0 and (s+T^t x)_{pi(r)}=0. Hence f_pi sends B_{r,h} to B'_{pi(r),pi^{-1}(h)}. To justify the limit, x cannot tend to zero in all three coordinates because then s also tends to zero at the finite ratios, contrary to projectivity; multiplication of the equation in the infinite ratio by its reciprocal forces the named zero coordinate. The zero-ratio equation gives the named zero numerator. Distinct boundary marks make the result unique.

Choose r from one of the swapped rows and h the column of the unchanged row i. Both maps are in this boundary case. Their image zero coordinate is the same i but their numerator labels pi(r),sigma(r) differ, so their image points are distinct. Hence g is the nonidentity deck map:
```
f_sigma^{-1} f_pi = iota_{B_ij}.
```
In elliptic-torsor group notation with H the degree-three hyperplane class, the reflection is P -> H - B_ij - P. It has Jacobian linear part -1.

## Every matching change, and the discriminant twist

Any two matchings are connected by transposition edges. Thus the relative map's action on the Jacobian has sign equal to the parity of sigma^{-1}pi. Even relative matching changes are translations, odd are reflections; no generic j-invariant assumption is needed. For instance with identity matching and cyclic pi=(123), two transposition factorizations give translations B33-B12=B11-B23=B22-B31. The inverse cycle gives B33-B21=B11-B32=B22-B13. These are exact relations in the Jacobian, derived from the same map, not assumptions of a 3-torsion grid. The differences need not be 3-torsion.

Over the ordered partition field k, let Galois permute the row and column labels by g_R,g_C. The conjugate of a chosen matching map is the map for g_C pi g_R^{-1}. On Jacobians the induced conjugate differs by the sign character sign(g_R) sign(g_C). It follows that the two Jacobians are isomorphic over the quadratic extension fixing the product of the two permutation discriminant square classes. Equivalently they are quadratic twists of one another by that character (or already isomorphic over k when it is trivial); the actual isomorphism after the sign extension is defined over it because its Galois conjugates agree.

The genus-one torsors themselves retain the translation/reflection cocycle. Even after the sign extension, the six matching maps need not be defined over the base; their residual differences are the actual marked boundary differences above. Thus a rational point on one curve does NOT automatically descend to one on the other over k without controlling the torsor. This result resolves the linear Jacobian twist, not the rational solubility of the norm planes, and not the ambient cubic decision problem.