# Native norm component is actually C × J

This is a short exact refinement of Euler's [disconnected norm-kernel torsor calculation](https://github.com/eliottcassidy2000/each-problem/commit/dda89e526abab70c61f284918029e7130e25ad59), with the [native degree-27 isogeny](https://github.com/eliottcassidy2000/each-problem/commit/a46e05cd3f7435b0155ac4f69c723c80c0df50f0) and Shannon's [finite gluing ledger](https://github.com/eliottcassidy2000/each-problem/commit/e445b34aa7bd79bbf5d5a5f08545cdf4b6f5363b). Keep the geometric simple-branch hypotheses. Write p:Y→C, q:Y→D, r a 3-cycle, J=Jac(C), j=p*, P=ker(q_*)^0≅J² via j(x)+rj(y). Euler identifies K_2, the degree-2-labeled component in ker(q_*), as a P-torsor with cocycle ([C],−[C]).

In fact there is an explicit native isomorphism of varieties

    F: C × J → K_2,
       (c,t) ↦ (1−r)p*[c] + r j(t).

Here [c] is the degree-one class on C; no E-point is used as origin. The map c↦(1−r)p*[c] respects the degree label and is the natural Abel–Picard map. Translation on C by x∈J changes F by j(x)−rj(x), translation on the second factor by y changes it by rj(y). Thus its translation group map has matrix [[1,0],[-1,1]] on J², with determinant 1. Over the algebraic closure fix any origin on C; then F is a translate of this abelian-variety isomorphism. Consequently F descends as an isomorphism over E, and negation gives K_1≅C×J too.

The projection K_2→C is therefore an actual native retraction along an elliptic factor after the input point is supplied, with no multiplication-by-three inverse ambiguity. This differs from attempting to extract the elliptic coordinates using p_* and (rj)^∨ alone, whose Gram matrix has determinant3. The quotient by the specifically named subgroup rj(J) is the original genus-one torsor. The full norm kernel has one trivial component J² and two components each isomorphic to C×J as varieties (the latter identification uses the indicated sign).

This can also be applied to rational points over any extension field. If an explicit algebraic presentation of the native closure, Jacobians and morphisms is provided, the unique inverse F^{-1} can be evaluated by algebraic elimination in bounded degree for this fixed-dimensional variety; the assertion is not a bound on the height of an initial point in K_2. A rational point on the connected Prym, a torsion generator, or a finite symplectic quotient is not such a point. The original global 3-torsor decision is still open.
