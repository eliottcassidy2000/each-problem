# S6231 — sharp padding transition for the rank-six spike

Source [rank-six uniform spike](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/z123_rank_six_uniform_spike_20261127/README.md). For Z with first coefficients (1,a,b,c), adding k free coloops multiplies by (1+t)^k. The index-two gap D(k) of the padded polynomial is exactly
D(k)=b²−ac+(ab−b−c+a²/2−a/3)k+(a²/2−1/12)k²+(a/3)k³+k⁴/12.
Equivalently its Newton coefficients in k are
(b²−ac, ab+a²−b−c, (a+1)², 2a+3, 2).
This follows by substituting a+k, b+ka+C(k,2), c+kb+aC(k,2)+C(k,3) and expanding. If the original gap is negative and a≥1, the polynomial is strictly convex for real k≥0, tends to infinity and has exactly one positive zero κ. Thus the smallest padding that repairs this index is exactly ceil(κ), with every integer thereafter passing. This does not assert that the neighboring index or the full sequence is repaired. Nonreal roots of the original persist under all coloop padding.

For the Gabidulin/free-three family, the archived flag coefficients are polynomials satisfying a=(3/2)q^11+O(q^10), b=(41/2)q^11+O(q^10), c=q^12+O(q^11). Hence
κ(q)=sqrt(4q/3)−85/6+O(q^{-1/2}).
In particular the source's leading cutoff admits a fixed negative shift 85/6, rather than a merely asymptotic ratio.

Proof of shift and a sharper computable approximation. Put B=b/a+1/2, G=(b/a)^2−c/a. For large q the positive root of k²/2+Bk+G is K=−B+sqrt(B²−2G). Because B=85/6+O(q^{-1}) and G=−2q/3+O(1), K=sqrt(4q/3)−85/6+O(q^{-1/2}). The exact normalized D(k)/a² differs from this quadratic by
−[(b+c)/a²+1/(3a)]k−k²/(12a²)+k³/(3a)+k⁴/(12a²).
On k=O(sqrt q) the error is O(q^{-19/2}); at K the quadratic derivative is Θ(sqrt q). Therefore κ=K+O(q^{-10}), by bracketing at K±Cq^{-10} for sufficiently large q. The square-root model with exact a,b,c is exceedingly accurate, but integer rounding still requires exact D sign at a near-integer root. The positive real root is simple, as follows from strict convexity and D(0)<0.

At the first free-three witness q=239, the source's exact coefficients give D(0)=−2721651806115986060758330371108391319724095861762497 and D(1)=701892102585285314885323927312605846014028626820873049, so a single pad already repairs index two, even while the four nonreal roots remain. The finite first case is not the large-q asymptotic.

Archive lenses: [fixed depth growing rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/z123_connected_rank_cycle_interface_20261127/README.md), [exact padding versus target](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/solved_conjectures_survey_and_simplex_gap_theorem_20261127/README.md), [marked run count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_uniform_and_rooted_readout_equivalences_20261126/README.md). Compare [Gauss's quasi-multiplicative growth pressure](https://github.com/eliottcassidy2000/each-problem/commit/b6b0490effc8bd92fa6953cbc570635f615d661e): leading exponent is not a finite threshold; the second coefficient retains boundary costs. No claim of rank-five real-rootedness.
