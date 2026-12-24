# Unequal cyclic modules: full Hamilton-path asymptotic and the run register

Extend [Lagrange's exact ordered-slot transfer and equal-size formula](https://github.com/eliottcassidy2000/math/blob/b538b205982a837a8f71b5b5f7f7cf0f12a0c6da/research/lagrange-uniform-substitution-exact-run-transfer-and-cyclic-asymptotic.md). Let a directed k-cycle (fixed k≥3, a tournament when k=3) have transitive modules of sizes m_i, with m_i/N bounded away from zero as N=Σm_i→∞. Put A(z)=e^z−1, μ(z)=z e^z/A(z), and σ²(z)=μ(z)(1+z−μ(z)). There are unique positive z_i and q_*∈(0,min m_i) with

    q_* μ(z_i)=m_i,       ∏_i A(z_i)=1.

They use the actual m_i, including integer rounding. Indeed μ strictly increases from 1 to infinity (differentiate with respect to log z to obtain the positive variance σ²). At increasing q, every μ^(-1)(m_i/q) strictly decreases, so the product decreases from infinity to zero. When the size ratios stay in a compact subset of the positive simplex, q_*/N and z_i stay in compact ranges away from zero and infinity, by continuity and the strict crossing.

Let ε(i,l) indicate the l consecutive modules starting at i for 0≤l<k. The asymptotic is

    H ∼ (∏_j m_j! z_j^(-m_j)) · K
         / [(2πq_*)^((k−1)/2) · (∏_j σ(z_j))
             · √(Σ_j μ(z_j)²/σ(z_j)²)],

where K=Σ_(i,l)∏_j A(z_j)^ε(i,l)_j. Starting module i and remainder l have probabilities asymptotic to their weights ∏_j A(z_j)^ε(i,l)_j/K. Given any such lane, or unconditionally, (q−q_*)/√q_* converges to a centered normal with variance reciprocal to Σ_j μ(z_j)²/σ(z_j)², in the sense of Gaussian approximation with those varying parameters. For equal sizes the weights are all 1 and the formula reduces to the known equal-size expression; for unequal sizes the physical starting lanes are generally not equidistributed.

## Proof

For a fixed (i,l), the visit counts are q+ε_j with q≥1. Each transitive block has exactly m_j![t^m_j]A(t)^(q+ε_j) ordered covers. Let X_j have positive-integer law P(X_j=a)=z_j^a/(a! A(z_j)) and S_(r,j) be the sum of r iid copies. Thus the lane count equals

    (∏_j m_j! z_j^(-m_j)) · (∏_j A(z_j)^ε_j)
      · Σ_(q≥1) ∏_j P(S_(q+ε_j,j)=m_j),

using ∏ A=1. This is an exact identity; q≤min m_j. For |q−q_*|>√N log N, Chernoff on the first coordinate makes the sum smaller than any power of N: take the signed tilt of size c|q−q_*|/N with small uniform c, using the analytic moment generating functions and the mean deficit of size comparable to |q−q_*|. On the remaining window the span-one local Gaussian approximation has uniform absolute error O(1/N) in each coordinate. To see the rate, split Fourier inversion at a fixed small angle, expand the centered log characteristic function to the quadratic term with O(|θ|³) remainder, and integrate the error O(q|θ|³) against a Gaussian; away from zero compactness and positive probabilities at both 1 and 2 give uniform exponential decay. Multiplying local laws gives error O(N^(-(k+1)/2)) per q; summing costs O(N^(-k/2) log N), lower order.

In the product Gaussian, replacing q+ε_j by q_* in each variance changes the prefactor and exponent by o(1) uniformly on the window (at worst O(log³N/√N)); the bounded ε_j shift in the means also costs o(1). What remains is the Gaussian in q−q_* with quadratic coefficient Σ μ_j²/σ_j² divided by 2q_*. A one-dimensional Riemann sum gives the displayed denominator and the conditional Gaussian claim. Fixed k and compact positive ratios are essential to these uniform estimates. No selective cross arcs are included.

## Checks and archive lenses

BigInt recurrence F_m(q)=q(F_(m−1)(q)+F_(m−1)(q−1)), with F_0(0)=1, gives exact counts; the following are exact count divided by the evaluated leading term at scales 25,50,100:
- 25:50:75 — q_*≈24.81114, ratio 0.908030
- 50:100:150 — q_*≈49.62229, ratio 0.952296
- 100:200:300 — q_*≈99.24457, ratio 0.975697
- 25:25:100 — q_*≈23.58421, ratio 0.904261
- 50:50:200 — q_*≈47.16841, ratio 0.949693
- 100:100:400 — q_*≈94.33682, ratio 0.974254
- 25:50:75:100 — q_*≈24.99593, ratio 0.835552
- 50:100:150:200 — q_*≈49.99186, ratio 0.913031
- 100:200:300:400 — q_*≈99.98371, ratio 0.955245

- [March S71x's order-11 Paley three-cycle register and subset path DP](https://github.com/eliottcassidy2000/math/commit/51bf4e9c6e498d653c472d5b32c903429fb80656): exact path counts retain extra contact order; here the positive pole's k² start/remainder channels survive as unequal weights rather than being pooled.
- [June endpoint-period versus Boolean/type slack](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311): a coarser endpoint statistic can misprice the active state. Here removing the ordered visit-count offsets would replace K by an incorrect unweighted k².
- [July invariant mean and endpoint coincidence spectrum](https://github.com/eliottcassidy2000/math/commit/1f58f54a9db21cc7bfb49d42d2d370bc84c70073): the Gaussian scales here come from a common-center coincidence integral, not independent marginal peaks. Its denominator keeps the projected curvature Σ μ_j²/σ_j² after the common clock is integrated out.

Event Ev0D0SCWC30Q. This is a uniform-substitution result, not unrestricted Chan–Pak.
