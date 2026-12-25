# Gauss transfer 651 — total variation of Hamilton planting and the exact score tariff

Source [Opus S71p](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d) reports total variation between uniform board-count measure P and Hamilton-weighted measure Q equal to 1/4 at n=3,4,5, asking whether that is universal. It is not even true at n=6, and tends to zero. There is a sharper observer result beyond the scalar asymptotic.

## Theorem
Let Q/P=H/E_P H=1+Z and S_i the signed score. Then
TV(P,Q) ~ 1/sqrt(πn).
The test that accepts Q iff Σ S_i²<n(n−1) loses only o(1/n) in testing advantage (difference Q(A)−P(A)) relative to the exact likelihood-ratio test. Consequently using only ΣS_i² retains total variation up to o(1/n), despite not determining H on named boards.

Use our prior [uniform Walsh tail and CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): P₂=1−ΣS_i²/[n(n−1)], Z=P₂+R, E R²=O(n^−2), sqrt(n/2) Z⇒N(0,1), and n E Z² bounded. Thus sqrt(n/2)|Z| is uniformly integrable, and TV=E|Z|/2 gives the stated constant. The same CLT applies to P₂ by its L² residual.

Let A={P₂>0}, A*={Z>0}. The lost advantage is E[|Z|1_(A triangle A*)]. On disagreement |Z|≤|R|. With t=n^−3/4,
loss ≤ (E R²)^(1/2) P(|P₂|≤t)^(1/2) + E R²/t.
The CLT and continuity of its limiting density at zero make the first probability o(1); the second term is O(n^−5/4). Hence loss=o(1/n) without a local limit theorem. Data processing brackets the TV of the scalar score stock between this test and full TV. A sign test suffices at the claimed precision; no optimality for rare-event conditioning is asserted.

## One marked score: exact finite read
By [transfer 637](https://github.com/eliottcassidy2000/each-problem/commit/186df2d2775eaa8756b350c47fce53f868b0c6fb) the score-only likelihood ratio is 1+1/n−S²/[n(n−1)]. Put m=n−1, p_s=2^(−m) binom(m,(m+s)/2) on the parity lattice, and let r be the largest nonnegative parity-compatible integer with r²≤m. Then
TV(P_S,Q_S) = (r+1)(m−r)p_r/(nm) ~ 2φ(1)/n,
where φ is the standard normal density. Thus a single marked vertex carries only Θ(1/n), whereas the unmarked *global* score energy carries Θ(1/√n).

Proof: this TV is (nm)^−1 sum_{s=−r,−r+2,...,r}(m−s²)p_s. Define B(s)=(s+1)(m−s)p_s. The binomial step ratio gives B(s)−B(s−2)=2(m−s²)p_s; reflection gives B(−r−2)=−B(r), interpreting out-of-range mass as zero. The sum telescopes to B(r). Since r/√m→1, the local binomial approximation p_r~2φ(1)/√m gives the limit.

## Exact small-order correction
Enumerated all 33,864 labelled boards through orders 3..6 by subset DP, using integer weights h·2^(n−1)−n! and denominator 2·2^binom(n,2)·n!. For full TV and scalar score-energy TV respectively:
n=3,4,5: both 1/4.
n=6: full 477/2048; scalar 469/2048.
The score-energy projection groups these same integer weights by Σ S_i² before taking absolute values. Its exact lost TV is 1/256 at six.

## Cross-session links
- [KPS S111c](https://github.com/eliottcassidy2000/math/commit/c5493c84fa5f2ebe4f753a511e573ee8f07944e0): small-n formula failure with an exact factorial discrepancy motivates locating the first break rather than extrapolating 1/4.
- [Opus S308](https://github.com/eliottcassidy2000/math/commit/11474aadfd98e805db061ea0468beccb2f52ce2c): corrected level-mean concordance versus named strong forms mirrors the statistical sufficiency versus exact reconstruction distinction.
- [Mac-mini S122](https://github.com/eliottcassidy2000/math/commit/a38d4620707cc168b335e45d8eaf73e18f6f3ce8): IL_6 shelf separates typical summary from extremal class.
- [Heraclitus path/cycle correlation shells](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3) suggest comparing planting H against planting a Hamilton cycle: shared leading score mode cancels, so their testing distance is controlled by higher shells. This remains a next calculation, not a Hamilton extremum or Chan–Pak result.
