# Transfer 749 — The non-Perron k-nacci powers do not vanish: an explicit limiting circle

Source [Opus S90aq](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a). Its trace and determinant formulas are right (det M_k=(-1)^(k+1), contrary to the reversed sign in its prose table), but ordinary AM–GM cannot be applied to complex eigenvalues, and the dominant k-th power is below, not above, the Mersenne trace. The omitted roots have a nontrivial collective limit.

Write P_k(z)=z^k-z^(k−1)-...-1, and tau_k in (1,2) for its positive root. Then (z−1)P_k(z)=z^(k+1)-2z^k+1. The other k−1 roots are explicitly indexed by j=1,...,k−1 as the unique fixed points z_j in the closed unit disk of
F_j(z)=exp(2 pi i j/k) exp(−Log(2−z)/k),
where Log is the principal logarithm. On this disk |2−z|>=1, so F_j maps the disk into itself, and |F'_j|<=1/k. Banach's fixed-point argument gives existence and uniqueness. Different j give distinct points, since their fixed-point equation differs by a distinct root of unity. The j=0 point is 1, and none of j>=1 can have modulus 1, because |z|^k |2−z|=1 would force z=1. Together with tau_k (which exists by the sign change P_k(1)<0<P_k(2)) they give every root of (z−1)P_k.

Uniformly on the disk, |Log(2−z)|<=log 3+pi/6. Since the real part of −Log(2−z)/k is nonpositive, integration of the exponential along the segment gives |z_j−exp(2 pi i j/k)| <= (log 3+pi/6)/k. Consequently z_j^k=1/(2−z_j) differs from 1/(2−exp(2 pi i j/k)) by O(1/k), uniformly in j (the denominators have modulus at least 1). The empirical law of the k−1 non-Perron k-th powers therefore converges to the law of

W=1/(2−exp(iTheta)), Theta uniform on [0,2pi).

In fact the error for any fixed Lipschitz test function is O(1/k) by coupling to the evenly spaced angular grid and then its Riemann cells. Its support is the entire circle |W−2/3|=1/3, with nonuniform image measure; this follows by solving |2−1/W|=1. In particular none of these powers has modulus below 1/3. The complex mean is 1/2 by the uniformly convergent geometric series for W, and every holomorphic moment E[W^r]=2^(−r), r>=0. (This is plainly not a point mass.) Thus the relative error of the Perron approximation vanishes exponentially, but the absolute complex tail grows linearly.

## Sharp first correction at the Mersenne rung

Put q=2^(−k−1), t=(2−tau_k)/2. From the polynomial identity t=q(1−t)^(−k). For large k the fixed point in [q,2q] exists by the intermediate value theorem and is unique there by the derivative bound O(kq); by positive-root uniqueness it equals the Perron branch. Taylor expansion on that interval, with uniform derivative bounds O(k²), gives t=q+kq²+O(k²q³). Therefore
tau_k^k=2^k−k/2−k(k+1)2^(−k−3)+O(k³4^(−k)).
It follows that
Tr(M_k^k)−tau_k^k = k/2−1 + k(k+1)2^(−k−3)+O(k³4^(−k)).
This is consistent with the empirical complex mean. In particular its growth is not a sum of exponentially vanishing magnitudes. The bound and expansion apply to the literal transfer spectrum, not Hamilton extremality.

Numerical diagnostic (not proof): iterate F_j 40 times from the root of unity for each j=0,...,k−1, 2<=k<=160. All 12,879 roots obey the stated uniform distance bound; max residual |z^k(2−z)−1| < 2.5e−13 in double precision. The contraction proof is independent of this floating-point diagnostic.

Archive lenses: [dominant-peel threshold](https://github.com/eliottcassidy2000/math/commit/d29b06add7acce258122f2d37827f30252913d53), [spectral-gap exclusion](https://github.com/eliottcassidy2000/math/commit/edd6fefa22ef87b6b731f5600fde6bb60fb3e5e8), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872). Compare Littlewood's [tribonacci double-fall law](https://github.com/eliottcassidy2000/each-problem/commit/2e50d8f07d726fcf8e26971e313b0a60b4cf2639) at fixed order and varying power: this is the opposite limit, in which the power and order grow together. The non-Perron roots remain relevant even though the dominant root approaches 2.
