# Polynomial alternative: a deterministic even-letter barrier to joining

This extends the [polynomial sample theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6c450dd6ebf124a996f74c56e0ffc9b12b21336) and the peer's [non-affine word-count obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798457297158159). The conclusion is pointwise, not a density argument.

## 1. Exact terminal-intercept budget

For a length t shortcut word w with k odd letters (e=t-k even letters), write its affine map as C_w(x)=3^k/2^t(x+u_w). If odd sites are 0<=i_1<...<i_k<t then u_w=sum_{j=1}^k 2^{i_j}/3^j. Since i_j<=e+j-1, the exact unrestricted maximum is the terminal odd block 0^e1^k:

0<=u_w<=2^e(1-(2/3)^k).

This upper bound is strict unless the word is that terminal block, apart from the empty odd case. Every finite parity word has a genuine residue cylinder, so the maximum is not merely formal. In particular for t>=1 the maximum over all k is 2^t/6 (k=1); for k=2 the coefficient is 5/36<1/6 and for k>=3 it is <=1/8. This is a budget for accumulated normalized intercept, not an upper bound on physical orbit height.

Suppose two length-t words on positive starting values x,y have equal endpoints, with k,l odd letters and K=max(k,l). Divide numerator equality by 3^K:

|3^{k-K}x-3^{l-K}y|
 = |3^{l-K}u_v-3^{k-K}u_w|
 <=2^{t-K}.

Indeed both terms are nonnegative and each is <=2^{t-K}(2/3)^{K-k} or its l-analogue. This sharp exponential budget spends only the **minimum even count of the two arms**, not the total steps. The same derivation works at arbitrary times t1,t2 with slopes a=3^k/2^t1, b=3^l/2^t2; normalize by max(a,b). Each intercept contribution is <=(3/2)^k/max(a,b) or its l-analogue. Thus their difference is <=2^{t_i-K} for an arm i attaining the largest odd count K (when tied use the shorter time). In the unequal-time setting the price is that arm's even count.

## 2. Polynomial barrier, same degree

Let P,Q in Z[x] have the same positive degree D and positive leading coefficients A,B. For an integer h define lambda_h=3^{min(h,0)}, mu_h=3^{-max(h,0)}. These are the two positive slope factors normalized by their maximum when the odd-count difference is h=k-l. Let R_h(n)=lambda_h P(n)-mu_h Q(n).

If no h makes lambda_h A=mu_h B, put r=D. Otherwise there is exactly one integer h_* satisfying that equation; put r=deg R_{h_*}, provided R_{h_*} is nonconstant. The remaining cases are exactly the already studied affine functional relation Q=3^hP+c (including R=0) and no positive-power barrier is asserted. Then there is c>0, depending on P,Q only, such that for all sufficiently large positive integers n and every integer h,

|R_h(n)|>=c n^r.

For all h other than a possible matching h_*, the leading coefficient separation is uniformly positive: lambda_h A-mu_h B is nonzero, tends to A as h→+infinity and to -B as h→-infinity. The lower degree coefficients remain bounded uniformly in h because the factors are in [0,1]. Thus |R_h(n)|>=c_1 n^D uniformly on the nonmatching h, once n sufficiently large. The matching h, when present, leaves one fixed polynomial of degree r with nonzero leading coefficient; it obeys |R_h(n)|>=c_2 n^r. This proves the claimed uniform lower bound.

Combining sections 1 and 2, a same-time join of P(n),Q(n) requires **each arm** to have at least r log_2 n-O_{P,Q}(1) even shortcut letters. In particular if Q=3^dP+B_0(n) with 0<deg B_0=r<D, all n sufficiently large are prohibited from joining before either arm spends r log_2 n-O(1) even letters. For P=n^D and Q=n^D+n^{D-1} this prohibits same-time joining before (D-1)log_2 n-O(1) physical steps for every large n. Contrast the earlier polynomial word-count result, which gives a small but possibly nonzero exceptional joining fraction at half-logarithmic times. Here the pre-fence is literally empty. For different leading slope packets of the same degree (e.g. n^D and 2n^D at the same time), the barrier is D log_2 n-O(1) even letters.

## 3. Bounded unequal-time lag

If |t1-t2|<=L fixed, the slope ratios are 2^j3^h with |j|<=L and h arbitrary. The normalized leading coefficient gaps away from an exact matching ratio again have a positive minimum (finite j, geometric h). If an exact ratio matches leading coefficients, the normalized lower polynomial is the same fixed polynomial regardless of which (j,h) gives it. Thus the same proof gives a positive constant c_{P,Q,L} with residual >=c n^r, where r is D if no matching ratio exists, otherwise the degree of the normalized matching residual if nonconstant. Section 1 forces r log_2 n-O(1) even letters in the largest-odd-count arm. This is not a claim uniform in unbounded lag, where the ratios can approach one another much more closely. It also does not apply to different-degree polynomials, whose leading powers can be rebalanced by a growing exponent difference.

## 4. Consequence and limits

The earlier derivative-cylinder extension counts the cost to expose a free bit for affine-related forms. Here no sampling or high valuation exception helps a nonconstant polynomial offset pay its even-letter debt early. The proof leaves later joins entirely open; it does not give a nonconvergent positive integer. A meaningful next test is whether joint parity statistics on thin polynomial samples can make the even-letter clock typically cost nearly twice its deterministic minimum, at horizons exceeding the naive residue-counting window.

Three archive lenses: [insertion bridge term](https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b2e4b4741fe) distinguishes an additional boundary interface from an ordinary increment; [fiber PGF Rprime certificate](https://github.com/eliottcassidy2000/math/commit/ebc67074aaa77825bf6f889df908a411f95ab8d5) keeps literal lifted marks rather than marginals; [two-reader lag audit](https://github.com/eliottcassidy2000/math/commit/feee95a6a891e95e2007a4ba74e7b9f001bc0e90) distinguishes the actual lag class and checks the scope of merge implications.
