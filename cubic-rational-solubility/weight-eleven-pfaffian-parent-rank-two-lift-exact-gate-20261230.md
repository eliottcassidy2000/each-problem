# Spinor-Pfaffian x0 coefficient: the scalar compression vanishes and a rank-two lift has an exact Plücker gate

Let the projected weight-eleven carrier be as in [the Lagrangian audit](https://github.com/eliottcassidy2000/each-problem/commit/432a055b8c92c89f01eddfaf030939a8780cfe52): W=B⊗K, J alternating on dim B=4, symmetric nondegenerate T on dim K=3, L=ker φ Lagrangian, dim V=6. Let A(x) be the primitive bivector corresponding to the five quadric coordinates. The projected skew pencil is M(x)=φ(A(x)⊗T⁻¹)φᵀ. 

A natural candidate for an extra x0 skew coefficient is the symplectic inverse J⁻¹⊗T⁻¹. But its compression to V is **exactly zero**, not a new coefficient: since L is Lagrangian in W, the image of φᵀ is its annihilator L^0, which the inverse alternating form maps into L; φ then kills it. Thus the obvious sixth bivector in Λ²B produces zero. This directly explains why a parent Pfaffian is not obtained merely by allowing the full six-dimensional bivector space.

For any rank-two skew form R=u∧v on V*, the Pfaffian of M(x)+tR is affine in t because R∧R=0:
Pf(M+tR)=Pf(M)+t⟨R,*(M∧M)/2⟩.
The map R→quadratic coefficient is linear from a 15-dimensional skew space to the 15-dimensional space of quadratics in the five x coordinates. A necessary and sufficient test for a rank-two lift of the specified projected pencil is therefore
   L_M(R) = q,  R∧R=0,
where L_M(R) is the coefficient vector of the quadratic obtained by the displayed exterior product. This is a fixed-size affine-linear solve followed by the Plücker rank-two condition. If L_M has full rank, there is one candidate R (up to the chosen normalization of q); if rank deficient use a kernel parameter and solve its quadratic Plücker equations over a splitting field. A shift of x0 absorbs the q·l ambiguity in Pf(M)=a c+q·l, so no extra obstruction there.

There is a stronger obstruction intrinsic to this Lagrangian presentation. At a point x of the tangent quadric Q outside S, M(x) has full rank six. The operator A(x)⊗T⁻¹ has rank six as well, and its image P=U⊗K projects isomorphically to V. For a primitive bivector x outside Q one can express the compression as a symplectic pairing on L. Introduce the J-self-adjoint endomorphism X=A(x)J of B. On the five-dimensional trace-free self-adjoint subspace, X² is a scalar multiple of q(x) I (the quadratic Clifford identity). Multiplying by T and identifying V*≅L using the symplectic inverse, the compressed pencil corresponds to the alternating forms
   M_L(x)(l,l')=ω(l,(X⊗I)l'), ω=J⊗T.
The scalar identity gives ω(l,X²l')=q(x)ω(l,l')=0, which is automatic because L is Lagrangian; it does not alone force a rank-two R in the required inverse image. The Clifford identity is a reusable way to test L_M, not a proof that q lies outside or inside its image.

The first two statements are direct exact linear algebra, useful for the actual x0 lift question. All tests are geometric over a bounded splitting field; descending a discovered parent Pfaffian and deriving a rational point on the fourfold remain additional proof obligations.
