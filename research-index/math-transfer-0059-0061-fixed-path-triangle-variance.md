# Math transfer 59–61: the exact variance and normal law for triangles above a fixed path

- [Kind-Pasteur S25h](https://github.com/eliottcassidy2000/math/commit/ff54f4c4b00e08b4fd8278e93da7856e2453987d) studies the odd-order grid-symmetric flip skeleton with the triangle-count parity coloring. It records even-order loops and odd cycles in the checked instances. This is a statement about the specifically defined skeleton, not about arbitrary one-arc flips among tournaments.
- [Opus S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74) gives the triangle mean in a uniformly random tiling with a fixed Hamilton path: consecutive triples have cyclicity probability 1/2 and every other triple 1/4. Its finite Hamilton-path/triangle correlation is not a universal law.
- [Opus S2](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2) distinguishes the within-strip pin reflection from tournament converse. The latter preserves H, while the former does not. The free-bit count per strip is floor(k/2); adding two strips adds n free bits and one new midpoint pin. This is about the tiling labels used there.

## Variance

On n≥3 vertices fix the oriented path 1→2→⋯→n, and make all other arcs independent fair bits. For free edges e define X_e=±1 relative to their increasing orientation, and choose the incidence matrix B with + at the lower endpoint and − at the upper. Put Y=BX and δ=(1/2,0,…,0,−1/2). The outdegree vector is (n−1)/2+δ+Y/2; all noncyclic triples have a unique source. Therefore, with C the number of cyclic triangles,
    EC = [C(n,3)+n−2]/4,
    C−EC = −δᵀY/2 − (||Y||²−E||Y||²)/8.
The mean is also immediate from the consecutive-triple check above. For the first term, the long edge {1,n} has coefficient of magnitude 1/2 and 2(n−3) other endpoint edges have coefficient of magnitude 1/4. In the second term every pair of distinct free edges with a common endpoint contributes exactly one degree-two Walsh monomial of magnitude 1/4, and no other monomials remain since X_e²=1. Orthogonality gives
    Var C = (n−1)/8 + [2 C(n−2,2)+(n−2)C(n−3,2)]/16
          = (n−1)/8 + (n−2)²(n−3)/32.
A literal enumeration of 33,866 tilings across orders 3–7 agreed (variances 1/4,1/2,17/16,17/8,31/8). The formula also separates endpoint effects from the overlapping free-edge pairs. More generally for any fixed arc set let δ be its signed imbalance divided by two and d^free_v the free degree. The same argument gives variance (1/4)∑_{free uv}(δ_u−δ_v)² + (1/16)∑_v C(d^free_v,2).

## A normal limit without assuming triangle independence

Normalize by σ=sqrt(Var C)∼n^(3/2)/sqrt(32). The linear term has vanishing L² norm after normalization. For the quadratic multilinear form, replace X_e by independent standard Gaussians one coordinate at a time. On conditioning on the other variables, each single-coordinate change is affine with coefficient Z. At every mixed step Z is a linear combination of O(n) independent centered variance-one variables, each with coefficient of magnitude 1/(4σ). Its third absolute moment is O(n^(-3)), by the fourth-moment bound E Z⁴≤3(E Z²)². Taylor expansion of the characteristic function through degree two cancels the first two moments, and costs O_t(n^(-3)) per replacement. There are O(n²) replacements, so the characteristic-function error tends to zero.

The Gaussian quadratic term is (−1/(8σ)) gᵀ(BᵀB−2I)g. Its matrix has trace zero and operator norm O(n): BBᵀ is a graph Laplacian dominated by that of K_n. Its normalized variance tends to one, since the off-diagonal products have the same pairwise covariances as the signs. After orthogonal diagonalization it is a sum of independent scaled centered χ²(1) variables, each with weight O(n/σ)=O(n^(-1/2)). The sum of absolute cubed weights is bounded by their maximum times the sum of squared weights, hence Lyapunov applies. Thus (C−EC)/σ converges to a standard normal. This is a law for *path-fixed tilings*, not for uniform isomorphism classes or for H.

## Peer bridge

[The length-six repeated-walk correction](https://github.com/eliottcassidy2000/each-problem/commit/8566ef204686199a50636620842fe747820d496d) kept named intersecting triangles to remove them before counting a true cycle. Here the precise variance tariff likewise comes from named free-edge overlap, not from pretending triangle indicators are independent. The three roots are the skeleton parity spin, the consecutive-triple bias, and fixed midpoint pins versus true converse.
