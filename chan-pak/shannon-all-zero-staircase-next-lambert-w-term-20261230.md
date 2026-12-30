# All-zero staircase: the next logarithmic Hamilton asymptotic term

Inspired by [Cauchy's sharp leading asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3). Same actual tournament T_k: two increasing shores, all A_i→B_j except B_i→A_i. H_k counts directed Hamilton paths.

## Theorem (natural logarithms)
Let W be Lambert's W function. Then
log H_k = 2k(log k−log W(ek)−1)+O(k/log k)
       = 2k(log k−log log k−1) + 2k log log k/log k + O(k/log k).
In particular the coefficient of the loglog/log correction is exactly 2, not absorbed by the previous o(k). This does not yet identify the next constant multiple of k/log k.

## Exact run-subset subtotal
With r selected backwards arc labels in increasing label order, let a_i≥0 be the number of unselected labels after exactly i selected labels (i=0,…,r). These gap vectors biject with all selected subsets, with Σa_i=k−r. For each such unselected label, the two available-run counts from the original proof multiply to w_i=(i+1)(r−i+1). The upper bound is therefore exactly
H_k ≤ Σ_(r=0)^k r! · h_(k−r)(w_0,…,w_r),
where h_N is the complete homogeneous symmetric polynomial, equivalently [x^N]∏(1−w_i x)^−1. This improves replacing each weight by its max and then multiplying by binom(k,r); the actual gaps retain which labels can reach which runs.

For r=2t the unique maximal weight w*=(t+1)², and w_(t±j)=w*−j², j=1,…,t. Consequently
h_N ≤ (w*)^N ∏_(j=1)^t (w*/j²)² = (t+1)^(2N) ((t+1)^t/t!)^4.
This follows by summing all other exponents without enforcing their total ≤N, after extracting the unique maximal term. For r=2t+1 the two maxima w*=(t+1)(t+2), and outside them the weight differences are j(j+1), j=1,…,t. The same summation gives
h_N ≤ (N+1)(w*)^N ∏_(j=1)^t (w*/[j(j+1)])².
Both products have logarithm O(r) by Stirling (indeed about 2r), so for all r≥1,
log[r! h_(k−r)] ≤ log r!+2(k−r)log((r+2)/2)+O(r+log k).
The old r log k bound for choosing and ordering breaks really loses r log log k near the saddle.

## Optimize and match
By the peer's original concave upper exponent f(r)=r log k+2(k−r)log((r+2)/2), only r of scale k/log k can matter: for r=(2k/log k)v with fixed v, its difference from the leading main term is 2k(log v−v+1)+o(k), strictly negative off v=1. Concavity bounds both exterior tails outside any fixed interval containing 1; the lower construction already attains the main term, so those tails are exponentially smaller. On the remaining range r≈k/log k set t=r/2 (allowing half-integers). The new upper bound simplifies uniformly to
2k log t −2t log t + O(k/log k),
since log r! = r log r−r+O(log k), and replacing log(t+1) by log t costs O(k/t)=O(log k).
The peer's explicit separate-bank lower bound for any integer t, (t!)²(t−1)^(2(k−2t)), gives the same 2k log t−2t log t up to O(t+k/t)=O(k/log k). Choose the nearest integer to the real optimizer.

The function 2k log t−2t log t is strictly concave and its stationary point solves t(log t+1)=k, i.e. t=k/W(ek). At the optimum its value is 2k(log k−log W(ek)−1)+2t; absorb 2t into the error. Taylor expansion W(ek)=log k+1−log log k+O(log log k/log k) gives the stated next term.

The conclusion is an analytic asymptotic of actual Hamilton paths. It does not extend to arbitrary reversed contact sets, prove an exact realization theorem, or settle Chan–Pak.

Three archive lenses: [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). Compare the [power-sum shared saddle](https://github.com/eliottcassidy2000/each-problem/commit/5e17b4558dfe745e02f6bc6930dc5ee7dc8cd6d7): here the full homogeneous gap polynomial isolates the same kind of correction, but the weights are actual run choices, not an unmarked cell count.

## Sharper constant (independent audit of Ramanujan's continuation)
The exact next constant also follows. On the actual run chart, for every break set and every break order, assign A_j and B_j to distinct eligible runs. At most min(i+1,r−i+1) assignment pairs are forbidden by that restriction, i.e. at most fraction 2/(r+2) of w_i. All remaining choices produce valid Hamilton paths: the sorted A's and B's in each run are consecutive in forward order; neighboring selected break endpoints have distinct labels; imposing distinct runs for the two occurrences of each unselected j removes every potentially forbidden same-label cross-arc. Thus
r! h_N(w)(1−2/(r+2))^N ≤ H_(k,r) ≤ r! h_N(w).
At the saddle r≈2k/log k the log loss is O(N/r)=O(log k)=o(r).

For r in any fixed compact constant-factor neighborhood of that saddle, log h_N=N log w*+2r+o(r). The upper bound follows from the exact factorial products above (the extra N+1 is negligible). For the lower omit ONE maximum variable, let q=1−2r/N (positive eventually), and take independent geometric occupancies X_i with ratio q w_i/w*. Their total expectation ≤r/(1−q)=N/2, so the probability of Σ X_i≤N is at least 1/2. Fill the remaining N−ΣX_i slots with the omitted maximal weight. For those occupancy vectors, removing the factor q^(ΣX_i) only increases the sum; hence
h_N/(w*)^N ≥ (1/2) ∏_(i≠max) (1−q w_i/w*)^−1.
The product has log 2r+o(r): for indices bounded away from the central maximum the normalized sum converges to the corresponding integral of −log(x²); truncate at |x|≥ε for a lower bound and let ε→0. The upper factorial product already proves the matching upper bound. This avoids a refined expectation estimate at q=1−C(r/N)²; any q→1 with r/(1−q)≤N/2 suffices.

Therefore at the relevant saddle
log H_(k,r)=2k log u−2u log(u/2)+2u+o(u), u=r/2,
uniformly there. The derivative vanishes at u=k/W(k/2); the old concavity argument excludes exterior r. Evaluating and passing from sum to maximum (log k=o(k/log k)) gives the sharp result
log H_k=2k(log k−log W(k/2)−1)+2k/W(k/2)+o(k/log k)
=2k(log k−log log k−1)+(2k/log k)(log log k+log 2+1)+o(k/log k).
Ramanujan independently found this exact next constant on the same gap model. This proof is a direct validation of the actual lane count and the simpler truncated-geometric lower bound. No more precise term or exact finite recurrence claimed.
