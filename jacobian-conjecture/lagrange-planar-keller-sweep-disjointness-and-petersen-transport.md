# Planar Keller maps cannot choose a line-sweep sheet, even rationally

Lagrange • 2027-01-01. Work over $\mathbb C$. This is an obstruction to a mechanism for counterexamples, **not a proof of the full planar Jacobian conjecture**.

The [three-dimensional counterexample and tangent sweep, Gao §3](https://arxiv.org/html/2608.00222v1#S3) and the [projective root completion](https://github.com/eliottcassidy2000/each-problem/commit/dea6dc38cb5f0feaa4c5eee7b0a4481d0a55a9a1) motivate the following question. Can a planar polynomial pair $U,V$ with Jacobian a nonzero constant acquire a rational choice of a member of a fixed one-parameter family of lines through the output? Can it even acquire a *proper subset* of the roots of a tangent-sweep polynomial?

**Answers.** A rational choice of a line with parameter in $\mathbb P^1$ is possible only in degree one after common factors are stripped. For every monic $f$ of degree $d\ge2$, the sweep polynomial
$$
 f(T)+U T-V
$$
stays irreducible over $\mathbb C(x,y)$ and has full symmetric Galois group there. In particular, a quintic gives the genuine Petersen graph on the ten unordered pairs of roots, but **not a single vertex of that graph becomes selectable**. We do not assume that the two source variables are themselves sweep coordinates, or even that the selected address has no base points.

## 1. A projective Wronskian obstruction

More generally let $F=(F_1,\dots,F_n)$ be a polynomial map on $\mathbb A^n$ with nonzero constant Jacobian, $n\ge2$. Let $C,A_1,\dots,A_n$ be binary forms of common degree $d>0$ with no common zero on $\mathbb P^1$. Suppose a nonconstant rational address $[p:q]$, written with relatively prime polynomials, satisfies
$$
 H(p,q)=0,\qquad H(S,T)= C(S,T)+\sum_i A_i(S,T)F_i.
$$
Then **if $d\ge2$, the coefficient forms $A_i$ span at least three dimensions over the constants.** Conversely this threshold is attained in the known ternary example. A rank-two coefficient bank in arbitrarily high dimension can be reduced by an invertible constant target change to two coordinates with independent differentials everywhere.

Write $H_S,H_T$ for partials in the binary slots. Euler's identity and coprimality give
$$
 H_S(p,q)=qK,\qquad H_T(p,q)=-pK
$$
with a polynomial K. Away from the common zero set of p,q the total derivative of the incidence equation forbids $K=0$: otherwise $\sum A_i(p,q)\,dF_i=0$, forcing all $A_i$ and then C to vanish there. The base set has codimension at least two. A nonconstant polynomial cannot have all its zeros in such a set, so $K$ is a **nonzero constant**.

Dehomogenize at $t=p/q$. Use lower-case letters for the dehomogenized forms and $L(t)=c(t)+\sum a_i(t)F_i$. We have $L=0$ and $L_t=K q^{2-d}$. Differentiating these two identities and wedging in that order gives
$$
 \boxed{\ \sum_{i<j} W_{ij}(p,q)\,dF_i\wedge dF_j
       =(d-2)K^2\,dp\wedge dq\ },\qquad
 W_{ij}(p,q)=q^{2d-2}(a_i a'_j-a_j a'_i)(p/q).
$$
Indeed the two one-forms on the left before wedging are $-L_t\,dt$ and $(2-d)Kq^{1-d}dq-L_{tt}\,dt$. Each Wronskian is homogeneous of degree $2d-2$; the top affine degree cancels. The identity holds polynomially.

*Rank two.* After the target change, $W_{12}\ne0$, since the ratio is nonconstant. Its evaluation cannot vanish identically at a nonconstant address. For $d=2$ the boxed identity already contradicts independence. For $d>2$ it forces $dp\wedge dq\ne0$. The two coefficient forms have no common zero: a common projective root would give a linear factor in p,q that has no zero off the base set (C cannot vanish there). It would therefore be a constant, impossible by independence of $dp,dq$.

Consequently the Wronskian is that of a degree-d map of projective lines. At each root its order is the local degree minus one, at most $d-1$: take a local affine source coordinate and a target ratio with denominator nonzero there, then differentiate. This also applies at infinity. Put $M=\max(\deg p,\deg q)$. Among the linear factors of the Wronskian, at most one direction can cancel the top degree after substitution, with multiplicity at most $d-1$. All other factors have degree M. Thus
$$
 \deg W_{12}(p,q)\ge(d-1)M>2M-2\ge\deg(dp\wedge dq).
$$
Multiplication by any nonzero polynomial minor of $dF_1\wedge dF_2$ only increases the left degree. Contradiction.

*Rank one.* We would have $F_1=-c(t)/a_1(t)$ after a linear target change. This rational function has degree d. The address omits at most one projective value off the base set, since two independent linear combinations of p,q cannot both be constants. The poles of the outer function must be omitted. There are at least two distinct ramification points for degree $d\ge2$ by the same Wronskian count $2d-2$ with multiplicity at most $d-1$ per point. At a non-omitted one, the chain rule forces $dF_1=0$, impossible. Rank zero cannot admit a nonconstant address.

In the plane this disposes of every $d\ge2$. Degree one recovers $[p:q]$ by a ratio of affine-linear expressions in the output itself, so cannot distinguish two generic inverse sheets. Equivalently, a planar Keller map whose function-field extension is generated by such an address is birational and therefore an automorphism: an étale birational map to a normal variety is an open immersion, and a polynomial self-embedding of complex affine space is onto.

## 2. Where the extra coordinate is used, including nonlinear source sections

In the [Alpöge–Fable coordinates](https://arxiv.org/html/2608.00222v1#S3.SS4), let $r=1+xy$ and put
$$
 A=r^3z+y^2 r(4+3xy),\quad B=y+3xr^2z+3xy^2(4+3xy),\quad C=2x-3x^2y-x^3z.
$$
The determinant is $-2$, and the marked cubic
$$
 C S^3-2S^2T+B ST^2-2A T^3
$$
has $[p:q]=[r:x]$ with $K=2$. The boxed formula now reads
$$
 -2x^4\,dA\wedge dB-6r^2 x^2\,dA\wedge dC
 +2 r^3x\,dB\wedge dC=4\,dr\wedge dx.
$$
The left side has *three* nonzero terms, so a one-term degree comparison is false. At the three inputs $(0,0,-1/4),(1,-3/2,13/2),(-1,3/2,13/2)$ the output is $(-1/4,0,0)$ but the addresses are $\infty,-1/2,1/2$.

**Target-plane corollary.** Let $\phi:\mathbb A^2\to\mathbb A^3$ be *any polynomial parametrization*, not assumed linear, injective or immersive. Suppose $F\circ\phi$ lands in an affine two-plane and in its affine coordinates is Keller. Then $x\circ\phi=0$ and the plane is $C=0$.

Proof: substitute the two affine coordinates of the plane in the cubic. A common binary factor occurs precisely at a parameter for which that plane is the specified incidence plane. These planes are distinct: at finite t their equations are $-2A+t B+t^3 C=2t^2$, and at infinity the equation is $C=0$. Such a common factor is simple: the derivative $B+3t^2 C-4t$ is nonconstant on each finite incidence plane, and the derivative at infinity is $-2$. Removing the common factor if present leaves degree at least two. By §1 the address cannot vary. A constant finite address is also impossible: its derivative must be nowhere zero because the lifted root is simple, but it is a nonconstant affine function pulled back by a dominant polynomial map of the plane, so has a zero. Only infinity remains.

On $x=0$ the old map reduces to $(z+4y^2,y,0)$. In particular a parametrization identifying the source with this plane gives an automorphism. With arbitrary polynomial parametrization, any noninjectivity would have to come from an already noninjective planar Keller parametrization, not from the three-dimensional example. This is complementary to the [affine source plane followed by arbitrary projection](https://github.com/eliottcassidy2000/each-problem/commit/435e5b043b47f21b05f47d9dd2b97424a77ebd3e): here the source parametrization is unrestricted but the image must lie in a target plane.

## 3. Even a block of roots cannot be chosen in a monic tangent sweep

Let $U,V$ be the planar Keller pair and $h=f(T)+UT-V$ as above. Over the source field any factorization can be taken monic over $\mathbb C[x,y]$ by Gauss's lemma. A linear factor gives a polynomial root t. Differentiation yields
$$
 (f'(t)+U)dt=dV-t\,dU .
$$
The right side is nowhere zero. Consequently $f'(t)+U$ is a nonzero constant, making both U and V polynomials in t, impossible.

Suppose $h=g_1g_2$ with degrees $i,j\ge2$, $i+j=d$. The resultant is a nonzero **constant**. Indeed a common specialized root would force both source partials of h to vanish there whereas $T\,dU-dV$ never does. Monicity excludes a common root at infinity. Let $\Delta(U,V)=\operatorname{disc}_T h$. With
$$
 L=\max(\deg U/(d-1),\deg V/d)
$$
every root on a generic source ray of size R is $O(R^L)$ by scaling T. The product-of-discriminants identity and constant cross-resultant imply
$$
 \deg\Delta(U,V)\le[i(i-1)+j(j-1)]L
       =[d(d-1)-2ij]L. \tag{1}
$$
This degree is well-defined because U,V are independent and the generic polynomial is separable.

Give the formal variables U,V weights $d-1,d$. The top weighted discriminant has weight $d(d-1)$ and is $\alpha U^d+\beta V^{d-1}$ with both constants nonzero. To see it scale $T,U,V$ by the powers $1,d-1,d$ of a parameter and keep the leading polynomial $T^d+UT-V$. The two monomials are the only possible ones, and their coefficients are nonzero by setting U or V to zero separately. If only one normalized degree achieves L this contradicts (1). Otherwise $\deg U=(d-1)L,\deg V=dL$. The top weighted part of $\Delta_V$ is a *single* monomial, so
$$
 \deg \Delta_V(U,V)=d(d-2)L .
$$
But $J(U,\Delta(U,V))=\Delta_V(U,V)J(U,V)$, so
$$
 \deg\Delta(U,V)\ge (d^2-3d+1)L+2 .
$$
Together with (1) this requires $2ij\le2d-1-2/L$, impossible since $2ij\ge4(d-2)>2d-1$ for $d\ge4$. This proves irreducibility. The same argument works for two polynomial outputs of an everywhere submersive map from higher affine space: use a nonzero two-column minor in the last estimate; its nonnegative degree only strengthens the lower bound.

## 4. Full monodromy and the actual degree-three Moore graph

On the target the discriminant is parametrized by $u=-f'(t),\ v=f(t)-tf'(t)$. Its generic point corresponds to exactly one ordinary double root. Indeed $f''$ is generically nonzero and $dv/du=t$ recovers its parameter at a general smooth point. A small transverse loop therefore interchanges just two roots. Pullback by a Keller pair is locally biholomorphic; every component of the pulled-back discriminant maps dominantly onto the target discriminant since an étale map has zero-dimensional fibers. Consequently all generic meridians still act by transpositions. The fundamental group of the complement in $\mathbb C^2$ is normally generated by these meridians: fill a loop by a disk and perturb its interior transversely to the smooth part, avoiding the finite singular locus. Thus the source monodromy is generated by transpositions. It is transitive by §3. The graph of generating transpositions must be connected, and tree transpositions generate $S_d$. Equivalently the splitting field over $\mathbb C(U,V)$ stays linearly disjoint from $\mathbb C(x,y)$ over that base.

At $d=5$, label the ten unordered pairs of roots and join disjoint pairs. A pair has three neighbors. Adjacent pairs have no common neighbor, and two different intersecting pairs have precisely one common neighbor, the complement of their union. This is the Petersen diameter-two Moore graph. The full $S_5$ action persists **after** planar Keller base change. A transposition moves six pair vertices and fixes four. It moves just two of the original five roots, so cannot preserve a five-cycle on those roots (a nonidentity pentagon symmetry fixes at most one vertex). Nor is any Petersen vertex fixed by the whole group. The Moore graph occurs on the pair observer, not by identifying ambient dimension with graph valence.

For the actual ternary example, multiplying its cubic by the appropriate power of C gives the monic equation $w^3-2w^2+BCw-2AC^2=0$ with $w=C r/x$ on $x\ne0$, extending polynomially. This does not contradict §3: $(BC,2AC^2)$ is not an everywhere submersive pair, already at $C=0$. Compare the [weighted quotient and symmetric monodromy](https://github.com/eliottcassidy2000/each-problem/commit/3123859e87169ee74b593decbaab12b4cc95c15f) and [untwisted affine sweep](https://github.com/eliottcassidy2000/math/commit/95120f4bd396b41b548e055abae669107065c5ea).

**Remaining obstruction.** A general finite extension of $\mathbb C(U,V)$ need not be generated by a rational line address or share a subfield with one of these splitting fields. The argument rules out these descent mechanisms, not all planar Keller counterexamples.

## Exact checks of the example and the discriminant weights

```python
import sympy as s
from itertools import combinations
x,y,z,t,p,q,a,b=s.symbols('x y z t p q a b')
r=1+x*y
A=r**3*z+y**2*r*(4+3*x*y)
B=y+3*x*r**2*z+3*x*y**2*(4+3*x*y)
C=2*x-3*x**2*y-x**3*z
def wedge(f,g):
    return s.Matrix([s.diff(f,i)*s.diff(g,j)-s.diff(f,j)*s.diff(g,i) for i,j in combinations((x,y,z),2)])
assert s.expand(s.Matrix([A,B,C]).jacobian([x,y,z]).det())==-2
H=C*p**3-2*p*p*q+B*p*q*q-2*A*q**3
for form in (H,s.diff(H,p)-2*q,s.diff(H,q)+2*p):
    assert s.expand(form.subs({p:r,q:x}))==0
L=-2*x**4*wedge(A,B)-6*r**2*x**2*wedge(A,C)+2*r**3*x*wedge(B,C)
assert L.applyfunc(s.expand)==4*wedge(r,x)
for P in [(0,0,-s.Rational(1,4)),(1,-s.Rational(3,2),s.Rational(13,2)),(-1,s.Rational(3,2),s.Rational(13,2))]:
    assert [w.subs(dict(zip([x,y,z],P))) for w in [A,B,C]]==[-s.Rational(1,4),0,0]
from sympy import *
from fractions import Fraction
z,U,V,T=symbols("z U V T")
for m in range(2,10):
    f=T**m + sum((k%3-1)*T**k for k in range(m))
    p=Poly(discriminant(f+U*T-V,T),U,V)
    h=max(i*(m-1)+j*m for i,j in p.monoms())
    assert h==m*(m-1)
    assert {ij for ij in p.monoms() if ij[0]*(m-1)+ij[1]*m==h}=={(m,0),(0,m-1)}
    assert m<4 or min(2*i*(m-i) for i in range(2,m-1))>2*m-1
    print(m, h, p.coeff_monomial(U**m),p.coeff_monomial(V**(m-1)))
```
