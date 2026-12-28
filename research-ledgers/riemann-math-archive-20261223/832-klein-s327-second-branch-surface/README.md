# Transfer 832 — second-iterate branch surface and geometric inertia

Source: [klein S327](https://github.com/eliottcassidy2000/math/commit/495db01201a7e8b487bfed01b400d7d94624b82c), July 20, 2026. This is a calculation for a literal generically finite map, not a claimed resolution of the Jacobian conjecture. We use the normalization and basis of [transfer 830](https://github.com/eliottcassidy2000/each-problem/commit/7cb79ae99f662e950874ff9177e60cd224f53a88) and [transfer 831](https://github.com/eliottcassidy2000/each-problem/commit/dc80561dd56497f77bf66f31cd46e1b4294a3b97).

## 1. Exact second branch equation

Write F(x,y,z)=(a,b,g), with u=1+xy and

    a=u^3 z+y^2 u(4+3xy)
    b=y+3xu^2 z+3xy^2(4+3xy)
    g=2x-3x^2 y-x^3 z
    L=27a^2g^2-18abg+16a+b^3g-b^2.

With v=x/u, f=2av^3-bv^2+2v-g, D=1-bv+3av^2, in the generic degree-three field,

    y=b-3av, x=v/D, z=aD^3-y^2D^2-3y^2D.
    w=xz=v(aD^2-y^2D-3y^2).
    Q = rem_f(D(27w^2-18wy+y^3z-y^2)+16v).

Here remainders are over C(a,b,g); Q has degree ≤2. Thus L(x,y,z)=Q/D. Direct resultant evaluation gives Norm(D)=L/(4a). Set

    N = 64 L Norm(Q/D) = 256 a Norm(Q)
      = (64/a) Res_v(f,Q).

The last formula uses degree(Q)=2. The expression is a polynomial with 361 nonzero monomials, total degree 25, separate degrees (14,21,12) in (a,b,g). The polynomial is irreducible over C, not just over Q.

Proof of irreducibility: L as a quadratic in a has discriminant 4(4-3bg)^3, not a square in C(b,g); its coefficients are primitive. In the smooth first normalization B, the only pole of L(x,y,z) is the omitted plane E, of order 1, since at its generic point x=1/t, xz=-3y+O(t), z=O(t), hence L(x,y,z)=16/t+O(1). Its only zero divisor is H, the closure of L(x,y,z)=0 in the open affine source. The order there is one. The finite map B→A³ sends H to a prime divisor D2 and E birationally to L=0. To check H maps to D2 birationally, use the literal point (x,y,z)=(1,4,0) on H, which maps to (a,b,g)=(1280,772,-10), where L=-23184. There f=2(5v-1)(256v²-26v-5), gcd(f,D)=1, and gcd(f,Q) is proportional to 5v-1. The fiber of H above this point is a reduced singleton. A finite module of generic rank r over its image needs at least r generators at every point (Nakayama); thus degree(H/D2)=1. The norm divisor is D2−[L], proving N is a defining equation of D2 up to a nonzero scalar. In particular D2 differs from L, and the exact resultant has no residual factors. These are identities over characteristic zero.

As checks, N(0,0,g)=524288g, and at g=0 the factorization begins 2 b²(ab−4b³−1) times a polynomial of degree 12 in b. The special slice can split even though the surface itself cannot.

## 2. Nine-sheet discriminant and inertia

Use the first integral basis (1,y,r), whose trace Gram determinant is -9L. In the second relative rational basis (1,y2,r2) it is -9L(x,y,z). Transfer 831 supplies the actual relative module B⊕I y2⊕B r2 with I the omitted-plane ideal and an absolute R-basis of I whose change determinant is 3L. Hence the absolute nine-element basis has Gram determinant

    (-9L)^3 Norm(-9 L(x,y,z)) (3L)^2
      = (9^7/64) L^4 N.

Indeed, the norm/discriminant tower formula holds for the intermediate rational basis, and an integral basis change squares its determinant. The sign is positive because both cubics contribute powers of -9 with total exponent six. So the complete height-two branch divisor is 4[L]+[D2] (unit factors omitted).

At a geometric generic point of L, the first map has a simple sheet and a double sheet E. Over E the second normalized cover has one simple and one double sheet, as in transfer 831 and the peer's third-chart work ([local chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798463218729719)). The other first sheet does not lie on H or E at the generic point, so it gives three simple sheets. Thus inertia in the nine-sheet cover has cycle type (4,2,1,1,1), contributing 4 to the tame discriminant. At D2 exactly one first sheet belongs to H and second-step inertia there is a transposition; the remaining seven sheets are fixed. This is the geometric generic inertia type, not a statement about arbitrary specialized arithmetic fibers.

## 3. Reproducible exact computation

Run the following in Python with SymPy; it avoids expanding F composed with F.

```python
import sympy as s
a,b,g,v=s.symbols('a b g v')
K=s.QQ.frac_field(a,b,g)
f=s.Poly(2*a*v**3-b*v**2+2*v-g,v,domain=K)
def red(e): return s.rem(s.Poly(e,v,domain=K),f).as_expr()
D=1-b*v+3*a*v**2
y=b-3*a*v
z=red(a*D**3-y*y*D**2-3*y*y*D)
w=red(v*(a*D**2-y*y*D-3*y*y))
L=27*a*a*g*g-18*a*b*g+16*a+b**3*g-b*b
Q=red(D*red(27*w*w-18*w*y+y**3*z-y*y)+16*v)
def norm(q):
    return s.cancel(s.resultant(f.as_expr(),q,v)/(2*a)**s.degree(q,v))
assert s.cancel(norm(D)-L/(4*a))==0
N=s.cancel(64*L*norm(Q)/norm(D))
p=s.Poly(N,a,b,g)
assert (p.total_degree(),p.degree(a),p.degree(b),p.degree(g),len(p.terms()))==(25,14,21,12,361)
sp={a:1280,b:772,g:-10}
assert L.subs(sp)==-23184
assert s.Poly(s.gcd(f.as_expr().subs(sp),Q.subs(sp)),v).monic().as_expr()==v-s.Rational(1,5)
assert s.gcd(f.as_expr().subs(sp),D.subs(sp))==1
assert N.subs({a:0,b:0})==524288*g
```

## 4. Three obscure connections, kept at their actual strength

* [Commutator torsion from discriminant difference](https://github.com/eliottcassidy2000/abstract-structures/commit/c4930febd474efffda7acd08cd8421be914cc061): the local index is squared in the discriminant. Here the relative omitted-plane ideal changes the absolute determinant by 3L, rather than changing the field degree. Could the transient commuting directions of the earlier local model encode the (4,2) ramified pair?
* [25/36 observer and squarefree exponent](https://github.com/eliottcassidy2000/numerology/commit/c5c75cce831e86ab45e02b94c783698e9976d250): the 25-state square-sum path certificate is only a numerical echo of degree 25. A concrete investigative distinction is whether a small resultant state machine tracks the polynomial support, rather than just the total degree; this has not been demonstrated.
* [Primitive polygon norm / Fisher port / Cayley packets](https://github.com/eliottcassidy2000/translations/commit/b613bfe907405cce10651559b2aee7a3fb58738a): the primitive cotangent norm isolates prime-power exceptions by keeping the cyclotomic field. The cubic field norm here isolates one new branch divisor from the pole at E; which higher iterates have a birational new branch image?

Next: determine whether the second branch surface has degree-1 image under F again and whether the exceptional inertia splits continue. This is a scoped normalization/branch computation, not a generic polynomial-map classification.
