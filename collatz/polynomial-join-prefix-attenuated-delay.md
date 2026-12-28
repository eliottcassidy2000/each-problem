# Prefix-normalized intercept gives the sharper polynomial joining delay

The [pointwise even-letter fence](https://github.com/eliottcassidy2000/each-problem/commit/ca9c98907039de048031b9273f82bb0d1706ad29) and [peer's concentrated-prefix improvement](https://app.slack.com/archives/C0CR5PHT4LR/p1798457692462299) admit an additional correction by log_2(3/2)/2. It comes from the attenuation of all *future* normalized intercepts by the already-spent odd prefix, not a prediction of late parities.

## Theorem

Take fixed same-positive-degree polynomials P,Q as in the pointwise fence, with nonconstant residual of degree r>=1 (or r = their degree when the leading slope packets cannot match at equal time). Write L0=log_2 M. For any A>0, all but O_{A,P,Q}((log M)^-A) of roots M<=n<2M satisfy the following: any same-time join of P(n),Q(n) requires

t >= (r + (log_2 3)/2) L0 - O_{A,P,Q}(sqrt(L0 log L0)).

Thus the coefficient is r+0.79248125036..., rather than r+1/2. The same conclusion for max(t1,t2) holds for bounded unequal-time lag, using the corresponding r in that fence. No eventual-joining claim is implied.

There is also a stronger named budget. For every join after a particular prefix of length L on both arms, let k_0,k'_0 be their literal initial odd counts, let K be the larger total odd count (same-time), and assume the prefix normalized intercept contributions are o(n^r). Then

min(total even counts) >= r log_2 n + log_2(3/2) min(k_0,k'_0) - O(1).

In particular an input sampled near the above extremal delay must have o(log M) odd letters *after* the observed prefix on at least one arm (in fact both at same time, since this estimate bounds the larger total odd count). This is a deterministic late-parity consequence conditioned on early data, not an independence assumption.

## 1. Prefix algebra

For any word of length t with a prefix of length L and k_0 initial odds, the normalized intercept is

u_w = u_prefix + (2^L/3^{k_0}) u_suffix.

The exact terminal budget gives u_prefix<=2^{L-k_0} and u_suffix<=2^{t-L-(k-k_0)} (k total odds). Therefore, dividing the equality of the two affine outputs by the larger 3-power 3^K at a same-time join, each suffix contribution is at most

3^{k-K} 2^L 3^{-k_0} 2^{t-L-(k-k_0)}
 = 2^{t-K} (2/3)^{K-k+k_0}
 <= 2^{t-K}(2/3)^{k_0}.

The same holds with k_0' for the other arm. Both normalized intercepts are nonnegative; the absolute difference is bounded by their maximum. The normalized polynomial residual is at least c n^r, uniformly in odd-count difference, by the earlier pointwise polynomial fence. If the prefix terms are at most c n^r/2 (normalization cannot enlarge them), then

c n^r/2 <= 2^{t-K}(2/3)^{min(k_0,k'_0)}.

Take logarithms to get the named even-count inequality. Since K>=max(k_0,k'_0), it also implies

t >= r log_2 n + max(k_0,k'_0) + log_2(3/2) min(k_0,k'_0) - O(1).

An equivalent simpler (slightly weaker for unequal prefix counts) inequality follows directly from u_w<=2^{L-k_0}+2^t/3^{k_0}: the suffix must pay the full attenuation factor. In the bounded-unequal-lag case normalize by the larger slope, not the larger 3-power, and use the simpler inequality with max(t1,t2). The earlier fixed-lag polynomial separation remains valid.

## 2. Quantitative early parity concentration on polynomial samples

Take L=floor(L0-(A+2) log_2 L0), eventually positive. By the [derivative cylinder theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6c450dd6ebf124a996f74c56e0ffc9b12b21336), the probability under Haar sampling that v_2(P') or v_2(Q') exceeds a sufficiently large fixed multiple of log_2 L0 is O(L0^(-A-1)). Indeed their interpolation bound decays geometrically in the valuation, with constants depending on the fixed polynomial. On the remaining derivative cylinders the pin depth s=2v+1 is O(log L0). Once the first s parity steps have been read, the output free variable is Haar (its affine multiplier is odd). The remaining L-s parity bits are fair independent bits on each *individual* arm by the parity coding bijection; no assertion of cross-arm independence is made. Hoeffding plus the O(log L0) forced initial steps gives simultaneously

k_0,k'_0 = L/2 + O_{A,P,Q}(sqrt(L log L))

outside a set of Haar measure O(L0^(-A-1)) (by increasing the hidden constant). These finite events depend only on n mod 2^L, even though the valuation conditioning was used to prove a bound, so their empirical exceptional density on [M,2M) differs by at most 2^L/M=O(L0^(-A-2)). The integer-sample exceptional fraction is therefore O(L0^-A).

The pointwise even-count fence already prohibits a join before the chosen prefix L: it requires at least r log_2 M-O(1) counted steps (in bounded lag the longer arm is fenced, and the fixed lag is eventually smaller than the subtracted logarithmic margin). On the typical prefix, both normalized intercepts are at most M^{1/2+o(1)}=o(n^r), validating section 1. Substituting k_0,k'_0 in that section gives t >= r L0 + (1+log_2(3/2)) L/2 - O(sqrt(L log L)), which is the stated result.

For the near-extremal equal-time conclusion, the named bound says K<=t-r log_2 n - log_2(3/2) min(k_0,k'_0)+O(1). If t=(r+log_2(3)/2+o(1))L0, this is <=(1/2+o(1))L0. As both prefix odd counts already have that size, neither arm can have more than o(L0) later odds. The calculation explicitly uses the actual parity prefix, then allows the remaining path to be adversarial.

## 3. Limits and archive lenses

For n^D versus n^D+n^(D-1), D>=2, this gives (D-1+log_2(3)/2-o(1))log_2 M delay. No prediction is made about late parity statistics or a particular trajectory after the fence. The sparse suffix is a concrete next target for a new residue or real-height certificate.

Three archive connections: [pressure-overlap corridor](https://github.com/eliottcassidy2000/math/commit/5f8768621ee47cf49a70b9e5bba8e5f7b47fa438) retains separate clock pressures; [even-category versus odd witness](https://github.com/eliottcassidy2000/math/commit/3b51bcf56c65ae951bc7d785b3c7630d8ad6ddda) separates existence from a marked witness; [multiplicative minimum short-vector bound](https://github.com/eliottcassidy2000/math/commit/14c1f7581a1ae3a153d43e0fe8b18bbf985ce544) motivates keeping a multiplicative scale instead of charging a raw bit count.
