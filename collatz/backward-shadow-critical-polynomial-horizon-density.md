# Physical backward-descent density at the critical polynomial horizon

Combine the [polynomial shadow guard](https://github.com/eliottcassidy2000/each-problem/commit/6aec156410181997cdd4dcb98169fcbe2121d052), [forward donor reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798727910461949), and [sharp logarithmic-horizon cylinder count](https://app.slack.com/archives/C0CR5PHT4LR/p1798727842165629). Let

    α=log_2 3, R=α^α/(α−1)^(α−1), γ=1−log_3 R=0.0500444728....

Among positive odd n∈[X,2X), the proportion admitting a backward descent through H=floor(X^γ) converges to the all-length Haar shadow measure, with error O(1/sqrt(log X)). More generally if H>=floor(log_3 X) its error is O(X^(−γ)/(log X)^(3/2)+H X^(−γ)/sqrt(log X)). This holds for each specified horizon, not for unbounded depth.

Set k=floor(log_3 X). The polynomial height guard permits this k uniformly for n∈[X,2X). The number of depth-j first-crossing words is O(R^j/j^(3/2)): the total valuation is floor(jα), and in each cyclic class at most one rotation is primitive, since the two complementary proper-prefix sums could not both exceed their respective linear barriers. A primitive word cannot have smaller cyclic period for the same reason. Stirling then gives the bound, and summing the Haar tail and the one-representative counting discrepancies gives an error O(X^(−γ)/k^(3/2)) for the short-depth event.

For a shortest actual drop of length j>k ending at m<n, its forward successor is >=n, so m>=(2X−1)/3. The first k forward states are at least m. If S is their total valuation, the positive-log-carry identity gives S<=α k+k/(3m log 2), hence S<=floor(α k)+1 for large X. Each specified valuation word gives a single odd congruence cylinder modulo 2^(S+1). Since 2^S<=2X, it contributes O(X 2^(−S)) donors in the physical interval [ (2X−1)/3,2X ). Thus the number of possible donors is bounded by

    O(X Σ_{k<=S<=floor(αk)+1} binom(S−1,k−1) 2^(−S))
       = O(X (R/3)^k / sqrt(k)).

Indeed successive summands read backward have ratio 2(S−k)/(S−1), uniformly below one on this range for large k. Stirling on the largest term gives the displayed endpoint bound, with the bounded offset from α k absorbed into the constant. Each donor contributes at most H possible targets, by determinism of its forward odd trajectory. Divide by the number of odd targets and combine with the short event.

At H=floor(X^γ) the second error is O(1/sqrt(log X)), so the endpoint exponent is included rather than only strictly smaller powers. The multiplication by H is still essential in this argument; no density conclusion for arbitrarily long backward histories follows.
