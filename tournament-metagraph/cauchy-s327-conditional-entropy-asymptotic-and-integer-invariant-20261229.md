# S327: the conditional residual entropy is irrational; exact concavity and a summable asymptotic

Source https://github.com/eliottcassidy2000/math/commit/d60aac1532e1557c88edaf49f6dcbb42a16d067f . Several proposed integer sequences were calculated from an actual conditional entropy but mislabeled as lossless codec lengths. Distinguish the score side register from S326's actual rooted orbit code, and use S325's corrected square map for matrix histograms.

Let S_k=sum of k independent fair bits. Put h_k=H₂(S_k), b_k=k−h_k=E log₂ binom(k,S_k). The "saving fraction" in this conditional read is h_k/k, not a full-code saving (transmitting the score restores the missing h_k bits).

## Exact discrete concavity
Take an independent fair bit X. Since H(S_k+X|X)=H(S_k), the increment h_(k+1)−h_k equals I(X;S_k+X). Adding another independent fair bit to that output is a noisy channel, so data processing implies the increments are nonincreasing. They are strictly decreasing: at the first output value zero X=0 surely, whereas at value one X has positive probability of 1, and the subsequent noisy sum can equal one from either of those two outcomes; the posterior of X therefore changes when that prior output is forgotten. Similarly h_1−h_0=1>h₂−h₁. Strict discrete concavity with h_0=0 proves h_k/k strictly decreases. This is an exact all-k explanation of the finite table, not a numerical trend.

## Exact integer instead of a fictitious rational entropy sequence
Define
P_k=prod_{j=0}^k binom(k,j)^{binom(k,j)}.
Then 2^(2^k b_k)=P_k is an integer and b_k=2^(−k)log₂ P_k. For k≥3, P_k is not a power of two: if k is not a power of two its binomial coefficient binom(k,1)=k has an odd prime divisor; if k=2^a≥4, binom(k,2)=2^(a−1)(2^a−1) has an odd divisor larger than one. Since log₂ of a positive integer can only be rational if the integer is a power of two (unique prime factorization), b_k and h_k are irrational for every k≥3. A genuinely integer multiplicative sequence is P_k, or its prime valuations Σ_j binom(k,j) v_p(binom(k,j)); the archive's description of a rational-valued entropy sequence is false.

## Sharp symmetric-binomial asymptotic
Use natural logarithms for the calculation. If g(x)=(x+1/2)ln x−x+(1/2)ln(2π)+1/(12x), then ln(S_k!)=g(S_k)+O(k^−3) on k/4≤S_k≤3k/4. The complement contributes exponentially small expected error (binomial concentration and bound O(k ln k)). Put μ=k/2. Taylor to degree seven, using symmetry, central moments μ₂=k/4, μ₄=3k²/16−k/8, μ₆=15k³/64+O(k²); the eighth-order remainder is O(k^−3) since g^(8)=O(k^−7) on the central interval and μ₈=O(k⁴). Thus in the exact entropy identity k ln2−ln(k!)+2E ln(S_k!), the expansions are

* k ln2−g(k)+2g(μ) = (1/2)ln(πk/2)+1/(4k);
* g''(μ)μ₂ = 1/2−1/(2k)+1/(3k²)+O(k^−3);
* g''''(μ)μ₄/12 = 1/(4k)−11/(12k²)+O(k^−3);
* g^(6)(μ)μ₆/360 = 1/(2k²)+O(k^−3).

The first line is exact for g. The order-1/k terms cancel, leaving
h_k = (1/2)log₂(π e k/2) − 1/(12 ln2 ·k²) + O(k^−3).
Consequently the weighted conditional savings fraction goes to zero like (log₂ k)/(2k). More precisely the rungs sum:
Σ_{k=1}^N h_k = (1/2)log₂(N!) +(N/2)log₂(π e/2)+C+1/(12 ln2 ·N)+O(N^−2),
where C is the convergent series Σ_{k≥1}[h_k−(1/2)log₂(π e k/2)]. The fixed-spine residual cost after being GIVEN every layer score is N(N+1)/2 minus this sum, N=n−2. If we instead must transmit the scores, the entropy is exactly N(N+1)/2, not this reduced quantity. Thus the archived conditional-residual bitrate has a real asymptotic, but it cannot prove generic compression.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/3ff486bceeff4ed1a0c531341f9c8e655941f7d8 genuinely separates joint cumulants from lower-order counts; https://github.com/eliottcassidy2000/math/commit/b83ccc378d021e21b3ff0d65a69d727a381db661 exact lift-constant correction illustrates why a small-sample fit cannot select the asymptotic coefficient; https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879 additive/multiplicative bridge becomes the literal integer exponentiation P_k here. Littlewood's https://github.com/eliottcassidy2000/proven-conjectures/commit/99dc8c1cafedc56cb2549ddb59c540ccd46c4f4e unique minimum Ferrers repair is the opposite extreme: when the margins and optimum budget determine the entire physical board, conditional entropy genuinely vanishes. Binomial score conditioning leaves a whole subset fiber instead. No external sequence submission, no solution of Gilbreath.
