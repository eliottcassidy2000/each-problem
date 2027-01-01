# Lift the six-site moment hole inequality to all orders: sharp eight- and nine-card tariffs

Actual [monad-explorer June 15 S10, OPEN-Q-101/HYP-2530](https://github.com/eliottcassidy2000/math/commit/7825d0236c0005c12a4cdf9c38fc4c31956986f6) asks to retain a compatibility inequality beyond the convex first-moment shadow. The [structural six-board proof](https://github.com/eliottcassidy2000/each-problem/commit/eebc062136121b309551a1e261a32cbbbb112238) already gives F(T)=(c5−8)(c5−11)+2(8−c3)≥0 on six sites. Here is the exact all-order physical overlap lift, with significantly stronger positive tariffs forced by overlapping cards.

For an n-tournament (n≥6) set L_n=Σ_{|B|=6} F(T[B]). Let P55^(r) be the number of unordered pairs of **distinct named directed simple 5-cycles** whose supports intersect in exactly r vertices. In a six-card, distinct five-cycles can only have intersections 4 or 5. A pair with intersection 5 appears in n−5 six-cards and one with intersection 4 in exactly one. Hence
  **L_n/2=(n−5)P55^(5)+P55^(4)−9(n−5)c5+52 binom(n,6)−binom(n−3,3)c3.**
Proof: expand F=c5(B)^2−19c5(B)+104−2c3(B); use c5(B)^2=c5(B)+2 binom(c5(B),2) and count physical supports. Thus the six-card PSD/moment refinement is a literal pair-overlap inequality at arbitrary order, not an assumption of independence. Its two named overlap bins cannot be replaced by the total unmarked c5.

## Exact small-order compatibility tariffs

Using lexicographic i<j mask bits, bit 1 meaning i→j:

| n | number of isomorphism classes | minimum L_n | number of attaining classes | representative masks |
|---:|---:|---:|---:|---|
|6|56|0|7|280,2192,2200,8344,10392,18568,18584|
|7|456|0|1|17976|
|8|6880|128|1|17864824|
|9|not needed for proof|408|1|21752868984|

At seven all seven six-cards of the unique zero board have (c3,c5)=(8,8). At eight the minimizing named six-card deck is
  (7,7):6, (7,9):6, (8,11):8, (6,4):1, (8,12):1, (8,6):1, (6,7):4, (6,6):1.
The next L8 level is 130, attained by exactly two isomorphism classes, masks 152082488 and 152213560. The next after that is 140. All this was computed by exhaustive inductive one-vertex extensions through order eight, bucketed by score and outgoing-score-neighborhood signatures with exact bijection backtracking (same complete procedure as the [order-eight determinant/permanent census](https://github.com/eliottcassidy2000/each-problem/commit/e86c65eb89c9e176d9d3c7a2e825c854169b90b5)). Six-card c3 was evaluated via integer scores; c5 by enumerating every five-support and the 4! orders with least vertex fixed, checking the closing directed arc.

**The order-nine minimum does not need an order-nine isomorphism census.** For every T of order nine,
  Σ_{|U|=8} L_8(T[U])=3 L_9(T).
If all eight-cards have L8≥140 then L9≥420. A candidate below 420 must therefore extend one of the three known eight-classes with L8=128 or 130. Exhaust all 256 orientations of a new vertex to each of those three classes. Exact minima and new orientation masks:
  base 17864824: min 408 at 102 alone;
  base 152082488: min 440 at 39 alone;
  base 152213560: min 440 at 163 alone.
Hence the global minimum is 408, attained uniquely by the extension mask 21752868984, a regular nine-tournament. This is an exact completeness argument over 768 extensions, not a scout. Its named six-card profile is (7,7):24, (7,9):12, (8,11):24, (6,7):12, (6,4):3, (8,12):5, (6,6):3, (8,6):1.

## Lift and strictness

Double count all eight-subsets (each six-card occurs binom(n−6,2) times) and all nine-subsets (each occurs binom(n−6,3) times). Thus
  L_n ≥ (32/7) binom(n,6) for n≥8,
  **L_n ≥ (34/7) binom(n,6) for n≥9.**
The second constant is sharp at n=9; in the pair-overlap identity it improves the right-hand side by (17/7) binom(n,6) relative to the unlifted F≥0. These inequalities hold on real physical tournaments at every order, not simply their one-particle moment shadow.

A further finite exclusion improves the bound beyond nine. The unique nine-minimizer has 512 possible one-vertex extensions. All have L10≥2302 (minimum attained by twelve new orientation masks 45,87,150,169,173,242,297,301,340,346,425,450). If a ten-board does not contain the nine-minimizer, every nine-card has L9≥410 (L is always even). Since the sum of its ten nine-card L values equals 4 L10, we obtain L10≥1025, hence ≥1026 by evenness. If it does contain the minimizer, the exact extension bound is even stronger. Consequently
  **L_n ≥ (171/35) binom(n,6) for every n≥10.**
This last constant is a certified lower bound, not a claim of sharpness at ten. It strictly improves the order-nine constant and rules out equality in the (34/7) bound at all larger orders.

## Replay instructions

Reuse the exact isomorphism census procedure from the cited determinant/permanent work. For each board, iterate all six-subsets B; compute c3=20−Σ_i binom(d_B(i),2) and c5 by directed 5-cycle permutation enumeration. Accumulate F. Store all eight-representatives with L8≤134. The census verifies precisely the three masks above. Extend a representative A on k vertices by b∈[0,2^k): set A_i,k=bit_i(b), A_k,i=1−bit_i(b); preserve all other entries. Use the same literal six-subset score/cycle sums on every extension. These are the exact 768 and 512 finite banks used above. No numerical solver or approximate isomorphism fingerprints enter the acceptance condition.

The result resolves a substantial retained-variable compatibility inequality in the source's moment-shadow program: first-moment convex mixtures can lie inside, but physical 5-cycle coexistence counts obey a positive overlapping-card tariff. This does not classify all higher-order baby-Hodge holes, and does not transfer automatically to the arithmetic Faulhaber or repunit settings.
