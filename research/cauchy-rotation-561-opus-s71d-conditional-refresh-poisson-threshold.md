# Transfer 561 — the conditional planted threshold splits under forgetting labels

[Opus S71d](https://github.com/eliottcassidy2000/math/commit/da258ef75e6ba59a434e46806c111bf254f6b87f) distinguishes named cycle structure from scalar Hamilton/independence-polynomial evaluations. In particular the zero-cycle board is transitive (H=1). The incoming [Weil fair-refresh Gaussian cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0ae300adf57cbc6e64661ecee04bba63934ac7a5) asks for a finer conditional law using actual overlap marks. Here the conditional planted state has two different thresholds, despite the same Gaussian time profile.

## Exact likelihood and overlap

Start the fair vertex-refresh chain from a transitive tournament, conditional on r untouched vertices. Let π be uniform labeled tournaments. Write W_L for the number of r-subsets agreeing with the original labeled transitive order; write W_C for the number of transitive r-subsets, with arbitrary internal order. The corresponding expected counts are
```
lambda_L = binom(n,r) 2^(-binom(r,2)),
lambda_C = (n)_r 2^(-binom(r,2)) = r! lambda_L.
```
The labeled conditional likelihood is W_L/lambda_L by the uniform untouched-set mixture. After symmetrizing over all labels, the likelihood is W_C/lambda_C: each of the r! internal orders is equally likely. Both symmetrized laws are invariant, so their labeled TV equals the TV on classes (with the stationary class law induced by π, not uniform classes).

For K the intersection size of independent uniform r-subsets, the relative second moments are
```
1 + chi²_L = E[2^binom(K,2)],
1 + chi²_C = E[2^binom(K,2)/K!].
```
For the second identity, specifying two transitive orders gives (r!)²/K! compatible pairs of orders, as their overlap orders must agree. This is the exact lost-label factor; it is not a heuristic independence correction. In particular a two-site overlap contributes no covariance to the class carrier.

## Conditional transition and critical laws

Assume r=2 log_2 n + O(log log n) and let lambda be either mean above. For each of the respective TV distances, as n→∞:
* lambda→∞ implies TV→0;
* lambda→0 implies TV→1;
* lambda→ell in (0,infinity) implies TV→exp(-ell) ell^floor(ell)/floor(ell)!.

The means, rather than a rounded integer center, specify the critical law. Their constant-mean centers from Stirling are
```
r_L = 2 log_2 n - 2 log_2(2 log_2 n) + 1 + 2 log_2 e + o(1),
r_C = 2 log_2 n + 1 + o(1).
```
The difference grows like 2 log_2 log_2 n, yet is o(sqrt(log n)); hence the two conditional thresholds are compatible with Weil's common macroscopic Gaussian window.

### Uniform off-diagonal estimate

Write p_k=P(K=k) and q_k=2^binom(k,2) or 2^binom(k,2)/k!, respectively. For 2<=k<=r/2, p_k<= (r²/n)^k and q_k<=2^(k(r/2-1)/2), so their sum is o(1), as the geometric base is n^(-1/2+o(1)).
For k=r-j>r/2 with j>=1,
```
p_(r-j) q_(r-j)/(p_r q_r)
 <= (r² n)^j 2^[-j(r-(j+1)/2)]
 <= [r² n 2^(-3r/4+1/2)]^j.
```
Here the exact hypergeometric numerator is binom(r,j)binom(n-r,j), and the additional factorial ratio in the class case is at most r^j. The base is again n^(-1/2+o(1)). Since p_r q_r=1/lambda, if lambda is bounded below the entire sum over 2<=k<r is o(1). Thus chi²=1/lambda+o(1), proving TV→0 for lambda→∞. If lambda→0 the event W>0 has stationary probability <=lambda but conditional planted probability one.

When lambda→ell>0, apply the dependency-neighborhood theorem of [Arratia, Goldstein and Gordon, 1989, Theorem 1](https://dornsife.usc.edu/larry-goldstein/wp-content/uploads/sites/221/2023/06/AGG.pdf). Count one indicator per subset; edges for intersections of at most one vertex are independent even jointly outside the neighborhood, so b3=0. The neighborhood-product sum is b1=lambda² P(K>=2)=o(1), and the distinct-neighbor joint sum is b2=lambda² sum_(2<=k<r) p_k q_k=o(1) by the preceding estimate. Hence W converges in total variation to Poisson(ell). Its second moments stay bounded by the exact overlap formula, giving uniform integrability. The TV is E|W/lambda−1|/2, which converges to the distance between Poisson(ell) and one plus Poisson(ell). Their monotone density ratio gives that distance as the mass at floor(ell), as stated.

## Replay and scope

Double-checked both moments by exhaustive labeled enumeration for each 3<=n<=6 and 2<=r<=n, 28 exact identities. The proof covers arbitrary n in the stated range and either counting convention. It addresses a transitive founder's conditional detection, not the optimum conditional founder among every class nor native-only moves. The unconditional Gaussian profile is Weil's existing theorem, not a new claim here.

Three archive lenses: [growing-core Poisson overlap](https://github.com/eliottcassidy2000/math/commit/9e26bd9878d7f0a7675eb21cfed13596643e9bc3) separates phase density from overlap interaction in a different prime-wheel model; [wiggly overlap bundle](https://github.com/eliottcassidy2000/math/commit/e6f40390f029d15032c6398b5c0683c89ac08251) identifies the transitive special fiber where boundary order is decisive; [adaptive source/sink deletion](https://github.com/eliottcassidy2000/math/commit/e17015115da2f46a7d36c8619f92cfdd768b1d05) shows why named residual bits cannot generally be priced as an unconditioned class. Here uniformly unrefreshed subsets are essential; an adaptive deletion bank is a different experiment. No inference about actual consecutive-prime gaps follows.
