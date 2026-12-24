# Full odd-cycle packing transfer for the Lorentzian one-arc join

Recovered archive session 5198, Opus Nov4 S73, [single-cycle floor and Lorentzian joins](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/single_cycle_floor_crevasses_lorentzian_joins_20261104.md). The source's join law evaluates H and hc. We retain the complete odd-cycle packing polynomial, with parity-marked root path observers, and obtain a sharp structural restriction on a single transitive growing flank.

Let J=A=>B with a->b reversed, so b->a is the only return arc. Write Omega_T(t) for the sum t^(number of cycles) over vertex-disjoint directed odd-cycle collections. For epsilon in {0,1}, define

    P_A^epsilon(t) = sum over nonempty directed paths P starting a,
       |V(P)|=epsilon mod2, of Omega_(A - V(P))(t).
    Q_B^epsilon(t) = same, paths ending b.

Each path is named, singleton paths included. Empty leftover pack contributes 1.

## Exact transfer

    Omega_J(t) = Omega_A(t) Omega_B(t)
       + t [P_A^0(t) Q_B^1(t) + P_A^1(t) Q_B^0(t)].

Proof. A cycle meeting both shores must traverse b->a exactly once, hence a disjoint pack has at most one crossing cycle. Noncrossing packs factor into the two independent shores. A crossing cycle is P in A starting a plus Q in B ending b, joined by their unique return and an ordinary A->B junction. The junction cannot be the forbidden a->b unless both P,Q are singletons, and that two-site case fails odd parity anyway. Its odd length requires opposite vertex-count parities. All other cycles live independently in the two complements. The return arc canonically names the cycle, so no rotation factor occurs. QED.

There is also a length-marked version: track |P| and |Q| exactly instead of parity; each crossing term gets z_(|P|+|Q|) and each complement is evaluated in the complete length variables. This produces every named crossing length and every residual packing grade, generalizing both the Lorentzian scalar and the source's hc formula. At t=2 the OCF identity gives H; the transfer is derived without assuming H spectral coverage.

## Infinite transitive flank

If B=TT_m with exit b its sink, m>=2, each subset containing b has one ending path; exactly 2^(m-2) subsets of each parity. All leftover transitive pack polynomials equal 1. Therefore

    Omega_J(t) = Omega_A(t)+2^(m-2) t [P_A^0(t)+P_A^1(t)].

For m=1, replace the bracketed term times 2^(m-2) by P_A^0(t). These are exact dyadic pencils in every coefficient. Evaluation t=2 gives the source's near-join (and R_A as the sum of rooted path complements). If A has a Hamilton path starting at a, the transitive sink flank makes a strong join, by the source hc product.

## A log-concavity limitation

For fixed rooted A and m->infinity let d=deg Omega_A and e=deg(P_A^0+P_A^1). Every pack counted by the root-path polynomial avoids a, and choosing the singleton a as path realizes every Omega_(A-a) pack; so e=deg Omega_(A-a), either d or d-1. Moreover every coefficient through e is positive (delete cycles of any maximal pack). The total degree for m>=2 is e+1, since e>=d-1. Write p_j=[t^j](P_A^0+P_A^1)>0 for 0<=j<=e and C=2^(m-2). Then for every actual interior grade k:

* k=1 (if present): coefficient ratio a_1²/(a_0 a_2) grows as C p_0²/p_1; a_0=1.
* k>=2: ratio tends to p_(k-1)²/(p_(k-2) p_k), strictly positive.

Hence NO fixed single rooted base with one growing transitive sink flank drives a fixed existing log-concavity ratio to zero. This does not say log-concavity holds: the positive limit can be below one, and varying the base or multiple independently growing flanks is not covered. It directly narrows the [two-fiber LC counterexample question](https://github.com/eliottcassidy2000/each-problem/commit/85f96046431d4efd6499c11ed5e629a6e17dde8d): a new zero-limit mechanism needs more than this one-return dyadic pencil.

## Replay

1,241 comparisons: all 29 rooted labelled boards on 1..3 vertices crossed with one another (841); another 400 deterministic pseudorandom sides of orders1..4, varying roots. Enumerate odd cycles on all subsets by DFS with minimal start, construct Omega via leave-or-use-least-site recursion, count rooted paths by DFS accumulating the leftover Omega on the appropriate parity. Compare every coefficient to the direct full joined board. All comparisons exact.

Related [S72 full deck loss theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f058bb8d0e9de48b6be9157db8fe06583855190) identifies precisely the span-size term lost by the deck; the return seam now reconstructs that term multiplicatively while retaining every nonspanning grade. No global Chan-Pak or cycle-floor conclusion.