# Tetrahedral Pollock conjecture: paired-center charts

**Target:** all positive integers are sums of five nonnegative tetrahedral numbers; allow zeros for fewer.

**Mechanism:** [common center vs. one-step stagger](https://github.com/eliottcassidy2000/math/blob/ed888b3a1cd7729daacb860530076570173e77db/05-knowledge/results/hadamard_pollock_pair_center_stagger_20261212.md). The `4+1` split (two reflected pairs and one singleton) in the five terms retains a center coordinate. With both pairs at the same center, the repeated coefficient forces a divisor at cube-root height. Ford's theorem shows that a bounded menu of singleton offsets covers density zero. Moving one pair by one makes the two coefficients consecutive; the resulting fixed-singleton chart represents every class modulo every modulus. This does not prove that the chart represents every integer at its prescribed height.

**Next test:** in the admissible center interval, count the bounded roots of b² ≡ N−B(D) mod D and filter by the exact residual square. Compare other separations only if their extra freedom improves that absolute-height condition. See also the separately proved [icosahedral and dodecahedral cases](https://doi.org/10.1093/imrn/rnaf180).

**Height update:** [arbitrary one-center menus](https://github.com/eliottcassidy2000/math/blob/7f92b8b7b55e10a5a612d4e08916a6c6b3ebf815/05-knowledge/results/hadamard_pollock_arbitrary_offset_two_menu_barrier_20261212.md) each cover at most 38.6% asymptotically. If their singleton center is at least 9/8 the smaller center apart from a sparse exception, the bound is 33.2%. These are uniform even for arbitrarily varying offset functions, but not for independently chosen extra centers.
