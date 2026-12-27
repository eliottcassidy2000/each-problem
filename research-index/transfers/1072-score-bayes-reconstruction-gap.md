# Pass 1072: exact Bayes arc decoder and the price of preserving scores

Source [Kind-Pasteur S20as](https://github.com/eliottcassidy2000/math/commit/cd12294beb466384ff4edf9cacc7ef7df18c5e76), 2026-03-22, manifest index 808 raw 809. The archived reconstruction comparison mixes three incompatible objectives (correct arc directions, correct scores, correct Hamilton count). Here are two exact all-order arc results, a feasible decoder, and a replay audit.

## 1. Named scores give exact posterior preference direction

For a fair labeled tournament T, let S denote all named outdegrees. For the arc a,b, orient its Rademacher sign X=+1 when a→b and −1 otherwise, and write D=S_a−S_b. Reveal *extra* information: all arcs among the other n−2 vertices and, for each outside v, the number of wins from {a,b} against v (0,1,2). The extra information plus S gives the number r−1 of mixed outside vertices (those giving exactly one win to {a,b}). Conditional on the extra information alone, X and the r−1 choices of which endpoint wins are independent fair signs. Their sum is D; all other scores are determined by the extra information, and the sum S_a+S_b adds no constraint on these signs. Exchangeability gives

    E[X | S, extra] = D/r,    r=1+Bin(n−2,1/2) before conditioning.

Taking conditional expectation again,

    p_ab(S)=E[X|S] = D E[1/r | S].

In particular sign p_ab=sign(S_a−S_b), strictly so if scores differ. This holds even when all other named scores are supplied. Thus the exact Bayes decoder for unconstrained Hamming arc loss directs each edge from the higher-scoring vertex to the lower-scoring one, ties arbitrary. It is a transitive tournament if ties are broken by one fixed total order. It generally *does not* realize the original score vector, so this result does not validate the source's score-ordered budget heuristic.

The exact expected advantage over random guessing (number of extra correctly oriented arcs above M/2, M=binom(n,2)) is

    A_unconstrained = (M/2) · [binom(2m,m)+binom(2m,m+1)]/4^m,
    m=n−2.

Proof: D=X+Y, Y a difference of independent Bin(m,1/2), equivalently Bin(2m,1/2)−m. Set sign(0)=0 (tie orientation does not affect expected correctness by conditional sign result). Then E[X sign(X+Y)]=P(Y=0)+P(Y=1), using the two possible X values. Sum over edges. The central binomial asymptotic gives A_unconstrained~n^(3/2)/(2sqrt(pi)). Thus score ordering is not a high-fidelity arc reconstruction: its expected agreement fraction is 1/2+1/sqrt(pi n)+o(n^−1/2), even when all labeled scores are encoded.

## 2. Preserving the score vector costs a full power of sqrt(n) in the advantage

For any possibly randomized decoder Y_ab∈{−1,+1} that realizes the observed S (and uses only S and independent randomness), define the posterior residual R_ab=p_ab−2D/n. We have E[X D]=1 and E[D²]=n/2, so E[pD]=1. By the richer observation in part 1 and Jensen,

    E[p²] ≤ E[D²/r²] = E[1/r] = (2−2^(−m))/(m+1).
    E[R²] = E[p²]−2/n ≤ 2/(n(n−1)).

Here E[D²|r]=r, and E[1/r] is the binomial integral ∫_0^1 ((1+t)/2)^m dt. The exact conditional projection on signed score differences is crucial: one cannot charge independent score errors at the two endpoints.

For a score-realizing output, its signs obey the same skew score s_i=2S_i−(n−1) as the input. Therefore

    sum_(a<b) Y_ab D_ab = sum_i S_i s_i = ||s||²/2,
    E sum_(a<b) (2D_ab/n) Y_ab = n−1.

The expected number of extra matches beyond M/2 is half of E Σ p_ab Y_ab. Cauchy on the residual and the bound above prove **for every** score-preserving decoder,

    (n−1)/2 − sqrt(n(n−1)/8) ≤ A_decoder
        ≤ (n−1)/2 + sqrt(n(n−1)/8).

Both bounds are linear in n, and the lower is positive for n≥3. The unconstrained Bayes decoder has Θ(n^(3/2)) advantage. Thus even the best score-preserving decoder is worse by a factor of order sqrt(n) in advantage above chance, not because of a bad greedy step but due to a structural conservation law. The output still preserves the named scores exactly; a decision about which fidelity matters cannot be hidden inside an H-only benchmark. The sharper leading constant within the linear band is open here.

For a less delicate lower bound on the best feasible decoder, sample independently from the correct conditional distribution; then its advantage is (1/2) Σ E[p_ab²]≥ M/n=(n−1)/2 by Cauchy E[pD]=1. This is an existence decoder; efficient exact sampling is a separate question.

## 3. Exact feasible optimal rule and audit

Given S, the expected Hamming loss of a candidate output is a linear function of its edge choices with coefficients p_ab(S). An exact minimum-cost integral flow realizes the optimal score-constrained output: each unordered pair supplies one unit, chooses one endpoint as winner with cost minus the corresponding posterior expected agreement, each vertex accepts exactly S_i units. Full flow exists for any realized S. This does not assert the posterior weights can be computed efficiently at arbitrary n. If the objective instead is |H(T)−H(output)|, Bayes-optimal feasible H is a conditional median (any median in the support is achievable by a realization); for squared H loss, choose the feasible H nearest the conditional mean. In general neither is an H-maximizer.

Source audit: the staircase rule fails to realize scores already at order 6. With lexicographic orientation mask 11 (bit 1 means smaller label beats larger), target scores (3,0,1,3,3,5) are valid, but following the source's sort by descending score, descending tuples (gap,i,j), and exact remaining-budget branching yields (3,0,1,3,4,4). The score-ordered budget rule fails even earlier. Neither repeated deterministic seeds nor checking H alone demonstrates score-consistent decoding. Further, the source resets the global Python RNG inside the random/greedy decoder and then uses that same RNG for subsequent original boards: its reported Monte Carlo trials are not independently drawn uniformly. The following full-cube census avoids those issues.

## Exact replay

For all labeled masks n=3,...,6, compute named scores and group. In each group sum each arc sign and verify that its sign equals the sign of the score difference. For each candidate realization in the group, compute the dot product of its sign vector with the group's sum vector; largest/smallest gives best/worst achievable Hamming advantage. Sum over groups and divide by twice the total number of labeled boards. The unconstrained advantage uses the absolute values of the group's sign sums. For staircase/source-order validity, apply the literal sorted-pair algorithm to each vector, count the entire fiber if its output score differs.

| n | boards | marginal checks | unconstrained advantage | best constrained | worst constrained | staircase invalid input boards | score-order invalid |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 8 | 21 | 1.125 | 1.125 | 1.125 | 0 | 0 |
| 4 | 64 | 228 | 1.875 | 1.6875 | 1.6875 | 0 | 8 |
| 5 | 1024 | 2910 | 2.734375 | 2.24609375 | 2.1484375 | 0 | 480 |
| 6 | 32768 | 43980 | 3.69140625 | 2.808837890625 | 2.574462890625 | 1920 | 23984 |

Every row matches the displayed exact unconstrained formula and lies within the general constrained bounds. There are 47139 named marginal checks. This analysis is fair-input Hamming loss, not a guarantee for adversarial tournament reconstruction, nor absolute H-error bounds, nor an optimal ordering algorithm for arbitrary input.

## Archive lenses

- [Anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4): isolate the residual after retaining an exact named coordinate.
- [Binary cut/cycle split failure at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): here the real signed score projection is a cut-space vector and the residual is divergence-free, a distinct real identity.
- [Three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md): separate feasibility from the statistic being optimized.
- [Pass 1071 rate/distortion](https://github.com/eliottcassidy2000/each-problem/commit/cf5adb88d055da4b11b8de9e18d5f11bfdb8f0f1): score entropy and scalar prediction do not give graph reconstruction accuracy.
- [Klein's exact mixed-incidence query identity](https://github.com/eliottcassidy2000/each-problem/commit/4b6ef972564e9c38a1f19d64a84ab07968c89370) separates exposed incident directions. The richer observation here similarly reduces all outside uncertainty to one fair sign sum. Can one exploit cancellation of the divergence-free posterior residual to sharpen the linear constrained-advantage constant?

Searches of abstract-structures, numerology, translations, and each-problem for conditional bias/Bayes/score decoder gave no indexed matches. No unrestricted Chan–Pak or Pollock conclusion.
