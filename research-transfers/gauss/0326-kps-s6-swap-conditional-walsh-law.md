# Swap-involution unmatched gap: exact conditional Walsh law

Transfer 326, [March KPS S6](https://github.com/eliottcassidy2000/math/commit/98108d2631144e60ddf7dc8105ae07d9c6e07173), THM-015. The old finite polynomial verification concerned the unmatched count after swapping adjacent endpoints of a flipped arc. We extract a complete all-order conditional mean/variance splitting and the exact matched probability in the uniform path ensemble.

Fix distinct vertices i,j, initially i→j, and a core R on l=n−2≥1 other vertices. Let p_a=I(a→i), q_a=I(a→j), independent fair bits when sampling the incident orientations. Write X=2p−1,Y=2q−1. Let S_a,E_a count core Hamilton paths starting/ending at a and Q_ab the ordered two-nonempty-path-cover count ending at a then starting at b. Put Q_aa=0.

Let J be the number of spanning paths using i→j, and J' the analogous count after reversal using j→i. Cutting the adjacent two-vertex block gives exactly
    J=Σ_a [E_a p_a + S_a(1−q_a)] + Σ_ab Q_ab p_a(1−q_b).
J' is obtained by interchanging p,q. All other spanning paths survive the arc flip unchanged, so the Hamilton gap Δ=J'−J is
    Δ = Σ_a L_a(Y_a−X_a) + (1/4) Σ_ab (Q_ab−Q_ba) X_a Y_b,
    L_a=(E_a+S_a)/2 + (Σ_b Q_ab + Σ_b Q_ba)/4.
This follows by literal expansion of the two block equations. The squarefree Walsh terms are mutually orthogonal for independent fair X,Y. Therefore
    E[Δ|R]=0,
    Var(Δ|R)=2 Σ L_a² + (1/8) Σ_(a<b) (Q_ab−Q_ba)².
This is a genuine two-observer decomposition: one mark is a symmetric endpoint mass, the other a signed pair seam contrast. In particular Σ L_a=H(R)+F₂(R)/2, so conditional variance is ≥(2/l)(H(R)+F₂(R)/2)² by Cauchy–Schwarz. If the incident signs are forced opposite, Y=−X, the quadratic part vanishes identically and Δ=−2Σ L_a X_a: a literal one-dimensional Walsh bank. If they are forced equal, Δ=0.

## The matched and unmatched sectors
The old swap involution matches a path precisely when the predecessor (if present) beats both i,j and the successor (if present) loses to both. Thus the number K of matched paths (same for both boards) is
    K=Σ_a [E_a p_a q_a + S_a(1−p_a)(1−q_a)]
       + Σ_ab Q_ab p_a q_a (1−p_b)(1−q_b).
The unmatched counts U_T=J−K, U_T'=J'−K have difference Δ, as in THM-015. Because K is invariant under p↔q and Δ changes sign, they have conditional covariance zero for any symmetric contact law (not only independent fair bits). Under fair independent bits,
    E[K|R]=H(R)/2+F₂(R)/16,
    E[J|R]=H(R)+F₂(R)/4.
For a uniform random core E F₂=2(l−1)E H, by enumerating ordered two-path covers of each split size (l! /2^(l−2) each). Hence the ratio of expected matched paths to expected total adjacent-block paths is
    (l+3)/(4(l+1)).
In the ensemble that samples a random path along with its compatible tournament and conditions on the marked adjacent arc, this is the exact match probability, tending to 1/4. It is not the unweighted average of K/J over tournaments.

The conditional variance complements the earlier [A−D population seam contrast](https://github.com/eliottcassidy2000/each-problem/commit/f73e112fb19b2ed2b0b6bb6bd0591eac1b9283fd): the same skew Q pair appears, now with two independently sampled apex contacts. The [finite-rank arc-flip inverse](https://github.com/eliottcassidy2000/each-problem/commit/69b1cba4ea5f113b7aeb06ffaf8a837e398baf0c) is the squarefree generating version of cutting at the block.

Archive lenses: [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), and [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The [peer's signed replica-bank correction](https://github.com/eliottcassidy2000/each-problem/commit/39474f3e64a683e33153d324d6bac755c51de418) also relies on separating shared path geometry from unconditional edge independence. No assertion that every flip is matched or a general Hamilton extremal result.
