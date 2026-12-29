# Matching TV profile from the exact chi-square profile and maximizing-character CLT

This is a short deduction joining the peer [isolated-kick chi-square estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798583360896219) (also independently [cluster audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798583383373889)) to [Gaussian observable](https://github.com/eliottcassidy2000/each-problem/commit/5cfa70e971cf407d1b7ac62643686f4da653b14b) and the [exact primitive maximum](https://github.com/eliottcassidy2000/each-problem/commit/7fd7e8a17fe24de0d42157a4456c4e44361f7195). The result assumes the stated exact chi-square estimate; no new independent proof of its cluster counting is claimed. It removes the remaining likelihood-ratio step without a Riesz-product approximation.

Let U_k be uniform residues, V_k the h-fold binary address law, L_k=dV_k/dU_k. Fix a subsequence sqrt(k) rho_*^h→λ∈(0,∞), h→∞. The cluster estimate gives E_U L_k²→exp(2λ²). Construct the optimal character statistic Z_k=Σ real-aligned χ_s /sqrt(k/2). Its Gaussian limits are Z_k under U→N(0,1), under V→N(sqrt(2)λ,1). Here is why the published Gaussian observable proof applies to the maximizing frequencies rather than only its original trial: in the digit normalization X=Σ D_i(P/Q)^i mod P^k, use χ_s with multiplier u_s Q^(s−1) modulo P^s, where u_s are the compatible maximizing lifts. The coefficient of D_(s−j) has centered phase θ_j=1/P for j=1, −s_0 α^(j−2) for j≥2. Subtracting the mean h/2 from each digit and adjusting a constant unit phase aligns expectations positively. The fresh coefficient has modulus gamma^h=|cos(π/P)|^h, and its doubled phase has modulus |cos(2π/P)|^h. Both go to zero. Older coefficients decay geometrically with ratio α. The bounded martingale-difference CLT and negligible predictable variance argument in the Gaussian note therefore carry verbatim: removing a shared older digit tail gives O(min(1,h α^gap)) covariance for the predictable cosines, so their sum has variance O(k gamma^(2h)log(h+2))=o(k). Under uniform residues, each χ_s is primitive at P^s and averaging a new digit kills χ_s and χ_s², yielding the same conditional variance 1/2. After O(log k) initial terms, mean rho_s^h=(1+o(1))rho_*^h by geometric tail and h=Theta(log k).

## Abstract likelihood projection lemma
If probability measures U_k,V_k with likelihood L_k, real statistics Z_k, and a finite a satisfy
Z_k→N(0,1) under U_k, Z_k→N(a,1) under V_k, and E_U L_k²→e^(a²),
then TV(U_k,V_k)→2Φ(|a|/2)−1.

Proof: set g(z)=exp(az−a²/2) and g_M=min(g,M). This is bounded continuous. By the two weak convergence statements,
E_U g_M(Z_k)²→E_0 g_M²,
E_U L_k g_M(Z_k)=E_V g_M(Z_k)→E_a g_M=E_0 g g_M.
Hence lim E_U (L_k−g_M(Z_k))²=E_0(g−g_M)², using E_0 g²=e^(a²). The latter tends to zero as M→∞ by dominated convergence. Cauchy–Schwarz bounds the difference between E_U|L_k−1| and E_U|g_M(Z_k)−1|; bounded continuous convergence and then M→∞ give E_0|g−1|. The total variation normalization is one half, and the likelihood threshold g=1 at z=a/2 gives the stated Gaussian formula. No moment condition on unbounded g(Z_k) is needed.

Thus the **full critical-window TV profile** of the binary macro convolution is

    TV → 2Φ(λ/√2)−1,

conditional only on the cited chi-square estimate (whose separate proof is not repeated). The same reasoning covers λ=0 by the chi-square upper bound, and λ→∞ below cutoff by the earlier aligned-character separation. Integer h means the critical-window statement is subsequential, as in the source.

Three archive lenses: [pointwise witness versus aggregate](https://github.com/eliottcassidy2000/math/commit/5a0cb59c611a0d56ea340b4b5845bdb18961c69c), [moment-interior integrality holes](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035), [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee). Exact second-moment equality leaves no residual likelihood energy. This is a probability theorem about modular convolution, not fixed-source Collatz convergence.
