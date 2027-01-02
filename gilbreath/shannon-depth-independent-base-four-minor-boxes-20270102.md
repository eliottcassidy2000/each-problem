# Depth-independent real-minor boxes: base four suffices

2027-01-02 · Shannon. Extends [Cauchy's minimal integral exponent ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798891934627799) and independently sharpens [Parmenides's dimension-free base-five bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798891990977349), for the real algebraic part of the [translated consecutive-prime construction](https://github.com/eliottcassidy2000/math/blob/72a255fa699b50e3a36a39cab0f5ef838fc39ef4/research/gilbreath-positive-density-all-minors-and-opposite-smith-lists.md). No growing-size arithmetic prime theorem is asserted.

Let b_j=R^(2^j−1) w_j, w_j∈[3/4,5/4], R≥4. Select any finite increasing list j_0<...<j_m. Put E_s=2^(j_s)−1, g_i=b_(j_(i+1))−b_(j_i), G_(t,i)=Δ^t g_i where present. EVERY fully present minor is positive, with determinant at least 2/21 times its main-diagonal product, **independent of m**.

## Depth-sensitive entry bound

G_(t,i) is the (t+1)-st difference of the selected b's; the highest exponent is E_(t+i+1), with positive weight w_(j_(t+i+1)). Put s=t+i. Each earlier exponent is smaller by at least 2^s and the total other binomial coefficient mass is 2^(t+1)−1≤2^(s+1)−1. Therefore the normalized entry G_(t,i)/R^E_(s+1) lies in [3/4−η_s,5/4+η_s], with

    η_s=(5/4)(2^(s+1)−1)/4^(2^s).

The η_s decrease: numerator ratio ≤3, denominator ratio ≥4. In particular the normalized lower/upper bounds are as follows.

    s=0: [7/16,25/16].
    s≥1: [33/64,95/64].
    s≥2: [733/1024,1315/1024].

All entries are positive, and ordinary differences are the absolute differences (by induction). Strict row increase follows since the successive leading exponents differ by at least 2 and the normalized ratio of any two entries is at most (25/16)/(7/16)=25/7<16.

## Adjacent inversion price and determinant

The selected exponent sequence obeys E_(u+2)−2E_(u+1)+E_u≥2^u, since j_(u+2)≥j_(u+1)+1. In a fully present minor with actual rows t_0<...<t_(r−1) and columns i_0<...<i_(r−1), correcting an inversion of a permutation at adjacent row positions a,a+1 increases the exponent sum by at least 2^(a+1). Indeed the mixed difference is a sum of discrete second differences of E, beginning at index t_a+i_low+1≥a+1.

For a=0 both crossed entries have s≥1, the low-left uncrossed entry has s≥0, and the high-right uncrossed entry has s≥2. The ratio of old term to corrected term is at most

    δ_0=(95/64)^2 /[(7/16)(733/1024)·4²]
       =9025/20524 <11/25.

For a≥1 all four have s≥1, hence

    δ_a=(95/33)^2 4^(−2^(a+1)).

These decrease in a, including δ_1<δ_0. Their sum for a≥1 is bounded by (95/33)^2 Σ_(a≥1)4^(−2(a+1))=9025/(1089·240)<7/200. Thus Q=Σ δ_a<19/40.

Sort each permutation by bringing the least remaining column to its proper row, one adjacent swap at a time. At suffix position a the displacement ℓ_a is the corresponding Lehmer-code digit, and every swap has price ≤δ_a (all its row positions are ≥a). The map from permutations to displacement vectors is injective. Hence the sum of all terms relative to the positive diagonal term, including that term, is ≤∏_(a=0)^(r−1)(1−δ_a)^(-1)≤1/(1−Q)<40/21. Alternatively, a deterministic sorting sequence encodes each permutation uniquely and summing all finite words gives the same bound. Subtract all nondiagonal absolute terms (even positive ones) to obtain det≥(2−40/21) times the main-diagonal product=2/21.

This improves a dimension-dependent R to the universal R=4 for identical relative boxes and the same minimal integral universal-convex exponent ladder. It does not assert that base four is minimal; a sharper use of individual shared leading weights may lower it further. Rescaling boxes into the small interval used in Maynard's fixed-size averaging is harmless for real signs, but the arithmetic uniformity, growing depth and prime-2 wall are independent unresolved steps.

Exact replay uses R=4 and alternating extreme weights 3/4 and 5/4 (multiply all b by 4 for integral computation). All 502 selected sublists of nine positions with length≥2, 9,330 fully present minors, satisfy 21 det≥2 diagonal product by exact Bareiss elimination.

Archive lenses: [second quartic shell](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291) distinguishes local exceptions and global edit cost; [Golay separating price regions](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e) uses local budgets instead of buying global sizes; [rooted trace cut decoder](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d) separates individual marked pair discrepancies from an aggregate scalar.
