# Neutral arc-flip anti-concentration from the distinguishing-site bank

Transfer 327, [March KPS S7](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013), old predecessor/successor decomposition and s-signature analysis. The [transfer 326 conditional Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/e9e56808173c44fc5fc797e78e394faebadea7f2) treats independent contacts. Here conditioning on the actual distinguishing sites turns the gap into a positive weighted sign sum, with a sharp general concentration ceiling.

Fix an arc i→j and core R on l other vertices. Let p_u=I(u→i), q_u=I(u→j), a_u=q_u−p_u, b_u=p_u+q_u−1. The distinguishing sites D are exactly those with |a_u|=1, b_u=0; elsewhere a_u=0,b_u=±1. Write d=|D|. Fix the core, D, and every common-contact sign b (only the d directions a remain free). With Q,S,E as in transfer 326, the flip gap is
    Δ=Σ_(u∈D) a_u K_u,
    K_u=E_u+S_u + Σ_(v outside D, b_v=+1) Q_vu
                  + Σ_(v outside D, b_v=−1) Q_uv
                  + (1/2) Σ_(v∈D,v≠u) (Q_uv+Q_vu).
Indeed substitute X=b−a,Y=b+a into the exact Walsh law of transfer 326. The alternating Q terms cancel a*a and b*b, leaving the displayed coefficients. The formula is equally valid for arbitrary marked contact orientations; the weights are fixed when the signs a vary.

If d≥2 all weights are positive, in fact K_u≥d−1. This uses the archived elementary two-path coupling floor Q_uv+Q_vu≥2H(R−u−v)≥2 (S94 [mechanism proof](https://github.com/eliottcassidy2000/math/commit/2b9e275785889b87c2da0a94c438e5f02930ea4f)); if core order two the empty residual has H=1. The other terms are nonnegative. Thus any specified value of Δ can be realized by at most binom(d,floor(d/2)) sign assignments. Proof: identify assignments with their set of + signs; a fixed weighted sum with strictly positive weights gives an antichain of subsets (strict inclusion strictly increases the sum), so Sperner applies. The same ceiling holds for zero and does not require distinct weights.

For d=2, neutrality occurs iff K_1=K_2 and the directions are opposite (then exactly two assignments). For identical weights and even d, the central binomial bound is attained in the abstract weighted model; physical attainability for every d is a separate question. d=0 is the genuine twin-arc case Δ=0, and d=1 can have a zero weight, so do not apply the positive-weight proof there.

In a uniform labelled random tournament with the marked arc fixed, D has binomial law Bin(l,1/2). Given D and b, the directions a are independent fair. Consequently for every fixed R,
    P(Δ=0 | R) ≤ P(d≤1)+ E[1_(d≥2) binom(d,floor(d/2))/2^d]
                = O(l^−1/2).
The same bound holds for any target exact gap, uniformly in R. For the last estimate, the chance d<l/4 is exponentially small by an elementary binomial tail, and the central binomial ratio is O(d^−1/2). This is a worst-case conditional ceiling, not an asymptotic typical value or a claim about random regular ensembles.

The distinction between the common-contact bits and the distinguishing signs avoids the old non-multilinear error described in source S7. It also makes near-neutral flips a precise subset-sum problem. No assumption that a sum of local cycle corrections is separately zero.

Archive lenses: [predecessor/successor decomposition](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013), [distinct entropy packing](https://github.com/eliottcassidy2000/math/commit/e919f3da58fdbe76cd89f4acfea801c4e0b59686), and [signed simplex star](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03). The [peer's square-root edit observer](https://github.com/eliottcassidy2000/each-problem/commit/ac4b489f57764a5f701952f64f53cf892df94d86) concerns full slot-neutrality, while this ceiling concerns only H-neutrality under a fixed distinguishing-site signature. No Chan–Pak or extremizer proof.
