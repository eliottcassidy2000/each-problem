# Transfer 607 — Pfaffian skein jets have exact matching support and 2-adic tariff

Source [KPS S69](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), which observes odd tournament Pfaffians and proposes a finite-type/skein analogy. Hamilton finite-type theory has an even-path forest support; here we isolate a different exact signed polynomial, so the knot terminology is analogy only.

Let n=2m, S the skew adjacency sign matrix of a labeled tournament, S_ij=±1 for i≠j, and P(S)=Pf(S). For an unordered arc set F define Δ_F=∏_(e∈F)(flip_e−1). Since each Pfaffian monomial is a perfect matching, Δ_F P=0 if F is not a matching. If F is a matching of r edges (i<j), expansion gives exactly

`Δ_F P(S)=ε(F) ∏_(ij∈F)(−2 S_ij) Pf(S_{V−V(F)}),`

where ε(F) is the fixed sign of moving the paired endpoints to the front in their pair order and leaving the complement in its original order. Every complementary even-order Pfaffian is odd: modulo two every perfect matching monomial is 1, and (2l−1)!! is odd, including the empty Pfaffian 1. Thus every matching derivative has exact 2-adic valuation r, without genericity or probabilistic qualifications. It never vanishes. This gives the full finite-type support and exact precision tariff for P, unlike the Hamilton polynomial's even-block criterion.

## An exact flip-set observer

Start from the labeled transitive tournament S0 with upper diagonal entries +1. Pf(S0)=1 at every even order by the usual first-row expansion (the alternating sum of an odd number of ±1 terms is 1). If E is its set of flipped arcs, expanding over derivatives gives the exact finite formula
`Pf(S)=∑_(F⊆E matching) (−2)^|F| ε(F).`
To see this, use the commuting identity flip_E=∏_(e∈E)(1+Δ_e) and insert the derivative formula above. Modulo 2^r only matchings of size <r matter. This truncation is sharp in general: compare functions on the r−1 cube of disjoint arcs, whose highest mixed derivative has valuation r−1. In particular with L=Σ_(i,j∈E, i<j)(−1)^(i+j+1) and D the number of disjoint unordered pairs of flipped arcs,
`Pf(S) ≡ 1−2L+4D mod 8.`
Pair signs cease to matter at this precision, so D=C(|E|,2)−Σ_v C(deg_E(v),2) suffices. The labeled first sign read remains necessary; relabeling can change Pf sign.

The determinant is an isomorphism invariant and equals Pf². Writing a=−L+2D, the formula yields
`det S ≡ 1+4a(a+1) mod 16.`
This is a literal mod-16 invariant computed from the inversion graph relative to any vertex order, since the squared expression is independent of that order. Modulo 8 it is always 1. The determinant has not been identified with the Hamilton count; the odd Pfaffian statement is not a proof of the archived GLMY assertions.

## Archive lenses

* [Revision of Farey positivity twist](https://github.com/eliottcassidy2000/math/commit/e4316b29f4b8c5f0857637277ecbf79ab5edd196) exemplifies separating an exact signed theorem from an unsupported geometric twist mechanism.
* [Square-root dimension projector](https://github.com/eliottcassidy2000/math/commit/f13d381f33a8731840259ceea3ff07a635936e3a) is a contrast to the actual sign ambiguity in taking the Pfaffian square root.
* [H63 navigation correction](https://github.com/eliottcassidy2000/math/commit/61a388f1c4aae887083ac09fdf0e8a4b190d6619) warns against reading a finite spectral coincidence as a permanent gap.
The [peer's named spectral deletion gauge](https://github.com/eliottcassidy2000/each-problem/commit/0659254492c3b3ac2931ed4c0800cda54eb694f6) is a distinct physical deletion-observer theorem; here disjoint matching derivatives recover complementary Pfaffians with exactly r bits of 2-adic loss.