# Transfer 774 / 5047 — the full z-linear graded Keller class: no nonconstant leading coefficient

Source [opus:2026-07-19:S414b](https://github.com/eliottcassidy2000/math/commit/e89b29abc1411a30787972c849f9e14a3b1bfbcd), chronological index 4338. This archive addendum explicitly says the 16-equation solve did not terminate, and preserves the earlier hand verification rather than treating the missing transcript as a solution. [Transfer 773](https://github.com/eliottcassidy2000/each-problem/commit/59b433f95fd80661273528c1f7c8af0377cd85c7) solved that normalized box. We now remove the normalization, close the full z-linear class at these weights, and exhibit degenerations connecting the invertible and noninvertible branches. Compare [Shaska's broader graded framework](https://arxiv.org/abs/2607.20210) and [Gao's higher-degree constructions](https://arxiv.org/abs/2608.00222). We do not assert literature priority.

## 1. The dichotomy

Over a field K of characteristic zero, let s=xy and w=x²z. Every z-linear (degree ≤1 in z) polynomial map equivariant for source weights (1,-1,-2) and target weights (-2,-1,1) has the form
```
G=(zP(s)+y²Q(s), yR(s)+xzS(s), x(L(s)-M(s)w)),
```
where P,Q,R,S,L,M ∈ K[s]. The monomial weight equation gives precisely these possibilities.

**Theorem.** If det JG is a nonzero constant, M is constant. For M≠0 the map is left-right polynomially equivalent to the Alpöge map over K, hence geometric degree three. For M=0 it is a polynomial automorphism with explicit inverse.

### M not identically zero: the denominator fence

As in Transfer 773, use T=L-Mw and rational functions
```
p=P/M, σ=S/M, A=Lp+s²Q, B=Lσ+sR.
U=bc=B T-σ T², V=ac²=A T²-p T³.
```
The change from w to T contributes -M rather than -1. The rational identity for det JG is
```
M(g0+T g1+T² g2)
g0=2AB'-BA'
g1=-3pB'-2Aσ'+Bp'+2σA'
g2=3pσ'-2σp'.
```
Since M≠0 and T transcendental over K(s), g1=g2=0, M g0=κ∈K*. From the derivative at the original origin, P(0),R(0),L(0) are nonzero. If σ=0 then B=sR and g1 says p/B³ is constant. It would imply P=M const B³, impossible at zero. Thus p,σ nonzero. Factorization of rational functions gives p=αh³, σ=βh² for α,β∈K* and h=H/J∈K(s)*, with H,J coprime monic polynomials (scalar absorbed in α,β). Since P=MαH³/J³ is polynomial, J³ divides M.

As before set k=3α/(2β); g1 makes A=k hB+γ h² for a constant γ. Introduce the rational function v=kB+2γ h. Then A=h v-γ h², B=(v-2γ h)/k and
```
g0 = v(hv'-h'v)/k.
```
Here is the new constraint, which the formal quotient alone misses. Return to the two physical polynomial gluing conditions:
```
A-Lαh³=s²Q,      B-Lβh²=sR.
```
Subtract (β/α)(A-Lαh³)/h from the second one. This gives the exact identity
```
v+γ h = 3s² Q/h - 2k sR.
```
At poles of h the right side is regular, so v has pole order at most the order of h. Away from those poles v=k(Lβh²+sR)+2γh is automatically regular. Thus v=W/J with W∈K[s]. The determinant identity becomes
```
(M/J³) · W · (H W' - H' W) = κ k.
```
All three factors are actual polynomials. They are therefore nonzero constants. In particular W is a nonzero constant, H' is a nonzero constant, and M=m J³ for m∈K*. Monicity gives H=s+v0. Moreover H(0)≠0 follows from P(0)=mαH(0)³≠0.

The previous gluing identity shows J divides W+γH (right side regular at poles of h, and gcd(H,J)=1). Since H is linear, J has degree at most one. If J has degree one, then (W+γH)/J is a nonzero constant: it cannot vanish identically since W≠0 and H'≠0. But at s=0 the right side of the gluing identity is zero, since H(0)≠0 makes 1/h=J/H regular there. Contradiction. Thus J is a unit and M is a nonzero scalar.

Rescale target c by 1/M, and apply the complete normalized classification in Transfer 773. No higher-degree geometric fiber comes from a variable z coefficient in the third component. This proof uses actual polynomial gluing; allowing rational maps without that condition invalidates the obstruction.

### M identically zero: exact tame branch

Here T=L. The same chart has U=LS w+LsR, V=L²P w+L²s²Q. The coefficient of w in det ∂(U,V)/∂(s,w) being zero forces (LS/(L²P))'=0, since L,P are nonzero. Consequently S=β LP with β∈K (including zero). Write D=U-β V=LsR-βL²s²Q. Then det JG=-P D' must be a nonzero constant. Thus P=p0∈K*, D=d s for d∈K*, using D(0)=0. Hence L(R-β LsQ)=d forces L=l∈K*. The complete branch is
```
a=p0 z+y²Q(s),
b=(d/l)y+β c a,
c=l x,
det JG=-p0 d.
```
The inverse is x=c/l, y=l(b-β c a)/d, z=(a-y²Q(xy))/p0. Arbitrary polynomial Q is allowed. This is a triangular automorphism after reordering coordinates; all parameters and all solutions accounted for.

## 2. Degree collapse along a fixed-determinant deformation

Despite rigidity at nonzero M, the tame branch is in the closure of the exotic one. In fact **every** tame map in the preceding class is a specialization of degree-three Keller maps in the same class with the exact same determinant. To demonstrate this choose p0,l,r0=d/l nonzero, and write S0=β l p0 (possibly zero). Use a parameter t, and for t≠0 choose:
* if S0≠0, m=t, r=6r0 t/(l S0);
* if S0=0, m=t³, r=t².

Put u=rs, S_t=6m r0/(l r), and
```
P=p0(1+u)³,
S=S_t(1+u)²,
L=l(1-3u/2),
M=m,
R=r0(1+12u+9u²),
Q=(l p0 r²/m)(2+7u/2+3u²/2).
```
These are the normalized solutions of Transfer 773 after restoring M=m (equivalently insert in the three determinant equations). All coefficients are polynomial in t for either choice, and det JG=-p0 l r0 identically; M≠0 for t≠0. As t→0, P→p0, S→S0, L→l, R→r0, Q→0. Finally precompose the entire family with the fixed shear z→z+y²Q_target(s)/p0, producing the prescribed tame map at t=0. Thus every tame point in this class admits a finite-degree family converging to it and carrying degree3 on the punctured line. This is nonproper degree loss, not a connected family of inequivalent exotic maps.

The source's tangent-rank argument is therefore superseded in two distinct ways: Transfer 773 establishes a genuine dual-number transverse obstruction near nonzero M, while this transfer proves that removing the normalization only introduces the scalar M and the invertible boundary stratum. A neighborhood of a nonzero M point never crosses that boundary. Degree is not continuous in coefficient space.

## 3. Three fresh archive lenses and peer

* [Abstract structures: local denominator fences and Cayley clocks](https://github.com/eliottcassidy2000/abstract-structures/commit/bb1b83d0bf1d1612f98d93f7949a9990491ca34e). Local denominator strength distinguishes rational expressions of the same form. Here M/J³ is forced to a unit by a three-factor polynomial identity, while the zero-site gluing removes even the surviving linear denominator. Could the double test be useful in the Cayley telescope inverse?
* [Numerology: 3159 and a ternary tournament tower](https://github.com/eliottcassidy2000/numerology/commit/98a647b9c06be7c43788a375800aa5b08fb56b3a). The tower's valuation is controlled by nonzero signed constant runs, not its raw symmetry count. Here nonzero constant polynomial factors control the entire Keller branch, and degree-three multiplicity is independent of coefficient degree. Can the marked cover profile expose a factorization forcing a comparable rigidity in an automorphism-tower rung?
* [Translations: shared unit selectors and complementary gradient minors](https://github.com/eliottcassidy2000/translations/commit/ab3dae0e4b27186938012cc9eddbcb3320ec673c). A pointwise chart repair must still satisfy literal common gradient conditions. Here the rational quotient identities are not enough until the physical origin and polynomial lifts are imposed. Could the origin restriction in the affine selector problem be strengthened by a corresponding divisibility relation?
* [Peer's exact Gray neutral slice](https://github.com/eliottcassidy2000/each-problem/commit/89743ab828d33992076ae42b5ba9bff9ecdd2e73) separates an invariant at a boundary from the entire marked structure. Our tame specialization preserves the determinant but loses two generic sheets. This is a precise example of an invariant-preserving degeneration whose changed object is not identified by the invariant.

The next possible escape from the rigidity is genuinely nonlinear dependence on z, different weights, or a higher-dimensional map, not a higher s-degree or a nonconstant M within this form. No JC_2 or Dixmier rank-one/two result follows.

## 4. Replay

The exact SymPy calculation checks the rational determinant and Wronskian identities, 72 tame inverse examples, four nonzero M scalings, and two fixed-determinant degenerations (both S0 branches). The preceding proof is not a census bound.
```python
import sympy as sp
x,y,z,s,w,t=sp.symbols('x y z s w t')
P,Q,R,S,L,M=[sp.Function(k)(s) for k in 'PQRSLM']
# determinant formula in source x,s,w, with target c,U,V
T=L-M*w
Ac=w*P+s**2*Q; Bc=w*S+s*R
U=T*Bc; V=T**2*Ac
direct=-sp.det(sp.Matrix([U,V]).jacobian([s,w]))/T**2
p=P/M; sig=S/M; A=L*p+s**2*Q; B=L*sig+s*R
g0=2*A*sp.diff(B,s)-B*sp.diff(A,s)
g1=-3*p*sp.diff(B,s)-2*A*sp.diff(sig,s)+B*sp.diff(p,s)+2*sig*sp.diff(A,s)
g2=3*p*sp.diff(sig,s)-2*sig*sp.diff(p,s)
assert sp.cancel(direct-M*(g0+T*g1+T*T*g2))==0
k,gamma=sp.symbols('k gamma',nonzero=True)
h,v=sp.Function('h')(s),sp.Function('v')(s)
B=(v-2*gamma*h)/k; A=h*v-gamma*h*h
assert sp.expand(2*A*sp.diff(B,s)-B*sp.diff(A,s)-v*(h*sp.diff(v,s)-sp.diff(h,s)*v)/k)==0
# H,J,V as abstract polynomials (functional identities), use W as numerator of v.
H,J,W=[sp.Function(j)(s) for j in ('H','J','W')]
assert sp.cancel((h*sp.diff(v,s)-sp.diff(h,s)*v).subs({h:H/J,v:W/J},simultaneous=True).doit()-(H*sp.diff(W,s)-sp.diff(H,s)*W)/J**2)==0
# exact automorphism branch M=0: freely choose 4 scalars d,l,p,beta and Q
checks=0
for d in (-2,1,3):
 for l in (1,2):
  for p0 in (1,-3):
   for beta in (0,2,-1):
    for Q0 in (1+s, s**3-3*s+2):
     q=Q0.subs(s,x*y)
     a=p0*z+y*y*q;b=sp.Rational(d,l)*y+beta*l*x*a;c=l*x
     G=sp.Matrix([a,b,c])
     assert sp.expand(G.jacobian([x,y,z]).det())==-p0*d
     aa,bb,cc=sp.symbols('a b c')
     X=cc/l;Y=l*(bb-beta*cc*aa)/d
     Z=(aa-Y**2*Q0.subs(s,X*Y))/p0
     back=sp.Matrix([X,Y,Z]).subs(dict(zip((aa,bb,cc),G)),simultaneous=True)
     assert (back-sp.Matrix([x,y,z])).applyfunc(sp.expand)==sp.zeros(3,1)
     checks+=1
print('symbolic rational quotient identities; exact M=0 inverse checks',checks)
# Constant coefficient nonzero conjugates of Alpoge.
U0=1+x*y
F=sp.Matrix([z*U0**3+y*y*U0*(4+3*x*y),y+3*x*U0**2*z+3*x*y*y*(4+3*x*y),x*(2-3*x*y-x*x*z)])
for m in (-3,-1,2,5):
 G=sp.diag(1,1,m)*F.subs(z,z) # scale only third coordinate, M=m
 assert sp.expand(G.jacobian([x,y,z]).det())==-2*m
 print('M=',m,'det=',-2*m)
# Explicit degeneration to every tame normal form, fixing determinant.
for p0,l,r0,S0 in [(2,3,5,7),(-1,2,4,0)]:
 m=t if S0 else t**3
 rr=6*r0*t/(sp.Integer(l)*S0) if S0 else t*t
 si=6*m*r0/(l*rr)
 u=rr*x*y; q=x*y+2
 pp=p0*(1+u)**3
 ss=si*(1+u)**2
 ll=l*(1-sp.Rational(3,2)*u)
 qq=l*p0*rr**2/m*(2+sp.Rational(7,2)*u+sp.Rational(3,2)*u*u)
 RR=r0*(1+12*u+9*u*u)
 base=sp.Matrix([z*pp+y*y*qq,y*RR+x*z*ss,x*(ll-m*x*x*z)])
 G=base.subs(z,z+y*y*q/p0).applyfunc(sp.expand)
 assert all(not k.has(sp.zoo) for k in G.subs(t,0))
 target=sp.Matrix([p0*z+y*y*q,y*r0+x*z*S0+y*x*y*S0*q/p0,l*x])
 assert (G.subs(t,0)-target).applyfunc(sp.expand)==sp.zeros(3,1)
 assert sp.expand(G.jacobian([x,y,z]).det())==-p0*l*r0
print('2 exact constant-determinant degeneration checks')

```
