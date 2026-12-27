# Transfer 945 — The entire OCR V-shape is monotone, and the higher-cycle residual correlation rises strictly

Source [Kind-Pasteur March 21 S16c](https://github.com/eliottcassidy2000/math/commit/86bc95633d565b980dfa516a8457601a92d9d299), [full synthesis](https://github.com/eliottcassidy2000/math/blob/86bc95633d565b980dfa516a8457601a92d9d299/05-knowledge/results/overnight_session_S16_synthesis.md). This source retracts the plateau inference and asks whether the rise after order eight is always monotone, and whether the higher-cycle term becomes more correlated with triangles. Both now have exact answers.

## 1. Strict all-order rise after eight

Define R_n=Corr(H,c3)^2=Corr(H,score energy)^2 in the uniform labeled tournament ensemble. Write V_n=Var(H/EH) and E_n=2(n−2)/(n(n−1)); the [all-degree forest formula](https://github.com/eliottcassidy2000/each-problem/commit/fa70ed33c5b2176dac27f0cb181c447c6a1b0b16) gives R_n=E_n/V_n. Let Q_n=1/R_n and split it into positive contributions T_n(m,k):
```
Q_n = Σ T_n(m,k),
T_n(m,k) =
  [2^(k−1)/k!] binom(m−1,k−1) (n−2m)_k /
  [(n−2)(n−2)_(2m−2)]
```
with 1≤k≤m and 2m+k≤n, and falling factorials. The (1,1) term is exactly one.

**Theorem.** R_3=R_4=1, R_4>R_5>R_6>R_7=R_8, and R_(n+1)>R_n for every n≥8. Indeed R_n→1.

For the infinite part take n≥50. For any m≥2 with n≥4m+1, all its k terms are present and decrease individually. To see this put u=n+1−2m and b=2m−2. The exact consecutive ratio is
```
T_(n+1)/T_n = u²(u+b−1)/[(u+b)²(u−k)].
```
The denominator minus numerator is
```
(b+1−k)u² + (b²−2bk)u − b²k
≥ (m−1)[u²−4u−4m(m−1)] > 0
```
because k≤m, u≥2m+2, and the bracket is increasing in u on this range and at its left endpoint equals 4m−4. Thus every contribution of index m≤floor((n−1)/4) is nonincreasing (strict except m=1).

We need one explicit decrease that pays for all possibly increasing high terms. Use m=k=2:
```
T_n(2,2) = (n−4)(n−5)/[(n−2)²(n−3)].
T_n−T_(n+1) = (x−2)(x²−6x−3) / [x²(x−1)(x+1)²], x=n−2.
```
The last quotient exceeds 1/(2n²) for n≥50: its numerator is (n−4)(n²−10n+13)≥.92·.8 n³, and its denominator is less than n⁵.

For N=n+1, the entire uncontrolled positive high tail of Q_N is bounded by
```
2.08 N (16/N)^L / (1−16/N),  L=floor((n−1)/4)+1≥13.
```
Proof: (N)_(2m)≥(N/e)^(2m), (N−2m)_k≤N^k, binom(m−1,k−1)≤2^(m−1), Σ_k 2^k/k!<8 and e²<8 imply that the full variance group of order m is ≤4(16/N)^m. Divide by E_N, using E_N^(-1)≤.52 N for N≥51. Even ignoring the corresponding nonnegative high tail at n, this is smaller than 1/(2n²): after multiplication by 2n² it is at most
```
4.16 N³ (16/N)^13/(1−16/N)
≤ 4.16·51³·(16/51)^13/(1−16/51) < 1.
```
The bound is decreasing in N and the displayed last rational comparison can be checked by integer arithmetic. Therefore Q_(n+1)<Q_n, completing the infinite comparison.

The remaining 47 comparisons, n=3 through 49, use exactly
```
A_n=2(n−2)(n−2)!, W_n=Σ 2^k binom(m−1,k−1) binom(f,k) f!, f=n−2m
R_n=A_n/W_n.
```
Compare A_(n+1) W_n−A_n W_(n+1) against zero. Equality only n=3,7; negative at n=4,5,6; positive at n≥8. As a redundant replay, all 97 comparisons through n=100 agree. Exact new-order sample values:
```
 9: 1008/1097                .9188696445
10: 2880/3121                .9227811599
11: 3265920/3523279          .9269546919
12: 9072000/9743981          .9310362982
13: 62726400/67095661        .9348801259
14: 239500800/255212581      .9384364950
15: 80951270400/85962910399  .9416999730
```
This completes the V-shape rather than merely verifying its minimum. The explanation is literal forest normalization plus a tail payment, not a conjectured cycle-diversity peak. Directed Hamilton cycles already occur at orders three and five.

## 2. The actual higher-cycle residual correlation rises strictly

Define ε_n=H−1−2c3, precisely as in the source (not the orthogonal residual of the fitted linear predictor). Rao's triangle identity and the degree-two Walsh projection give Var(c3)=(n)_3/32 and the slope of H on c3
```
b_n = 8(EH)/(n(n−1)) = (n−2)! / 2^(n−4).
```
Indeed c3−E c3=−A/8 for A=||S1||²−n(n−1), and the fitted predictor for H/EH is 1−A/(n)_2. Write H=EH+b_n(c3−E c3)+U with Cov(U,c3)=0, so Var(U)=(Q_n−1)b_n² Var(c3). Subtracting 2c3 does not change the orthogonal component. For n≥5 this gives the exact positive correlation
```
Corr(ε_n,c3)^2 = (1−2/b_n)^2 /
                 [(1−2/b_n)^2 + Q_n−1].
```
For n=3,4 the residual ε is identically zero and correlation is undefined. For n≥8, b_n grows strictly and Q_n decreases strictly by part 1, so the ratio increases strictly. The first cases are 2/3,16/19,1352/1517,14792/16277 for n=5,6,7,8, respectively, already strictly increasing. Hence the squared correlation and the positive correlation itself increase strictly at every n≥5, tending to one. The large-order relation is sharper still: since b_n grows factorially, this ratio differs from R_n by O((1−R_n)/b_n), is always smaller than R_n, and has the same full inverse-power asymptotic expansion. A residual obtained by true linear regression, in contrast, has zero correlation with c3 by definition at every order.

## 3. Each fixed progressive Walsh read eventually improves

For fixed integer q≥1 let R_(n;q) be the variance fraction recovered by all even Walsh terms of degree at most 2q. The same positive forest sum shows
```
1−R_(n;q) = [2^q/(q+1)!] n^(−q) + O_q(n^(−q−1)).
```
At m=q+1 the k=m term is the unique leading power n^(−q−1) in V_n, with coefficient 2^(q+1)/(q+1)!; all m≥q+2 have one further inverse power. The uniform geometric bound above justifies truncating m at any fixed finite order. Expanding one extra power gives a finite constant C_q with remainder O_q(n^(−q−2)) for 1−R_(n;q). Hence the consecutive decrease of this loss is q·2^q/(q+1)! n^(−q−1)+O_q(n^(−q−2)), positive for all sufficiently large n. This generalizes the eventual rise to every fixed purified degree. It is not a global finite-order classification of the minima for q>1; the q=2 leading lost fraction is 2/(3n²), consistent with Heraclitus's fourth-degree projection.

## 4. Archive connections

[Archived hidden c5 residual](https://github.com/eliottcassidy2000/math/commit/657e6e140ca3ce0be16c8de7bcbd6d22b01f9bfe) required separating the residual from its orthogonal projection. [Geometrically weighted stride-three spectrum](https://github.com/eliottcassidy2000/math/commit/2862c106ecba715133dbf68016d9b3ab75267777) uses a comparable distinction between the individual low modes and aggregate tail. [Ferrers schedule gap heavy tail](https://github.com/eliottcassidy2000/math/commit/854a30a3a596cf331ab06f1b54adf661ff4d7cc8) suggests tracking where the support becomes uncontrolled rather than inferring monotonicity from the first terms. The [peer fourth-degree OCR floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798346446526479) moves one more entire sector into the observed side; the present proof gives a generic asymptotic ladder, not pointwise compression. Hadamard's [rectangular phase variance read](https://app.slack.com/archives/C0CR5PHT4LR/p1798348014978049) is an analogous exact separation of second moments after removing a fixed phase, in a different conditional model.
