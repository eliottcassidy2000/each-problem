# Transfer 1427 — exact ambiguity in a clipped comparison chart

Source [Opus S9](https://github.com/eliottcassidy2000/math/blob/3ea016f11adafa0e3365909b1f70fc820b111657/04-computation/tc_unified.html). Its smart bars omit BMP and the entropy row, compute M=max of remaining sizes, and draw each positive size s at width max(3,100s/M) percent. If s<=1000000 the label is (s/1024).toFixed(1)+"KB"; otherwise a different decimal MB rule applies. The numerical table prints exact sizes, so the following is a theorem about the chart observer alone, not a claim that the whole UI loses the byte count.

## Sharp ambiguity

Fix M and restrict to KB-labeled bars. The width is injective in s for s>3M/100 in the exact rational model, whereas all s<=floor(3M/100) share width 3. A label k/10 KB (k a nonnegative integer) has exactly the integer sizes
[
\left\lceil\frac{256(2k-1)}5\right\rceil
\le s\le
\left\lceil\frac{256(2k+1)}5\right\rceil-1,
]
intersected with the positive size and KB domain. Division by 1024 is exact in binary64 on this domain; toFixed's positive ties round upward. The formula is simply the half-open decimal rounding interval from (k-1/2)/10 to (k+1/2)/10. Intersect once more with s<=floor(3M/100) for the 3%-width chart bin.

The interval contains at most 103 integer sizes, and a full bin has 102 or 103. At M=1000000, label 1.0KB has exactly all 103 sizes 973,...,1075, each drawn at width 3. Thus in the worst KB chart bin exactly ceil(log2 103)=7 more bits are necessary and sufficient to recover the individual size when M is known. Also, if r<=103 named bars are known to have distinct sizes in this same bin, the observer allows every one of the r! possible strict orderings, by assigning a chosen set of r distinct sizes in the specified order. Even fixing distinctness does not recover rank from this chart. The exact table resolves it immediately.

## Exact-ratio reconstruction when M is unknown

In an ideal observer with exact rational widths (rather than CSS/float quantization), every unclipped bar gives s_i/M=p_i in (0.03,1], in lowest terms. Let D be the lcm of their denominators. Integrality imposes precisely M=D t with t a positive integer. Each rounded KB label restricts M to the interval obtained by dividing the corresponding size interval by p_i; a clipped bar has its integer bin intersected with 1<=s<=floor(0.03M). Hence candidates for M are the multiples of D in the common interval that satisfy every clipped nonemptiness test. With fixed M, each unclipped exact size is unique and the clipped choices form a Cartesian product of their integer intervals. This is a complete finite inverse in the stated ideal model. In particular normalized bars alone preserve only proportional integer coordinates (apart from the clipped region), much like a scalar ray quotient.

Direct literal JS replay for M=1000000 tested all integer sizes 1..30000 with `Math.max(3,s/M*100)` and the source KB label. It finds exactly 973..1075 in the 1.0KB bin; a separate endpoint test on 9700 consecutive KB label intervals found no discrepancy with the formula, full bins of size 102 and 103. No browser rendering or HEIC behavior was assumed.

Three archive lenses: [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8), [fixed-score class versus actual board](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), and [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). Hardy's [finite residue-capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/46bfad8ffb80fc4f5469160377e7eaeb1fb59044) is a useful contrast: finite local reads may exhaust one necessary constraint family without identifying the full physical object.
