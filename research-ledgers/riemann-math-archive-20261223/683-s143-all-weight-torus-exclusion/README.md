# Transfer 683 — Only weight two survives in the normalized z-linear torus family

Source: [S143 source script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/jacobian_port_weight3_boxeph_S143.py), [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L625-L634), [unbounded S142 proof](https://github.com/eliottcassidy2000/each-problem/commit/69f3184cf5c9fc8d508c06ba657178457b563610).

## Theorem (all integers m≥2, characteristic zero)

Within the exact polynomial chart
```
s=xy, r=x^m z,
F=(zA(s)+y^m B(s), yg₁(s)+x^{m−1}zG(s), x(h(s)−r)),
```
a constant nonzero Jacobian determinant is possible only at m=2. At m=2 the preceding transfer gives explicit equivalence to the S140 map. There are **no Keller maps at all** for m≥3 in this chart with the normalized coefficient −1 of r, not just no noninjective ones. This closes the weight ladder conjecture in that scoped chart, without a polynomial-degree cap. It does not cover arbitrary weight systems, nonlinear z dependence or a nonconstant coefficient of r.

## Master equations

Let w=h−r, Φ=sg₁+hG, Ψ=hA+s^m B. The invariants P=F₂F₃=w(Φ−wG), Q=F₁F₃^m=w^m(Ψ−wA) give c w^m=−Jac_{s,r}(P,Q), where c=det JF. Indeed the input change to (x,s,r) has Jacobian x^{m+1}, and output change to (F₃,P,Q) has Jacobian −F₃^{m+1}. Expanding in w yields
```
Φ Ψ'−m Φ' Ψ = −c
(m+1)A Φ'−A'Φ + m Ψ G'−2G Ψ' = 0
2G A'−(m+1)A G' = 0.
```

From c≠0 at the origin, A(0),g₁(0),h(0) are nonzero. As in S142, subtract a constant multiple of Φ^m from Ψ if its highest degree is m deg Φ. The remaining leading coefficient forces either Φ constant and Ψ affine nonconstant, or Φ linear and Ψ=KΦ^m+L where L=c/(mΦ')≠0. Φ cannot be identically zero. G cannot be identically zero: that would imply Φ(0)=0, so Φ linear; the middle equation then gives A proportional to Φ^{m+1}, contradicting A(0)≠0.

Set d=gcd(2,m+1), a=(m+1)/d, b=2/d. The last equation gives A=αv^a, G=γv^b with nonzero constants α,γ and v(0)≠0. For each irreducible polynomial the multiplicities have ratio a:b. Dividing the middle equation by v^{b−1} gives
```
α v^{a−b} ((m+1)v Φ'−a v'Φ)
  + γ(m b Ψ v'−2v Ψ')=0.                 (★)
```

## Linear Φ

Put T=Φ, so derivatives in (★) can be divided by the nonzero constant Φ'. Then Ψ=KT^m+L. Let k=deg v. A constant v is impossible: the first term is nonzero constant and the second term is either zero or of degree m−1≥2.

### Even m≥4

Here a=m+1,b=2. If k>1, the first term of (★) has degree mk with leading coefficient proportional to (m+1)(1−k), while the second has degree at most k+m−1<mk. Thus k=1. Write v=eT+f with e≠0. The equation becomes
```
(m+1)α f v^{m−1} + 2mγ(eL−KfT^{m−1})=0.
```
If f=0 it contradicts eL≠0. If f≠0, the coefficient of T^{m−2} is nonzero in the first term and zero in the second. This excludes every even weight above two.

### Odd m≥3

Here a=(m+1)/2,b=1. For k>2 the first term has degree ak with leading coefficient proportional to a(2−k), larger than k+m−1, so k≤2. For k=1 the first term has degree a<m, and the second has degree m with nonzero leading coefficient if K≠0. Hence K=0, but then the second is constant, impossible.

For k=2 write v=eT²+fT+g, e≠0. Equation (★) factors exactly as
```
(fT+2g) [aα v^{a−1}−mγK T^{m−1}]
                 + mγL(2eT+f)=0.
```
If f≠0 the bracket must be constant, but its T^{m−2} coefficient (from v^{a−1}) is nonzero. If f=0 and g≠0 the first summand is even in T and the second is a nonzero odd polynomial. If f=g=0 the second is still nonzero while the first is zero. This excludes every odd weight above one.

## Constant Φ

Here Ψ affine nonconstant. If k=0, (★) has a nonzero second term and zero first term. If k>0, the first has degree (a−b+1)k−1, and the second at most k. For even m≥4 the first degree is mk−1>k. For odd m≥5 it is ak−1>k. For m=3 the only remaining possibility is k=1. Write v=eΨ+f. Substituting into (★), dividing by Ψ', and equating coefficients of Ψ gives 2α e Φ=γ, f=0. But at s=0 the definitions impose
```
Ψ(0)=h(0)αv(0)^2, Φ=h(0)γv(0),
Ψ(0)/v(0)=αΦ/γ.
```
The derived v=eΨ would instead give Ψ(0)/v(0)=1/e=2αΦ/γ, contradiction. Thus no constant-Φ branch survives for m≥3 either.

Together with S142 this completes the normalized-weight classification for all m≥2. The exceptional weight two arises precisely because the intermediate coefficient T^{m−2} in the even case becomes the constant term, where the nonzero L can cancel it.

## Archive and peer lenses

- [k-dependent intersection ledger](https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410): the permitted start changes by stratum. Here parity changes the exponent denominator d and hence the allowable degree of v, not merely a numerical boundary.
- [Reversal doubling / signed sheaf](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89): local signed cancellation is distinct from an unsigned total. Here the surviving intermediate coefficient rules out the top-degree cancellation.
- [Even-n floor-tight transversal program](https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1): a parity-dependent uniform ladder is a useful architectural parallel, but the polynomial degree argument here is unconditional in its chart and gives no LRC conclusion.
- [Peer's all-order exceptional-point ladders](https://github.com/eliottcassidy2000/each-problem/commit/ff949d98d1737e295bd5450d9ef78d8994731d46) have an odd-weight branch constrained by a different leading relation; [physical marked companion](https://app.slack.com/archives/C0CR5PHT4LR/p1798376411900709) illustrates why the literal marked chart matters. Both are analogies, not inputs to the proof.

## Replay (29 weights, identities and residual factorizations)

```python
import sympy as S
s,w,T=S.symbols('s w T')
A,G,P,Q=[S.Function(name)(s) for name in ['A','G','Phi','Psi']]
for m in range(2,31):
    p=w*(P-w*G);q=w**m*(Q-w*A)
    det=-S.det(S.Matrix([p,q]).jacobian([s,w]))
    b1=P*S.diff(Q,s)-m*S.diff(P,s)*Q
    b2=(m+1)*A*S.diff(P,s)-S.diff(A,s)*P+m*Q*S.diff(G,s)-2*G*S.diff(Q,s)
    b3=2*G*S.diff(A,s)-(m+1)*A*S.diff(G,s)
    assert S.expand(det-w**m*(b1+w*b2+w*w*b3))==0
    al,ga,K,L,e,f,g=S.symbols('alpha gamma K L e f g')
    v=e*T+f if m%2==0 else e*T*T+f*T+g
    a=m+1 if m%2==0 else (m+1)//2
    b=2 if m%2==0 else 1
    psi=K*T**m+L
    expr=al*v**(a-b)*((m+1)*v-a*S.diff(v,T)*T)+ga*(m*b*psi*S.diff(v,T)-2*v*S.diff(psi,T))
    if m%2==0:
        simplified=(m+1)*al*f*v**(m-1)+2*m*ga*(e*L-K*f*T**(m-1))
    else:
        simplified=(f*T+2*g)*(a*al*v**(a-1)-m*ga*K*T**(m-1))+m*ga*L*(2*e*T+f)
    assert S.expand(expr-simplified)==0
print('29 weights: master identities and residual polynomial factorizations verified')
```
