# Transfer 1155 — k-nacci discrete/continuous defect series

Source [Opus S117](https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b), index 752. Let rho_k>1 solve sum_{j=1}^k rho_k^{−j}=1, k>=2. This is unique by monotonicity. Telescoping yields rho_k+rho_k^{−k}=2, but does not alone select an OCF fugacity.

Put t=(2−rho_k)/2 and z=2^{−k−1}. Then t=z(1−t)^−k. Lagrange inversion gives exact convergent positive series
t=sum_{j>=1} (1/j) binom((k+1)j−2,j−1) z^j.
The inverse z=t(1−t)^k is increasing on [0,1/(k+1)], with critical z_c=k^k/(k+1)^{k+1}. The smaller branch attains the desired root (the other root t=1/2 corresponds to rho=1). To see strict convergence at z=2^{−k−1}, evaluate at t=1/2: z=z0, strictly beyond the unique maximum's input. Thus z0<z_c, and the analytic inverse series converges there by the nonnegative coefficients and its radius z_c from the inverse derivative or their binomial growth.

Uniform large-k expansion: 2−rho_k=2^−k+k·2^(−2k−1)+O(k²2^−3k). For a direct estimate, Bernoulli (1−2^−k)^k>=1−k2^−k>=1/2 implies the smaller fixed point t<=2z. Taylor expansion (1−t)^−k=1+kt+O(k²t²) uniformly for t<=2^−k, since kt<=1/2 and the second derivative is bounded by a constant times k². First t=z+O(kz²), then substitute to get t=z+kz²+O(k²z³). This is an actual dyadic seam calibration; the k-nacci defects are algebraic and do not prove transcendence of Cassidy's constant or explain why OCF weights cycles by 2. The latter weight comes from the combinatorial identity, not from an algebraic reparameterization.