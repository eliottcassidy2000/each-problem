# Pass 491 / final index 4202: rigidity of the normalized z-affine weight ladder, and its characteristic-p escape

Source [Boxeph S142, HYP-8105](https://github.com/eliottcassidy2000/math/commit/e42f0e60c8467766653706b77f2298a68b2613b5), actual scripts, frozen rank probes and reflection read. It leaves two analytic lemmas and the constant-resolvent branch unresolved, notwithstanding the headline. [Later S143 in the archive](https://github.com/eliottcassidy2000/math/commit/ad3bb1e999325000b5b5788304fe30e91fad24a8) reports weight-three exclusion and conjectures no higher weight kernels. Here is an all-weight proof in the **normalized** ansatz (not every z-affine Keller map) and an explicit family in positive characteristic. The result does not contradict the already known higher-degree Keller counterexamples over C, which have different coefficient/weight structures. Credit the Alpöge map and the source's master factorization. Generic JC3 is known false; no JC2/DC1/DC2 claim.

## 1. Normalized family
For m≥2, s=xy, r=x^m z, consider
 F=(z A(s)+y^m B(s), y g1(s)+x^(m−1) z G(s), x(h0(s)−r))
with polynomial coefficients, characteristic zero unless stated, and **fixed unit coefficient −1 of r**. Let h=h0−r, Φ=s g1+h0 G, Ψ=h0 A+s^m B. By the general quotient determinant in [pass490](https://github.com/eliottcassidy2000/each-problem/commit/927bda94e616b144f7666425e9186700a0adc127), the quotient P=bc, Q=ac^m satisfies Jac(P,Q)=−K h^m, K=det JF. Expanding P=h(Φ−hG), Q=h^m(Ψ−hA) in (s,h) (Jacobian of r→h is −1) gives exact necessary AND sufficient equations:
```
Φ Ψ' − m Φ' Ψ = −K,
(m+1) A Φ' − Φ A' + m Ψ G' − 2 G Ψ' = 0,
2 G A' − (m+1) A G' = 0.
```
No finite interpolation is needed. det JF(0)=−A(0)g1(0)h0(0)≠0. In particular A0,h00,g10 nonzero.

## 2. Characteristic-zero classification
**Theorem.** For this normalized ansatz and every integer m≥2, a Keller map exists iff m=2. All m=2 solutions are left-right equivalent to the Alpöge map by explicit diagonal scalings and a polynomial triangular input shear. There is NO constant-Φ automorphism branch within this normalized ansatz.

First equation is exactly the A=1,B=m one-place Wronskian from pass490. Thus either Φ constant nonzero, Ψ affine nonconstant, or Φ affine nonconstant, Ψ=K0 Φ^m+E with E≠0. (Direct pole-degree proof in that note replaces S142's bounded log-residue test.) If G≡0, Φ=s g1, simple zero at 0, and second equation there is (m+1)A0 g10=0, contradiction. Thus G≠0.

By third equation, let δ=gcd(2,m+1), k=(m+1)/δ, l=2/δ, j=k−l=(m−1)/δ. Unique factorization gives A=α v^k, G=γ v^l for nonzero constants α,γ and polynomial v. A0≠0 implies v(0)≠0 and G(0)≠0. This factorization works over any characteristic-zero field: normalize factors by their value at zero and use valuations of 2A'/A=(m+1)G'/G.

### Constant Φ is impossible
Put Φ=φ0, Ψ=p s+q, p≠0. If v constant then the second equation reduces to −2G p=0. Otherwise let dG=deg G, dA=(m+1)dG/2. The term −φ0 A' has degree dA−1; mΨG'−2GΨ' has degree dG with leading coefficient (m dG−2)p G_lead. This is nonzero: m≥2, and m=2 forces dG even. Hence equality requires dA−1=dG, i.e. dG=2/(m−1). Only m=2,3 are possible. In both cases v is affine and k−1=l. Express Ψ=L v+M, L≠0; divide the second equation by v^(l−1)v':
  [−φ0 α k + γ(m l−2)L] v + γ m l M=0.
So M=0. But at s=0, Ψ0/Φ0 = A0/G0 = (α/γ) v0, hence L=φ0 α/γ. Substitution requires k=m l−2. For m2, k=3 vs2; for m3, k=2 vs1. Both contradictions. There are no automorphism-type rungs hiding here.

### Linear Φ: the all-weight rigidity
Put t=Φ(s), so Ψ=K0 t^m+E. Differentiate in t and cancel the common nonzero factor Φ' v^(l−1) in the second equation. The result is
```
[ α k v^j − γ m l K0 t^(m−1) ] · (δ v − t dv/dt)
       + γ m l E dv/dt = 0.          (*)
```
If v is constant, the bracket cannot vanish identically (m≥2 and α k v^j≠0). If d=deg v>0 but d≠δ, δv−tv' has degree d, while the last summand has degree d−1. Even a constant nonzero bracket is impossible, and a zero bracket leaves v'=0. Thus d=δ. Also δv−tv' cannot vanish identically.

- m even: δ=1, v=a t+b with a≠0,b≠0. The bracket must be constant, since v' constant. Its coefficient of t^(m−2) is nonzero for m>2 (binomial coefficient (m−1) a^(m−2)b). It cannot be canceled by the pure t^(m−1) term. Therefore m=2.
- m odd: δ=2, v=a t²+b t+c, a≠0. If b≠0 then δv−tv' has degree1, so the bracket must be constant; the t^(m−2) coefficient from v^j is nonzero, impossible. If b=0 then c≠0; δv−tv'=2c is constant, and the bracket is an even polynomial in t, which cannot cancel the nonzero linear v'. Impossible. This proves the all-m exclusion, not just sample m=3 or a degree cap.

### Explicit m=2 equivalence and reconstruction
For m2, v=a t+b, and (*) gives 4γK0=3α a, 3α b²+4γ E a=0. Both a,b nonzero. At t0=Φ(0)=h00 G0, Ψ0=h00 A0; substituting gives (a t0+b)(a t0+3b)=0. Since v0≠0, a t0=−3b, v0=−2b. This forces the resolvent root and v-root to be in the ratio 3:2 in the invariant s chart (numerical original −3/2,−1).

Write κ=v'(s)/v0≠0, H=h0(0), A0=A(0), G0=G(0). Then necessarily
 A=A0(1+κs)^3,
 G=G0(1+κs)^2,
 Φ=H G0(1+2κs/3),
 Ψ=(H A0/2)(1+κs)(2+κs).
Polynomiality of B=(Ψ−h0 A)/s² and g1=(Φ−h0 G)/s fixes h0 mod s² to H(1−3κs/2). Any remaining term s²J(s) is exactly an input shear z→z−y²J(s). The normalized h0=H(1−3κs/2) solution is obtained from actual Alpöge F_* by input scales (x,κy,2z/H) followed by output scales (A0 H/2,G0 H/6,H/2). These reproduce all four displayed functions and h0, hence reconstruct B,g1. Conversely every nonzero κ,H,A0,G0 and polynomial J gives a Keller map of this form by these invertible transformations. This is an actual equivalence and full proof of the source's restricted uniqueness, not just tangent agreement.

## 3. Positive characteristic: every higher weight congruent to 2 revives
Let p≥5 prime and m>2 with m≡2 mod p. In Fp[s] choose u=1+s,
 A=u³, G=3u², Φ=4s+6, Ψ=u(u+1),
 h0=Σ_{i=0}^{m−1} (−1)^i(i+2)s^i,
 g1=(Φ−h0 G)/s, B=(Ψ−h0 A)/s^m.
Indeed h0 is the first m coefficients of Ψ/A=(s+2)/(1+s)², so B is polynomial and g1 is polynomial by constants. In the b-system, the integer m equals 2 as a scalar in Fp, so (b1,b2,b3)=(2,0,0) EXACTLY as for m=2 regardless of the large exponent m; determinant is −2. This is a Frobenius-sensitive characteristic-p escape of the characteristic-zero classification. No claim of a new general counterexample theorem to a positive-characteristic version of JC, whose basic Artin-Schreier counterexamples are classical.

Moreover its geometric generic degree is **2m−1**, separable even in characteristic p. On x≠0 use y+1/x=v and ρ=1/x. Then
 b=2ρ+4v−3cv²;
 2a=ρ^(m−2)(c v³−2v²+bv).
Substitute ρ=(b−4v+3cv²)/2. For a,c≠0 this polynomial in v has degree 2m−1 and derivative 2ρ^(m−1) (since m−2=0 in Fp); no root has ρ=0. Every root is simple and reconstructs a unique x=1/ρ,y=v−ρ,z from c=x(h0−r). Since c≠0 there is no x=0 extra sheet. Thus the exact separable degree follows algebraically, rather than from modular nonbijectivity (which cannot by itself rule out a characteristic-zero polynomial automorphism due to bad denominators).

On the fixed axis (a,b,c)=(−1/4,0,0), Φ=0 forces s=−3/2; Ψ=−1/4 then forces x^m=1. Exactly m distinct off-plane points over an algebraic closure (p does not divide m), plus the x=0 point. Over Fp there are 1+gcd(m,p−1) points. Replays (p,m,generic degree,b-system,axis rational count):
{"p":5,"m":7,"degree":13,"b1":[2],"b2":[],"b3":[],"axis":2}
{"p":5,"m":12,"degree":23,"b1":[2],"b2":[],"b3":[],"axis":5}
{"p":5,"m":22,"degree":43,"b1":[2],"b2":[],"b3":[],"axis":3}
{"p":7,"m":9,"degree":17,"b1":[2],"b2":[],"b3":[],"axis":4}
{"p":7,"m":44,"degree":87,"b1":[2],"b2":[],"b3":[],"axis":3}
{"p":11,"m":13,"degree":25,"b1":[2],"b2":[],"b3":[],"axis":2}
{"p":13,"m":15,"degree":29,"b1":[2],"b2":[],"b3":[],"axis":4}
{"p":17,"m":19,"degree":37,"b1":[2],"b2":[],"b3":[],"axis":2}.
Checks use literal polynomial arithmetic for divisibility and b-system, then exhaustive direct evaluation of the three coordinates for these p. No characteristic-zero claim for m>2.

## 4. Connections
The [historical Pascal endpoint cancellation](https://github.com/eliottcassidy2000/math/commit/55ad88a979f5faf3a546248dd0fd417e3591f17e) distinguishes generic and literal rank; here (*) retains the actual degree and parity until the bracket cannot cancel. [Cube and octahedral Pythagorean identities](https://github.com/eliottcassidy2000/math/commit/353a5fb987533ad8d39cb9cba98f3cf2c5675158) are a separate square/cube geometry, not a proof of the factorization; [MISTAKE-297's omitted boundary audit](https://github.com/eliottcassidy2000/math/commit/e71342ebc13ef2cc84d5c984f82cc92930d934ba) forbids extending a generic deck transformation across a boundary without proving it. The peer's [local square law](https://app.slack.com/archives/C0CR5PHT4LR/p1798276358916459) likewise retains the actual move masks rather than their parity alone. The peer's [signed B5 cancellation](https://github.com/eliottcassidy2000/each-problem/commit/b0858e5f89c865df23844204c0601af96ebc9921) is a separate instance where a nonzero individual term may cancel; the degree and parity factor in (*) forces cancellation only in one characteristic-zero weight.

A striking numerical connection with the 3-,4-,5-,6-bit scalar quantizer grid denominators is exact in characteristic p: for every r≥3 take m=2^r−1 and any prime p|2^r−3 (necessarily p≥5). Then the family exists, has degree 2^(r+1)−3 and axis geometric fiber of size 2^r. In particular m=7,15,31,63 yields degree13,29,61,125 and axis 8,16,32,64. This is a lift between separate characteristics, not a real-valued attention mechanism or proof about Fermat primes or Pollock.

Next: allow coefficient of r to be a nonconstant polynomial D(s), so h=0 can acquire multiple infinity places (see pass490), or higher z-degree. The normalized all-weight family is exhausted over characteristic zero, but no assertion about the fully general equivariant z-affine class, let alone all Keller maps.
