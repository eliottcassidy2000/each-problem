# Dyadic Ramsey-capacity deficits: exact first two moments and singular limit

Archive pass S122, [exact dyadic periods](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/DYADIC_PERIOD.md). Its immediate successor [S123 all-budget kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/monoidal_ramsey/ALL_BUDGET_KERNEL.md) already solves all integer capacity rows, including rows5–8 and row9. We use that stronger archived theorem rather than re-claiming row formulas. Here the new object is the complete *normalized nonzero-residue penalty profile* as the dyadic clique budget grows.

For A=L=2^k, define at grid x=b/L, b=0,...,L−1,

    D_k(x)= x − F(L,b)/5^k
          = [w(L)b−F(L,b)]/5^k.

F is the exact capacity of the specified C5/join/union class and w(L)=(5/2)^k. Extend F(L,0)=0. Then the mean and mean square over uniform grid x are exactly

    E D_k = (1−2^(−k))/10,

    E D_k² = 31/2775 − (1/50)2^(−k)
                    − (23/150)4^(−k) + (6/37)(13/50)^k.

In particular the limiting variance is 13/11100, not a heuristic random-digit estimate.

## Exact binary probability dictionary

The S123 kernel gives F(L,b)=Σ_{j<b} Σ_{i<L}2^popcount(i&j). The inner sum factors by bit and equals 2^(k−popcount j)3^popcount j. Thus dividing by 5^k gives the strict CDF of Y_k=Σ_{i=1}^k ξ_i 2^(−i), with independent P(ξ=1)=p=3/5 and q=2/5. In the limit Y has the biased binary Bernoulli distribution, CDF C. Since one can couple the bits with fair bits to ensure every biased bit is at least its fair partner, C(x)≤x. The normalized penalty is nonnegative and converges uniformly (after piecewise-constant grid extension) to

    D(x)=x−C(x), 0≤x≤1.

Indeed Y is Y_k plus a tail in [0,2^(−k)], so within a binary grid cell the CDF varies by at most its cylinder mass, bounded by p^k. Grid rounding adds at most 2^(−k). The limit is continuous; C is singular with respect to Lebesgue measure, because by the strong law its typical binary tapes have one-frequency p, whereas Lebesgue-typical tapes have frequency 1/2. Ambiguous dyadic expansions form a null set. This is a precise continuous/discrete bridge, not merely numerical resemblance.

## Finite moments without any sampling

Let μ_k=E Y_k=p(1−1/L), ν_k=E Y_k²=μ_k²+pq(1−1/L²)/3, and M_k=E max(Y_k,Y'_k) for an independent copy. Average strict CDF values over b=0..L−1: E C_k=(L−1)/L−μ_k. Since E x=(L−1)/(2L) this gives the stated mean. For the square use exact integer summation over b>LY_k or b>L max(Y_k,Y'_k). It yields

    E D_k² = (L−1)(2L−1)/(6L²)+ν_k+μ_k/L−M_k.

To evaluate M_k, peel its first binary digit. Both first digits zero or both one (probability q² or p²) recurse into the maximum; mixed digits choose the one branch with an independent ordinary tail. Consequently

    M_k=(p²+q²)M_(k−1)/2+p²/2+pq(1+μ_(k−1)), M_0=0.

Put λ=(p²+q²)/2=13/50. Its fixed limit is M=(p²+2pq(1+p))/(1+2pq)=141/185. Solving the geometric recurrence gives

    M_k=M−p/L+(p−M)λ^k.

Substitution simplifies exactly to the displayed mean square. At k=0 both formulas give zero. In the limit subtract the square of the mean 1/100 from 31/2775 to get 13/11100.

## Sharp regularity and endpoint echo

The limit penalty is Hölder continuous with exponent α=−log₂(3/5). For |x−y| between 2^(−k−1) and 2^(−k), the interval meets at most two length-2^(−k) cylinders, whose probabilities are at most (3/5)^k. Add the linear x−y term. No larger exponent is valid: D(1−2^(−k))=(3/5)^k−2^(−k), while D(1)=0. In particular the limit is not Lipschitz, even though every finite capacity row is a perfectly discrete exact integer object.

Three archive joins: S69 centered base-49 coverage and residue-address multiplicity; S109's independent binomial minority repair; S119 Fourier carry anti-concentration. Together they explain why the kernel's digit marks define a genuine distribution while an unmarked slope forgets all nonzero-residue penalty behavior. S122's minimal periods and S123's kernel remain credited. No unrestricted Ramsey claim or new general capacity formula is asserted.

## Finite replay

For k≤12 build j weights 2^(k−wt(j))3^wt(j), prefix sum U_b, and verify using exact integer rationals that Σ(b 5^k−L U_b)/(L²5^k) equals the displayed mean and that Σ(b 5^k−L U_b)^2/(L³25^k) equals the displayed second moment. The all-k proof above is algebraic.
