# The two synchronized shore-plane genus-one curves have an exact transpose-kernel isomorphism

This concerns the paired common planes in the verified equal-root rank-five internal frame, not the unrestricted cubic problem. Start with [the literal norm equations](https://github.com/eliottcassidy2000/each-problem/commit/a13a2551a18f8b33c1137ecab522bb92845116d7) and [equal coefficient synchronization](https://github.com/eliottcassidy2000/each-problem/commit/0f7f2f484d66f0da234346502b500cc3368c2e37). After changing the sign of the opposite shore coordinates, these give plane cubics
```
C_T:   sum y=0,   product_i(t+(Ty)_i)=k product_j y_j,
C_Tt:  sum x=0,   product_j(s+(T^t x)_j)=k product_i x_i,
```
in the variables (t,y) and (s,x), respectively. Assume k is nonzero and both curves smooth. The height matrix is balanced in the application, but the following theorem does not require balance.

**Theorem.** Over any characteristic-zero field with an identified matching of the three row labels to the three column labels, these two smooth projective cubics are isomorphic, not merely isogenous. The isomorphism is explicit on the torus. Over separately permuted row and column étale fields, this requires a Galois-invariant matching or passage to its marked field. In particular geometric j-invariants agree; we do not assert a rational point on either curve or descent of the chosen isomorphism through arbitrary matching permutations.

## Proof by retaining the three ratios, then transposing

For definiteness use the identity matching. Given a point (t,y) with all y_j nonzero, set
`alpha_i=(t+(Ty)_i)/y_i.`
All alpha_i are nonzero since their product is k. Let D=diag(alpha). The matrix A=T−D satisfies Ay=−t*1. Thus its induced 2-by-2 map
`Abar : ker(sum) → K^3/<1>`
has a nonzero kernel. The natural left dual of this map uses exactly the opposite trace-zero shore: choose a nonzero x with sum x=0 and A^t x in <1>. Set s by A^t x=−s*1. Then
`s+T^t x=Dx,`
so product(s+T^t x)=product(alpha) product(x)=k product(x). This is a point of the second curve.

The induced map Abar cannot have rank zero for a point on this torus. If it did, every y' of sum zero would give a unique t' with t'1+Ty'=Dy', and the first cubic would contain the resulting projective line. Smooth plane cubics are geometrically integral, so this is impossible. Hence the left kernel line is uniquely determined by alpha, and x,s are computable by minors and rational linear algebra.

On a dense open of the first curve, all the coordinates of x are also nonzero. Otherwise irreducibility gives one coordinate, say x_1, identically zero, so [x] is the fixed trace-zero direction [0:1:-1]. The equation A^t x in <1> then fixes alpha_2 and alpha_3: the two independent coordinate vectors e_2,e_3 are independent modulo <1>. Their product is nonzero, so alpha_1 is fixed by the product k. But a fixed alpha with rank-one Abar has only one projective source point, contradiction.

Now the ratios obtained from the second point are exactly the same alpha_i. Applying the transpose construction again recovers the original y direction and t. The maps are mutually inverse on dense opens, hence extend to inverse isomorphisms between the smooth projective curves.

An arbitrary matching replaces D by its corresponding diagonal-permutation matrix and permutes the ratios in the inverse; the proof is unchanged. Row/column permutations preserving the matching commute with the constructions, proving the stated descent. The matching field can have degree divisible by three; this is a genuine caveat, not an automatic quadratic descent.

## Consequences and tests

- The two paired smooth ternary norm equations are not independent genus-one problems over the matching field: their torsors are isomorphic there. If either curve has a point over that field then the other has one, via this rational map (or its regular extension at a boundary point).
- The common torus carrier is the pair of equations product(alpha)=k and det(Abar)=0. It makes the transpose symmetry direct even if the determinant of T is zero. Off the smooth locus extra components/boundary points require separate treatment.
- I counted the paired plane points over F_11,F_13,F_19,F_31,F_43 for 101 guarded balanced matrices/root choices per prime (505 pairs) before deriving this map; all counts agreed. No statistical inference is needed for the proof.
- This does not furnish a seed if the common genus-one curve over the relevant field remains pointless. Nor does it establish that the six possible matching maps differ only by translations, or give their actual Galois descent cocycle. Computing that cocycle is the next arithmetic target.

Historical connections: [reciprocal composition trace gate](https://github.com/eliottcassidy2000/math/commit/7c904c6b222674daee8ae0adc1c46a091274e723) and [reciprocal Laurent perturbations](https://github.com/eliottcassidy2000/math/commit/e81bfa72c47c9510d1878c3742216acbf8e501b7) retain the literal reciprocal configuration rather than a sum; [cubic norm histogram collisions](https://github.com/eliottcassidy2000/math/commit/a326abbd09aa8399e03c78f374114c8bd8785dbe) warn that a norm scalar does not determine the marked pairing. Here preserving the entire ratio triple is exactly what yields an inverse.
