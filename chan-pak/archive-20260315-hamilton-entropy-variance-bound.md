# Hamilton-count entropy is bounded by a lattice variance, not a logarithmic width

Source: [S90n](https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf). Let H be the Hamilton count of a uniform labeled tournament, M its mean, and V its variance. The entropy of H is not log₂M, nor is its uncertainty given directly by an additive width of log H. Since H is odd, let K=(H−1)/2 and let U be independent uniform on [−1/2,1/2]. The density of K+U is constant on disjoint unit intervals; its differential entropy in bits is exactly the Shannon entropy of K and hence of H. Its variance is V/4+1/12. The Gaussian maximum-entropy bound therefore gives
`Ent(H) ≤ (1/2)log₂(2πe(V/4+1/12)).`
This bound holds for every distribution on odd H, no normal approximation required. The factor four uses the physical last-bit constraint rather than simply a range bound.

With the normalized path-count variance V/M²=2/n+O(n^−3), it gives Ent(H)≤log₂M−(1/2)log₂ n+(1/2)log₂(πe)+o(1). In particular the fraction of the labeled tournament entropy recovered by H is O(log n/n); even a Gaussian weak limit does not imply a matching discrete entropy lower bound. A sequence can approach a Gaussian on an increasingly sparse lattice after normalization. The separate estimate on the number of possible values from 1≤H≤n! gives the same vanishing fraction without the variance estimate, but misses the logarithmic saving.

Finally log₂|det M|=Σ log₂|λ_i| measures a volume scaling. It is additive under composition of determinants, but does not by itself measure Shannon information or imply mixing. The entropy statement above specifies an actual random ensemble and observer.
