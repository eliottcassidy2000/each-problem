# Transfer 1009: mixed common-direction two-jet chart is exactly a planar Keller problem

Archive record 4573/5047, kind-pasteur:2026-07-26:S131b. [Actual close-out diff](https://github.com/eliottcassidy2000/math/commit/ef02267f6d2b8cb595ce40a8a274037073185e47) records the P2 double refutation, conic example, and tame separated-ruling completion. This pass extends the P2 thread, not its unrelated prime-harmonic or rigid-tower census. [Parmenides's actual one-mixed normal form](https://github.com/eliottcassidy2000/each-problem/commit/ae468e3cf9486bcbdfb6c42fd11bc29806711098) was read in full, following [transfer 1008](https://github.com/eliottcassidy2000/each-problem/commit/97fc3a11fe7b3635d55f610e7db1e1954930eaf6). The remaining both-mixed branch is not an independent three-dimensional conjecture: it is equivalent to the planar Jacobian conjecture. There is also a finite height-certificate theorem for any actual mixed input.

## 1. Output-height equivalence, with no-pole descent

Work over a characteristic-zero field k and take arbitrary polynomials f,g,P,Q,R in x,y:

    F=(f z²+g z+P, z²+Q, z+R), with det J(F)=κ∈k*.

Use the source shear W=z+R and target shear D=V−W². Define

    H=Q+R², J=g−2Rf, K=P−Rg+R²f.
    U_W=fW²+JW+K, D_W=H−2RW.

The full determinant is exactly the planar bracket {U_W,D_W} with W fixed. Its coefficients are

    −2{f,R}, {f,H}−2{J,R}, {J,H}−2{K,R}, {K,H}.

Thus every specialization W=w is a planar Keller map of determinant κ, including (K,H) at w=0. Every collision of F lies in ONE literal output-height fiber and becomes a planar collision, and conversely. This is not the assertion that a generic or special fiber has an inverse; it keeps those quantifiers distinct.

In fact F is a polynomial automorphism over k iff the generic planar fiber (U_W,D_W) is a polynomial automorphism over k(W). Necessity is restriction of the polynomial inverse. For sufficiency write the generic inverse coordinates X(U,D),Y(U,D) with coefficients in k(W). Suppose a coefficient has a pole along an irreducible polynomial π(W). Multiply its inverse identity by the least π-power clearing all poles in that coordinate, and reduce mod π. The residue polynomial in output variables is nonzero, but gives zero after substitution of (U,D) at W mod π, because the original identity's right side x or y was multiplied by a positive power of π. This is impossible: the specialized bracket remains κ≠0 in the field k[W]/(π), hence the two substituted polynomials are algebraically independent. This excludes every denominator prime. The inverse coefficients therefore lie in k[W]; finally recover z=W−R(X,Y). Both inverse identities are preserved from the rational-function field. This proves a genuine polynomial descent, not just a formal local rational inverse.

The generic function-field degree is literally [k(W)(x,y):k(W)(U_W,D_W)], without a three-dimensional correction term.

## 2. Finite many-height certificate

Let m≥1 bound the xy-degrees of all coefficients f,J,K,H,R. Put

    N = binom(m+2,2),  B = m(m+1)(m+2)/2.

Then either every height fiber is an automorphism over the algebraic closure, or at most B distinct heights are automorphisms. In particular B+1 distinct certified invertible heights force a polynomial inverse globally. This is unconditional, not an assumption that the conjecture is true.

First recall the elementary planar inverse degree bound: an invertible plane polynomial map of degree ≤m has inverse degree ≤m. Over an algebraic closure, take a generic line in its target plane and parametrize its preimage by the inverse on that line; the highest degree in the parameter is the inverse degree e for a generic direction (choose direction avoiding the finitely many leading-form zeros). A generic source line intersects the parametrized curve in e distinct points: its equation restricts to a degree-e polynomial in the parameter, whose generic constant term avoids the finitely many critical values in characteristic zero. The image curve is also defined by a linear combination of the two forward polynomials of degree ≤m. Restricting that equation to the chosen source line has degree ≤m, hence e≤m. The source line is not contained in the curve, since it can be chosen generically. This proves the bound without assuming a uniform height bound on coefficients.

Now make the coefficient-substitution matrix M(W) with N columns indexed by monomials U^i D^j of total degree i+j≤m, and rows indexed by all xy monomials of degree ≤m². Each column entries have W-degree ≤2i+j. The matrix is injective at EVERY specialization (algebraic independence). Thus has full column rank N everywhere. A height is invertible iff the two constant right-hand-side coefficient vectors representing x and y belong to its column span. An inverse of degree ≤m gives such vectors; conversely solutions are inverse by algebraic independence.

If the generic fiber is not invertible, at least one augmented column gives rank N+1. Pick a nonzero (N+1)-minor using that right-hand-side column. Its W-degree is at most the sum over all substitution columns,

    Σ_(i+j≤m)(2i+j) = B.

There is no contribution from the constant right-hand-side column. Every invertible height must be a root of that NONZERO polynomial. This proves the bound on their number. If instead the generic fiber is invertible, the no-pole descent of Section 1 makes every height invertible.

For inverse reconstruction, choose any nonzero full-column square minor over k(W) and use Cramer's rule. Numerator degree ≤B (indeed the omitted column's degree may be subtracted). The fractions are actually polynomials by no-pole descent, so their degree is ≤B. Thus interpolation from B+1 heights recovers the coefficients of X,Y in the monomial basis, and a direct substitution verifies the full inverse. Over Q the coefficient matrix and all those exact operations are finite and effectively bounded. They are not a solution to rational solubility of unrelated cubic varieties.

## 3. Equivalence to JC(2), even in the genuinely mixed non-coordinate branch

If the planar Jacobian conjecture holds over all characteristic-zero fields, the generic fiber is an automorphism, and Section 1 proves the whole common-direction chart invertible. If JC(2) holds over an algebraically closed field k alone, every k-height fiber is invertible, so the finite certificate of Section 2 again proves F invertible over k. This avoids an unspoken base-change assumption.

Conversely take ANY planar Keller pair (p(x,y),q(x,y)) with determinant κ. Pull back Parmenides's explicit mixed tame witness along (x,y,z)↦(p,q,z). In original variables the resulting chart is

    R=p; f=4p²; g=8p³−4pq;
    Q=q−p²; P=p+q²+4p⁴−4p²q.
    F=(f z²+g z+P, z²+Q, z+R).

Indeed if outputs are U,V,W then U=p+(V−W²)², so
    p=U−(V−W²)², z=W−p, q=V−z²+p².

This factorization identifies the fiber degree and collisions with the original planar Keller pair. In particular F is an automorphism iff (p,q) is: if F invertible then compose with the explicit inverse/forward automorphism of (p,q,z), then specialize z=0 to get the planar polynomial inverse. Direct chain rule gives determinant κ.

Moreover a hypothetical planar counterexample over an algebraically closed field gives an example in the genuinely mixed branch, not merely a constant-ruling suspension. No component p of a noninvertible planar Keller pair can be univariate in a polynomial coordinate a: in a coordinate frame (a,b) its derivative in a would multiply q_b to give a nonzero scalar, forcing p affine in a and q affine in b, hence a triangular inverse. Therefore R=p cannot be a polynomial coordinate. If f=4p² were a function of some coordinate a, then differentiating in the complementary coordinate forces p to be a function of a. And if g=4p(2p²−q) were a nonconstant univariate polynomial in a, then its factor p is a polynomial in a (over an algebraically closed field all irreducible factors of a univariate polynomial in a coordinate a are linear a−α). This again contradicts noninvertibility. Thus BOTH f,g are genuinely mixed in every polynomial coordinate frame, and R is noncoordinate.

Consequently the unresolved genuine branch contains exactly the difficulty of planar JC; a proof for this branch would in particular solve JC(2). This equivalence neither proves nor disproves JC(2), and does not validate the archive's unrelated alleged general Keller counterexamples.

## 4. Exact replay

Generic first-derivative bracket expansion, suspension determinant, and literal p recovery were checked as symbolic identities in arbitrary functions. The column-degree sum was checked for m=1..100.

```python
import sympy as s
x,y,w=s.symbols('x y w')
f,R,H,J,K=(s.Function(t)(x,y) for t in ('f','R','H','J','K'))
br=lambda a,b:s.diff(a,x)*s.diff(b,y)-s.diff(a,y)*s.diff(b,x)
U=f*w*w+J*w+K;D=H-2*R*w
assert s.expand(br(U,D)-(-2*br(f,R)*w**3+(br(f,H)-2*br(J,R))*w**2+
                         (br(J,H)-2*br(K,R))*w+br(K,H)))==0
p,q=s.Function('p')(x,y),s.Function('q')(x,y)
R=p;f=4*p*p;g=8*p**3-4*p*q;P=p+q*q+4*p**4-4*p*p*q;Q=q-p*p
z=s.symbols('z')
F=s.Matrix([f*z*z+g*z+P,z*z+Q,z+R])
assert s.expand(F.jacobian([x,y,z]).det()-br(p,q))==0
assert s.expand(F[0]-p-(F[1]-F[2]**2)**2)==0
for m in range(1,101):
    assert sum(2*i+j for i in range(m+1) for j in range(m+1-i))==m*(m+1)*(m+2)//2
```

## Three fresh archive lenses and peer bridge

* [THM-4255 specialization kernel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4255-specialization-kernel-and-transverse-hasse-jet-repair.md) separates a single restriction from coefficientwise depth; the no-pole argument here uses the exact opposite fact that every specialized substitution is injective, so a hidden polar coefficient cannot vanish there.
* [Chan–Pak finite reader interpolation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/EXACT_READER_INTERPOLATION.md) certifies an entire continuation by a fixed finite bank of readings, using a different exponential-polynomial dimension. Here the coefficient-minor degree furnishes the explicit polynomial height budget.
* [Many-height determinant seams](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-many-height-determinant-seams-exact-center-map.md) gives an intrinsic triangular transfer that keeps every marked subquotient rather than only a determinant product. The new height shear gives an actual family of planar quotients over one preserved output coordinate; this is a structural parallel, not a group-theoretic proof of JC.

Parmenides's actual one-mixed classification supplies the explicit tame lifting witness in Section 3, so his partial exclusion and the present equivalence fit exactly. No new global math claim is made about the unrelated weighted-lift source, Chan–Pak, or cubic rational-solubility stopping bounds.
