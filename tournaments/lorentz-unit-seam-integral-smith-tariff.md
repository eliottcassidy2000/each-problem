# Sharp primitive integral isometric dilation at the quadratic-unit seam

Work over the ring of integers R=Z[s], s²=2, choosing either real embedding. Put x=1+s, x^(-1)=s−1. This ring is norm-Euclidean (round both rational coefficients; the absolute norm of the remainder is at most 1/2), hence Smith ideals are well-defined. This extends the [real 4/5/6-dimensional dilation theorem](https://github.com/eliottcassidy2000/each-problem/commit/e016c3b207a0765d9134248805de53cbd34906ca) at its unscaled isometry seam.

A primitive extension means the original free rank-three R-lattice is a saturated invariant sublattice of a free rank-four lattice, the ambient isometry is integral and invertible, and the invariant symmetric form is integral and nonsingular over the field. A primitive submodule of a free module over this PID can be completed to a basis.

**Theorem.** At either seam, both the original transfer lattice M_x and its companion-model lattice C_x admit an integral primitive rank-four dilation with Gram Smith factors (1,1,s,s). No primitive integral rank-four dilation has smaller s-adic determinant valuation than two; in particular unimodularity is impossible. If unimodularity is required instead, enlarging by one ramified digit gives an integral stable ambient overlattice of index ideal (s), and the original carrier is then no longer primitive.

## Companion lattice

The invariant restriction is an integral scalar multiple b of the primitive rank-two matrix
```
S = [ -s  1  0 ; 1 -s 1 ; 0 1 -s ]
```
from the source theorem. Its radical is v=(1,s,1), C v=x v. Entries and a 2-by-2 minor generate the unit ideal, so its Smith factors are (1,1,0). In an integral basis extending the original basis write the ambient matrices
```
J = [ bS  u ; u^T  h ], P = [ C  w ; 0  x^(-1) ].
```
The reciprocal quotient multiplier is forced by the nondegenerate pairing with v. Isometry requires bS w=(C^(-T)−x^(-1)I)u and 2 x^(-1)h = w^T bS w+2x^(-1)u^T w, since 1−x^(-2)=2x^(-1).

If s divides b, the reduction of J modulo s has rank at most two, so its determinant has valuation at least two. If b is a unit at s, reducing the cross equation gives w1+w2+w3=v^T u mod s. Thus a unit coupling v^T u forces w^T bS w ≡s mod s² (off-diagonal terms are multiples of 2=s²; coefficients reduce to F₂), and the norm equation has no integral h. Any nonsingular extension therefore has s dividing its coupling. Completing v to a basis identifies the determinant with a unit times b²(v^T u)². This proves the lower bound.

Equality: b=1, u=s e1, w=s e1, h=−s. Then J is invariant, det J=−2, and mod-s rank two, giving precisely (1,1,s,s). Adding v/s to the ambient lattice preserves integrality (it pairs to 1 with the fourth vector), preserves the isometry (C v=xv and x unit), and divides the determinant by s². The enlarged lattice is unimodular but the old v becomes divisible by s in it.

## Original transfer lattice

The cyclic change-of-basis matrix K=[e3,M e3,M² e3] has determinant −2x, hence nonunit index (s²). Pulling the companion form back and multiplying by s to clear denominators gives a primitive restriction
```
S_M = [ s−2  1−s  1 ; 1−s  −2  s ; 1  s  −2 ]
v_M = (sx,1,x).
```
The upper-left two-by-two minor has determinant one, and S_M v_M=0. Thus again the Smith factors are (1,1,0). The same block equations hold with M in place of C and v_M in place of v. Modulo s the cross equation gives w1=v_M^T u, and the only surviving diagonal contribution to w^T bS_M w mod s² is s w1². Hence the same obstruction excludes unimodular primitive rank-four dilation. The same nonunit restriction argument covers all b.

Equality: b=1, u=s e2, w=s(−1,x^(-1),0), h=s−2. Direct multiplication gives invariant form J and det J=−2/x², a unit times −2; mod-s rank two. The stable unimodular enlargement by v_M/s again has index (s). The 4D forms are Lorentzian over the real embeddings up to overall sign, since the restriction is semidefinite rank two and the radical receives a hyperbolic dual.

For comparison the *split eigenfactor* CRT injection of the cyclic companion comes from reduction mod z²+s z+1 and evaluation at x. It has determinant h(x)=3sx up to sign and unit two-by-two minor, hence Smith (1,1,3s). Its inert-prime 3 tariff and the original cyclic change-of-basis index (s²) are not the same as the sharp nonsplit ambient Gram tariff (s,s). This distinguishes rational eigenvector splitting, primitive lattice embedding, and a self-dual ambient form.

Exact coefficient-pair multiplication over Z[s]/(s²−2) verified both signs and both carriers, four literal matrix isometry identities and radical vectors. Determinants were −2 on C and −6±4√2 on M. No conformal or isometric model of a whole complete-tournament count is asserted.
