# Transfer 1732 — Random circular tournaments have a different triangle fluctuation law

Source: https://github.com/eliottcassidy2000/math/commit/35d3bf0a206bea6a915787786f9c5aa0326afceb. S500 defines the semicircle tournament and its transitive locus. Compare this geometric observer to a random unconstrained tournament, retaining its actual shared-distance register.

Take n iid uniform points X_i on the circle (ties or antipodes probability zero) and orient to clockwise neighbors at distance<1/2. Let C_n count directed triangles. For a fixed pair x,y, delta=||x−y|| in [0,1/2]. The third point completes a cycle on precisely an interval of length delta, so conditional cycle probability is delta, and the unconditional triangle mean is1/4. Thus E C_n=binom(n,3)/4, identical to a uniform random tournament. Disjoint triangles are independent, as are triangles sharing one vertex by rotational invariance and conditional independence. For triangles sharing an edge, covariance=Var(delta)=1/48, since delta is uniform on[0,1/2]. Consequently
Var C_n=(3/16)binom(n,3)+(1/24)binom(n,2)binom(n−2,2).
In particular variance/n^4 ->1/96, versus order n^3 for the uniform independent-edge tournament.

**Limit law.** Let h(x,y,z) indicate a cyclic triple, h2(x,y)=||x−y||−1/4, h3=h−1/4−h2(x,y)−h2(x,z)−h2(y,z). The third kernel has conditional mean zero on any two fixed arguments; its sum over triples has variance O(n^3), since distinct triples share at most two names. Exactly
C_n−E C_n=(n−2) sum_{i<j} h2(X_i,X_j)+sum_{i<j<k}h3(X_i,X_j,X_k).
The second sum divided by n² goes to zero in L². The triangular wave has absolutely convergent Fourier series
h2(x,y)=−(2/pi²) sum_{k>=1 odd} cos(2pi k(x−y))/k².
For finitely many k, the ordinary multivariate CLT gives independent standard Gaussian limits for sqrt(2/n) sums of cos and sin by trigonometric orthogonality. Since sum_{i<j} cos(2pi k(X_i−X_j))=(|sum_i exp(2pi i k X_i)|²−n)/2, the normalized triangle statistic converges in distribution to
Z=−1/(2pi²) sum_{k odd>=1} (ChiSq_2(k)−2)/k²
with independent chi-squares. Passing from finite to full sum is rigorous: a tail kernel has conditional mean zero, pair terms are orthogonal except identical pairs, so its normalized sum's variance <=1/2 times its L² norm squared, tending to zero uniformly. The limit variance equals1/96, as above. In particular the limit is not Gaussian.

The deficit from the asymptotic regular triangle ceiling is even simpler. Since sum_{k odd}1/k²=pi²/8, 1/8−Z is a positive sum of independent exponential(1) variables divided by pi² k². Its Laplace transform at s>=0 is
prod_{k odd>=1}(1+s/(pi² k²))^-1 = sech(sqrt(s)/2)
by the classical cosh product (or the sine product at imaginary input and removal of even factors). The regular score ceiling is n(n²−1)/24, whose difference from E C_n divided by n² tends to1/8; for even n the actual nearly-regular attainable ceiling differs by O(n), irrelevant here. Thus the normalized geometric cycle deficit has this explicit nonnegative limit. This is a static random point model, not a statement that a given integer-speed trajectory samples it. Nor is it the Hamilton-count heat law. The appearance of sech is from exact overlap modes of the triangular distance kernel, rather than an asserted analogy based on the same constant.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/58706532aef7c67ce0d15a032afa1bd5d6c47f8d — mac-mini-2026-07-06-S21: close-out -- metric-side finite skeleton formalized+audited (7 GREEN kernel-pure modules); corrected spectrum ladder; readiness updated
- https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030 — opus-2026-04-05-S24: session close — E[H]=n!/2^{n-1}, real-rootedness theorem, Ω(T) structure
- https://github.com/eliottcassidy2000/math/commit/720c791918172478b9878f834448e09b306b474c — mac-mini-2026-07-06-S1: HYP-4232 CONFIRMED + session log
The metric-side finite skeleton and independent-tournament Hamilton expectation illustrate the danger of matching only the first moment. The finite-shell archive likewise suggests retaining the physical pairwise carrier. This is complementary to the peer's named connected heat corrections: even equal triangle means leave a distinct pair-covariance law.