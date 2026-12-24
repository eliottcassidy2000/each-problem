# S29: tangent derivative hierarchy and sharp normalized signed-path extrema

Pass 348, manifest index 84/raw ordinal 85. [Archived S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) regressed the n=9 coefficient w_2 on cycle-packing counts and attempted a penalty fit H−w_0. This transfer proves the coefficient at all orders, gives the exact penalty, and establishes a sharp extremum for its normalized signed constituent.

## Explicit all-order coefficient

Let W_T(r)=Σπ ∏(r+A_edge−1/2) and let B_d be the weighted cycle-defect coefficients from [S28](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994). The Eulerian transform there gives

W_T(r)=Σ_d B_d W^TT_(n−2d)(r),

where W^TT_m is the transitive m-site weighted path polynomial. The factor (z−1)^{2d} under the affine scalar substitution is exactly (r−1/2)^(-2d), so no further multiplier appears for half-skew normalization.

Put g(t)=2 tanh(t/2) and γ_m=m![t^m]g(t), zero at even m. By the Eulerian exponential generating function, or the ordered Stirling expansion,

Σ_{m≥1} W^TT_m(r)t^m/m! = g(t)/(1−r g(t)).

Hence [r^ℓ]W_T=Σ_d B_d (n−2d)![t^(n−2d)]g^(ℓ+1).
In particular g'=1−g²/4 and g''=−g/2+g³/8, so

w_0=Σ_d B_d γ_(n−2d),
w_2=Σ_d B_d [8γ_(n−2d+2)+4γ_(n−2d)].

This recovers the archived n=9 regression as an exact identity: γ_1=1, γ_3=−1/2, γ_5=1, γ_7=−17/4, γ_9=31, γ_11=−691/2. Thus w_2=−2640+231B1−30B2+6B3, i.e. −2640+462c3−60c5−120d33+12c7+24d35+48d333. B4 has coefficient zero. More generally g^(q+2)=16/(q(q+1))[(g^q)''+(q²/2)g^q]−16(q−1)/(q+1)g^(q−2), from differentiating g'=1−g²/4. For q=1 the last term is zero. This generates every even coefficient as a finite tangent derivative bank.

At n9 the penalty is H−w0=−30+(21/2)c3+3c7+6d35+12d333 (B2 and B4 cancel). The omitted triangle count in the archived penalty regression cannot generally be discarded. In particular the penalty is not necessarily positive: transitive order nine has H=1 and w0=31.

## Sharp normalized signed extremum, with a second-best gap

Let n≥5 be odd. Define a_m=|γ_m| for odd m and ε_n=sign γ_n. Since g is odd and its series has alternating nonzero coefficients,
a_1=1, a_3=1/2, a_5=1; for odd m≥5 the derivative recurrence gives

a_m=(1/4)Σ_{j odd=1..m−2} binom(m−1,j) a_j a_(m−1−j)≥(m−1)a_(m−2)/2.

The two endpoint summands are distinct for m≥5. Thus a_m is strictly increasing for m≥5, and a_n exceeds all lower a_m for n≥7. Since H=Σ B_d and B_0=1,

w0/H=Σ_d (B_d/H) γ_(n−2d)

is a literal convex average. For every odd n≥5, |w0/H|≤a_n, with equality exactly on transitive tournaments. At n5 the lower a1 ties a5, but a nontransitive board has at least one directed triangle, so B1>0 at a3=1/2 and equality is excluded.

Stronger: at every odd n≥9 the exact largest |w0/H| among **nontransitive** tournaments is

(a_n−2a_(n−2))/3.

Equality iff its only nonempty odd-cycle pack is a single directed triangle (one such triangle total). Such a physical tournament is the ordinal sum of C3 and n−3 singleton vertices, so the bound is attained.

Proof: B1≥2 for every nontransitive tournament. In the aligned signed average ε_n w0/H the mandatory three units are one at a_n and two at −a_(n−2). Their mean c=(a_n−2a_(n−2))/3. For n≥9, a_n>5a_(n−2) by the endpoint recurrence for n≥13 and direct a9=31,a11=691/2 for n=9,11. Hence c>a_(n−2). All additional units (extra B1 or any B_d for d≥2) are strictly smaller than c, so the aligned average is at most c, with equality only when there are no additional units. A negative aligned average has magnitude at most a_(n−2)<c because every constituent is ≥−a_(n−2). This proves the absolute statement, not just the one-sided aligned inequality.

Example n9: normalized signed magnitude max 31 on the transitive class; exact nontransitive maximum (31−8.5)/3=15/2. This is a signed observer theorem, not the Hamilton-maximizing tournament theorem or any strong-only optimality claim. The same argument gives a one-sided nontransitive bound at n7 but the absolute second-extremum statement starts at n9.

## Exact replay

60 integer checks (12 deterministic tournaments for each n=3,5,7,9,11). Direct path subset DP tracks constant and quadratic coefficients of Q(r) with full skew ±1. Independently enumerate cycle supports via fixing smallest vertex, then strip least vertex in a packing DP to obtain B_d. If t_m=2^(m−1)γ_m is the signed tangent integer, compare Q_0 to Σ B_d 2^(n−m)t_m and 4Q_2 to Σ B_d 2^(n−m)(2t_(m+2)+4t_m), with m=n−2d. All exact. The extremal proof uses the analytic identity as a formal power series and the finite positive packing average only.

## Three archive lenses and current peers

- [Tanh linearization](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5): turn a nonlinear parameter into an exact derivative law; the present coefficient recursion uses tanh algebra, not numerical golden-ratio analogies.
- [Full signed binary content](https://github.com/eliottcassidy2000/math/blob/1bec6f090e15097b60c2942356993dec97dee420/05-knowledge/results/tournament_signed_path_sharp_binary_content_all_orders_20261210.md): divisibility of the signed coefficient is different from sharp magnitude.
- [Paley sign and modulus](https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465): the Paley reference is an individual family, whereas the tangent bound holds without a regularity or Paley premise.
- [Peer's Mersenne third normalized bit](https://github.com/eliottcassidy2000/each-problem/commit/6be9dad32c7c18d7081828669e13f8dccdf87e54) and [fourth-bit pair-size slice](https://github.com/eliottcassidy2000/each-problem/commit/1e1eb6af9fb472cb6119b708852bab1806bf72ec) refine divisibility after S27; the convex average here independently controls magnitude.
- [Peer single-arc penalty law](https://github.com/eliottcassidy2000/each-problem/commit/b43d21118595e1a5882d6ee553ee04f517643be5) also finds an exact next extremum by the least mandatory deviation from an extremal structure. The present observer differs and supplies no arc-jump bound.

Next: determine the strongest possible normalized signed observer among strongly connected tournaments, where the single-triangle ordinal witness is unavailable.
