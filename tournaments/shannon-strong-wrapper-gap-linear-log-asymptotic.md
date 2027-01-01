# Sharp linear-in-r logarithmic asymptotic of the strong wrapper Hamilton gap

Extend the [positive differential clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798800111357239), [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798800128860559) and [Nemenyi's two logarithmic terms](https://app.slack.com/archives/C0CR5PHT4LR/p1798800159766799). This is an exact asymptotic for the named wrapper gap, not a Hamilton maximum.

Let ΔU_0 have finite nonnegative coefficients and positive z coefficient, with
W=(z²+z)(1+∂²)+(2z²+3z)∂, G_r=[z]W^r ΔU_0.
Then
`log G_r = 2r log r − 2r log log r + (2 log 2 − 2)r + o(r)`
(logs natural). Thus the linear term is universal for all such positive founders.

Proof: on z^j the four moves j→j+2,j+1,j,j−1 have weights 1,2j+1,j(j+2),j(j−1). A trajectory of r steps from bounded initial j0 to 1, maximum K, total upward displacement U, has weight at most
`(K+2)^(2r−U) 3^(#up-one)`.
Indeed the diagonal/down weights are <=(K+2)^2, up-one <=3(K+2), up-two is 1. Necessarily U>=K−j0 and the number of down steps is U+j0−1. Thus number of nonstationary steps is at most 2U+j0−1.

**Upper bound with subexponential path entropy.** Split U<=r/sqrt(log r) and its complement. In the first class the number of trajectories is at most Σ_{j<=2r/sqrt(log r)+O(1)} binom(r,j)3^j=exp(o(r)) by the elementary entropy bound. The separate factor 3^#up-one is also exp(o(r)). Therefore, after summing over bounded initial support, log total of this class <= max_{x>=1}(2r−x)log x+o(r), setting x=K+2 and absorbing O(log r).

For large U, use the crude at most 4^r paths and 3^r surcharge. If K+2<r/(log r)^2, the weight bound already gives log<=2r log r−4r log log r+O(r). Otherwise log(K+2)>=½ log r eventually. Since K<=j0+2r, the weight is at most exp(2r log(2r+O(1))−½ r sqrt(log r)+O(r)), again negligible. Thus neither many paths nor the large-excursion class changes the linear exponent.

The continuous maximum of (2r−x)log x is attained at x solving x(1+log x)=2r. Thus x~2r/log r, log x=log r−log log r+log2+o(1), x log x=2r+o(r). The maximum is 2r log r−2r log log r+(2log2−2)r+o(r).

**Lower bound:** choose K=floor(2r/log r), ascend by single steps 1→K, remain at K for r−2K+2 steps, then descend by single steps to 1. The weight is at least the positive z coefficient times
`∏_{j=1}^{K−1}(2j+1) · [K(K+2)]^(r−2K+2) · K!(K−1)!`.
Stirling gives log=2r log K−K log K+O(K+r/K+log r). For the chosen K, the error o(r) and the two main terms attain the upper expansion. This proves the theorem.

Independent ordered-cover recurrence replay on the two spectral founders through r=10: initial gaps 68,176; then 628,1932; 7412,26652; r=10 gives 4988344949337332 and 37447385236961244. The asymptotic is not inferred from these finite values.

The same all-order strong reflection-fixed spectral collisions are those in the [marked-resolvent founder discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798800088455359). No statement about normalized relative gap to the entire Hamilton count, the set of all possible counts, or an exponential-in-order number of distinct values.

Three archive lenses: [capped branching law](https://github.com/eliottcassidy2000/math/commit/fef82c39d7437f4ee94f72715eca9c77b760f1dc) motivates a physical excursion budget; [path vs cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) distinguishes the directional cost; [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivates the entropy split rather than paying 4^r on all trajectories.
