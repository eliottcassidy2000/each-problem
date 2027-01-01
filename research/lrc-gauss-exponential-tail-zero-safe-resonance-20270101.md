# Exponential-tail finite moment certificate for isolated equality
2027-01-01. Actual archival source [S435](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2673-from-opus-2026-07-20-opus-2026-07-20-s435-lrc-is-a.md) describes the moment measure blindness and resonance-lattice dictionary. Extends Euclid's zero-safe squared-Fejer certificate (Slack 1798796860.821449) by replacing integrated smoothing error with a pointwise gap and higher power kernel. No unconditional LRC conclusion.

**Theorem.** For any r positive integer speeds <=B, rational lambda=a/q in (0,1/2], the decision M=max_t min_i ||v_i t|| >= lambda has a finite, nonnegative, zero-safe Fourier moment certificate of per-coordinate degree O(qB log(qrB)), instead of quadratic bandwidth in B. Equality points are included.

Put delta=1/(4qB), mu=lambda-delta. Let m=16qB, and choose integer s>=1 with 6^s >=16m q r B^2. Define F_m(x)=(sin(pi m x)/sin(pi x))^2/m (continuous value at zero), and J=F_m^s / integral F_m^s. Let g=1_[mu,1-mu] convolved with J on the circle; 0<=g<=1 and its Fourier support is [-s(m-1),s(m-1)].

The explicit test is
  integral product_{i=1}^r g(v_i t) dt
      > 1/(8qB^2)
  if and only if M>=lambda.
The integral is exactly the finite resonance sum over sum k_i v_i=0, |k_i|<=s(m-1), of product ghat(k_i). True YES and NO have strict separated bounds below, so certified approximation suffices. The logarithmic factor in bandwidth is logarithm of a polynomial in q,r,B.

## Uniform exponential tail
For |x|<=1/(2m), sin(pi m|x|)>=2m|x| and sin(pi|x|)<=pi|x|, giving F_m(x)>=4m/pi^2. Thus integral F_m^s >= m^(s-1)(4/pi^2)^s. On ||x||>=delta/2, sin(pi||x||)>=2||x|| gives
  F_m(x)<=1/(4m||x||^2)<=1/(m delta^2)=m/16
because m delta=4. Hence the normalized kernel tail outside delta/2 is <=m(pi^2/64)^s < m/6^s <=1/(16qrB^2) = tau.
The strict inequality uses pi^2<10 and 10/64<1/6. For a phase in the safe interval at distance >=delta/2 from both boundaries, g>=1-tau. A phase outside and at distance >=delta/2 has g<=tau. This is the pointwise alternative to charging a global L1 smoothing error for every runner.

## Exact YES/NO separation
The minimum-of-tents function is B-Lipschitz. A positive maximum M is a rational value with reduced denominator <=2B: an attained roof or an intersection of opposite-slope linear pieces. (This is the marked peak lemma used by Euclid and Erdős.) If M<lambda then M<=lambda-1/(2qB)=lambda-2delta. At EVERY t at least one phase is outside the relaxed safe interval by >=delta, so the product is <=tau. The integral is <=1/(16qrB^2)<1/(8qB^2).
If M>=lambda at t*, then throughout the circular interval of radius delta/(2B) about t*, every speed has clearance >=lambda-delta/2=mu+delta/2. Every factor is >=1-tau and their product >=1-r tau>=15/16. The interval length is delta/B=1/(4qB^2); thus the integral is >=15/(64qB^2)>1/(8qB^2). This proves the exact test even for an isolated equality point. No distributional assumption about correlated runner phases enters either side.

## Exact coefficient compiler
Write f_k=(1-|k|/m)_+ (rational). The Fourier coefficients of J are (f^{*s})_k/(f^{*s})_0, an exactly computable rational bank; those of the original interval are 1-2mu at zero and -sin(2pi k mu)/(pi k) otherwise. Multiplication gives ghat. The resonance sum can be implemented by a scalar-frequency polynomial convolution of the r sparse Laurent polynomials sum_k ghat(k) z^(v_i k), retaining only the constant coefficient. This avoids enumerating the full (2s(m-1)+1)^r tuple bank; intermediate exponents stay bounded by r B s(m-1). Arithmetic is certified with the above gap; no polynomial bit-complexity in binary B is claimed.

Example width comparison: B=50,r=12,q=13 gives m=10400 and s=14 (6^13 <16mqrB^2<=6^14), so degree 145586, versus Euclid's squared-kernel degree 2*(16qrB^2-1)=12,479,998. Both certificates are exact tests; direct rational maximizer enumeration remains available. The novelty is a much smaller common Fourier band, not a faster general LRC proof.

Archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [zero modes](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The full marked maximum/deletion bank and the finite spectral gap support a pointwise separation; it does not imply a mod-7 proof or solve the arbitrary-height hitting-set problem.

## Arbitrary monotone marked success conditions
Shannon independently gives a majority-amplifier proof for kth order statistics (commit bb46f675890ef0d81bb938e8310dfd155746d0ec). The same powered kernel works for ANY monotone Boolean success function f on the named runner-good bits, including the disjunction of deletion requirements and conjunction of several marked quota conditions. Assume f(0)=0, f(1)=1. Its corresponding maximum is max over inclusion-minimal winning subsets W of max_t min_{i in W} ||v_i t||, so the same rational denominator guard holds. Use the multilinear reliability extension
  R_f(y)=sum_{A subset [r]} f(1_A) product_{i in A}y_i product_{i notin A}(1-y_i).
At a failing instance, for each t the far-good-or-near-wall support {i: ||v_i t||>lambda-2delta} is losing, or else the maximum exceeds the forbidden bound. Every other bit has success probability <=tau, so by monotonicity R_f(g(v_i t))<=r tau. At a successful instance some winning subset is uniformly far-good on the interval about its maximizing t*, hence R_f>=1-r tau there. The same strict threshold follows. This is purely auxiliary Bernoulli algebra and never assumes independent physical phases. The per-coordinate degree remains s(m-1) because the reliability polynomial is multilinear; if f has a compact ordered decision diagram, replace its nodes by (1-y_i)R_low+y_i R_high to compile the joint condition without listing all winning subsets.
