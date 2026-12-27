# Pass 1079: an exact second-order scalar Hamilton predictor

Source [Kind-Pasteur 2026-03-22 S20az](https://github.com/eliottcassidy2000/math/commit/d785ce0091aa02b65af92bb20d03eb726852492d), manifest index 815 raw 816. The source's heuristic score-based arc accuracy and Hamilton risk are not universal bounds. The previous [Bayes arc theorem](https://github.com/eliottcassidy2000/each-problem/commit/4fb0602d44ed4e1d35fad4ab82ed18250544d527) gives the exact unconstrained score-order accuracy, and Klein's [sharper score-preserving asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1b411b42afc97fe2a51d89a57784d638d4f97065) prices the correct-score constraint separately. We now improve the scalar H-risk using the actual fourth Walsh projection. No additional information beyond the triangle count is needed.

## 1. Two orthogonal polynomial coordinates of c3

On the fair labeled cube write μ=n!/2^(n−1), M=binom(n,2), h=H/μ, Z=c3−binom(n,3)/4, and (n)_j=n(n−1)···(n−j+1). Let D=(n)_2, A=(n)_4, t=n−4, n≥5. The earlier [degree-two projection](https://github.com/eliottcassidy2000/each-problem/commit/cf5adb88d055da4b11b8de9e18d5f11bfdb8f0f1) reads

    P = 8Z/D.

The [exact two score-walk eigenfunctions](https://github.com/eliottcassidy2000/each-problem/commit/688c2662c4a564a6ba27922b228d612c623ccc9f) show that

    Q = (64/D²)[Z² + (n−4)Z/2 − M(n−2)/16]

is purely degree four in Walsh space: it is an eigenfunction of the uniform raw-edge flip kernel with eigenvalue 1−8/M, whose eigenspace consists exactly of fourth-order Walsh characters. It is also the degree-four part of P² (the difference from P² is constant plus degree two). Thus P,Q are orthogonal and have mean zero.

The optimal quadratic-in-c3 real predictor for H is μ(1+P+βQ), with

    β = D²/(2A) · t(t+1)/(t²+10t+4).

In particular it uses exactly the same log-sized scalar record as the earlier linear predictor. It need not be an integer, let alone an achievable count in the observed score fiber.

## 2. Exact quartic moment calculation by named wedge pairs

For each two-edge wedge, the Walsh coefficient of P is ±2/D, with the signs governed by the wedge orientation relative to a path ordering. In the fourth-degree part of P², only pairs of edge-disjoint wedges contribute. Each unordered wedge partition contributes ±8/D². Classify the four-edge support:

- Two vertex-disjoint wedges, (n)_6/8 supports: one partition, magnitude 8/D².
- A four-edge path on five vertices, (n)_5/2 supports: one partition, magnitude 8/D².
- The five-vertex tree with degrees 3,2,1,1,1, (n)_5/2 supports: one partition, magnitude 8/D².
- A four-edge star, (n)_5/24 supports: three partitions, all with the same sign, magnitude 24/D².
- A four-cycle, (n)_4/8 supports: two partitions, with coherent product signs, magnitude 16/D².
- A triangle with one pendant edge: two partitions with *opposite* product signs (orient the reference triangle cyclically to check); coefficient zero.

These exhaust unions of two edge-disjoint wedges without isolated vertices. The degree-four coefficient of h is nonzero only on linear forests with even-length components. On the six-vertex supports of the first type it is ±4/A; on the five-vertex path ±2/A; in each case its sign agrees with Q. Therefore

    E[Q²] = [8(n)_6 + 88(n)_5 + 32(n)_4]/D⁴,
    E[hQ] = [4(n)_6 + 8(n)_5]/(A D²).

The ratio gives precisely the claimed β. These identities are exact, not an asymptotic regression coefficient or a fitted estimate. The normalized degree-four energy V4 of h is 2[(n)_5+(n)_6]/A² = 2t²/A, from the same two linear-forest types. The exact residual quartic energy after optimal quadratic c3 prediction is then

    V4 − E[hQ]²/E[Q²] = 2 t²(8t+3) / [A(t²+10t+4)].

The vanished quartic coefficient on the pendant triangle is important: counting only the number of partitions would charge this source of variance incorrectly.

## 3. Complete error rate

Define V_d as the exact normalized H degree-d energy from [pass 1070](https://github.com/eliottcassidy2000/each-problem/commit/b3f73edba8764ec09affc7151841b52c3840a25b):

    V_(2j) = Σ_(r=1)^min(j,n−2j) (n)_(2j+r) 2^r binom(j−1,r−1)/(r! (n)_(2j)²).

(The odd energies vanish.) Orthogonality therefore gives the entire normalized mean squared error of the optimal quadratic scalar predictor:

    R_quad = 2 t²(8t+3)/[A(t²+10t+4)] + Σ_(even d≥6) V_d.

The first term is 16/n³+O(n^−4). The leading degree-six term comes from three vertex-disjoint wedges, V6=4/(3n³)+O(n^−4); all higher degrees total O(n^−4) by the uniform bound V_d≤C^d n^−d/2 proved in pass 1070. Hence

    R_quad = 52/(3n³)+O(n^−4),
    explained variance = 1−26/(3n²)+O(n^−3).

The older linear predictor had normalized risk 2/n²+O(n^−3), explained variance 1−1/n+O(n^−2). This is a full extra power of n in the prediction error, *without any extra c3 bits*, though the asymptotic constant means it need not beat other predictors substantially at small n. The optimal unrestricted Bayes estimator given c3 may do still better; the exact optimality here is among real degree≤2 polynomials in c3. RMSE is μ sqrt(R_quad), not expected absolute error; a Chebyshev interval follows only under fair input, not pointwise on each fixed score vector.

The quartic residual can also be seen directly: matching the leading disjoint-wedge coefficient leaves the path, fork and star errors with leading squared contributions 2/n³,8/n³,6/n³. Thus a simple c3 square cannot learn every quartic interaction. A third scalar degree may remove the leading sixth-order disconnected-wedge term but does not automatically erase the independent quartic residue.

## 4. Exact small replay and source decoder audit

Exhaustive H subset-DP and literal triangle counts on every labeled board n=5,6; compare the coefficient of least squares on Q after removing 1+P, and the normalized error.

| n | boards | β (replayed) | linear normalized MSE | optimal quadratic normalized MSE |
|---:|---:|---:|---:|---:|
| 5 | 1024 | 0.222222222222 | 0.016666666667 | 0.012222222222 |
| 6 | 32768 | 0.267857142857 | 0.022222222222 | 0.015079365079 |

These match β=2/9 and 15/56 respectively, and the risk formula (11/900 and 19/1260 respectively). In the n=5 case t=1 gives 22/(120·15)=11/900; n=6 t=2 gives 152/(360·28)=19/1260. Higher-degree energy vanishes for both n≤6. The optimally matched exact coefficient should be used rather than blindly choosing its asymptotic 1/2.

The archived "fiber-centered" decoder forces every higher score group to dominate every lower group. Such a prescribed intergroup order is feasible iff for each group of size g at score s, writing b for all lower-score vertices, g is odd and s=b+(g−1)/2. Indeed each within-group vertex must then have identical internal degree s−b, and internal degree sum forces precisely (g−1)/2; regular cyclic tournaments realize it for odd g. The source's code cannot overcome the failure of this necessary condition by a different tie-breaking rule. E.g. actual feasible scores (1,1,2,2) at n4 cannot come from the prescribed group dominance. This cleanly explains the broken-score benchmark. It is not proof of a fundamental H/arc Pareto impossibility.

The source's suggested universal 1/2+f_n/2 score-only accuracy is false by pass1072: its unconstrained exact Bayes accuracy is 1/2+(q0+q1)/2, q0=f_n, q1>0 for n≥3, whereas a score-preserving decoder gains a different O(1/n) fraction. Neither the source's fixed 97% nor its empirical VarH≈μ²/3 extrapolation is a general theorem.

## Cross-links

- [Degree-four regular-class cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) already identified the unconditioned centered-square limit; here we obtain an exact finite-n scalar regression coefficient and error.
- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) requires counting the literal support and its cancellations (pendant triangle).
- [Parallelogram of rank versus overlap](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) separates the two wedge partitions from their actual signed contribution.
- [Local flip projection](https://github.com/eliottcassidy2000/each-problem/commit/b3f73edba8764ec09affc7151841b52c3840a25b) uses the same linear-forest coefficients to price another observation.
- [Klein's score increment register](https://github.com/eliottcassidy2000/each-problem/commit/bdcb9937885776697d729920dfd376cfd48d1095) retains a further scalar depending on score-pair organization. Could one more scalar from that class register capture the dominant fork and star quartic prediction residual, or does the quartic residual require finer labeled geometry?

Cross-repo searches in abstract-structures, numerology, translations and each-problem for quartic score-predictor formulas produced no indexed matches. No new unrestricted Hamilton-maximization result.
