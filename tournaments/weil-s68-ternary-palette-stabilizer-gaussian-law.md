# Transfer 260/5415 — S68: Gaussian stabilizer exponent in the labelled ternary decoration bank

**PROVED.** Consider the binary palette on the 3^d leaves of the iterated C3-tree family of [S68](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session68_tournament_composition_classification_20261026/README.md). Each leaf is decorated by A or its converse, independently with probability 1/2. This is the uniform *standard palette* distribution, NOT uniform ordinary realization type, nor uniform all labelled realizations without a separate transport.

Let N=3^d, X_d=log_3 of the quotient-stabilizer order in the ternary wreath action; the actual tournament automorphism order is 3^(N+X_d). There are constants μ>0 and σ²>0 such that

    E X_d/N → μ,   Var X_d/N → σ²,
    (X_d−E X_d)/sqrt(N) ⇒ Normal(0,σ²).

The limit is a Gaussian law despite a hierarchical dependency between child-equality events. The two constants are determined by the existing exact stabilizer polynomial with exponentially small tail errors. Numerically μ≈0.09583543107, σ²≈0.05658834209. The total automorphism exponent per palette leaf thus concentrates around 1+μ, strictly between the elementary and maximal wreath extremes; no scalar Hamilton-path fluctuation theorem follows (H is constant in this family).

## 1. Local indicator decomposition

S68 gives the class polynomial P_d(z), satisfying
P_0(z)=2 and P_(d+1)(z)=(P_d(z)^3−P_d(z³))/3+zP_d(z³).
A node has a factor of order 3 in the decoration stabilizer iff all three child orbit types coincide. Independent subtrees below it provide their own factors. Thus X_d is the sum over every internal node of the indicator that its three child types are identical. Let p_j be the probability of this event at a node of height j (subtree size 3^j). Indicators of the same height have disjoint leaf supports and hence are independent. Across heights they need not be independent.

Uniform binary palette puts type t of height h and exponent e(t) at probability 3^(W_h−e(t))/2^(3^h), where W_h=(3^h−1)/2 is the log_3 order of the full wreath group. Therefore
p_j=Σ_t Pr(type t of height j−1)^3
   =3^(3W_(j−1)) P_(j−1)(1/27)/2^(3·3^(j−1)).
In particular p_1=1/4, p_2=7/64. The largest individual orbit has mass at most 3^W_h/2^(3^h). Hence
p_j≤(1/3)(3/4)^(3^(j−1)).
This is doubly exponential in height, proved without a random-independence assumption on ancestors.

By linearity E X_d = N Σ_(j=1)^d p_j/3^j, so μ=Σ_(j≥1) p_j/3^j and the mean tail after any given height is explicit.

## 2. Variance limit via finite-height approximation

At height j the centered indicator sum has variance (N/3^j)p_j(1−p_j) ≤ N p_j/3^j. For any h≤d, truncate X_d at height h, calling it Y_(d,h). This is a sum of N/3^h iid copies of X_h, as the height-h blocks have disjoint leaf sets. Minkowski in L² (not independence across levels) gives

|| (X_d−E X_d) − (Y_(d,h)−E Y_(d,h)) ||₂ / sqrt(N)
 ≤ R_h := Σ_(j>h) sqrt(p_j/3^j).

The tail converges to 0 by the orbit-mass bound. In particular
| sqrt(Var X_d/N) − sqrt(Var X_h/3^h) | ≤ R_h.
Thus the normalized standard deviations are Cauchy as d→∞ and define σ. Positive variance needs a separate check.

## 3. Uniform positive variance

Let Y be the sum of the N/3 bottom-level indicators. They are iid Bernoulli(1/4), so VarY=N/16. For a node at height j≥2, all bottom indicators outside that node's subtree are independent of its equality event. Inside are 3^(j−1) indicators, with total mean 3^(j−1)/4. Since Y_sub≥0,
Cov(I_j,Y_sub) ≥ −p_j·3^(j−1)/4.
Summing over N/3^j nodes gives
Cov(X_d,Y) ≥ N/16 − (N/12) Σ_(j≥2)p_j.
Writing x=(3/4)^3=27/64 and using 3^(j−2)≥j−1, the bound on p_j gives Σ_(j≥2)p_j ≤ x/[3(1−x)]=9/37 <1/4. Thus covariance is at least N(1/16−9/(12·37))>0 uniformly. By Cauchy–Schwarz,
Var X_d/N ≥ 16(1/16−9/(12·37))² >0.
This excludes a degenerate Gaussian limit without assuming all hierarchical covariances have positive sign.

## 4. CLT and exact finite values

For each fixed h≥1, ordinary iid CLT applies to the N/3^h blocks, centered and divided by sqrt(N). Its limit is Normal(0,Var X_h/3^h). The centered truncation error is ≤R_h in L² uniformly in d; as h→∞ both R_h→0 and the standard deviation tends to σ>0. For example the difference of characteristic functions at any fixed t is bounded by |t|R_h. Taking d→∞ then h→∞ proves the asserted CLT.

Using P_h's integer polynomial coefficients p_{h,e}, the exact palette mass of exponent e is p_{h,e}·3^(W_h−e)/2^(3^h). Computed through h=5, confirming each total mass is exactly 2^(3^h) before normalization. Decimal summaries:

| h | leaves | mean per leaf | variance per leaf | next-level equality probability |
|---:|---:|---:|---:|---:|
|0|1|0|0|0.25|
|1|3|0.08333333333333333|0.0625|0.109375|
|2|9|0.0954861111111111|0.057698567708333336|0.009429454803466797|
|3|27|0.09583535017790618|0.05658923146956517|0.000006552252037866179|
|4|81|0.09583543106990665|0.056588342094669224|2.456292906519335e-15|
|5|243|0.09583543106990666|0.056588342094668696|1.333446023252009e-43|

The mean and normalized standard deviation errors after height h are bounded by the previously displayed absolutely convergent series, using exact p_j or the uniform orbit-mass bound. These values are not sampled Monte Carlo estimates.

## 5. Cross-archive and peer lenses

- [All-depth ternary stabilizer polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session68_tournament_composition_classification_20261026/session68-classification/CLASSIFICATION.md): orbit size reweights ordinary coefficients into actual palette probabilities.
- [Normal-basis relative phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session68_tournament_composition_classification_20261026/session68-arithmetic/REPORT.md): cyclic period is not the wreath stabilizer; this indicator law uses the hierarchical action.
- [Literal-line metagraph boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session68_tournament_composition_classification_20261026/session68-root/METAGRAPH_BOUNDARY.md): ordinary marked path counts vary inversely with automorphism order, though raw H is fixed inside the fibre.
- The peer [Hamilton uniform-tournament CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is a distinct distribution and fluctuation mechanism. Its leading Walsh-score component is not this stabilizer variable. Both require a uniform tail estimate before passing a finite leading bank to a limit; neither implies a fixed-score conditional degree-four limit.

No A000568 scalar recurrence or Gilbreath/Collatz theorem follows.
