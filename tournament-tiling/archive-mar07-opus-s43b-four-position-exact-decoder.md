# The first four-position decoder separates connected and disconnected marks
Archive pass opus:2026-03-07:S43b. [Source](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3). This extends the exact adjacent-pair and three-position formulas from S35c11.

For four chosen adjacent-position indices R, let a be the number of consecutive pairs of indices within R. Let b=1 if all four form one run and zero otherwise, and c=1 if R is exactly two separated runs of length two and zero otherwise. Let t3,t5 denote the directed triangle and directed 5-cycle counts and p33 the number of unordered disjoint triangle pairs. Write (n)_j=n(n−1)···(n−j+1). Then the count D_R of vertex orders forward on all four positions is
`D_R = [n! + a Q₂ + b Q₄ + c Q₂₂]/16`,
where
`Q₂ = 8(n−3)!(t3−binom(n,3)/4)`,
`Q₄ = 16(n−5)![binom(n,5)−binom(n−3,2)t3+2t5]`,
`Q₂₂ = (n−6)![128p33−32 binom(n−3,3)t3+4 binom(n,3)binom(n−3,3)]`.
Omit Q₂₂ if n<6, when c is necessarily zero.

Proof: expand the four forward indicators in skew signs. Any chosen subset of the four positions with an odd run cancels by reversing that run's vertex block. The surviving sign terms are the adjacent pairs and, for degree four, either one run of length four or two runs of length two. On a fixed triple the signed two-edge order sum is 8χ−2, with χ its cyclicity bit. A lone pair yields Q₂. Two pairs use disjoint triples in named order. Multiply their two local factors, then sum over ordered disjoint triples and freely arrange the remaining vertices, giving Q₂₂. For the four-edge run, each fixed 5-set contributes its signed path sum S_5=16(H−3t3) from the S35c10 signed skeleton. Odd-cycle packing at order five rewrites this as 16(1−t3+2t5); summing over 5-sets gives Q₄. No comparison of individual score sequences is needed.

Thus a four-run probe can recover t5 after an adjacent-pair read, while a double-pair probe reveals p33 instead. The two quartic types cannot be substituted for each other, even though both are four-position statistics. Summing over R gives the complete degree-four binomial moment using merely the frequencies of those two patterns. This ties the old pointwise congruence conjecture to the exact diagonal Walsh basis from S37 instead of imposing a single coarse tariff on both quartic reads.
