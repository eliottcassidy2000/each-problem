# Every inverse-log order of the uncapped Gilbreath endpoint event

Use the independent geometric model and [endpoint receipt](https://github.com/eliottcassidy2000/math/blob/f9ac5320960414da4693159e5a2a99d18ce6adb3/research/weil-gilbreath-uncapped-cramer-endpoint-spike-exponent.md): P(X_i≥j)=v_i^j, j≥0, v_i=log i/(2+log i), i=1,…,n. Let b_r be the apex after r−1 absolute differences on the last r symbols of the background X₁,…,X_{n−1}. The event

    E_n = {X_n ≥ 2 + Σ_{r=1}^{n−1} b_r}

implies a nonbinary apex, since the right edge subtracts without switching. For every fixed A>0, writing L=log n,

    log P(E_n) = 2 log v_n + (n−1) log((L+1)/(L+2)) + O_A(n/L^A).

In particular the extensive terms are −n/L + 3n/(2L²) − 7n/(3L³) + … . These are the coefficients one would obtain from independent fair suffix parities, although the actual parities need not be independent or fair, and the b_r are not bits in general. The theorem does **not** price every competing interior spike or establish an actual-prime gap bound.

## A low-temperature binary Pascal estimate

Let P_m be the lower Pascal matrix modulo two on indices 0,…,m−1, for m a power of two. Write | | for Hamming weight and define

    Z_m(t)=Σ_u t^(|u|+|P_mᵀ u|),  0<t<1.

For every fixed B≥1, uniformly for m≤t^(−B),

    Z_m(t) = 1 + t² + o_B(t²).                                      (1)

Here is a proof avoiding independence of characters. Lucas' rule says the bit column indexed by i in P_mᵀ is the indicator of the submasks of i. If u_i=1 then the joint weight is at least 2+popcount(i). Indeed split on a set bit of i into low/high vectors a,b. The output splits as (Pᵀ(a+b),Pᵀb) in one lower dimension. The high pair retains the marked index and the low pair has total weight at least one since b≠0 and P is invertible. Iterate. In particular weight two occurs only for u=e₀. For each fixed K the number of words of joint weight ≤K is polynomial in 1+log m: all ≤K marked indices have at most K set bits.

For dyadic m₀ dividing m we also have

    Z_m(t) ≤ Z_{m₀}(t)^(m/m₀).

In fact Z_m is the expectation of ∏_j(1+t(−1)^((P_m X)_j)) for independent bits X with E(−1)^X=t. Partition the inputs into aligned blocks of size m₀. Every diagonal block is P_{m₀}. Given the past, its output is shifted by a fixed binary vector, which only changes signs in the character expansion. Thus each conditional expectation is at most Z_{m₀}, and the factors are nonnegative.

Induct in half-unit steps of B. For B=1, Cauchy–Schwarz and invertibility give Z_m(t)≤(1+t²)^m=O(1); to bound the weight tail evaluate instead at t'=t^(3/4), still O(1), so weight ≥K costs O(t^(K/4)). Take K>8 and use the low-weight count on the rest. From B to B+1/2 choose t'=t^(1−1/(4(B+1))) and m₀ the smaller of m and the largest dyadic integer ≤(t')^(−B). There are O(t^(−3/4)) blocks. By induction Z_m(t')≤exp(O(t^(−3/4)(t')²))=O(1). Choosing K>8(B+1) gives a tail o(t²) by the same trick. Every weight from three to K−1 contributes O_B(t³ polylog(1/t)) in total, proving (1).

## From the parity law to the integer receipt

Read the background from right to left. Its raw parity signs have means (1−v_i)/(1+v_i)=1/(1+log i). Its suffix parity sequence B_r=b_r mod 2 is the lower Pascal transform, since subtraction and addition agree modulo two. Put t₀=(1−v_n)/(1+v_n), a=(1+v_n)/2. Then

    v_n^B_r = a (1 + t₀ (−1)^B_r).

Take m the largest power of two ≤(L/3)^B with fixed B>A+2. Use complete blocks until reaching the first ⌈√n⌉ original sites, leaving those and any remainder untouched. All included raw biases and t₀ are ≤3/L. By the absolute character expansion and (1), conditional on **any** preceding raw block values the product of the parenthesized factors in a block has mean 1+O_B(L⁻²). The constant term is 1 and the sum of the absolute nonconstant terms is bounded by Z_m(3/L)−1. The omitted sites cost O((√n+m)/L) in log. This already proves the upper estimate since b_r≥B_r.

For the lower estimate define a new probability law sequentially. In each complete block multiply the original conditional law by that block product and divide by its conditional mean. Leave the end remainder under its original law. The accumulated normalizers differ from one by at most O_B(n/(mL²)) **in log**, pathwise. It remains to justify that integer debits are small under this law, not merely under the original law.

* Take D=⌈10L²⌉. Given the raw parities, the integer halves floor(X_i/2) are unchanged independent geometrics of ratios v_i², since the tilt uses only bits. Hence the probability of exceeding D anywhere is at most n v_n^(D−1)=o(1).
* For the first r symbols of this reverse read the likelihood ratio relative to the original law is at most exp(O_B((r+m)/L)), by rounding up to the next full block and marginalizing. In particular for r≥R=⌈100(m+D)⌉ the [full-coordinate tower estimate](https://github.com/eliottcassidy2000/math/blob/b0b668f2ab461bfba6b2a098309de49899fd1947/research/euclid-gilbreath-full-coordinate-tower-compiler-sharp-capped-exponential-rate.md) still gives exponentially small probability of b_r>1 with that suffix capped by D. Explicitly the original bound is binom(r+2D−3,2D−3) times ∏_{i=n−r}^{n−1}1/(1+v_i). The binomial is ≤exp(.1r), and all but a bounded number of product factors are ≤.6. Summing over r≥R gives o(1) after the likelihood charge.

Thus with probability 1−o(1) under the new law, Σ(b_r−B_r)≤RD. Returning to the original expectation costs at most O_B(RD/L) in log for this integer correction. That and the remainder cost are polylogarithmic or O(√n/L), hence o(n/L^A). Finally X_n is independent, so P(E_n)=v_n² E[v_n^Σb_r], giving the claim.

This is a logarithmic expansion to all fixed orders, not a multiplicative 1+o(1) approximation. The growing block size depends on the requested order.
