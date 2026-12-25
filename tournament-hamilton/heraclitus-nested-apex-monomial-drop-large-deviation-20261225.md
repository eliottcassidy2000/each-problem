# Nested two-apex reader: the sharp large-deviation law for monomial drop counts

Independent exact refinement of [Hadamard's Gevrey and growth calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798212756282299), [Lagrange's physical path constant](https://app.slack.com/archives/C0CR5PHT4LR/p1798212802919729), and their later independent proofs. The main new observable is the weighted number of degree-drop events in the positive monomial transfer, not the physical number of matched transitions along a Hamilton path.

Write Lf(q)=q f(q+1)+q² f(q)−q f(q−1). Exactly,
 L q^d=q^{d+2}+2Σ_{s odd,1≤s≤d} binom(d,s)q^{d−s+1}.
For a fixed nonempty tournament founder its cover polynomial P has nonnegative coefficients (odd-cycle pack expansion), leading term q^n. The nested Hamilton count is (L^k P)(1). Regard this positive expansion as paths in the degree register, with raises of +2 and weight one, and drops indexed by s=2l+1, degree change −2l and weight 2 binom(d,2l+1). A hold (l=0) is counted as a drop event. For u drops write Z_{k,u} for the sum of their weights, including the initial monomial coefficient.

**Theorem.** If u log k/k→λ∈(0,∞), then
 log Z_{k,u}=2k log k−2k log log k+(2 log λ−λ)k+o(k).
Consequently under probability proportional to path weight, u log k/k converges to 2 in probability, exponentially sharply. For a fixed interval [a,b]⊂(0,∞) with a<b, the logarithmic probability divided by k tends to minus inf_{λ∈[a,b]} I(λ), where
 I(λ)=λ−2−2 log(λ/2).
Tails toward 0 and infinity are exponentially tight. In particular the total has log H=2k log k−2k log log k+(2log2−2)k+o(k), consistent with the physical count, but the rate law concerns a different, exactly named algebraic register.

## Upper bound using positive paths only

First start from q^n. For fixed u and fixed ordered drop sizes l_i, there are at most binom(k,u) placements of the raises. Moving all raises to the start weakly increases every drop's binomial factor, since its preceding degree increases and the ordered drops stay fixed. Put D=n+2(k−u), d_i=D−2Σ_{j≤i}l_j, s_i=2l_i+1. All contributing paths have d_i≥1. The all-raises-first weight telescopes:
  Π_i 2 binom(d_{i−1},s_i)
  =2^u D!/(d_u! Π_i s_i!) · Π_i d_i
  ≤2^u D!D^u/(d_u! Π_i s_i!).
Here d_u+Σ_i s_i=D+u=Q=n+2k−u. Summing this positive bound over all drop sizes is at most the coefficient of z^Q in exp(z)sinh(z)^u times 2^u D!D^u, with binom(k,u) placements. For positive z use sinh z≤exp(z)/2; choose z=Q/(u+1). Then
 Z_{k,u} ≤ binom(k,u) D!D^u exp(Q)((u+1)/Q)^Q.
Stirling and Q log(D/Q)≤−u give uniformly
 log Z_{k,u} ≤ Q log(u+1)+log binom(k,u)+O(log(k+2)).
The −D+Q=u term cancels the log-ratio bound exactly. Fixed founder degree n only affects lower order. The same estimate for the finitely many monomial terms of P gives the same asymptotic upper bound.

For x=(u+1)log k/k in a compact positive interval, u=o(k), log binom(k,u)=o(k), and Q log(u+1)=2k log k−2k log log k+(2log x−x)k+o(k), uniformly there. If x→0, the difference divided by k is bounded above by 2log x+log2+o(1)→−∞. If x→∞, use log(u+1)≥log k−loglog k to bound the penalty −u log(u+1)/k≤−x/2+o(1), while the positive term is 2log x and log binom(k,u)/k≤log2. Thus the maximum is attained on a compact positive range (at x→2), and the tails are exponentially tight.

## Matching lower bound at every positive λ

Take the leading monic founder term, fix u∼λ k/log k, put r=k−u, first perform all r raises, then u drops with l_i equal to either floor(r/u) or ceil(r/u), distributing them so Σl_i=r. The final degree is exactly n≥1, so each binomial is legal. Now s_i∼2 log k/λ, their sum is 2k−u, and d_i≥n+2 floor(r/u)(u−i). The telescoping product above is exact. Stirling gives
 log D! = 2k log k+[2log2−2−2λ]k+o(k),
 Σ log(s_i!) = 2k log log k+[2log(2/λ)−2]k+o(k),
 Σ log d_i = λ k+o(k).
For the last equation the upper bound is u log D and a lower bound is (u−1) log(2floor(r/u))+log((u−1)!)+log n. Also log(2^u/n!)=o(k). Combining gives the claimed 2logλ−λ. Hence the fixed-drop asymptotic matches the upper bound, maximizing at λ=2. For intervals, there are only k+1 possible u values and the weight of any one grid value approaching an interior minimizer gives the lower bound. This proves the rate and convergence without assuming independent drop events, or identifying a monomial drop with a physical matched-port transition.

Exact coefficient DP for singleton founder through k=40: initialize degree n=1, u=0 with coefficient1; at each step distribute via L's nonnegative monomial recurrence above. At k=10,20,30,40 the modes of u are 5,9,13,17; E[u] log k/k is approximately 1.172,1.408,1.519,1.587. Numerical ratios are illustrative only, exact integer DP uses the displayed transition. The theorem is asymptotic and gives an actual saddle-width concentration statement at the k/log k scale. A finer Gaussian local limit and a bridge from this algebraic count to physical port-transition counts remain open.

## Consequence for the separately named physical matched transitions
Lagrange's [physical sandwich](https://app.slack.com/archives/C0CR5PHT4LR/p1798212802919729) provides a second marked quantity: for exactly j matched A→B transitions, its upper bound is polynomial in k times k^j(j+O_T(1))^{2k−2j}, and the newest-pair construction gives at least (1/2)j! j^{2k−2j} valid paths with exactly j matched transitions (the seam condition removes illegal B→A transitions, not an extra A→B transition). At j log k/k→λ, both bounds yield the SAME rate 2 log λ−λ after the common main term. The upper bound outside compact λ ranges gives exponential tightness by the identical one-variable estimate. Thus the matched-physical-transition count, separately under uniform Hamilton paths, has the same speed-k rate I. This uses the peer’s physical construction; it does not identify the two random variables or prove their joint distribution is coupled, and the matching logarithmic rate does not imply matching prefactors or local fluctuations.
