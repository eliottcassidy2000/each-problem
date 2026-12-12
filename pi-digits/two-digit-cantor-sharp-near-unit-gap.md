# A sharp near-unit gap for a two-digit Cantor plane

**Status.** This gives a robust Hadwiger–Nelson-style falsifier of an eventual 6/7-only decimal tail of π. It does **not** prove that the required late witnesses occur. The exact axis-only unit edge phenomenon was also found in the [concurrent Heraclitus digit note](https://github.com/eliottcassidy2000/math/blob/6b0717e56f8e68577470dcb1738750db1a72cef2/05-knowledge/results/heraclitus_pi67_missing_digit_unit_distance_and_irrationality_control_20261212.md); the refinement here is the sharp relative gap and its extremizing families, in every base b≥8.

## Exact sharp constant

For integer b≥8 put K_b={(b−1)Σ_(j≥1) ε_j b^(−j): ε_j∈{0,1}}. Consider a displacement in K_b² with absolute coordinates A≥(b−2)/b and B≤1/b. These are the only possible oblique near-unit displacements: by the first differing digit every coordinate difference lies either below 1/b or above (b−2)/b. Two large ones already have Euclidean length >1, and two small ones have length <1.

Define
    T_b = 2(b−1)/b − (b−1)²/b⁴,
    c_b = min(1−1/T_b, 1−4b/(b−2)²).
Then the best constant in the following inequality is exactly c_b:
    |A²+B²−1| ≥ c_b max(1−A²,B²).
In decimal, c_10=3/8. The inequality includes endpoints, and no non-axis unit segment occurs.

To prove it, express A as a balanced digit difference in digits 0,±(b−1). If 1−A is nonzero, its first nonzero complementary digit gives a scale q=b^(−j), j≥1, with (1−1/b)q≤1−A≤2q. All complementary digits are nonnegative (0,b−1,2(b−1)), so there is no cancellation in this bound. A nonzero B has its own leading scale r=b^(−l), l≥1, and (1−2/b)r≤B≤r. Set z=r², so q/z is an integral power of b.

If q≥z, the increasing function s(2−s), with s=1−A, bounds 1−A² below by (1−1/b)z·[2−(1−1/b)z]. Since B≤1/b in this branch and its leading scale also satisfies r≤1/b, z≤b^(-2), so 1−A²≥T_b z≥T_b B². Thus the relative gap is at least 1−1/T_b. Equality is realized by taking r=1/b, B=r, and taking 1−A=(1−1/b)r²: choose all balanced digits +1 for A except for one zero at its leading complementary place, and all +1 digits of B from its first nonzero place onward.

If q<z, then q≤z/b and 1−A²≤4q≤4z/b. Meanwhile B²≥(1−2/b)²z. This gives the second gap 1−4b/(b−2)². Sharpness follows as z→0, using q=z/b, 1−A=2q and B=(1−2/b)r. For A use balanced digits +1 until the complementary place and −1 thereafter. For B use one +1 followed by all −1. The relative gap tends to the stated value. The two coordinates can be chosen independently as differences of points of K_b. If either 1−A or B vanishes, the relative gap is one unless both vanish.

## What π would still have to supply

For the eventual 6/7 hypothesis, every sufficiently late tail satisfies
    u_n = 9({10^n π} − 2/3) ∈ K_10.
Thus any two sufficiently late paired-tail points, for example (u_n,u_(n+1)) and (u_m,u_(m+1)), are subject to the sharp 3/8 test whenever their absolute coordinate differences satisfy the large/small condition. Strict violations for arbitrarily late indices would disprove the digit hypothesis. It is a relative open inequality, not a request for an exact unit segment.

Indeed an exact rational distance on that particular finite-orbit point set is already impossible independently of the digits: each coordinate difference is an affine rational expression in π with at least one nonzero π coefficient, so squared distance equal to a rational would give a nonzero quadratic polynomial for π. A robust approximate test is essential. In the full Cantor square the surviving exact unit edges occur only where one coordinate runs between 0 and 1, holding the other fixed. The graph consists of isolated points, individual edges, and the four-corner square. The same structural statement applies to rescaled copies at any nested decimal scale.

Irrationality or even irrationality exponent exactly two cannot rule out the tail on its own. By [Bugeaud's theorem on Thue–Morse–Mahler numbers](https://www.numdam.org/articles/10.5802/aif.2666/), the decimal Thue–Morse number has exponent two. Adding 2/3 makes every fractional digit a 6 or 7 without carry and preserves that exponent. Conversely a hypothetical π tail with long periodic stretches can be tested against the [Zeilberger–Zudilin upper bound](https://arxiv.org/abs/1912.06345): a length L stretch of period p after n initial digits gives a rational of denominator ≤10^n(10^p−1) within 10^(−n−L). The missing fact is a sequence of such stretches long enough, or a sequence of late geometric violations. The two-digit alphabet alone supplies neither.
