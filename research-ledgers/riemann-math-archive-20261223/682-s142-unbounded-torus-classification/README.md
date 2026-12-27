# Transfer 682 — Unbounded-degree uniqueness proof in the S142 torus chart

[Archived reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/the-lifting-program-terminates-in-uniqueness-boxeph-S142.md), [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L746-L755). The archive left a finite-degree rank check and leading-degree sketch as proof obligations. Here both are replaced by unbounded-degree algebra, including the constant-resolvent case. Work over a characteristic-zero field.

## Theorem

In the exact chart
```
s=xy, r=x²z
F=(zA(s)+y²B(s), yg₁(s)+xzG(s), x(h(s)−r)),
```
where A,B,g₁,G,h are arbitrary polynomials and det JF=c≠0 is constant, every map is equivalent to the displayed S140 map by polynomial source shears and invertible diagonal source/target scalings. No degree caps are needed. The constant-resolvent branch is actually empty in this chart with nonzero fixed coefficient −1 on r. This does not classify maps with the r coefficient zero, other weights or higher z-degree.

### Master identities

Set w=h−r, Φ=sg₁+hG, Ψ=hA+s²B, P=F₂F₃=w(Φ−wG), Q=F₁F₃²=w²(Ψ−wA). The change (x,y,z)↦(x,s,r) has determinant x³, and (F₁,F₂,F₃)↦(F₃,P,Q) has determinant −F₃³. Thus c w²=−Jac_{s,r}(P,Q). Expansion gives

```
Φ Ψ'−2Φ' Ψ = −c
3A Φ'−A' Φ+2(Ψ G'−G Ψ') = 0
2G A'−3A G' = 0.
```

At the origin c=−A(0)g₁(0)h(0), so all three factors are nonzero.

### 1. The log obstruction is unnecessary

Φ cannot vanish identically. If deg Φ=m≥1 and deg Ψ=n, the top term has coefficient proportional to n−2m. If n=2m, subtract an appropriate constant multiple of Φ² from Ψ, without changing the equation, to reduce its degree. The reduced Ψ is nonzero (c≠0), and now the top coefficient cannot cancel. Therefore m+n−1=0, proving m=1 and n=0 after subtraction. If Φ is constant, then Ψ is affine nonconstant. These are the only possibilities, without any root restrictions or degree cutoff.

G cannot be zero: otherwise Φ(0)=0 implies Φ is linear, and the middle equation forces A proportional to Φ³, contradicting A(0)≠0. The third identity and unique factorization imply A=αv³, G=γv² with nonzero constants α,γ and v(0)≠0; for each irreducible factor, twice its A multiplicity equals three times its G multiplicity.

Dividing the middle equation by v yields the equivalent relation
```
3α v(v Φ'−v' Φ) + 2γ(2Ψ v'−v Ψ') = 0.
```

### 2. Constant Φ is impossible in the fixed nonzero-r chart

Suppose Φ constant and Ψ affine with Ψ'≠0. If deg v=k>1 then the first summand has degree 2k−1, the second degree at most k, contradiction. If k=0 the second is nonzero. Thus k=1, write v=aΨ+b with a≠0. Comparing coefficients gives a=2γ/(3αΦ) and b=0. Yet at s=0 the definitions imply Ψ(0)=h(0)αv(0)³ and Φ=h(0)γv(0)², hence Ψ(0)/v(0)=αΦ/γ, contradicting 1/a=3αΦ/(2γ). This closes the purported automorphism-type branch only under the stated r coefficient.

### 3. Linear Φ forces linear v

Write Φ=φ₁s+φ₀ and Ψ=KΦ²+L, L=c/(2φ₁)≠0. If deg v=k>1, the first summand of the middle relation has leading degree 2k with nonzero coefficient proportional to (1−k)φ₁, while the second has degree at most k+1. Impossible. If k=0, the first is a nonzero constant and the second is proportional to Ψ', which is either zero or linear nonconstant. Impossible. Thus write v=aΦ+b (a≠0). The middle relation becomes
```
3α b(aΦ+b)+4γ(aL−KbΦ)=0.
```
Its constant term gives 3α b²+4γ aL=0, hence b≠0; its Φ coefficient gives K=3α a/(4γ). At s=0 the equations again give Ψ(0)=αΦ(0)v(0)/γ. Substitute K,L and cancel nonzero v(0) to obtain aΦ(0)=−3b, hence v(0)=−2b.

### 4. Reconstruction and literal equivalence

Define λ=−aφ₁/(2b)≠0, q=λs, u=1+q; write d=A(0), g=G(0), H=h(0), all nonzero. The preceding relations force
```
A=d u³, G=g u²,
Φ=Hg(1+2q/3), Ψ=Hd(1+3q/2+q²/2).
```
Because Ψ−hA is divisible by s², h=H(1−3q/2) modulo s². The remaining part h−H(1−3q/2)=s²T(s) is removed by the polynomial source shear z↦z+y²T(xy). This leaves the normalized functions
```
h=H(1−3q/2),
g₁=Hgλ(1+12q+9q²)/6,
B=Hdλ²(4+7q+3q²)/2.
```
Let F₀ denote the S140 map, choose any κ≠0, set η=λ/κ and ζ=2/(Hκ²). Then the resulting map is exactly
```
diag(d/ζ, Hgλ/(6η), 1/(κ³ζ)) ∘ F₀ ∘ diag(κ,η,ζ).
```
Every coefficient is invertible, so this is genuine polynomial equivalence. This proves the archived classification without a bounded search, and sharpens the empty constant-resolvent branch. In particular the generic degree and monodromy transfer from F₀; the two normalized roots of v and Φ have ratio 2:3, not an unexplained numerical coincidence.

## Archive and peer connections

- [Rung theory and exact degenerations](https://github.com/eliottcassidy2000/math/commit/99c1728e9ef5f99c6077a1411cb61bc9ec1ab307): a limit can mask an excluded rung; here exact coefficient comparison rules out the constant chart rather than extrapolating its appearance.
- [A000568 unit-tail kernel](https://github.com/eliottcassidy2000/math/commit/51c8eda68870437eb7ece2076ba282be9decc40f): peeling an inert tail reveals the core register. Subtracting KΦ² is a literal kernel peel in the differential polynomial operator, followed by a degree obstruction.
- [Tournament tiling affine bit law](https://github.com/eliottcassidy2000/math/commit/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5): top quadratic cancellation leaves named boundary terms. Here the cancellation of n=2m is removed exactly, while the remaining leading coefficient cannot disappear.
- [Peer's parity-coupled variance jets](https://app.slack.com/archives/C0CR5PHT4LR/p1798373287205959) separate a chart and the derivative-correcting term. Here Φ² is the exact homogeneous solution; a finite rank check of initial jets is unnecessary once the operator kernel is factored.

The proof is restricted to the explicit characteristic-zero z-linear weight chart with nonzero normalized r coefficient. It does not prove global uniqueness of Jacobian counterexamples.

## Symbolic replay of identities and scaling

```python
import sympy as S
s,q,v,a,b,c,d,g,h,l=S.symbols('s q v a b c d g h l',nonzero=True)
P=S.Function('Phi')(s);Q=S.Function('Psi')(s);A=S.Function('A')(s);G=S.Function('G')(s);w=S.symbols('w')
p=w*(P-w*G);r=w*w*(Q-w*A)
J=-S.det(S.Matrix([p,r]).jacobian([s,w]))
f=P*S.diff(Q,s)-2*S.diff(P,s)*Q
j=3*A*S.diff(P,s)-S.diff(A,s)*P+2*(Q*S.diff(G,s)-G*S.diff(Q,s))
k=2*G*S.diff(A,s)-3*A*S.diff(G,s)
assert S.expand(J-w*w*(f+j*w+k*w*w))==0
phi=g*h*(1+2*q/3);psi=d*h*(1+3*q/2+q*q/2)
AA=d*(1+q)**3;GG=g*(1+q)**2;hh=h*(1-3*q/2)
assert S.expand((phi-hh*GG)-g*h*q*(1+12*q+9*q*q)/6)==0
assert S.expand((psi-hh*AA)-d*h*q*q*(4+7*q+3*q*q)/2)==0
# Rescaling equivalence: x'=kx, y'=lambda*y/k, z'=2*z/(h*k^2).
x,y,z,kappa=S.symbols('x y z kappa',nonzero=True)
def F(x,y,z):
    j=x*y;u=1+j
    return S.Matrix([u**3*z+y*y*u*(4+3*j),y*(1+12*j+9*j*j)+3*x*z*u*u,x*(2-3*j-x*x*z)])
eta=l/kappa;zeta=2/(h*kappa*kappa)
FF=S.diag(d/zeta,g*h*l/(6*eta),1/(kappa**3*zeta))*F(kappa*x,eta*y,zeta*z)
qq=l*x*y;u=1+qq
target=S.Matrix([d*z*u**3+d*h*l*l*y*y*(4+7*qq+3*qq*qq)/2,g*h*l*y*(1+12*qq+9*qq*qq)/6+g*x*z*u*u,x*(h*(1-3*qq/2)-x*x*z)])
assert all(S.expand(i)==0 for i in FF-target)
print('master equations, reconstruction, rescaling verified symbolically')
```
