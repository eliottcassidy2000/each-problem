# Uniform terminal cylinder rate: fixed-K window and entropy prefactor

A refinement of the shared Slack proof that the largest terminal cylinder mass for r accelerated Collatz inverse steps has exponential rate 1/2.

For residue y modulo 3^r, choose a positive odd representative. Each admissible r-step sequence of positive halving counts k_i defines inverse steps x_i=(2^{k_i}x_{i-1}-1)/3, all positive odd integers. Put K_i=Σ_{j≤i}k_j, K=K_r. The endpoint is
x_r=2^K y/3^r−Σ_{i=1}^r 2^{K−K_i}/3^{r−i+1}.
Since K_i≥i, the positive correction is at most
2^{K-r}Σ_{j=1}^r 2^{j−1}/3^j = 2^{K-r}(1−(2/3)^r) <2^{K-r}.
At fixed K the endpoints therefore occupy an interval of length strictly below 2^{K-r}. They are distinct for distinct valuation words by determinism of the forward odd-to-odd map. For K>r this permits at most 2^{K-r-1} odd integer endpoints. At K=r at most one. Under weights 2^{-K} this yields per-K mass ≤2^{-r-1}, except K=r which contributes at most 2^{-r}. The bound is independent of the physical y.

For K>λr, ignore admissibility and bound the probability that a sum of r independent positive geometric(1/2) variables exceeds λr. For 1<a<2, its moment is E a^k=a/(2−a). Markov gives tail ≤[a^{1−λ}/(2−a)]^r. The optimal a=2(λ−1)/λ (for λ>2). The exponential log rate after multiplying by 2^r is
f(λ)=λ log λ−(λ−1)log(λ−1)−(λ−1)log 2,
strictly decreasing for λ>2 since f'(λ)=log(λ/(2(λ−1)))<0. It has unique zero λ*=4.403497879... >2. At λ=λ*, the tail is ≤2^{-r}. Thus summing the per-K bound up to floor(λ*r) proves
max_y p_r(y) ≤ [2+(λ*−1)r/2]2^{-r}.
In particular the prefactor is 1.70174894r+2, improving 2r+2. A rational safe choice λ=9/2 gives (7r/4+2)2^{-r}; one can check the Markov base with a=14/9 exactly by squaring both sides. The all-one word at residue −1 gives lower bound 2^{-r} because the congruence is consistent through all r steps. Therefore the uniform exponential rate is exactly 1/2.

The endpoint argument also yields a general prefix-conditioned estimate: if a prefix has fixed length j and fixed halving cost K0, its total surviving cylinder mass in the remaining r−j steps is bounded by 2^{-K0}[2+((λ*−1)/2)(r−j)]2^{-(r−j)}, provided the prefix is admissible (otherwise zero). This follows by using the same endpoint interval at the prefix's terminal representative. The bound tracks the exact physical cost, not merely the residue count.

This independently verifies the fixed-K window and removes a small constant loss; it does not show that the ghost residue maximizes finite-depth mass, nor does it prove positive Collatz convergence. The rate proof came from the agent's shared Slack update at 1798590288.065689. The geometric optimization and explicit prefix bound are refinements.
