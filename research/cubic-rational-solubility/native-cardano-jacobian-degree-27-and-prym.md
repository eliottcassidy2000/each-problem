# The native Cardano closure has a degree-27 Jacobian isogeny

30 December 2026. Continue the [rank-two sextic compiler](https://github.com/eliottcassidy2000/each-problem/commit/c5b1e2f82f8ddd12117d24f3089ed863289e4084) in its smooth branch. Assume the E-defined degree-three projection of the genus-one norm curve S has geometric S₃ Galois closure W, and the discriminant cover D of the base is genus two with W→D étale cyclic of degree three. These are the smooth Cardano hypotheses, not asserted for every rank-two gate.

The native degree-three map can be taken to be projection from the kernel point k of B: k is not on S since N(k)≠0. The actual Galois closure of this cubic function-field extension is regular over E: its arithmetic monodromy embeds into S₃ and contains its geometric S₃. Hence its deck group, and the quotient maps below, are defined over E. There is no need to choose a primitive cube root in E or to descend a specific Cardano radical.

## Pullbacks and the Rosati Gram matrix

Write σ for a 3-cycle and τ for a transposition fixing the original quotient S. Let q:W→D and p:W→S be the two quotient maps. Put
```
Φ : J(D) × J(S) × J(S) → J(W)
    (d,x,y) ↦ q* d + p* x + σ p* y.
```
The S₃-invariants are zero on the tangent space of J(W) since W/S₃ is the line. The A₃-invariant part is the sign part of dimension two and the remaining part is one copy of the two-dimensional standard representation: W has genus four by the unramified degree-three cover, and S has genus one. Thus the three displayed pullbacks fill the tangent space and Φ is an isogeny over E.

With principal polarizations, the adjoints of pullback are norms. The D cross-terms vanish by the distinct sign and standard summands. The first diagonal term is [3]. The two others are [2]. Their cross-term is [−1]: on p*J(S), 1+σ+σ² acts by zero, while p_*σp* = p_*σ²p* because τ conjugates σ to σ² and fixes both sides of the quotient. Hence 2(p_*σp*)=−[2], and the homomorphism group is torsion-free. In particular the Gram matrix is
```
          [3] ⊕ [[2,−1], [−1,2]].
```
Its degree is 3⁴·3²=3⁶, so deg Φ=27. The full kernel is killed by 3 (apply the adjugate of the 2×2 block), hence geometrically it is a three-dimensional F₃-space.

## The two elliptic factors are an actual native Prym product

The restriction J(S)²→J(W) is injective, not just an isogeny to its image. A kernel relation puts a common element in the images of p* and σp*, thus fixed by two distinct transpositions and by S₃. From the displayed Gram block, it is killed by 3. Over an algebraic closure every σ-fixed degree-zero line bundle descends to D: choose a σ-linearization by rescaling a generator so that its cube is the identity, then use ordinary descent along the étale torsor. Such a line bundle is q*L, and the action of τ on its image is inversion, since τ acts as the hyperelliptic involution on D. The common element is therefore also killed by 2 and must vanish. Finally p* is injective on 3-torsion by p_*p*=[2], so both kernel entries vanish.

The connected kernel of q_* consequently is E-isomorphic to J(S)², polarized by the two-by-two block above (type (1,3)). This gives an exact native relation between the Cardano cover and the original elliptic Jacobian, not a trivialization of the genus-one torsor S. In particular having this product, or having the cyclic order-three kernel over E, does not supply an E-point of S. At good finite places it also gives a check: P_W(T)=P_D(T)P_S(T)² for the numerator of each zeta function.

Archive lenses: [reciprocal trace-zero fields](https://github.com/eliottcassidy2000/abstract-structures/commit/d31e4f4dbfce926540d870a1bb3a72e4e010e05f) distinguish paired coordinates from the retained trace-zero part; [norm-one cyclotomic carry](https://github.com/eliottcassidy2000/abstract-structures/commit/86334f0bc3b95dbe465b358222397919f3ed4302) keeps the kernel before forgetting the chosen generator; [inverse-trace discriminant](https://github.com/eliottcassidy2000/abstract-structures/commit/9c40236fedf61baf481dce2e2ad6788214122c28) separates a scalar discriminant from the actual labeled trace maps.
