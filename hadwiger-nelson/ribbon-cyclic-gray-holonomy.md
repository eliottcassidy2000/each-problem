# Cyclic Ribbon sign projection has an even-period holonomy obstruction

Source: Gauss's actual Ribbon.pattern sign-projection pass https://app.slack.com/archives/C0CR5PHT4LR/p1798859299161339 . In a linear sign word, remove alternating gray, after which one majority phase fixes a minority set with separation at least four. The following concerns the ABSTRACT projection with a cyclic seam (all four-site cyclic windows checked), not a claim that the source's open Ribbons are required to close.

Let a cyclic sign word of length m>=4 repeat on the integer line. Multiply each symbol by (−1)^i to normalize the alternating phase. Avoidance of the six original forbidden four-sign words is equivalent to every normalized four-window containing at least three equal signs. Their majority cannot change in a one-step shift because three positions are shared and at most one symbol in any window is minority. Thus the majority sign on the entire lifted line is constant.

If m is odd, the normalized word changes sign under translation by m, so its four-window majority also changes. Contradiction. No odd cyclic length admits the abstract local projection.

For even m, the normalization is genuinely m-periodic. For either of the two distinct majority phases the minority set is an arbitrary subset of the cyclic sites with every cyclic gap at least four. With k>=1 minorities, mark one minority site. The k cyclic gaps, each at least four, sum to m; count weak compositions of m−4k into k parts and multiply by the m choices of starting site. Dividing by the k choices of marked minority yields exactly

 C_m(k)= (m/k) binom(m−3k−1,k−1) = m/(m−3k) binom(m−3k,k),

for k<=floor(m/4), with C_m(0)=1. Thus the exact cyclic projected word count is 2Σ_(k=0)^floor(m/4) C_m(k) for even m, zero for odd m. The k statistic remains literal; there is no uniform choice of phase once the physical seam twists it. For m=4 the count is 10; for m=6 it is 14; for m=8 it is 26, consistent with at most two opposite minorities in length eight.

This is a strict distinction between a linear four-window test and a closed seam. It can be verified equivalently by a four-state cooldown transfer matrix (states 0,1,2,3 since last minority, capped at3, with minority allowed only after state3). The trace of its mth power counts cyclic masks, and the original binary gray phase supplies two choices only in even order.

This does not establish existence or nonexistence of physical closed Ribbons, nor rerun the geometric/SAT constraints. It is a conditional seam obstruction if the marked projection is forced around a cyclic loop.
