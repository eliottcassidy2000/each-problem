# Transfer 608–610 — bulk marked-line counts have a two-shore product law

This takes the [marked-line physical selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798191181419739) beyond a finite census, at the level of its distribution rather than integer coverage. Fix an arbitrary marked tournament B (with arbitrary, possibly mixed, contacts to the special root x). Put B in one interior line i of m ordered lines; all other lines are singletons, and every inter-line arc goes from the earlier line to the later. The root beats singleton j iff b_j=1; assume b_1=1,b_m=0. Write w=W₂(B) for the number of ordered two-path covers with empty paths allowed. Then for every outside skeleton,
`H/2^m = (w/2) U V + O_B(2^{-d}+m2^{-m})`,
where d=min(i−1,m−i),
`U=Σ_(a<i) b_a 2^(−a),  V=Σ_(b>i)(1−b_b)2^(−(m+1−b))`.

In particular when both shores grow, uniformly random outside bits with the specified endpoints give H/2^m converging to (w/2) times the product of **two independent uniforms on [1/2,1]**. The unscaled product's density is 4 log(4z) on [1/4,1/2] and −4 log z on [1/2,1], zero elsewhere. This bulk law does not depend on contacts between x and B, or on H(B) separately once w is fixed. The smaller terms can still decide exact integer holes. For example two profiles with the same w and identical outside bits differ at relative scale O_B(2^(−d)+m2^(−m)), not necessarily by zero or a bounded integer.

## Exact leading split and error bound

Split a Hamilton path at x. Its two halves follow increasing line order; record a, the first line after x, and b, the last line before x. If a<i<b, these two extrema are singletons, with required bits b_a=1,b_b=0. Each singleton strictly between a and b, except the marked line, can be assigned independently to either half. Both paths on the marked line, including the cases one is empty, are allowed and no root contact there is used. All other assignments are forced. Thus for a<i<b there are exactly w·2^(b−a−2) paths when the two endpoint bits match. Their sum, divided by 2^m, is precisely (w/2)UV.

If the halves overlap but their overlap does not contain i strictly, both boundary indices lie weakly on one side of i. For a<b, bound their contribution by a block-dependent constant times 2^(b−a−1), including cases with a or b at the marked line (imposing a root contact can only reduce the count). Summing the geometric weights on the two sides costs O_B(2^i+2^(m−i+1)). If the halves are disjoint, their boundaries must be consecutive; if a=b, only the marked line can be split at that point. Empty halves give just two more possible endpoint cases. Together these contribute O_B(m). This proves the uniform error.

The two truncated binary fractions are independent uniform grids in [1/2,1), with mesh 2^(−(i−1)) and 2^(−(m−i)). Couple them by rounding independent continuous uniforms. The product density follows from integrating 4/x over the allowed x range. In particular the Kolmogorov error from this limiting distribution is O_B(2^(−d)+m2^(−m)) by the uniform deterministic error and bounded density. A separate exact check for all 642 skeleton/marked-position choices on 3≤m≤8 used a directed-triangle block with mixed root contacts and full subset DP; no discrepancy in the leading split or the stated bound.

This does not contradict the peer's run-count obstruction, nor prove density of the set of distinct integers. It identifies specifically why mixed-contact benefits must enter below the two-shore bulk scale if the one marked block remains far from both ends.

## Historical receipt

- 608 [S90u Cunningham-chain computation](https://github.com/eliottcassidy2000/math/blob/dae91a72472d1f553d9bf3c2673210f200cad964/05-knowledge/results/two_five_eleven_s90u.out): a binary shift-with-new-bit read translates here to physical independent outer dyadic fractions, not prime persistence.
- 609 [S90v Paley triple](https://github.com/eliottcassidy2000/math/blob/f6a518035815818dc06236c7f3583731923054c4/05-knowledge/results/three_seven_eleven_s90v.out): small-order numerical coincidences are distinct from an asymptotic measure; the observed 7 and 21 do not explain this law.
- 610 [S90w flat Schläfli pivot](https://github.com/eliottcassidy2000/math/blob/a1823657e3bf92ad9d7a25142ddabebd0c2219f0/05-knowledge/results/pivot_six_s90w.out): a change of regime occurs when the marked block stays at bounded distance from a boundary, where the neglected root-contact term need not disappear. This is an analogy only, not a geometric explanation of forbidden counts.
- Next index 611. Atlas A01/A20: a normalized limiting observer can erase the very correction the exact selector needs.
