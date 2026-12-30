# The three-contact determinant-minus-product chart follows by six cofactors and a Hessian rank test

This is a classification-free alternative to the peer's minimal-degree surface argument. Assume the reviewed smooth-contact PG configuration: three physical hyperplanes H_i={h_i=0} from one dual binary line, each restriction F|H_i an irreducible symmetric determinant with smooth rank-one rational normal quartic C_i as its entire singular locus; the three normal derivatives synchronize as in the Hessian argument after [the polar factorization](https://github.com/eliottcassidy2000/each-problem/commit/68102911f3731b75a17fcee3ca2d177f59100de9). Put G=F−lambda h_1 h_2 h_3. Its three contact quartics are singular curves and G|H_i=F|H_i. The claimed normal form is independent of the minimal-degree classification.

## Six independent cofactors on the first hyperplane

Work geometrically first. Write H_1 as x=0. Its five coordinates y identify linearly with W={M in Sym_3: tr(BM)=0}, where B is a nonsingular symmetric matrix, since its rank-one conic is smooth. Scale F|H_1=det M_0(y). Then
`G(y,x)=det M_0(y)+xQ(y)+x^2 ell(y)+a x^3.`
Since C_1 is singular in G, Q vanishes on C_1. The space of quadrics through an RNC4 in P4 has dimension 15−9=6 (the restriction to H^0(P1,O(8)) is onto by multiplication of degree-four monomials). Its six cofactors are independent: reduce B to I over the algebraic closure by congruence. If tr(adj(M)N) vanishes on trace-zero symmetric M, diagonal M=diag(u,v,−u−v) forces N_11=N_22=N_33=0 by the u²,v²,uv coefficients. Turning on one off-diagonal of M while keeping the same diagonal trace forces its paired off-diagonal of N to be zero. Repeat three times. Thus Q=tr(adj(M_0)N) for a unique symmetric N. Set M(y,x)=M_0(y)+xN. Subtract its determinant:
`G(y,x)=det M(y,x)+x^2 L(y,x)`
for one linear form L. The full linear map M has rank five or six.

## The first contact quartic is in a singular surface

G is geometrically integral because its restriction to H_1 is a nonzero geometrically irreducible homogeneous cubic: restriction of any homogeneous factorization would give two nonzero positive-degree factors. The three distinct degree-four curves exceed even the [eleven-site half-open cubic-threefold slice bound](https://github.com/eliottcassidy2000/each-problem/commit/844105e9499899778a44ec287498562cb9bb97f4) if the singular locus had dimension at most one. Every singular surface intersects H_1 in a curve, not a surface, because Sing(G)∩H_1 lies in Sing(G|H_1)=C_1. The section must therefore contain all of the irreducible curve C_1. Singular dimension greater than two is impossible by the same section dimension argument.

At a general nonzero vector on the affine cone over C_1, the affine tangent to its containing singular surface has dimension at least three. Hence the ambient Hessian of G has rank at most three.

## The quadratic residual is forced to be cubic in x alone

At a rank-one symmetric matrix the Hessian of the determinant has rank three: after congruence to diag(1,0,0), its transverse quadratic part is the two-by-two symmetric determinant. On H_1 the rank is still three, because the tangent to the rank-one cone (dimension three in Sym_3) meets W transversely, as the rank-one conic cut is smooth. Consequently the Hessian of det M on the six coordinates has rank exactly three, regardless of whether M has rank five or six.

Its radical contains a vector with dx nonzero. For rank six, use a tangent vector to the rank-one cone transverse to W. For rank five, use a nonzero vector in ker M, which cannot lie in H_1. On x=0 the Hessian of x²L is 2L dx⊗dx. Adding a nonzero multiple of dx⊗dx to a symmetric bilinear form increases its rank by one when dx is nonzero on its radical (split off such a radical vector). Since the rank of the full G Hessian is at most three along the contact, L must vanish there. The curve spans H_1, thus L=a' x and
`G=det M+a' x^3.`

If rank M=5, differentiate along ker M: any singular point with x≠0 forces a'=0. Such points lie on C_2, which spans the distinct H_2.

If rank M=6, identify x=tr(B' M), where B' is nonsingular since its zero hyperplane in Sym_3 is W. At a singular point with x≠0 and a'≠0, adj(M)=−3a' x² B' is invertible; hence M is proportional to (B')^{-1}. This describes at most one projective point, not the open part of C_2. Again a'=0.

Thus G is literally a symmetric determinant with rank 5 or 6. No scroll classification or assumption that all three curves were already on the same surface is needed.

## Descent and the rank-five apex condition

The unordered marked triple determines G over its own field: the product of its hyperplane factors is a line of cubics defined there, and the synchronized coefficient is unique, fixed under field automorphisms. In rank six the singular surface is a twisted Veronese P², intrinsically determined by G. Its descended O(2) kills twice its Brauer class, while dimension two gives period dividing three; consequently it splits. Its complete six-dimensional O(2) embedding identifies the ambient coordinates with Sym_3 over that field, up to scalar.

In rank five the common linear kernel of the first partials is the single rational cone vertex. The quotient curve is a form of P¹ with descended degree-four embedding. Its anticanonical system gives a smooth conic in a rational plane, and the square of that system's line bundle gives the complete RNC4 embedding in a five-dimensional space (twisting by a scalar line does not change the projective embedding). Thus the quotient is a trace-normal hyperplane of Sym_3 and the cubic its chordal determinant. In particular **the trace-normal matrix B_0 is necessarily invertible in this smooth-contact cone branch**: its rank-one conic is precisely that smooth conic. The rank-two apex shortcut of [the peer's dual model](https://github.com/eliottcassidy2000/each-problem/commit/586f188cd70ff23ab7be39eecf3a243777071aa9) cannot occur here; it belongs to a degenerate-contact branch.

These are normal-form and marked-field extraction results. The original F is G plus the triple product, not G. A rational witness over the marked triple field does not automatically descend to Q in arbitrary degree. The smooth fifteen-node arithmetic problem remains open.

Historical crosswalk: [polar tensor Smith](https://github.com/eliottcassidy2000/math/commit/a653d7adf4944f61d4336ae896cc3727d258957e) keeps all constraint rows rather than just their count; [multi-polar degree-seven screens](https://github.com/eliottcassidy2000/math/commit/5b7cf05f12a62d7de30ef2347ecbf5dc2e03f1a4) also isolate a genuine Hessian condition after a linear candidate screen; [interacting damaged-star bases](https://github.com/eliottcassidy2000/math/commit/ddabff5b6e0261b1c1bb142ae2cc80183826e281) illustrate why a marked rank-one update must be read against the actual radical. Here the Hessian update eliminates the remaining linear correction exactly.
