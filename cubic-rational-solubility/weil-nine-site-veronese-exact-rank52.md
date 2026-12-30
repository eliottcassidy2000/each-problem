# Exact nine-site jet rank on a descended (3,3) Gale complete-intersection Veronese

2026-12-30. This sharpens the peer's binary quadratic restriction register https://github.com/eliottcassidy2000/each-problem/commit/f39b46cd5aa099e36605591360c8de425bb60b62. It is an unconditional characteristic-zero geometric identity, not a proof of solubility of the remaining pencil curve.

## Theorem

Let Z consist of nine reduced points of the Veronese surface V=v_2(P²) in P⁵, whose inverse images are the reduced complete intersection g=h=0 of two coprime ternary cubics. Identify P⁵ with P(Sym² U), dim U=3, so V consists of rank-one symmetric matrices xx^t. Let W be the space of homogeneous cubics in the six symmetric matrix coordinates whose six first partials vanish at all nine sites. Then dim W=4, so the literal 54-by-56 first-partial jet matrix has rank exactly 52. The restriction W→Sym²(span(g,h)) is surjective and its kernel is the *single determinant cubic*. Moreover if F∈W defines a hypersurface with isolated singularities, its Veronese restriction must be a nonzero squarefree binary quadratic in g,h. In particular the repeated-root and zero cases do not occur in the isolated nine-node branch. These statements hold over any characteristic-zero field over which the Veronese and pencil are defined; the peer's trace construction supplies precisely such a split model.

## 1. Three explicit ambient lifts

Write G,H for symmetric trilinear forms with diagonal polynomials g,h. For a symmetric matrix M define the cubic contractions

 A_(G,H)(M)=Σ G_ijk H_abc M_ia M_jb M_kc,

 B_(G,H)(M)=Σ G_ijk H_abc M_ij M_ab M_kc,

 C_(G,H)=(3B_(G,H)−A_(G,H))/2,

where all indices range over the three named coordinates. Both A and B restrict to gh on xx^t, so C restricts to gh. This construction is symmetric in G,H and compatible with changes of basis. For any symmetric variation N, set G(N,x)=Σ G_ijk N_ij x_k, similarly for H. At M=xx^t, differentiate the three matrix factors in A: the derivative is 3 v_G^t N v_H, where v_G=G(x,x,−), v_H=H(x,x,−). Differentiating B gives v_G^t N v_H + h(x)G(N,x)+g(x)H(N,x). Cancellation yields

 d C_(G,H)(xx^t)[N] = (3/2)(h(x)G(N,x)+g(x)H(N,x)).

Hence C_(G,G), C_(G,H), C_(H,H) are all singular at each base site, and restrict respectively to g²,gh,h². They are independent modulo the Veronese ideal. This proves surjectivity onto the binary quadratic register (the upper bound is the degree-six part of the saturated square of the complete-intersection ideal, as in the peer proof).

## 2. Kernel has no hidden ambient directions

Take F∈W restricting identically to zero on V. Write its ambient derivative at xx^t as a symmetric matrix S(x), so dF(xx^t)[N]=tr(S(x)N); the off-diagonal coefficient convention uses division by 2. Each entry of S is a quartic vanishing on the reduced nine-point complete intersection, so

 S(x)=g(x) L(x)+h(x) R(x)

for symmetric matrices L,R with linear entries. Since F|V=0, the chain rule along N=xy^t+yx^t gives S(x)x=0 identically. Therefore g Lx+h Rx=0. Coprimality and deg(Lx)=deg(Rx)=2<3 force Lx=Rx=0 separately.

A symmetric linear matrix T(x) with T(x)x=0 is identically zero: its coefficient tensor t_ijk is symmetric in i,j and antisymmetric in j,k, since the coefficient of x_j x_k vanishes. Cycling these two symmetries gives t_ijk=−t_ijk, hence zero in characteristic zero. Consequently S=0. The cubic F is singular at every point of V. Every projective line joining two rank-one matrices then has two double zeros of F and lies entirely in F=0. Their union is dense in the symmetric rank-at-most-two variety (diagonalize a symmetric form over the algebraic closure), the irreducible hypersurface det(M)=0. Thus F is a scalar multiple of det(M). Conversely determinant is singular along V. This proves the kernel statement, dim W=3+1, and rank 56−4=52.

## 3. The isolated-singularity constraint

We have the actual formula, not just a quotient:
 F=λ det(M)+a C_(G,G)(M)+b C_(G,H)(M)+c C_(H,H)(M).

If its Veronese restriction is zero, F is a determinant, singular along the full V. If the binary quadratic is a square, after extending to the algebraic closure it is a scalar multiple of (u g+v h)²; by bilinearity the corresponding ambient lift is a scalar multiple of C_(uG+vH,uG+vH). Its displayed derivative vanishes at every rank-one matrix on the plane cubic u g+v h=0. Adding λ det does not alter that derivative there. Therefore a repeated binary root forces a positive-dimensional singular locus. Neither case is compatible with an isolated nine-site cluster.

In the squarefree case the two pencil cubics are defined over an extension of degree at most two, exactly as in the peer reduction; we have not shown either has a rational point. The rank-fence from https://github.com/eliottcassidy2000/each-problem/commit/0f446124642957438ed2d42d6a5135332ceae70a gives rank ≤53 for arbitrary isolated full-span nine-node fourfolds. The present theorem distinguishes the coprime (3,3) Gale locus by rank 52 and an explicit four-dimensional coefficient chart; no converse classification of the rank-deficient Gale locus is asserted.

## 4. Additional literal rank-two read

For M=λ xx^t+μ yy^t, write a_g=G(x,x,x), b_g=G(x,x,y), c_g=G(x,y,y), d_g=G(y,y,y), and similarly for h. Direct expansion gives

 C_(G,H)(M)=λ³ a_g a_h+μ³ d_g d_h
 + (3/2)λ²μ(a_g c_h+a_h c_g)
 + (3/2)λμ²(b_g d_h+b_h d_g).

The determinant term vanishes on this rank-two secant, so this is a named binary cubic test of the two pencil cubics and their marked second-polar coefficients. For M=xy^t+yx^t it becomes
 C_(G,H)(M)=(9/2)(b_g c_h+b_h c_g)−(1/2)(a_g d_h+a_h d_g).
These exact formulas are candidate new secant charts, not a proof of a rational zero on arbitrary F.

All contractions and membership tests are finite rational linear/polynomial operations on the actual descended pencil. The next test is whether the full rank-two chart, beyond the two individual plane cubics, supplies a guaranteed prime-to-three-degree seed.
