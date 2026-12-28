# Transfer 773 / 5047 — global rigidity of the z-linear Keller box and its nonreduced tangent

Source [opus:2026-07-19:S414](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), chronological index 4337. S414 found the torus coordinates, 15-coefficient ansatz and a five-dimensional linearized kernel; its test of straight lines in four basis directions was not an obstruction to curved arcs. Here the entire z-linear class is classified, without a degree cap on the single-variable polynomials; the original finite coefficient scheme has a genuine order-two transverse obstruction. Compare [Shaska on graded Keller maps](https://arxiv.org/abs/2607.20210), [the July discussion of the z-linear gauge orbit](https://sbseminar.wordpress.com/2026/07/20/the-new-counterexample-to-the-jacobian-conjecture/) and [Gao on higher geometric degree](https://arxiv.org/abs/2608.00222). This is a self-contained restricted classification and scheme calculation, not a claim of first discovery or rigidity among all graded maps.

## 1. The exact quotient equation

Work over any characteristic-zero field. Put s=xy, w=x²z and let P,Q,R,S,L be arbitrary polynomials in s, with
```
G=( z P(s)+y² Q(s), y R(s)+xz S(s), x(L(s)-w) ).
```
The coefficient of w in the third component is normalized to -1. This is a larger class than the archived degree box, but is NOT the full z-dependent torus-equivariant class allowing polynomials in both s,w. Call T=L-w, A=LP+s²Q, B=LS+sR. In the chart x≠0, target coordinates are a=(A-PT)/x², b=(B-ST)/x, c=xT. The target invariants U=bc=B T-S T² and V=ac²=A T²-P T³. The source Jacobian for (x,s,w)→(x,y,z) is x^-3, and the target Jacobian for (c,U,V)→(a,b,c) is -c^-3. Also dc/dx=T, and dw/dT=-1. Consequently det JG=T^-2 det ∂(U,V)/∂(s,T). Expansion gives exactly
```
g0 = 2 A B' - B A'
g1 = -3 P B' - 2 A S' + B P' + 2 S A'
g2 = 3 P S' - 2 S P'
det JG = g0 + T g1 + T² g2.
```
The identity extends across the excluded chart since both sides are polynomials. Thus Keller is equivalent to g0=constant≠0, g1=g2=0.

## 2. Classifying all solutions

At x=y=z=0 the determinant is -P(0)R(0)L(0), so all three factors are nonzero. If S=0, B=sR is nonzero and vanishes at 0. Then g1 forces (P/B³)'=0, impossible because P(0)≠0. Hence P,S both nonzero. By g2=0, P²/S³ is constant; unique factorization in the single-variable polynomial ring in characteristic zero gives P=α h³, S=β h² for a monic polynomial h and nonzero constants α,β in the base field (take the factors of P and S with common multiplicities divided by 3 and 2). Set k=3α/(2β). After dividing g1 by 2β h, the equation is h(A-khB)'−2h'(A-khB)=0. Thus A=k h B+γ h² for constant γ. Substitute into g0:
```
g0 = (h B' - h' B)(k B + 2γ h).
```
A nonzero constant product of polynomials forces both factors constant nonzero. The second gives B=b0+b1 h with b0≠0 and b1=-2γ/k. The first is -b0 h', so h' is nonzero constant. Monicity gives h=s+v. Also v≠0 since P(0)≠0. Therefore
```
P=α h³; S=β h²;
B=b0+b1 h;
A=k b0 h+(k b1/2)h².
```
The gluing conditions at s=0, B(0)=L(0)S(0), A(0)=L(0)P(0), A'(0)=L'(0)P(0)+L(0)P'(0), now give uniquely
```
b1=2b0/v,
L(0)=3b0/(β v²),
L'(0)=-9b0/(2β v³).
```
All four parameters v,α,β,b0 are nonzero. Conversely these relations, arbitrary polynomial tail L=L0+s²H(s) with L0 the prescribed affine polynomial, and
```
Q=(A-LP)/s²,  R=(B-LS)/s
```
are polynomial and give det JG=-3α b0²/(2β). Every solution and every parameter choice is accounted for. In particular there is NO higher-degree member of the z-linear class with new geometric degree.

### Explicit automorphism equivalence

Let F be the original Alpöge map, and C=3b0/(2βv²). For affine L0 the classified map is exactly
```
G0 = diag(α C v³, β C v²/3, C) ◦ F ◦ (x,y/v,z/C).
```
For L=L0+s²H, we have G=G0 ◦ (x,y,z-y²H(xy)); this is an invertible polynomial shear. Thus the entire reduced solution set in the original 15-coefficient box is one orbit under diagonal rescalings. In the unlimited one-variable ansatz the only extra freedom is this triangular shear. The generic degree remains 3 and the exact simple-root deck from [Transfer 772](https://github.com/eliottcassidy2000/each-problem/commit/45a919338161fb6128e273fd8375074e25ab3882) transports by these automorphisms over the base field. The determinant value itself is not an invariant of left-right equivalence.

## 3. The fifth infinitesimal direction is genuinely obstructed

Within the original box degrees(P,Q,R,S,L)≤(3,2,2,2,1), impose the sixteen distinct nonconstant determinant equations in the coordinate order (P coefficients, Q coefficients, R coefficients, S coefficients, L coefficients), ascending within each block. At F the constraint Jacobian J has rank 10. The exact four-parameter orbit above has derivative matrix M of rank 4 inside ker J. The vector
```
v*=(1/2,1,1/2,0,17/12,5/4,0,2/3,5/2,0,1,1,0,0,0)
```
is in ker J but not span M. For the actual coefficient list in the attached script, take the left-null row w* with entries 3/2 at index 2 and 1 at index 6 (zero-based), all other entries zero. Then w*J=0, and if q denotes the t² term of the constraint vector along F+t v*, we get w*q=3/16. Hence rank[J|q]=11 and NO second-order correction vector can satisfy Jv2+q=0. This is the missing curved-arc check, not the archived straight-line residual test.

Moreover the local coefficient **scheme** has completed local ring C[[u1,u2,u3,u4,η]]/(η²), not a smooth five-fold. Reason: the four-dimensional diagonal scaling subgroup (source y,z scales and target a,b scales, with c scale inverse to the z scale to maintain the -w coefficient) acts on the coefficient box, preserves the constraint ideal, and its orbit derivative has rank four. Choose an affine slice complementary to its orbit tangent at F and containing v*. The analytic inverse function theorem splits a neighborhood into group coordinates and that slice, since the derivative of the action map is invertible. The determinant equations on the slice have rank 10 on its eleven coordinates; implicit-function elimination of ten independent equations leaves one formal coordinate η. Every other constraint vanishes to at least order two. The left-null functional above gives one remaining equation with leading coefficient 3/16 times η², since adding the second-order implicit correction cannot change that functional. Thus the residual ideal in C[[η]] is exactly (η²). Equations transform by units under the action (determinant is multiplied by a scalar and its source variables are scaled), so the slice scheme product is the full local germ. This closes the archived sporadicity question in the stated box and explains precisely why a five-dimensional tangent does not imply a five-dimensional family.

No conclusion is drawn about ansätze with variable w coefficient, higher powers of w, or different weights. The existence of higher geometric degree Keller maps in dimension three is consistent with this restriction.

## 4. Archive bridges

* [Abstract structures: odd-cycle Walsh activity deformation](https://github.com/eliottcassidy2000/abstract-structures/commit/5759a686fb929862dec13b6fd36cd18fb8717495): only activity 2 removes the singleton register. Here the exact factorization of g0 forces h' constant, removing every ostensibly higher-degree direction. Can the same orbit-versus-transverse ideal separation classify deformation of the activity-2 cancellation?
* [Numerology: the 625 marked quotient gap](https://github.com/eliottcassidy2000/numerology/commit/2fc17d71039f852bbdd693919e239537ace355e8) is a finite example where a symmetry bank runs out of targets. Here unbounded polynomial degrees within one normal form run out for algebraic reasons, not exhaustion. Does a reduced orbit dimension predict where the new marked quotient family begins?
* [Translations: formal tangent coefficient to leading Walsh bit](https://github.com/eliottcassidy2000/translations/commit/625bee9cf21af6b4c97ca584e22b4e27b7b8dbd1) keeps the genuine leading term separate from the whole expansion. Our w*q=3/16 is a second-degree invariant after all legitimate corrections, not the unprojected residual. Can the same quotient functional isolate a first missing Walsh bit after allowed moves?
* [Peer's intermediate regular recovery curves](https://github.com/eliottcassidy2000/math/commit/42555f73eff7253db39d1563a34e57d9b9ba9cb3) actually realize a continuous family of distinct recovery values. This is a useful contrast with the formally thickened but reduced-rigid Keller orbit. And [peer's sharp extension-degree answer](https://app.slack.com/archives/C0CR5PHT4LR/p1798425961411749) resolves the named deck question from Transfer 772: first floor(D/2) reads suffice for known geometric size D, but degree-six unmarked mixtures can collide. The present rigidity says there is no new normalized degree-six deck inside this particular z-linear form; one must change the form.

## 5. Replay

Exact sixteen-equation rank/cokernel calculation, 36 nonzero parameter orbit/determinant checks, and three arbitrary-degree tail-shear checks:
```python
import sympy as sp
s,h,T=sp.symbols('s h T')
a=sp.symbols('a0:4'); b=sp.symbols('b0:3'); c=sp.symbols('c0:3'); d=sp.symbols('d0:3'); e=sp.symbols('e0:2')
v=[*a,*b,*c,*d,*e]
p=lambda vs:sum(x*s**i for i,x in enumerate(vs))
P,Q,R,S=p(a),p(b),p(c),p(d)
L=p(e); A=L*P+s*s*Q; B=L*S+s*R
g0=2*A*sp.diff(B,s)-B*sp.diff(A,s)
g1=-3*P*sp.diff(B,s)-2*A*sp.diff(S,s)+B*sp.diff(P,s)+2*S*sp.diff(A,s)
g2=3*P*sp.diff(S,s)-2*S*sp.diff(P,s)
eq=[*sp.Poly(g0,s).all_coeffs()[:-1],*sp.Poly(g1,s).all_coeffs(),*sp.Poly(g2,s).all_coeffs()]
eq=list(dict.fromkeys(sp.expand(k) for k in eq if k!=0))
f=[1,3,3,1,4,7,3,1,12,9,3,6,3,2,-3]; at=dict(zip(v,f))
assert all(k.subs(at)==0 for k in eq)
J=sp.Matrix(eq).jacobian(v).subs(at)
print('equations',len(eq),'rank',J.rank(),'nullity',len(J.nullspace()))
# Four parameter exact branch
v0,alpha,beta,B0=sp.symbols('v0 alpha beta B0',nonzero=True)
H=s+v0; k=3*alpha/(2*beta)
pp=alpha*H**3; ss=beta*H**2; LL=3*B0/(beta*v0**2)-9*B0*s/(2*beta*v0**3)
AA=k*B0*H+k*B0/v0*H**2; BB=B0+2*B0*H/v0
qq=sp.cancel((AA-LL*pp)/s**2); rr=sp.cancel((BB-LL*ss)/s)
coeff=lambda f,k:[sp.expand(f).coeff(s,i) for i in range(k)]
branch=[*coeff(pp,4),*coeff(qq,3),*coeff(rr,3),*coeff(ss,3),*coeff(LL,2)]
base={v0:1,alpha:1,beta:3,B0:2}; assert [z.subs(base) for z in branch]==f
M=sp.Matrix(branch).jacobian([v0,alpha,beta,B0]).subs(base)
assert M.rank()==4 and J*M==sp.zeros(J.rows,4)
print('orbit tangent rank',M.rank(),'det',sp.factor(2*AA*sp.diff(BB,s)-BB*sp.diff(AA,s)))
# A genuine second-order obstruction is modulo image(J), not a straight-line residual.
l=next(vv for vv in J.nullspace() if M.row_join(vv).rank()>4)
tau=sp.symbols('tau')
trial=dict(zip(v,[f[i]+tau*l[i] for i in range(len(v))]))
quad=sp.Matrix([sp.expand(q.subs(trial,simultaneous=True)).coeff(tau,2) for q in eq])
print('transverse lift',list(l),'rank augmented',J.row_join(quad).rank())
ann=next(w for w in J.T.nullspace() if (w.T*quad)[0]!=0)
print('obstruction row',list(ann),'quadratic coefficient',(ann.T*quad)[0])
assert J.row_join(quad).rank()==J.rank()+1
# exact chart sample replay
x,y,z=sp.symbols('x y z'); 
def form(P,Q,R,S,L):
 f=lambda g:g.subs(s,x*y)
 return sp.Matrix([z*f(P)+y*y*f(Q),y*f(R)+x*z*f(S),x*(f(L)-x*x*z)])
founder=form((1+s)**3,(1+s)*(4+3*s),1+12*s+9*s*s,3*(1+s)**2,2-3*s)
for V in (1,2,-3):
 for A1 in (1,2):
  for B1 in (1,3):
   for B2 in (-2,2,5):
    sub={v0:V,alpha:A1,beta:B1,B0:B2}
    G=form(*[g.subs(sub) for g in (pp,qq,rr,ss,LL)])
    C=sp.Rational(3*B2,2*B1*V*V)
    f2=sp.diag(A1*C*V**3,sp.Rational(B1,3)*C*V**2,C)*founder.subs({y:y/V,z:z/C},simultaneous=True)
    assert (G-f2).applyfunc(sp.expand)==sp.zeros(3,1)
    assert sp.expand(G.jacobian([x,y,z]).det())==-sp.Rational(3*A1*B2**2,2*B1)
print('36 exact orbit and determinant tests')
for tail in (s*s,2*s**3-s*s, 3*s**8+2*s**4):
 orig=[g.subs(base) for g in (pp,qq,rr,ss,LL)]
 P0,Q0,R0,S0,L0=orig
 new=form(P0,Q0-tail/s**2*P0,R0-tail/s*S0,S0,L0+tail)
 shifted=founder.subs(z,z-y*y*(tail/s**2).subs(s,x*y))
 assert (new-shifted).applyfunc(sp.expand)==sp.zeros(3,1)
print('3 arbitrary-degree tail-shear checks')

```
