# Pass 492 / final index 4203: the full z-affine coefficient theorem (one negative weight and positive weights 1,m)

Read [Boxeph S143](https://github.com/eliottcassidy2000/math/commit/e21ed7cf7bf60947a41db0c1392f8704640e83bb), HYP-8110, weight-three script and reflection. It proves the weight-three port for the coefficient −1 of r, leaves the constant resolvent branch as apparently automorphism-type and conjectures unique weight2. [Pass491](https://github.com/eliottcassidy2000/each-problem/commit/a9924cc017d76f59204f436e12909501141d42f0) did all normalized weights, ruling out even that constant branch. This pass resolves the missing arbitrary coefficient, including the true automorphism branch. Related external literature has a local rigidity result [AGNT Report II](https://agnt.gg/whitepapers/anatomy-of-the-first-jacobian-counterexample.html), [degree-bounded graded rigidity arXiv:2609.03090](https://arxiv.org/abs/2609.03090), and [known weighted families with other weights](https://agnt.gg/whitepapers/power-weighted-lifts-higher-weight-keller-maps.html). Our scope is different; no priority claim for the counterexample or ordinary Keller theory.

## Theorem
Over any characteristic-zero field, every z-affine polynomial equivariant map of A³ of source weights (−1,1,m) and target weights (m,1,−1), m≥2, has form
  F=(z A(s)+y^m B(s), y g1(s)+x^(m−1) z G(s), x(H(s)−D(s)r)),
where s=xy, r=x^m z, A,B,g1,G,H,D univariate polynomials. If its Jacobian determinant J=K is a nonzero constant, then **D is constant**.
- D=0: the map is a triangularly reconstructible polynomial automorphism (explicit formulas below).
- D≠0: m=2, and after constant scaling of z it is exactly the normalized family classified in pass491, hence left-right equivalent to the Alpöge counterexample via diagonal maps and a shear.

This is a full classification in these weights and z-degree≤1, with NO coefficient degree bounds. It is not a classification of all z-affine Keller maps (other weights may behave differently), nor a JC2 result.

## 1. Identities on the rational chart
The weight monomial equations give the displayed form without assumptions about D. At the origin K=−A(0)g1(0)H(0), so all three factors are nonzero. Put h=H−Dr and f=s^m B+rA, g=s g1+rG. Then on x≠0, F=(x^{-m} f,x^{-1}g,xh). As in [pass490](https://github.com/eliottcassidy2000/each-problem/commit/927bda94e616b144f7666425e9186700a0adc127), invariant quotient P=hg,Q=h^m f satisfies det d(P,Q)/d(s,r)=−K h^m. In particular dh∧(g df−m f dg)=−K ds∧dr on h=0, so h=0 is smooth.

Assume D≠0 as a polynomial. Over the rational field of s, put U=A/D,V=G/D, Φ=s g1+H V, Ψ=s^mB+H U. Now f=Ψ−hU, g=Φ−hV, and the change (s,r)→(s,h) has determinant −D. Expansion gives
```
Φ Ψ'−m Φ'Ψ = −K/D,
(m+1)U Φ'−U' Φ + m Ψ V'−2V Ψ' = 0,
2V U'−(m+1)U V' = 0.
```
The derivation is the normalized calculation with its D explicitly restored; the determinant is −D times the three-coefficient polynomial in h. Consequently a nonconstant D cannot be normalized away by a polynomial source scaling. 8,394 direct independent modular evaluation checks in F1009, random jets at m=2..15, verified the identity (omitting the six trials D=0).

V≠0: otherwise Φ=sg1, and the second equation gives U=constant·Φ^(m+1), so A=D U vanishes at 0, impossible. U is nonzero by A0. Thus U²/V^(m+1) is a nonzero constant.

## 2. Every possible nonconstant-coefficient root is tightly typed
Work over the algebraic closure of the characteristic-zero field. Let ρ be a root of D of multiplicity d; valuations of the last identity show
 2 ord_ρ(A)+(m−1)d=(m+1)ord_ρ(G).
In particular G(ρ)=0. If A(ρ)=0, all three z-derivatives vanish on x≠0,s=ρ and the map cannot be Keller. Therefore A(ρ)≠0 and ord G=(m−1)d/(m+1). Write k=2d/(m+1), a positive integer. U has pole order d, V has pole order k.

If H(ρ)≠0 then Φ and Ψ have pole orders k and d respectively. The leading term of ΦΨ'−mΦ'Ψ is proportional to (mk−d), which equals (m−1)d/(m+1)≠0; its pole order is k+d+1>d, contradicting the first identity. Hence H also vanishes. Smoothness of h=0 now forces D'(ρ)=0 and H'(ρ)≠0 (otherwise h_s=H'−rD' vanishes somewhere on the entire vertical line). Thus H has exactly a simple zero, d≥2, and ρ≠0.

If k≥2, Φ and Ψ have pole orders k−1 and d−1. The weighted derivative's leading coefficient is m(k−1)−(d−1)=(m−1)(d/(m+1)−1), and the pole order is d+k−1>d. Unless this coefficient vanishes it contradicts the first equation. Thus d=m+1, k=2. If k=1, necessarily d=(m+1)/2 and m is odd. Here Φ is regular, Ψ has a pole of order d−1, and the first identity forces Φ(ρ)≠0 (otherwise its pole order would be <d).
Exactly these two types are necessary:
- type I: m odd, d=(m+1)/2, Φ has nonzero regular value and Ψ has pole of order d−1;
- type II: d=m+1, Φ simple pole, Ψ pole of order m.
In particular no simple D-root can occur. This is a restriction, not yet sufficient.

## 3. The all-weight exclusion uses a rational critical-point budget
Set R=Ψ/Φ^m. The first identity gives R'=−K/(D Φ^(m+1)), not identically zero. Off D=0, any zero of Φ is simple, with Ψ nonzero there; hence R has a pole of order m. Elsewhere R is regular with nonzero derivative. At type I, R has pole order d−1. At type II, D Φ^(m+1) is a unit and R is regular with nonzero derivative. Thus *R has NO finite critical point away from its poles.*

Let δ=gcd(2,m+1), k0=(m+1)/δ, l0=2/δ, j=(m−1)/δ; the last identity gives U=α v^k0,V=γ v^l0 with rational v and nonzero constants. Write z0=v/Φ^δ. Substituting Ψ=R Φ^m into the middle equation and cancelling the common factors gives
  (mγ l0 R−α k0 z0^j) z0' = 2γ z0 R'.
With λ=α(m+1)/(2γ), set W=R−λ z0^j. Then δ z0 W'=m W z0'. The quotient W^δ/z0^m is constant (differentiate). At s=0, D0≠0 by the root analysis, Φ0=H0 V0≠0, Ψ0=H0 U0, and U0,V0 nonzero. Hence R0=(α/γ) z0(0)^j and W0≠0 for m≥2. Thus the quotient constant is nonzero. When δ=2, m odd forces every valuation of z0 even, so take rational u with z0=u^δ; when δ=1 just use u=z0. It follows for some μ≠0 that
  R=λ u^(m−1)+μ u^m,
with u rational nonconstant and λ≠0.

If m>2, the polynomial of u on the right has distinct finite critical points u=0 and u*=−(m−1)λ/(m μ). Every preimage under the nonconstant rational map u:P¹→P¹ exists, and at a finite s mapping to either critical point R is finite with derivative zero. Both disjoint nonempty inverse sets would therefore have to lie at the single point s=∞. Impossible. This excludes every m>2 for D≠0, without degree estimates.

If m=2, the only finite critical point u*=−λ/(2μ) has every preimage at infinity. Thus u−u*=c0/Q(s) with nonzero constant numerator and a nonconstant polynomial denominator (after reduction). R'=2μ(u−u*)u' cannot vanish at any finite nonpole. Every root of Q' must therefore be a root of Q. If Q has n distinct roots, its derivative has deg Q−n zeros at these roots counted with multiplicity, whereas deg Q'=deg Q−1. Hence n=1, and u=u*+c1/(s−s0)^e for some e≥1. R=constant+μ c1²/(s−s0)^(2e).

For m=2 type I roots do not occur. Every finite pole of R is a simple zero of Φ off D=0, hence has order 2. It follows e=1, and s0 is the unique finite zero of Φ. All D roots are type II of multiplicity3, simple poles of Φ. Let S be their monic squarefree product (S=1 if none). Thus D=d0 S³, Φ=φ/S with linear φ having root s0, v=uΦ=L/S with linear L, and Ψ=ψ/S² with polynomial ψ of degree at most 2. H=S J0 since all D roots are simple zeros of H. A=D U=d0 α L³ and G=D V=d0 γ S L².

At every root ρ of S, polynomial reconstruction now reads
 φ(ρ)=γ J0(ρ)L(ρ)², ψ(ρ)=α J0(ρ)L(ρ)³.
All φ(ρ),L(ρ),J0(ρ) are nonzero. Therefore R(ρ)=(α/γ)u(ρ). The identical relation holds at s=0 by the origin consistency identity above. With m2, R=λu+μu² and λ=3α/(2γ), so R=(α/γ)u has exactly one **nonzero** solution u=−α/(2γ μ). Both ρ and 0 map to that value. But u=u*+c1/(s−s0) is Möbius and injective on P¹. Hence ρ=0, contradiction. Thus S=1 and D constant nonzero.

Scale z by 1/D to set D=1; all remaining coefficients are polynomial. Pass491 gives the exact normalized m2 classification by diagonal maps and one shear. In particular the source's unqualified constant-cross-determinant identity is a gauge-specific simplification: with its m2 notation v=aΦ+b, K=(−3α b/(2γ a))(Φ'v0−Φ0 v'), not universally equal to the cross-determinant before choosing the kernel gauge.

## 4. The true automorphism branch D=0
Here c=xH, P=P0(s)+r L(s), Q=Q0(s)+r M(s),
L=HG, M=H^m A nonzero. The r coefficient of the plane quotient determinant is L'M−LM'=0. Hence L=λ0 M for a constant λ0 in the ground field. The invariant P−λ0 Q = J0(s) is independent of r. Its derivative times M equals −K H^m; so A J0'=−K forces A a nonzero constant and J0 affine nonconstant. As J0=h0 s g1−λ0 h0^m s^m B is divisible by s and by H, J0 is a nonzero scalar times s, and H(0)≠0 forces H constant. Then G=λ0 H^(m−1) A is constant, and
 g1−(G/A)s^(m−1)B is a nonzero constant, call it C0.
Consequently recover x=c/H, y=(b−(G/A)x^(m−1)a)/C0, z=(a−y^m B(xy))/A. All polynomial. Conversely these parameters with H,A,C0 nonzero and arbitrary B give a Keller automorphism. This is the rigorous automorphism branch, which was missing from the *normalized* D=1 source model and cannot be conflated with constant Φ there.

## 5. Boundary and literature guard
The proof uses characteristic zero in differentiating rational constants, in pole leading coefficients, and in the critical-point argument. [Pass491's positive-characteristic family](https://github.com/eliottcassidy2000/each-problem/commit/a9924cc017d76f59204f436e12909501141d42f0) genuinely escapes it. Other weights (e.g. (1,−k,−k−1) for k>1) and higher z-degrees are not covered; the cited higher-weight construction is consistent with this restriction. The current result does not follow from a small coefficient search or a claim that every counterexample is torus-equivariant.

The numeric origin of reciprocals in the fixed kernel is now a Möbius relation: choose m2 standard gauge v=1+s, Φ=6+4s, Ψ=(1+s)(2+s). Then u=(1+s)/(6+4s)=1/4−1/(8s+12) and R=Ψ/Φ²=u/2−u²=1/16−(u−1/4)². In particular u(0)−u(∞)=−1/12 and R(∞)−R(0)=1/144. This is an exact (gauge-specific) projective relation to the user's 1/12 and144 numbers, not an implication from zeta regularization or tournament counts.

## Archive connections
[Marked rational pole-budget atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/62e0319bca2d51fd16bc3f4aad90b02a87f9e107) motivates keeping multiplicity and arithmetic field distinct; [historical pole-tail audited constraints](https://github.com/eliottcassidy2000/math/commit/e33d8fb2906836130cbe5a48fdf470d92b0b4) keeps the local defect register; [reciprocal Lucas carriers](https://github.com/eliottcassidy2000/math/blob/efc4edd7f5cd04225245fb3fe9608650141f8fc2/05-knowledge/results/reciprocal_lucas_carriers_20261028/MODULAR.md) separates trace and norm; [primitive Lucas/Mersenne clock separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) illustrates a finite pole/period bank rather than a shared numeral. The peer's [alternating Fano seam branch filter](https://app.slack.com/archives/C0CR5PHT4LR/p1798278568264989) similarly excludes a nominal local chart by actual clock compatibility, but this is not a Moore-graph reduction. The peer's [literal pair-contact law](https://app.slack.com/archives/C0CR5PHT4LR/p1798278584790779) suggests preserving the separate origin consistency that rules out the final pole in Section 3.

Next: relax the middle weight 1 or z-degree-one assumption; the critical-polynomial argument changes when both positive weights exceed 1. The source's conjecture is proved for the exact family above, not for arbitrary toric or ungraded Keller maps.
