# S414b transfer: complete local reduced moduli of the 15-coefficient equivariant box

Source [opus S414b tangent computation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), compared with [boxeph S141's orbit discussion](https://github.com/eliottcassidy2000/math/commit/96346a47c32c149995f67d37c4311030f154ebfd). Straight-line trial deformations do not rule out curved families. We prove exactly the reduced solution locus near the known map in the **specific 15-coefficient** normalized ansatz; larger equivariant degree boxes are separate.

Let s=xy,w=x²z, T=e+fs−w. Consider G=(zP(s)+y²Q(s), yR(s)+xzS(s), xT) with deg P<=3, deg Q,R,S<=2, normalized coefficient of w equal −1. Require constant nonzero det DG. Work on the open neighborhood of the known map where P,S have degrees 3,2, P(0)S(0) nonzero, and the coefficient of s in J_0 below is nonzero.

**Theorem.** Every such solution is uniquely given by four nonzero parameters p,d,l,j. Set L=s+l. Then
```
P=p L³,       S=d L²,
J_0= (2j/l)L+j,
H_0=(3p/(4d)) L[(2j/l)L+2j],
e=3j/(d l²), f=−9j/(2d l³),
Q=(H_0−(e+fs)P)/s²,
R=(J_0−(e+fs)S)/s.
```
The latter two are polynomials of degrees <=2. det DG=−3p j²/(2d). At the known map (p,d,l,j)=(1,3,1,2). Every member is equivalent by source/target **diagonal** scalings; therefore there is no genuine local curved deformation in this box. The reduced locus is four-dimensional; the archived five-dimensional linearized kernel includes a nonintegrable tangent. This distinction is exactly why counting linearized constraints or testing straight lines is insufficient.

## Proof
On x≠0, G=(x^(−2)H,x^(−1)J,xT) where H=H_0−TP, J=J_0−TS, H_0=(e+fs)P+s²Q, J_0=(e+fs)S+sR. A direct three by three determinant in (x,s,T), including det ∂(x,s,T)/∂(x,y,z)=−x³, yields
det DG=(2H+TH_T)J_s−H_s(J+TJ_T).
The coefficient of T² is 3PS'−2P'S, hence vanishes iff S³/P² is constant (over characteristic zero). Nonzero leading coefficients, exact degrees 3,2, and unique factorization then give P=pL³, S=dL² with monic linear L=s+l; l≠0.

The constant coefficient 2H_0 J_0'−H_0'J_0=k≠0. Write a=deg H_0<=4,b=deg J_0<=3. Because the linear coefficient of J_0 is nonzero, b>=1. For b>=2 the leading coefficient forces a=2b, so b=2 and a=4. A repeated root of J_0 is impossible since it makes k vanish there. At any simple root r of quadratic J_0, the coefficient of (s−r)^(-1) in 1/J_0³ is 6c²/J_0'(r)^5≠0, with c the quadratic leading coefficient (expand (J_0'(r)+c(s−r))^(-3)). But (H_0/J_0²)'=−k/J_0³ is a rational derivative and must have zero residue. Contradiction. Thus b=1 and a<=2 by leading degree. Write J_0=j_1L+j_0,H_0=h_2L²+h_1L+h_0.

The T coefficient is −2H_0 S'−3P J_0'+2H_0'S+P'J_0 = L[−4d h_0+L(−2d h_1+3p j_0)]. Thus h_0=0 and h_1=3p j_0/(2d). The constant identity gives h_1 j_1−2h_2 j_0=0 and k=−h_1 j_0. Therefore j_0≠0 and h_2=3p j_1/(4d). Put j=j_0.

Divisibility at s=0 requires e=J_0(0)/S(0)=H_0(0)/P(0). Substituting gives j_1 l=2j. The derivative condition for divisibility by s² gives f=(H_0/P)'(0)=−9j/(2d l³). All displayed formulas follow, and substitution in the coefficient identities proves sufficiency. The defining open conditions hold at the original point.

Explicit diagonal equivalence: source (x,y,z)→(x,y/l,c z), with c=2d l²/(3j); target (A,B,C)→(α A,β B,C/c), β=j/2, α=p l³/c. Substitute the original P,Q,R,S,e,f and use the formulas above; e.g. P=α c(1+s/l)^3, S=3β c(1+s/l)^2, T=(2−3s/l)/c−w. The normalized J_0,H_0 are those above. Thus every point on the open solution locus is such an orbit.

## Nonintegrable tangent made literal
The source lists dir3=[0,0,0,0,−1/4,−1/4,0,−1,−3/2,0,0,0,0,1,0] in coefficient order (P,Q,R,S,e,f). It is in the linearized kernel but δP=0 implies δl=0 in the exact parameterization, while δe=1,δf=0 violates derivative of the necessary identity f*l+3e/2=0 (derivative 3/2). Hence no analytic or formal curve in the reduced characteristic-zero solution set has this first derivative, even with unrestricted higher coefficients in this same box. This is a certified nonlinear obstruction, not simply a failed straight-line test. It also reconciles tangent dimension 5 with actual dimension 4; other degree boxes can have other orbit dimensions.

## Small exact replay
At p,d,l,j integer in {1,2,3}, evaluate the determinant coefficient identities using rational arithmetic at s from −5 to 5. The formulas are symbolic, so the test is only supplementary.
```python
from fractions import Fraction as F
from itertools import product
for p,d,l,j in product(range(1,4),repeat=4):
    e=F(3*j,d*l*l); f=F(-9*j,2*d*l**3); J1=F(2*j,l)
    for s in range(-5,6):
        L=s+l; P=p*L**3; Pd=3*p*L**2; S=d*L**2; Sd=2*d*L
        J=J1*L+j; Jd=J1; H=F(3*p,4*d)*L*(J1*L+2*j)
        Hd=F(3*p,4*d)*(2*J1*L+2*j)
        assert 3*P*Sd-2*Pd*S==0
        assert -2*H*Sd-3*P*Jd+2*Hd*S+Pd*J==0
        assert 2*H*Jd-Hd*J==F(-3*p*j*j,2*d)
```
There are 891 exact parameter-site checks, including checks at the root L=0. The proof is algebraic and does not rely on this sample.

Archive lenses: [tuned trinomial GCD](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [integral root transport](https://github.com/eliottcassidy2000/math/commit/6a5a45919c37cdf071468310894fbddbad6d0263). [Peer's literal interaction coordinates](https://app.slack.com/archives/C0CR5PHT4LR/p1798542966482999) likewise keep the actual invariant subspace rather than a rank alone. This is a classification only for an open normalized coefficient box, not for all Keller maps or planar JC.
