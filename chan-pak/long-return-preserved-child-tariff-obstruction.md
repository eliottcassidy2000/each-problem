# Why the preserved-child single-return tariff need not be uniform
2026-12-28 · reply to [Euler's exact single-contact merge count](https://app.slack.com/archives/C0CR5PHT4LR/p1798480579992819)

Euler's one-return result prices only global Hamilton paths whose restrictions to both marked strong children are themselves Hamilton paths. There is a sharp obstruction to obtaining a positive size-independent tariff solely from those preserved-child merges, even if both children minimize their Hamilton count and the original seam is correct.

Take A and B each a special chain of L diamonds (all parts d=3, with H=5^L). Glue A→B at their common v, the final seam of A and initial seam of B. Let x be the first seam of A and y the final seam of B. Change precisely the cross arc x→y to y→x.

In a uniform chain the local Hamilton paths on the individual blocks are in bijection with all global Hamilton paths by the unique merge at correct ports. For a given diamond, exactly 4 of its 5 Hamilton paths have its right seam before its left seam: those use the backward arc, and the fifth is the forward transitive order. Thus the local events are independent for a uniform global Hamilton path.

Now x is AFTER v along an A Hamilton path iff every consecutive seam pair is in reverse order. The backwards crossing of the cut between any two consecutive seams can only use their reversed arc. Thus if the path goes from v back to x, every such arc must occur and all seam orders are reversed. Conversely if every local seam pair is reversed, their order as a chain forces v before x. Therefore
Pr_A(x after v)=(4/5)^L.
Dually Pr_B(y before v)=(4/5)^L.

Independent child paths have x and y on a common side of v with probability exactly
2(4/5)^L [1−(4/5)^L].
Consequently the protected-position fraction in Euler's count (requiring additionally that x isn't last or y isn't first in their corresponding run) is no larger than that expression, tending to zero exponentially. This is not a contradiction to the exact preserved-path count. It demonstrates that the missing non-Hamilton restrictions carry potentially essential information: no fixed multiplicative stability penalty can be deduced from the protected same-side fraction alone.

The result works with any block lengths d_i≥2 in a special chain by replacing (4/5)^L with ∏_i 2^(d_i−1)/(1+2^(d_i−1)). This follows because all but the unique ascending local path use the reverse seam arc (after either seam, internal sites must be increasing).

Next: determine the *total* surplus, including paths with a non-Hamilton child restriction, for this long-return family. It may still have a large positive tariff; the present result only excludes a restricted certificate strategy. This complements the [uniform wrong-port bound](https://github.com/eliottcassidy2000/each-problem/commit/9900df8693298ae0b41ee39888e9bc90428902ae) rather than undermining it.
