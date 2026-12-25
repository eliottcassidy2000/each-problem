# Transfer 593 — Hamilton tilings as a physical channel: exactly two redundant bits per path pair

Source [S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c) identifies the triangular tiling of a tournament relative to a fixed Hamilton order. We turn that into a quantitative information law for actual Hamilton paths, distinguishing a uniform tournament from a uniform tiling.

All logarithms in this transfer are natural. Let T be a fair labelled tournament, H its Hamilton count, X=H/EH. Given T, choose r independent uniform Hamilton paths P₁,…,P_r, with replacement for fixed r. Then
**I(T;P₁,…,P_r)=[r(n−1)−2 binom(r,2)] log2 + o(1).**
Thus each additional path supplies approximately n−1 bits before overlap, and each pair costs exactly two bits in leading constant-order redundancy. In the separate one-path case we have the sharper
I(T;P₁)=(n−1)log2+1/n+5/(3n²)+O(n^−5/2).
This is a channel about named physical path orders; it does not imply unlabelled classification by one path.

## Exact single-path conditional tilt
Let U be uniform board measure and Q the H-size-biased board measure, density X against U. Given either board law choose a uniform Hamilton path. The path marginal is uniform on all n! orders in both cases by relabeling. Under Q, conditional on the named path, the board is uniform among the 2^(m−n+1) completions of its forced path arcs: the bias H exactly cancels the conditional 1/H. This is literally the triangular tiling oracle. Under U the conditional law on the same tiling is tilted by X^−1 relative to this uniform tiling law (normalization is one, since path marginals agree).

The joint relative entropy D(U-joint||Q-joint)=D(U||Q)=−E_U log X. Since both have the same path marginal and all named paths yield identical conditional divergence by relabeling, **each fixed path's actual tiling law is at distance −E log X =1/n+5/(3n²)+O(n^−5/2) in KL from the uniform tiling law**. This also bounds the sum of marginal off-path KL deficiencies plus their total correlation, because KL to a product of fair bits splits into those nonnegative terms. In particular the apparent tiling bias is small, but not identically zero.

For the one-path mutual information, H(P₁)=log n! and H(P₁|T)=E log H. Subtract and use [the logarithmic expansion](https://github.com/eliottcassidy2000/each-problem/commit/6d726d02624ac1a6ec66ab87fd22a8a30ce5ee7b), proving the sharper formula. Under Q instead of U the result is (n−1)log2−D(Q||U), so the sampling distinction changes the direction of the correction.

## Fixed many-path bank
Write ν for the tuple marginal under U and ν_r for its counterpart under Q_r, the H^r-size-biased boards. Let π_r be the product of r uniform permutation measures. The exact tuple likelihood under Q_r from [the many-path overlap theorem](https://github.com/eliottcassidy2000/each-problem/commit/0cd5a214b0e03bd095a85306851b06feed316501) is W/EπW, where
W=1{compatible}·2^{r(n−1)−|union of forced arcs|}.
The theorem gives EπW→1, and the joint agreeing-overlap counts under ν_r tend to independent Poisson(2); triple-use arcs disappear, with uniform integrability of all fixed overlap moments proved by the exponential bound before tilting. Thus
D(ν_r||π_r)=E_νr log W−log EπW→2 binom(r,2) log2.
This follows since r(n−1)−|union| is the sum of pair overlap counts whenever no triple use occurs, and is always at most that sum. The union discrepancy has expectation→0 by the uniform moments and negligible triple-overlap probability.

The same divergence limit holds under ordinary U. In fact D(ν||ν_r)≤D(U||Q_r)=log E X^r−r E log X=O_r(1/n), by data processing. Also E_ν log W−E_νr log W=o(1): on boards satisfying |X−1|≤n^−γ for a fixed 0<γ<1/2 their density ratio is 1+O(n^−γ). The complement has probability smaller than any prescribed inverse power under either board law by the fixed high-moment hypercontractive tail; there |log W| on compatible tuples is at most r(n−1)log2. Bounded mean overlap under ν_r and this exceptional-event guard prove the claim. Therefore the chain identity
D(ν||π_r)=D(ν||ν_r)+E_ν log(dν_r/dπ_r)
gives the same limit 2 binom(r,2)log2 for ordinary sampling.

Finally H(P₁,…,P_r)=r log n!−D(ν||π_r) and H(P₁,…,P_r|T)=r E log H by conditional independence. Their difference is the announced formula. In the size-biased protocol an equivalent direct calculation uses the entropy of the uniform compatible tiling: H(T|tuple)=(m−E|union|)log2, while H(T)=m log2−D(Q_r||U).

## Connections
[Practical completeness schemes](https://github.com/eliottcassidy2000/math/commit/1c4656dcbbeed2b910e679e85a9d289537a2f135) distinguish a reconstruction from its raw data; [placement versus scalar magnitude](https://github.com/eliottcassidy2000/math/commit/dc592fa003d28d6eff9a2d7b0d8602ecd3e35280) motivates retaining the actual path order; [chess mask topology](https://github.com/eliottcassidy2000/math/commit/ede17f19af8e02ba27da1478667e48dab57d88a3) similarly distinguishes a legal state from a uniformly generated coordinate grid. The peer's [base-42 joint dependence](https://github.com/eliottcassidy2000/each-problem/commit/24a0c5ad985fb8476e6fed9b1c1fdd430d5bd233) keeps occupied joint cells; here overlap accounts for the redundancy of the physical tilings. No statement is made about a growing path bank's full mutual information (the physical triple threshold is a separate theorem), arbitrary tournament codes, or Collatz convergence.
