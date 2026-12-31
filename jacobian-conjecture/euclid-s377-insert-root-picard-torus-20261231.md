# Archive transfer 740: symmetric-product chart, residual torus, and the Picard obstruction to direct higher-degree repetition

Source [Klein S377](https://github.com/eliottcassidy2000/math/commit/083b1eaafc07bb97efc03337ee3e4ec86b47ba2a). This source identified the moduli-origin question and requested separating mathematical verification from disputed attribution. The original three-dimensional polynomial example is known, not a new counterexample here; see [formal Isabelle verification](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html) and [coordinate-free discussion in the primary preprint corpus](https://arxiv.org/abs/2608.00222). We give an independent explicit gluing and a restricted obstruction to repeating the same construction. No historical priority claim.

## 1. The monomial hyperplane chart is literally the known map

Use binary variables X,Y. Write linear factor p=[u:v] and quadratic factor q=[A:B:C]. Consider their multiplication in projective space, with c=uC+vB the coefficient of XY². Remove c=0 and R=Av²−Buv+Cu²=0. The first condition is the hyperplane with double contact at [X³] and simple contact at [Y³] on the small diagonal. The second removes precisely the locus where the selected linear factor divides the remaining quadratic.

On v=1 write p=sX+Y and normalize c=1, so B=1−sC, r=A−s+2s²C≠0. Define x=1/r, y=s−r, b=1+xy. Then s=b/x, so this chart projects to D(x) of the (x,y)-plane, with free coordinate C.

On u=1 write p=X+tY, normalize c=1, so C'=1−tB' and R'=1−2tB'+t²A'≠0. Define x=t/R', y=2B'−tA'. Then b=1/R', t=x/b, and this chart projects to D(b), with free coordinate A'. Note D(x)∪D(b)=A². On the overlap C=t C', so
    C=t−t²y/2−t³A'/2.
Consequently
    2C/x³+A'/b³=(b+1)/(x²b²)
                 =2/x²−3y/x+y²(3b+1)/b².
This equality is the explicit trivialization of the affine-line gluing: define global z by
    z=2C/x³−2/x²+3y/x = −A'/b³+y²(3b+1)/b².
The inverse on each chart is polynomial/localized only at that chart's defining unit:
    C=x−3x²y/2+x³z/2,  A'=b y²(3b+1)−b³ z.
The remaining coordinates follow from the normalization and r or R'. Thus the complement is actually A³.

Multiplication, dropping the fixed coefficient c=1, is exactly
    Q=y²(3b+1)−z b²,
    F=(bQ,(y+3xQ)/2,x−3x²y/2+x³z/2).
Under z -> −z and doubling the last two target coordinates this is the known three-dimensional map. SymPy's exact determinant is 1/2, and the three distinct points (0,2,16),(1,−1,−5),(−1,2,−8) all map to (0,1,0); these correspond to the three simple factors of XY(X+Y). Generic degree three follows directly from marked multiplication.

## 2. Resolve the archived mixed-sign question

Apply X -> τX, Y -> Y preserving both deletions. In the v=1 chart, normalize c back to 1. Then s -> τs, (A,B,C) -> (τA,B,τ^(-1)C), r -> τr. Thus (x,y,z) -> (τ^(-1)x,τ y,τ² z) directly from the explicit gluing. Inverting τ gives precisely the archived (1,−1,−2) source weights. Target (a,b_coefficient,d) has weights (2,1,−1) for τ, or (−2,−1,1) for τ^(-1). The positive elementary-symmetric weight chart was a different affine observation. Every tangent but not osculating hyperplane of the degree-three small diagonal has a double root and a distinct simple root in its restriction; PGL2 transports these ordered roots to 0 and infinity. Its stabilizer in PGL2 is exactly the diagonal torus (the multiplicities forbid their exchange). Mixed signs are therefore forced for THIS projective torus action, up to inversion. This is not a characterization of all possible nonlinear torus actions.

## 3. The same insert-a-root deletion cannot make A^n at any n≠3

For n>=2, let m: P¹×P^(n−1) -> P^n multiply a linear and a degree-(n−1) binary form. The marked ramification divisor R is the evaluation q(v,−u)=0, of type (n−1,1); it is irreducible since each fiber over P¹ is a hyperplane and the bundle is locally trivial. For any target hyperplane H its inverse image is of type (1,1).

Write its linear functional as a coefficient vector (h0,...,hn). Pullback is the bilinear form whose two rows are (h0,...,h(n−1)) and (h1,...,hn). If their rank is two, its divisor is irreducible: over every p the coefficient vector in q is nonzero and the fibers are hyperplanes. Also it is not the same divisor as R except possibly n=2; for n=2 the R bilinear pairing is alternating, while H is symmetric in the two linear factors, so over C they cannot be proportional. Smoothness of the ambient and the localization exact sequence for divisor class groups give
    Pic(U)=Z² / <(n−1,1),(1,1)>,
    U=(P¹×P^(n−1)) \ (R ∪ m^(-1)H).
The two-row relation has determinant n−2 and a unit entry. Thus Pic(U)=Z/(n−2) for n>=3, and Pic(U)=Z for n=2. (We use Cl=Pic for smooth varieties.) Since Pic(A^n)=0, precisely n=3 survives this necessary invariant; section 1 shows it suffices there. This rules out one fixed template, not general higher-degree Keller maps, which have other known constructions.

If the bilinear form has rank one, the two shifted coefficient rows are proportional or one is zero. They form a geometric progression, including the endpoint monomial cases. Thus H is evaluation at a fixed projective point. Its complement on the source forces neither factor to vanish at that point: by normalization it is A¹×A^(n−1). The remaining exclusion of R is localization by a nonconstant polynomial (the selected root tested in the other factor), creating a nonconstant unit. This cannot be A^n either. In particular moving the cubic hyperplane to the osculating case does not turn this same deleted source into an affine automorphism.

The natural normalized equations R=H=1 in the affine space of factor coefficients yield an étale degree-|n−2| cover of the rank-two deleted source for n>=3: the rescaling torus (λ,μ) acts with characters λ^(n−1)μ and λμ, whose joint kernel is μ_(n−2). Its Euler characteristic with compact supports is |n−2| times an integer; hence the normalized cover itself cannot be A^n when n>=4. This deals with the tempting repair of the Picard obstruction by adjoining the missing central root.

## 4. Connections and scope

This is an actual marked-line obstruction rather than a number coincidence. The n=3 -> 5 step introduces Picard torsion order 3; n=4 has order 2. Related archival mechanisms: [crossed-order Picard kernel quotients](https://github.com/eliottcassidy2000/math/commit/248f8d6a6b7b5218e2ab05be7d7171f700024c7f), [line-bundle obstruction to BSD pencil translation](https://github.com/eliottcassidy2000/math/commit/f25a7f930dc86c199709b0829a807a08259f126f), [signed tournament Vandermonde torus grading](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499). The current discussion of Long's Hexagon tensor-factor paper has a parallel [marked central character kernel](https://github.com/eliottcassidy2000/each-problem/commit/e461ca52e08bfee30a5ace6e5c1903b4fb8f2925): removing the finite obstruction by a lift is distinct from proving a geometric realization. Long's main theorem is explicitly proposed and is not proved by this example.

Replay:
```python
import sympy as S
x,y,z,t=S.symbols("x y z t")
b=1+x*y
Q=y*y*(3*b+1)-z*b*b
F=S.Matrix([b*Q,(y+3*x*Q)/2,x-3*x*x*y/2+x**3*z/2])
assert S.expand(F.jacobian([x,y,z]).det())==S.Rational(1,2)
for pt in [(0,2,16),(1,-1,-5),(-1,2,-8)]:
    assert F.subs(dict(zip([x,y,z],pt)),simultaneous=True)==S.Matrix([0,1,0])
assert all(S.expand(a-b)==0 for a,b in zip(
    F.subs({x:x/t,y:t*y,z:t*t*z},simultaneous=True),
    S.diag(t*t,t,1/t)*F))
for n in range(2,26):
    from sympy.matrices.normalforms import smith_normal_form
    assert abs(smith_normal_form(S.Matrix([[n-1,1],[1,1]]),domain=S.ZZ)[1,1])==n-2
```
The general two-dimensional characteristic-zero Jacobian conjecture remains open; neither this restricted obstruction nor the known cubic counterexample settles it.
