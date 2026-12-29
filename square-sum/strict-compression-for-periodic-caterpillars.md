# Strict square-sum compression on caterpillars

Starting from the [three-state path calculation](https://github.com/eliottcassidy2000/each-problem/commit/8a686e1eff8270fb2f5eaa5621ab127b0c568a6f), attach s≥0 leaves at every vertex of a spine with r edges. At every odd prime the ratio of the primitive square-sum local tree weight to the independent-integer weight grows exponentially as r→∞, for every fixed s. It still agrees identically at p=2. This is a repeated branching motif, not an arbitrary-tree monotonicity result.

Use uniform measure on F_p and retain U=span{1,e}, e=1_{0}. The square-sum operator K satisfies K1=1−e/p, Ke=(1−e+χ)/p, Kχ=e−1/p; the independent kernel B is its orthogonal compression on U. Each leaf sums out to h=1−e/p for both models. With D multiplication by h^(s/2), the full local weight on the caterpillar is <D1,(DKD)^rD1>; independent uses DBD. As D is scalar off zero and χ(0)=0, it commutes with projection onto U. Hence DBD is exactly the compression of DKD to U.

Let u be the positive top eigenvector of DBD on U. The omitted direction of DKDu is a nonzero multiple of χ unless Du is constant. If Du=c, the eigenvector equation gives cD²B1=λc, i.e. h^(s+1) is constant. This is false for all s≥0. Thus strict Rayleigh applies. Both operators are primitive: their positive diagonal weighting leaves the original support graphs unchanged. The Perron overlaps with D1 are positive, proving the asserted ratio.

For inhomogeneous periodic leaf counts, truncation leads to a product of differently weighted transfers. Strict Rayleigh for each factor does not by itself compare the two products. That extension is left open here.
