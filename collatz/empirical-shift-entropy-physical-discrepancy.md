# Empirical shift entropy is a physical discrepancy observer

The [all-window AM–GM pressure](https://github.com/eliottcassidy2000/each-problem/commit/d20f3dcccb536239f8cba981a7890e972511764c) can be stated for the entire empirical parity shift law, without choosing a finite list of marks. There is also a short exact finite entropy inequality.

Let a=log_2 3, theta=1/a. For a nonrepeating ordinary positive integer shortcut orbit, write W_N for the span of H_j−theta j, j<=N. Exact affine telescoping bounds the states up to N by 3^W_N(x_0+N+1). Choose l=ceil(log_2(x_0+N+1)+aW_N)+1. The parity-prefix bijection then implies that the N−l+1 factors of length l beginning at times 0..N−l are pairwise distinct, since their initial states are distinct and smaller than 2^l. This is an integer-height statement, not a property of arbitrary symbolic tapes.

## Exact finite named entropy inequality

Select a uniformly random one of the N−l+1 distinct factors. Its joint Shannon entropy is exactly log_2(N−l+1). For 1<=m<=l, apply the chain rule, discard all but the preceding m−1 bits in each conditional after the initial m−1 positions, and then use concavity of conditional entropy across positions. This gives

    log_2(N−l+1) <= m−1 + (l−m+1) h_m(mu_bar),

where mu_bar is the m-block distribution obtained by averaging all the m-block occurrences inside all selected factors, and h_m is the conditional entropy of the last bit given the first m−1.

The averaged law is a weighted version of the ordinary empirical m-block distribution on the original N-bit tape. Interior block-starts have the same multiplicity l−m+1; only O(l) boundary block-starts have smaller multiplicity. Thus their TV difference is O(l/N) whenever l=o(N), even for m<=l. Standard finite-alphabet entropy continuity then bounds the error in h_m by O(m l/N + H_2(O(l/N))). In particular m may grow with N, with m=o(l) giving vanishing relative startup price; for l=O(log N) the continuity error is negligible.

## Entire empirical shift law

Take any subsequence N_j→infinity along which W_N/log_2N is bounded and the empirical one-sided shift measures converge weakly to a law mu. Shift invariance is automatic for the limit of empirical time averages, since a shift changes the averaging interval only at its two ends. The odd marginal is theta because |H_N−theta N|<=W_N.

For each fixed m, divide the displayed finite inequality by log_2 N and pass to that subsequence. Since l/log_2 N=1+a W_N/log_2 N+o(1), conditional entropy continuity gives

    liminf_j W_(N_j)/log_2 N_j >= (1/h_m(mu)−1)/a.

Let m→infinity: stationarity makes h_m(mu) decrease to the entropy rate h(mu). We conclude

    liminf_j W_(N_j)/log_2 N_j >= (1/h(mu)−1)/a.

In particular a zero-entropy empirical limit cannot accompany bounded logarithmic discrepancy. No ergodic assumption is used. The same proof via AM–GM weights length-l factors with the product of their order-(m−1) stochastic conditional probabilities: the complete weighted bank sums to 2^(m−1), while the logarithmic weight of the distinct physical factors averages to minus their empirical conditional entropy. Smoothing zero probabilities and then removing the smoothing gives the same fixed-m limit.

All earlier pressure bounds are recovered by bounding h(mu) over empirical laws satisfying the observed cylinder-frequency constraints. This organizes the whole named word bank without claiming that an actual orbit is typical for any stationary measure.

## Long-one atom and transitions

Suppose a horn-specific cover theorem implies that along the subsequence mu assigns at least f=2/5 mass to the all-ones tape. (This is a separate conditional cover input; the present theorem does not prove it.) Let the mass be g>=f. By entropy affinity under invariant-measure decomposition, h(mu)=(1−g)h(nu), where nu=(mu−g delta_all_ones)/(1−g) is invariant and has odd marginal p_gap=(theta−g)/(1−g). It follows that

    h(mu) <= (1−g) H_2((theta−g)/(1−g))
           <= (1−f) H_2((theta−f)/(1−f)) = .57685067796...,

yielding discrepancy coefficient .4628190755... on the relevant subsequence.

If the actual empirical transition density is additionally tau (the all-ones atom contributes no switches), the conditional probability of switching under nu is tau/[2(theta−g)] out of a one, and tau/[2(1−theta)] out of a zero, using stationarity and scaling back by the mixture weight. Thus

    h(mu) <= (theta−g) H_2(tau/[2(theta−g)])
             +(1−theta) H_2(tau/[2(1−theta)])
           <= (theta−f) H_2(tau/[2(theta−f)])
             +(1−theta) H_2(tau/[2(1−theta)]).

The latter monotonicity is the elementary perspective monotonicity of s H_2(r/s) at fixed r. Necessarily tau<=2(theta−f)=.4618595071... under this cover and bounded discrepancy. The largest entropy permitted by this upper bound occurs at tau=2(theta−f)(1−theta)/(1−f)=.2840976702..., exactly the unrestricted free-bit plateau. If measured tau differs, the bound strictly improves. At tau=2(theta−f), the first entropy term vanishes and the second is .35206038795..., giving coefficient 1.1611768712... . This equality of transition frequency expresses the isolated-ones condition in the residual measure, not a claim that actual gaps satisfy it.

Empirical entropy is a separate named observable from symbolic admissibility. In particular existence of an infinite formal tape with zero entropy or with a prescribed invariant mixture does not imply a positive integer realizing it, and the entropy lower bound does not by itself rule out positive entropy empirical laws. No Collatz convergence claim.
