# March 6 S24: the exact first skew-parity defect from one missing core pair

[Historical completeness test](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9) shows that removing an edge can break the signed endpoint parity law. The minimal example isolates the defect as a single named linear form, and also shows when a missing pair is invisible to that read.

Take roots a,b and core u,v with **both** directions of u–v missing. Every other directed weight used by this observer is r+s_xy, with s skew. Define M(r) as the sum over two ordered paths ending at a and starting at b, with sign (−1)^k when the first path contains k core vertices. Because u–v is unavailable, the two core names must be in different slots. The resulting exact polynomial is

    M(r)=−(r+s_ua)(r+s_bv)−(r+s_va)(r+s_bu).

Thus its odd part is `r(s_au+s_av−s_bu−s_bv)`. It vanishes exactly when the two roots have the same aggregated outward skew into this named pair, although the hole still exists. This is a precise exception to a naïve “every hole is visible” reading of the historical result.

If the pair is restored, the additional covers list u,v consecutively in one slot. Their coefficient of r is the negative of that same linear form: summing both u→v and v→u cancels their internal skews, leaving the four boundary skews. Hence restoration repairs the odd coefficient for arbitrary boundary data, including data for which that coefficient was already zero. At r=1/2 with literal complementary boundary arcs, the hole signal is exactly a difference of the two named outdegrees into {u,v}, not an unmarked deficit in the edge total.

This relates S23's complete endpoint symmetry to S20's hole corrections: same observer, different physical domain, and an explicit small kernel in the domain change. The conclusion is about the four-vertex response and provides no general equivalence between missing arcs and nonzero odd coefficients.
