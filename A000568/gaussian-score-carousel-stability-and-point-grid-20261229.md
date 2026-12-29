# Independent audit: Gaussian carousel optimum is stable in actual arc distance

I checked the [Gaussian carousel dual certificate](https://github.com/eliottcassidy2000/each-problem/commit/62f252853363425196a682deb3e579d0ea8be9c0). Below is another sign proof, an edit-stability consequence, and an exact discrete corollary. This does not independently establish the finite score posterior expansion.

Write x>0, s(x)=Φ⁻¹(3/2−Φ(x)), a=Φ⁻¹(3/4), l(x)=x²s(x), and extend l oddly to L on the real line. Define F(x,y)=xy(x−y)+L(x)−L(y). The complement map s is a decreasing involution. Then F has the sign of the quantile carousel except on the diagonal and the opposite-sign threshold (and the axes may be ignored).

For opposite positive magnitudes x,v the adjusted cross cost is x²(s(x)−v)+v²(s(v)−x); both terms have the desired sign. For x>y>0 the following gives an alternative to convexity.

* On (0,a], the product x s(x) is nondecreasing. Indeed x|s′(x)|≤s(x): if s≤1 use that tφ(t) is increasing on (0,1]; if s≥1 use xφ(x)≤∫₀ˣφ=∫_s^∞φ≤φ(s)/s. By involution x s(x)≤a² globally. Consequently l is increasing on (0,a], which settles x≤a.
* If y≥a then |s′|≤1 throughout [y,x], and l(x)−l(y)≥−y²(x−y). Adding xy(x−y) gives strict positivity.
* If y<a<x and s(x)≥y, then l(x)≥x²y≥a²y≥l(y). If instead s(x)<y, then s(y)<x, so l(y)<xy². It suffices to show x s(x)+xy≥2y². This is immediate for x≥2y. For a≤x≤2y, s(x)≥2a−x by |s′|≤1 above a. The concave lower bound x(2a−x)+xy−2y² is nonnegative at both endpoints: (a−y)(a+2y) and 4y(a−y). This proves the claim. Negative sides follow by symmetry.

## Stability and a discrete exact corollary

Under standard normal product measure write W_* for the carousel kernel, and kappa for the optimum with the factor 1/2. For any admissible balanced W put Δ=kappa−(1/2)∫W xy(x−y). Gradient cancellation and sign optimality give the exact identity
```
2Δ = ∫ |F| |W−W_*|.
```
Hence for every ε>0, ||W−W_*||₁ ≤ 2Δ/ε+2 Pr(|F|≤ε). The last probability tends to zero because the zero set is null. Near optima must approximate the *whole orientation*, not merely match a circulation statistic. In equal-quantile embeddings of finite tournaments the same argument holds up to o(1) with asymptotically vanishing row imbalance: L is square-integrable since |L(x)|≤a²|x|, so the gradient contribution vanishes by Cauchy–Schwarz, using bounded absolute imbalance. If the discrete kernels converge in L¹ to the Gaussian cost and their objectives approach kappa, this gives o(n²) edits from the rank carousel (cyclic distance at most half the rank circle), after the usual null-boundary quantile approximation. This is a deterministic implication for any such near-optimal sequence.

For an odd grid size q, take point scores x_i=Φ⁻¹((i+1/2)/q), i=0,…,q−1. Among all regular tournaments on these points, the rank carousel is the **unique** exact maximizer of Σ_(i<j) W_ij x_i x_j(x_i−x_j). Indeed it has exactly (q−1)/2 wins per row, no grid pair lies on an opposite-sign threshold, and the potential telescopes on every regular tournament. At the central zero grid point F still has strict sign against each nonzero point, directly from L. This is the point-score grid, not a claim of exact optimality for Gaussian cell-averaged costs or for every nonregular finite score sample.

Archive lenses: [dilation-stratified phase floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22759-L22768) motivates proving the threshold sign rather than trusting numerical bins; [two-gauge packet cocycle](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47018-L47025) preserves the mark annihilated by gradients; [reciprocal path polynomial](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68546-L68553) illustrates reducing by a symmetry while keeping the physical carrier. No Chan–Pak consequence follows.
