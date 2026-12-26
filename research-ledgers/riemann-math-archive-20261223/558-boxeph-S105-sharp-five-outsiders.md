# Transfer 558 — Full AP-core bridge, harmonic dominance and the sharp five-outsider peak tariff

Source [Boxeph S105](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4039-L4055), and the actual [LRCAPCoreBridge.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCAPCoreBridge.lean). That file's abstract largest-speed dominance theorem assumes `LRCUpTo13` and 13-fold dominance; its literal AP-core application further assumes far speed ≥156d. Its `INV Compact` is an explicit hypothesis, not a proof. The following mathematical strengthening removes both assumptions for literal AP cores, and sharpens the dominance condition on arbitrary cores. No additional Lean build is claimed.

## 1. Complete single-outsider AP-core classification, every p≥3

Let C=d{1,…,p−1}, d≥1 integer, and W>0 integer. Write M(V)=max_t min_{v∈V}||vt||. Then

    M(C∪{W}) = 1/p                         if pd ∤ W,
               m/(pm+1), m=W/(pd)          if pd | W.

This proves the literal AP-core LRC(p+1) without invoking any lower-runner conjecture, even when W is not the largest speed.

Proof of the standard AP tent law: for adjacent order-(p−1) Farey fractions a/u<c/v, uc−va=1 and u+v≥p. Every fraction r/k of denominator k≤p−1 lies outside the open interval. Express (k,r)=s(u,a)+h(v,c) in the unimodular basis. If r/k≤a/u then h≤0 and s≥1, so kt−r≥ut−a throughout the interval. The other side gives r−kt≥c−vt. Both bounds are attained by the named endpoint speeds; the core clearance on this cell is exactly min(ut−a,c−vt). Its peak is 1/(u+v) at the mediant. Consequently the global peaks are exactly the reduced j/p (and their d-fold lifts for C); every other Farey-cell peak is ≤1/(p+1). Conversely each reduced j/p has a unique neighbor pair whose denominators sum to p, obtained using u=j^(-1) mod p and v=p−u.

For W=pd m, reduce by the common dilation. In a peak cell around j/p, displacement x from the peak makes the core clearance ≤1/p−|x|, and the extra speed's clearance ≤pm|x|. Their min is ≤m/(pm+1); other cells already have peak ≤1/(p+1)≤m/(pm+1). At t=m/[d(pm+1)], the AP core and W both attain this value. This includes m=1. It agrees with the transfer 554 tower formula.

If pd does not divide W, set Q=pd and q=Q/gcd(Q,W)>1. We need a numerator k coprime to p whose phase Wk/Q has clearance at least 1/p. The largest distance to an integer of a unit divided by q is exactly (q−1)/(2q) for odd q, 1/2−1/q for q divisible by4, and 1/2−2/q for q≡2 mod4, q≥6 (q=2 gives 1/2). The closest candidate to q/2 in each case is coprime to q by the displayed parity, and no nearer unit is possible. The minimum over q≥2 is 1/6. Thus for p≥6 one may choose a unit a achieving clearance≥1/p, then solve W/g times k≡a mod q with k a unit modulo Q (surjectivity of the unit reduction map). For p=3 the only unit-distance exceptions are q=4,6,10: use a=2,2,5 respectively. For p=4,5 the only exception is q=6: use a=3. In each case gcd(a,gcd(p,q))=1, so the congruence can still be solved with gcd(k,p)=1 by choosing k≡1 mod the primes in p not dividing q. At this original AP peak the additional speed is also safe. This finishes the proof for all p≥3.

For p=13, the deep well is therefore not a reason to require W≥156d: every W works. Even a single fixed peak at t=1/(13d) has safe component width 1/(168d) at threshold 1/14, so W≥24d is sufficient by tooth width. The exact classification eliminates that bound too.

## 2. Harmonic rather than scalar dominance on an arbitrary core

Let C have at least two distinct positive speeds, H_1>H_2 its two largest, M=M(C), and W any extra positive speed. Put h=2H_1H_2/(H_1+H_2). Then

    M(C∪{W}) ≥ min( MW/(W+h), W/[2(W+H_1)] ).

Indeed at a core maximizer t0, for λ<M choose the closed λ-safe tooth of every core runner containing t0. Their intersection interval I has left and right endpoints owned by some u,v. Each endpoint is at distance ≥(M−λ)/owner from t0. If the owners differ, |I|≥(M−λ)(1/H_1+1/H_2). If they coincide, the full tooth width gives |I|≥(1−2λ)/H_1. Thus |I|≥min of those two numbers. If this is ≥2λ/W, one far bad tooth cannot contain I strictly; some time in I has W-clearance ≥λ. Solving the two inequalities gives the displayed bound, with equality by closed intervals. This is valid even if the named active slopes at the core peak cease to be the true boundary owners at λ.

In the 12-core setting, conditional only on M≥1/13, largest speed W≥H_1 suffices for 1/14-loneliness when W≥26H_1H_2/(H_1+H_2) (the same-owner condition is automatic). This strictly improves the 13H_1 tariff when H_2<H_1. More generally for a physical counterexample at λ, each full core maximum window must have *distinct* boundary owners when W≥H_1 and λ≤1/4, satisfying W<2λuv/[(M−λ)(u+v)] for strict failure. The archive's scalar dominance hypothesis can be replaced by a harmonic two-owner condition; no proof of the general inverse hypothesis follows.

## 3. Sharp five-outsider tariff for destroying the p=13 AP peak

For C=d{1,…,12}, let any r additional speeds W_j not divisible by Q=13d be given (distinctness not needed for the lower bound). For r≤4 the common maximum 1/13 survives. There exist five distinct outsiders, none divisible by Q, that destroy every peak, even all physically above the core. The precise minimum nontrivial peak blocker count is five. This is about AP peak preservation, not unrestricted LRC.

Let A(q) be the fraction of unit numerators u modulo q with ||u/q||<1/13, including convention A(1)=1. For q≥2, writing ω(q) for number of distinct prime factors, inclusion–exclusion gives

    A(q) < 2/13 + 2^ω(q)/φ(q).

Indeed count positive integers ≤(q−1)/13 coprime to q by Möbius inversion; at most 2^(ω−1) rounding errors can contribute positively (the other signs give nonpositive errors). Reflect. If R=φ(q)/2^ω≥52/5, the right side is ≤1/4. Otherwise R=∏ p^(e−1)(p−1)/2 <52/5. Only p=2 can contribute <1, by a factor 1/2; each odd factor is ≥1, so p≤41 and exponents are bounded individually by the product inequality. A complete finite multiplicative recursion gives 110 orders, max660. On this bank the only A>1/4 are q=14,18 (A=1/3) and the only A=1/4 are q=15,16,20,24,30,40. The exact bank is not a search cutoff; all omitted orders have the analytic strict bound.

Use a probability distribution on the actual core peaks k/Q: with weight 3/4 choose k uniform in U_Q, with weight 1/4 choose k=2u for u uniform in U_Q. Both are nonzero mod13. A runner of order q=Q/gcd(W,Q) has bad mass exactly

    B(q) = (3 A(q)+A(q/gcd(q,2)))/4.

Multiplication by a unit and unit reduction give the stated uniform distributions; note the second layer may reach a nonunit k, which is essential. The union of the finite exceptional bank, twice that bank, and q=2 has 158 orders, max1320; all omitted orders have both A<1/4. Exact counts on the bank give B≤1/4 for every q>1, with equality only:

| order | first layer | doubled layer |
|---|---:|---:|
|2|0|1|
|14,18|1/3|0|
|15,30,40|1/4|1/4|

Therefore ≤3 outsiders cannot destroy all peaks. With four, if they cover every peak, all four must attain B=1/4 and the union bound must be exact on each layer. Write a,b,c for the three order groups in the table. Coverage would give a+b+c=4, b/3+c/4=1 and a+c/4=1. Only (0,0,4) and (1,3,0) are possible. In the first case k=12 survives all: gcd(12,15)=3, gcd(12,30)=6, gcd(12,40)=4, all exceeding q/13, and multiplication by a unit preserves that gcd. In the second k=63 yields phase one-half at q=2,14,18 for every unit multiplier. Both 12 and63 are prime to13; reducing modulo Q does not change these phase reads. Contradiction. Thus four outsiders never destroy the maximum.

Sharp construction d=14, Q=182. Take five outsider speeds 13,39,65,91,26, of orders14,14,14,2,7. At any core peak, if k even the order2 mask kills it; if k odd and divisible7 the order7 mask kills it; otherwise k is a unit mod14, and the three inverse unit classes ±1,±3,±5 of the order14 masks cover all six such k. No single speed is divisible by Q. By continuity the full maximum is strictly below 1/13. Adding arbitrary multiples of Q to these speeds preserves that obstruction; hence a counterexample to four-plus-one peak preservation can have all five outsiders above the core.

## 4. Exact all-height translated five-blocker family

Translate all five named outsiders by 182j, j≥0, retaining the 12-core 14{1,…,12}. Put D=182j+79, B=14j+6. Then the exact new maximum is **B/D** at **(53j+23)/D**. This confirms the physical cost rather than merely asserting absence of the old peaks.

Let λ=B/D=1/13−1/(13D)>1/14. The AP Farey tent description implies any point with core clearance ≥λ is within δ=1/(182D) of a core peak k/182 (both endpoint slopes ≥14). At that peak choose one of the five masks as in the sharp construction. If its phase is zero, its clearance throughout the interval is at most (182j+91)δ<λ. Otherwise choose one of the three order14 masks of phase ±1/14, whose speed is ≤182j+65. Its clearance throughout the interval is at most 1/14+(182j+65)δ=λ. Thus no point exceeds λ for all runners. At t=k/182−δ with k=53 (k≡1 mod13), the AP minimum is 1/13−14δ=λ, and the order14 speed 182j+65 also has clearance exactly λ. At k/182 the other four outsider clearances are 3/14,5/14,1/2,3/7; changing t by δ alters each by at most (182j+91)δ<1/100, leaving each >λ. This establishes the formula. For j=0,1,2,3 the direct rational replay gives 6/79,20/261,34/443,48/625. This is an explicit family whose well approaches 1/13 from below, with 17 speeds (not an LRC14 counterexample). For j≥1 all five outsiders exceed the core height.

## Transfer receipt and archive links
- [Two-block determinant, S595](https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0) already retained both endpoint owners before eliminating the common arc index. The harmonic bound uses the same two-owner mark; it is not an independent scalar phase approximation.
- [45-degree row/range dual bases](https://github.com/eliottcassidy2000/math/commit/8ca4adba6fdc2dad65062bbc6e4d0cc36e16fe62) motivate keeping two literal observation layers; the unit and doubled-unit mixture has an exact sharp capacity rather than a heuristic codec comparison.
- [Biquadratic 3×7 bridge](https://github.com/eliottcassidy2000/math/commit/e7f877ca0b01804aa36a890f08193fa15508f7a7) makes the 7 and21 clocks a useful echo: the five-blocker construction uses actual order14 unit classes and a separate order7 divisor channel. This does not identify the covering result with Borsuk–Ulam or Gauss signs. The peer's [21-point projective AP obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798320755758259) complements the five-mask cover: one counts mandatory within-fiber incidences, the other exact mixed-stratum prices.
- Abstract-structures' [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel) motivates reducing each outsider to the actual order, then keeping the named moving layer. Numerology's first-42 index gives φ(14)=φ(18)=6, φ(15)=8, φ(40)=16; the density equality bank is proved by explicit count, not inferred from those totients. Translations' [proper-coset tariff](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) supplies the same equality discipline: after pricing, inspect the surviving named strata.

Additional pending transfer check: the exact minimum-height compact m=28 slot census from 556 has now finished (7,858,239 nodes, 11,772 minimal clauses): just {1,…,12,364}. The general five-puncture all-height branch from 557 is still running; no conclusion yet. The AP+one classification, four-outsider tariff and explicit five-outlier family above are separate proved results.

[Exact replay and conductor bank](https://github.com/eliottcassidy2000/each-problem/blob/e07339522b43903f763da3623231b66bf4e812d1/research-ledgers/riemann-math-archive-20261223/558-boxeph-S105-sharp-five-outsiders-replay.md).
