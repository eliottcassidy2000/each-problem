# Four moments sharply obstruct the Gaussian radial descent

Historical source: [boxeph S165](https://github.com/eliottcassidy2000/math/commit/d4cd56f226fadf5d967d3a3dd4fa2d73168bd1ad) tested a two-variable radial substitute for the three-variable Gaussian moment counterexample of [Christopher Long, arXiv:2607.18186](https://arxiv.org/abs/2607.18186). The source was dated before [Michael Wilson's July 26 2026 preprint, arXiv:2607.23887](https://arxiv.org/abs/2607.23887), which reports the full two-variable result by Newton face isolation. We do not claim the general two-variable problem is still open, independently proven here, or that these restricted bounds supersede Wilson. The following is a direct analytic classification of the entire affine-in-W family, plus a sharp finite certificate for the archived radial family.

Let X,Y be independent N(0,1), z=X+iY and w=X−iY (not independent), so E[z^a w^b]=δ_ab 2^a a!. Let P=f(z)w+g(z) with complex polynomials f,g.

## 1. General affine-in-W classification and finite test

Let F(t)=sum_(m>=0) E[P^m] t^m/m! as a formal series. Expansion by the number k of w factors and Wick gives
```
F(t)=sum_(k>=0)(2t)^k [z^k] f(z)^k exp(t g(z)).
```
One-variable Lagrange inversion (or the constant term residue at the formal root) rewrites this as
```
Z=2t f(Z),   F(t)=exp(t g(Z))/(1−2t f'(Z)).
```
The root Z(t) is the unique formal solution with Z(0)=0. This is the same inverse-branch organization as Long's larger-dimensional construction.

**Theorem.** All positive moments vanish exactly for the following two classes:
- f(0)=0, f'(0)=0 and g(0)=0 (including f=0);
- f is a nonzero constant and g=0.
Thus every nonzero monomial has positive circular weight in the first case and negative weight in the second. In particular E[QP^m]=0 for m>deg Q.

Proof: if f(0)=0 then Z=0 and F(t)=exp(tg(0))/(1−2tf'(0)). The first two moments force g(0)=f'(0)=0, and conversely. If f(0) differs from zero, substitute t=z/(2f(z)). Set h=f−zf', u=zg/(2f). The vanishing condition is exp(u)=h/f. Differentiate logarithmically:
```
u'=h'/h−f'/f.
```
The derivative of a rational function has no simple-pole residue at any finite pole. The right-hand side has only simple poles and tends to zero at infinity. Thus it has no poles and is identically zero. Since h(0)=f(0)≠0, h/f=1 identically; hence f'=0, and exp(u)=1 with u(0)=0 implies g=0. No transcendence theorem or unproved cancellation is needed.

This yields an explicit finite test. If a=deg f and b=max(0,deg g) with f(0)≠0, vanishing through
```
M = 1 + max(2a+b,3a−1)
```
suffices. Indeed after t=z/(2f(z)), log F vanishes to order M+1, so its derivative to order M. Clearing denominators 2 f² h gives the polynomial ((g+zg')f−zg f')h + 2 f f'h − 2 f²h', degree at most max(2a+b,3a−1). That polynomial must be zero, reducing to the preceding exact argument. This is a finite degree bound, not a sharpness claim for arbitrary f,g.

## 2. Archived radial family: four is exactly the required moment depth

Use the archive's normalization and arbitrary complex b,c,μ,λ:
```
P=(1+z)(w−(b+cz)(μ+λzw)).
```
Write B=bμ, C=cμ, D=bλ, E=cλ; BE=CD. Let F₀=1−Dz−Ez², f=(1+z)F₀, g=−(1+z)(B+Cz), h=1+(D+E)z²+2Ez³. In this family f(0)=1 but f(−1)=0, so the general theorem already excludes vanishing of all moments. The exact first failure has depth at most four:

Under the change t=z/(2f(z)), the logarithm of the moment series becomes
```
L(z)=−(Bz+Cz²)/(2F₀)+log(1+z)+log F₀−log h.
```
Because t has nonzero linear coefficient, vanishing moments through m=M is equivalent to vanishing coefficients of L through z^M.

First two coefficients force
```
B=2(1−D),   C+4E=D²−4D−1.
```
Together with BE=CD these imply 2(1+D)E=D(D²−4D−1). D=−1 is impossible (0=−4). Hence E=D(D²−4D−1)/(2(1+D)), C=(1−D)(D²−4D−1)/(1+D). Substituting these into L and expanding the ordinary logarithms gives
```
[z³]L = A(D)/(6(1+D)),
A(D)= 7D⁴−26D³+39D²+14D+2,

[z⁴]L = B₄(D)/(4(1+D)²),
B₄(D)=8D⁶−23D⁵+11D⁴+10D³−2D²−3D−1.
```
These two integer polynomials have no common complex root. In F₅[D] Euclidean remainders, starting with B₄ mod A, are (low-to-high coefficients) (1,0,2,1), (2,2,4), (4), then zero. The leading coefficients are units mod5, so a nonconstant common characteristic-zero factor would remain nonconstant on reduction (Gauss lemma), a contradiction. Consequently not all first four pure moments can vanish for any parameter choices.

Four is **optimal**. The quartic A has a complex root D, and none of 0,1,−1 is a root. For any such root choose λ=1,b=D,c=E,μ=B/D. The first three moment conditions hold and the fourth fails. There is no real-coefficient restriction here; the conjecture tests complex polynomials. This proves the archived numerical no-go in four exact moments, including the previously requested λ=0 subfamily.

## 3. Longer Gaussian law and unrelated numerical hooks

This calculation does not treat the independent U~Gamma(1/2) replacement used in Long's actual three-variable counterexample; in that case the expectation over U yields an extra square-root term that can cancel the Jacobian denominator. Thus the two-variable radial obstruction is not evidence against the published counterexample. There is no new global Gaussian Moment Conjecture claim; Wilson's cited preprint claims strict one-sidedness for general two-variable support, and the result here is an independent direct finite-depth specialization not relying on that preprint's proof.

Historical lenses: [S165's exact radial family](https://github.com/eliottcassidy2000/math/commit/d4cd56f226fadf5d967d3a3dd4fa2d73168bd1ad), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The [triangular-degree selector](https://github.com/eliottcassidy2000/each-problem/commit/2a167a527776436f9f32e2ebe020145c0fa64ddc) similarly distinguishes exact finite moments from a conjecture requiring all moments; its arithmetic construction is different. Next: seek shorter exact moment bounds for fixed degree in both circular variables, or a quantitative conditional version of face isolation.
