# Random score-consistent reconstruction has much less Hamming gain than score order

Source S20az: d785ce0091aa02b65af92bb20d03eb726852492d. Its proposed 'maximum entropy' deterministic codec is not a sample from a score fiber. The exact uniform-input Bayes score-order decoder was proved previously; here is a sharp comparison with a genuine maximum-entropy reconstruction, i.e. an independent uniform tournament drawn from the same named score fiber.

Let T be uniform labeled, S its named scores, p=P(i→j|S), δ=p−1/2 for any given pair. Then
1/(2n) ≤ Eδ² ≤ (1−2^−(n−1))/(2(n−1)).
Proof lower: put D=S_i−S_j, Y=1[i→j]. Then E[(Y−1/2)D]=1/2 because the actual edge contributes sign ±1 to D, and other arcs are independent. Var D=n/2; since D is S-measurable, Cauchy–Schwarz implies the bound.

Upper: enrich the observer with all edges among the other vertices and the number of wins of each outsider against {i,j}. Let m count outsiders having mixed contacts; unconditionally m∼Bin(n−2,1/2). Conditional on the enriched information and S, the two possible edge likelihoods are binom(m,k−1) and binom(m,k), so conditional centered probability is δ*=k/(m+1)−1/2 = D/[2(m+1)]. Before observing S, given the added information, k∼Bin(m+1,1/2). Thus E[(δ*)²|m]=1/[4(m+1)]. Conditional expectation is an L² contraction; average this and use E[1/(m+1)]=(2/(n−1))(1−2^−(n−1)), obtained by integrating the binomial generating function on [0,1]. This gives the upper bound.

A genuine independent conditional sample differs on this pair with probability E[2p(1−p)]=1/2−2Eδ². Therefore its exact expected Hamming risk lies between M/2−n(1−2^−(n−1))/2 and M/2−(n−1)/2, M=binom(n,2). In particular its improvement over chance is only n/2+O(1), whereas earlier optimal unconstrained score order improves by n^(3/2)/(2√π)+O(√n). This is a sharp asymptotic gap between entropy sampling and point-estimate accuracy. The archived 1/2+f/2 is not the correct optimum, and deterministic 'spreading' does not define the uniform conditional sample.

For a scalar H, conditional independent sampling has MSE exactly 2 E Var(H|S), while the conditional mean achieves E Var(H|S); the archive's square root is RMSE, not mean absolute error. A score-consistent board may not realize the conditional mean. These are statistical reconstruction theorems, not empirical codec performance guarantees.
