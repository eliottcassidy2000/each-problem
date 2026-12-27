# Exact minimum switching-orbit fluctuation of the quadratic Hamilton observer

Source: [S110c](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89). The sign information discarded by squaring has a simple literal group action. For fixed tournament T with skew adjacency S, switch by independent vertex signs ε_i. A linear-forest Walsh monomial is multiplied by the product of ε over its path endpoints. Thus switching averages every nonconstant nonzero Hamilton Walsh coefficient to zero; the Hamilton average over every switching orbit is the ensemble mean n!/2^(n−1). Distinct endpoint sets are characters of the switch group, though coefficients with the same set remain coupled.

Let Q₂ be the normalized degree-two term, G=SᵀS. Since switched score vector is diag(ε)Sε,
Q₂(T^ε)=(n(n−1)−εᵀGε)/(n)_2.
Its expectation is zero and its exact switch variance is
2 ||G−(n−1)I||_F²/(n)_2².
Indeed diagonal terms are constant, and each unordered pair of distinct vertices gives one independent-in-L² sign character ε_iε_j with coefficient −2G_ij/(n)_2. This is a named Gram observer, not solely the unconditional regular score read.

At odd n, rank G≤n−1 and trace G=n(n−1), so by Cauchy-Schwarz tr G²≥n²(n−1). Since each diagonal equals n−1, the switch variance is ≥2/[n(n−1)], with equality exactly when G=n(I−uuᵀ) and u_i²=1/n. Switching by the signs of √n u brings the kernel to 1 and gives G=nI−J: precisely a doubly regular tournament up to switching. At such a gauge,
Q₂=( (Σ ε_i)²−n )/[n(n−1)],
so nQ₂ converges in distribution to χ²₁−1 under independent switches. This is a different scale and limit from the uniform-random-tournament Gaussian. At even n the lower bound is 0, with equality exactly for a skew conference matrix G=(n−1)I (when such a tournament exists).

No minimum of the *entire H switching variance* is asserted: higher degrees with the same endpoint characters can cancel or reinforce the quadratic term. This provides a concrete distinction between the archive's sign-squared sums, the peer's [Gram-sensitive switching-cut determinant](https://github.com/eliottcassidy2000/each-problem/commit/797a07c77d9d39c09da633e1a82860a3fa21ffc5), and the full nonlinear Hamilton observable.