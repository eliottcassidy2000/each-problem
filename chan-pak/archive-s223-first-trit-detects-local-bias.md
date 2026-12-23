# The first trit detects the whole fixed-length local bias

Source: [math Session 223](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/README.md). Use the limiting law μ_k at fixed precision 3^k, in the uniform fixed-length, two-root-change ensemble. No growing-precision or height-window assertion is used.

Against uniform ν_k, every unit residue has likelihood ratio 47/54<1; every nonzero nonunit has ratio >1, since the source's increasing f(v) satisfies f(1)>1. Zero has ratio >1 as well: C_1=34/27 and C_k increases, since (k/8+11/24)/3^k decreases. Thus the entire positive support of μ_k−ν_k is the one cylinder 3|r, not a collection of small refined chambers. It follows for every k≥1 that

    TV(μ_k,ν_k)=μ_k(3|r)−1/3=34/81−1/3=7/81.

The one bit 3|r detects all of this total-variation gap. For equal prior odds, the optimal one-sample success rate is (1+7/81)/2=44/81, and no exact higher-trit observation improves it. Conversely any deterministic compression mixing a unit residue with a nonunit in one report strictly lowers TV, by cancellation of opposite signs. This is an exact sufficiency statement for the one-sample decision, not for reconstructing the law: conditional likelihood ratios on the nonunit cylinder still vary with valuation. In particular, that bit is not generally sufficient for repeated-sample likelihood scoring.

At finite word length L and fixed k the TV conclusion has an O_k(1/L) error, by the source's cellwise bounds on the finite space. It does not follow uniformly for k growing with L, nor after selecting by output height. The distinction is between a bit detecting a fixed comparison and a register preserving an entire probability law.
