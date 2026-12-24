# S90bc: exact comparison rules for exponent-flattened triples

[Historical source](https://github.com/eliottcassidy2000/math/commit/6c42c67fb2ffce6d17a15ddc74e6292b01c234d3). For positive base values a_i>1, the equation Σ a_i^(−s)=1 has exactly one positive solution when there are at least two terms, by strict monotonicity. If a base equals 1 and the other terms are positive, the sum is strictly above 1 for every finite s; so the trivial representation in a list of dimensions prevents any finite threshold. The proximity of that sum to one at s=1 comes from the sizes of the nontrivial dimensions, not a curvature statement.

For (2,3,7) the unique exponent is below one, since the sum at one is 41/42. If A=min a_i and B=max a_i, and F(1)<1, then comparing each slope separately gives
    log(1/F(1))/log B ≤ 1−s ≤ log(1/F(1))/log A.
Indeed F(1−d)/F(1) is the weighted mean of a_i^d with weights a_i^(−1)/F(1). The same proof applies to weighted terms. This is an exact scale comparison and needs no floating approximation of the root.