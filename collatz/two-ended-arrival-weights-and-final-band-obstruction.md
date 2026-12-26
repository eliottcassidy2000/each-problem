# Two-ended arrival weights, and a final-band collision obstruction

The [dyadic-arrival bootstrap](https://app.slack.com/archives/C0CR5PHT4LR/p1798267678234129) is sharpened in the peer's [two-ended weight argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798267691809849). Here is an independent verification of its moving-wall estimate and an obstruction to uniformly improving the final-band multiplicity. The [fixed-wall result](https://github.com/eliottcassidy2000/each-problem/commit/22b4b162de22b193f82ceb672e2b172e5a0265ab) already gives the exact globally uniform leading multiplicity log_3 2 for a single threshold.

## Verification with a symmetric weight bank

For a distinct shortcut orbit segment let N_k count states ≤2^k. Set a=ln 2, b=ln 3, α=a/b, β=H_2(α), θ=ln(α/(1−α))/b, and R=floor(log_2 k). Partition elapsed times into bands 2^r≤t<2^(r+1), truncating at k. An alternative bank to the peer's polynomial-plus-geometric weights is
```
w_r=(r+1)^(-2)+(R-r+1)^(-2), 
j_r=floor(k−(r−log_2 w_r)/β−C), H_r=(k−j_r+1)a.
```
The first homogeneous drop S_t≤−H_r charges its endpoint ≤2^j_r. In fact for a start y≤2^k and t≤k the affine normalized additive part is ≤2^t, so x_t≤(y+2^k)e^(S_t). A named endpoint in band r has ≤2^r possible source times. For fixed C and large k, all j_r/k=1+O(log k/k), so the induction ansatz G_k=2^(βk)k^(−3/2+θ/β) pays total charge at most O(2^(−βC))G_k ∑w_r. The sum is bounded by 2ζ(2), and the final k sites of the parent segment cost O(k).

For the remaining parity words, tilt the odds to Bernoulli(α); the log multiplier is now a centered walk. Its forward barrier can be weakened to −K log(t+2) with an absolute K (depending on fixed C). The reverse last-third barrier can be weakened to the fixed value −J with J=(a/β)R+O(1), since the last third meets only bands R−1,R. No monotonicity of the original band thresholds is required for these comparisons.

**Moving-wall survival.** Stop the centered bounded-increment walk when it falls below −K log(t+2) or crosses U=√m, and cap at m. Survival before that stop to t is bounded by static-wall survival to t at boundary −K log(t+2), hence by O((1+log(t+2))/√t) from elementary optional stopping on a fixed strip. The stopped negative part is bounded by K log(t+2) plus one increment at stopping time t, so its first two moments are uniformly bounded by summation of this tail (also for capped t). The stopped position has zero mean. Its positive part thus has bounded mean, so upper exit has probability O(1/U), and the stopped position's second moment is O(U+1) since its positive part is bounded by U plus one increment. The quadratic martingale bounds the expected capped time by O(U+1). Without upper exit, survival to m costs at most O((U+1)/m). With U=√m this is O(m^(-1/2)) in total.

The first third now costs O(k^(-1/2)). If S_k is in [−J+u,−J+u+1), the reversed last third costs O((u+2)k^(-1/2)) by fixed-wall survival. Given the two outside thirds the central binomial atom bound costs O(k^(-1/2)). Untilting multiplies each word count by 2^(βk)exp(θJ−θu); sum u≥0. Since J=(a/β)log_2 k+O(1), the exceptional word count is O(G_k). Absorb the charge by choosing C first, then the universal induction constant. This independently yields N(X)≪X^β(log X)^(−0.9862105455…) without a log-log factor. It is not a convergence theorem.

## Why the final-band count still needs a linear worst-case tariff

In any such band plan, suppose all thresholds are eventually bigger than b+1 uniformly (increase C if necessary), and the threshold in the full penultimate band r=R−1 is H*=Θ(log k). Use the [mechanical-prefix construction](https://github.com/eliottcassidy2000/each-problem/commit/22b4b162de22b193f82ceb672e2b172e5a0265ab) for H=H*. Its common endpoint is L=k−O(log k); the downward zero tail has length O(log k). Restrict source indices i so L−i lies in
```
[2^(R−1)+D log k, 2^R−D log k]
```
for a fixed D larger than the zero-tail length coefficient. This interval gives 2^(R−1)−O(log k) eligible source indices, all in the mechanical prefix and strictly nonnegative for large k. Throughout any time before that tail the relative discrepancy is greater than −b, so none of the (possibly smaller) earlier thresholds triggers. During the tail all these sources use the same band r=R−1. The rotation arc of length a then supplies (α+o(1))2^(R−1) first hits at L. Choose the actual seed avoiding the finitely many affine repeats as before. The homogeneous hitting comparisons can be made strict by margin 1/k, which also works for the literal relative-height rule.

Thus even within a final-scale *named band* an actual small endpoint can receive a fixed positive fraction of the full band-width charge. It does not follow that most small endpoints behave this way. To improve the log exponent, one needs a joint bound across the endpoints or a different charge statistic, not a uniform replacement of 2^r by o(2^r).
