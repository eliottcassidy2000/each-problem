# The six shore transpose maps have only a quadratic Jacobian sign

This sharpens the [transpose-kernel isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/ca139892a3cf275911d70e7b834af97565ad428f) between the two smooth shore plane cubics
`F_T(t,y)=product(t+Ty)_i-k product y_i=0,quad sum y=0`
and its transpose (variables s,x). Here k!=0. The six matchings of row and column labels give six isomorphisms over a splitting field. We compute exactly their induced maps on Jacobians, independently of the ordinary-node or rank-five geometry beyond the paired equations.

**Result.** With fixed row and column orientations, the pullback of the standard residue differential under matching pi is sign(pi) times the source differential. Hence same-parity matching isomorphisms differ only by translations, opposite-parity maps differ by inversion and translation. Under descent over a field on which rows and columns are independently permuted, the common Jacobian isomorphism descends over the at-most-quadratic field of the product of the two permutation-sign characters (equivalently their discriminant square classes). A pointed isomorphism of torsors still requires the translation cocycle, which this result does not neutralize.

## Identity matching: exact differential computation

Normalize both source and target in the dense chart y=(1,z,-1-z), x=(1,z',-1-z'). Write r_i=t+(Ty)_i=alpha_i y_i and r'_i=s+(T^t x)_i=alpha_i x_i. By the reciprocal matching proof alpha_i!=0 and product alpha=k. The curves have canonical residue differential dz/F_t and dz'/F'_s on these affine patches.

Set U with columns (1,0,-1)^t,(0,1,-1)^t. Let
`B=U^t(T-diag alpha)U,quad R=det B.`
Then B has right kernel (1,z) and left kernel (1,z'), rank one. In our affine patches B_22!=0, and
`B=B_22 [[zz',-z'],[-z,1]],quad adj B=B_22 [[1,z'],[z,zz']].`
Use the log differentials dl_i=d alpha_i/alpha_i on the ratio torus, with dl_3=−dl_1−dl_2. By determinant differentiation and the displayed rank-one adjugate,
`R_i = partial R / partial l_i = - B_22(alpha_i x_i y_i-alpha_3 x_3 y_3)`, i=1,2.
In particular R_1=−B_22(r_1−r_3 x_3), R_2=−B_22(r_2 x_2−r_3 x_3). The ratio curve's residue form is eta=dl_1/R_2, with dl_1=R_2 eta, dl_2=−R_1 eta on it.

Differentiate the second row of B(1,z)=0:
`B_22 dz= z d alpha_2+(1+z)d alpha_3= r_2 dl_2-r_3 dl_3 = r_3 dl_1+(r_2+r_3)dl_2.`
Consequently
```
dz/eta = (r_3 R_2-(r_2+r_3)R_1)/B_22
       = r_1(r_2+r_3)-r_2 r_3(x_2+x_3)
       = r_1 r_2+r_1 r_3+r_2 r_3
       = F_t.
```
Exactly the same computation with B^t swaps x,y and r,r', while its determinant R and residue eta remain unchanged. Therefore
`dz/F_t=eta=dz'/F'_s.`

These computations can be made on a dense regular ratio patch: the preceding birational inverse between smooth curves gives a reduced one-dimensional component; on the alpha torus the determinant equation is a local elimination of rank-one linear equations and is smooth generically (equivalently the displayed calculation constructs its tangent differential when F_t!=0). If a chosen R_i vanishes identically, exchange the two log parameters. More explicitly, if both vanished then the displayed identities would force F_t=0; the first polynomial is monic cubic in t over the z-function field, separable in characteristic zero, so F_t cannot vanish identically on the integral curve. Thus the residue computation indeed applies. Rational differential identities extend to the smooth projective curves.

## Arbitrary matching and the Galois sign

For matching pi, relabel the columns y'_i=y_pi(i) and form T' with those columns. This makes the matching identity. The product defining F_T is unchanged, and the transpose target equation uses the same variables x,s because permuting its three output factors has no effect. The determinant of the coordinate permutation on sum-zero y is sign(pi) (the constant line has determinant 1). The projective residue differential therefore changes by sign(pi). Applying the identity-matching calculation gives
`Phi_pi^*(omega_transpose)=sign(pi) omega_source.`

In characteristic zero two elliptic-curve group isomorphisms with the same differential are equal: their difference after composition is a group automorphism with derivative 1; a nonzero group endomorphism is separable and cannot have zero differential. Thus, after any choice of origins over the closure, same-parity Phi's induce the same Jacobian isomorphism and differ by translation as maps on the genus-one curves. Opposite parity gives minus that group map.

For a Galois element acting by row permutation sigma_R and column permutation sigma_C, a matching goes to sigma_C pi sigma_R^-1 (or its inverse convention). Its parity changes by sign(sigma_R)sign(sigma_C). The construction is equivariant, so the Jacobian isomorphism is fixed by the kernel of that sign character. This is exactly the at-most-quadratic sign-composite field. The assertion is for the actual descended paired equations with their row/column permutation actions (and over the shore-ordering field if the shores themselves exchange).

## Boundary of arithmetic use

This replaces a potentially degree-six matching extension by a degree-two field **for the elliptic group map only**. It does not mean the two genus-one torsors are isomorphic over that degree-two field: the even matching differences are translations, and their descent cocycle must still be computed. A rational point need not transfer under a geometric Jacobian identification. The general cubic and the ambient fifteen-node arithmetic remain open.

Three reasoned crosswalks: [individual square versus common spin](https://github.com/eliottcassidy2000/math/commit/c60cec02f66181ff40d9cfd320d221412215f7e1) separates local signs from a simultaneous lift; [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) warns about orientation reversals; [relative trace rounding](https://github.com/eliottcassidy2000/math/commit/100787bf2fd01092a4acfff044116f4cc2f90f6b) distinguishes a common linear register from its individual fibers. The exact invariant here is the common holomorphic differential, not an assumed common torsor.
