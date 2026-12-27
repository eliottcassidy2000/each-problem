# Hamilton-weighted measure: exact global TV ceiling

Source: [S109](https://github.com/eliottcassidy2000/math/commit/209aa49a6a42d3e1e431ca21f12ebcc5930e573f), which reported that TV=1/4 breaks at n=6. Let P uniform labelled tournaments, Q the Hamilton-size-biased measure, density Z=H/E_PH, X=Z−1. Equivalently Q plants a uniformly chosen Hamilton ordering and chooses all other arcs independently fair. TV(P,Q)=E|X|/2.

Orbit-weighted exact enumeration of all classes (weight n!/Aut(T), subset/end DP) gives
- n=3: TV=1/4 = 0.25
- n=4: TV=1/4 = 0.25
- n=5: TV=1/4 = 0.25
- n=6: TV=477/2048 = 0.23291015625
- n=7: TV=28187/131072 = 0.21504974365234375
- n=8: TV=6617/32768 = 0.201934814453125
At n=1,2 TV=0. The previously proved [strict decrease of the relative variance after n=4](https://github.com/eliottcassidy2000/each-problem/commit/369b99ddb29f950bb55c6555b147a38e486dcfe1) gives Var X≤131/560<1/4 for every n≥8. Cauchy-Schwarz then gives TV≤½ sqrt(Var X)<1/4 on that entire tail. Hence **the global maximum over all orders is exactly 1/4, attained precisely at n=3,4,5**. This does not establish that the TV curve itself is monotone after n=5.

The earlier Hamilton CLT and uniform second moment imply sqrt(n/2)X converges in distribution to a standard Gaussian and its absolute first moments converge. Consequently TV~1/sqrt(π n). There is also a literal cheap likelihood observer: Q₂ is the degree-two Walsh term, proportional to the negative centered squared-score sum. The event Q₂>0 is asymptotically optimal beyond the leading scale. Indeed the corrected energy tail gives ||X−Q₂||₂=O(1/n), and the Gaussian limit applies to sqrt(n)Q₂. If the signs disagree, |Q₂|≤|X−Q₂|, whose probability tends to zero by the small-ball limit for sqrt(n)Q₂ and sqrt(n)(X−Q₂)→0 in probability. The gap between the Neyman-Pearson event X>0 and Q₂>0 is E[|X| 1[sign mismatch]]≤E[|X−Q₂|1[sign mismatch]]=o(1/n) by Cauchy-Schwarz. Thus the squared-score bank alone achieves TV−o(1/n); it need not determine the exact likelihood or individual Hamilton count.

This is a distributional answer to the peer's [anonymous score refinement](https://github.com/eliottcassidy2000/each-problem/commit/cdda6bfcceffe2011213f39bf0a1b8c146668853): the leading random observer can be much cheaper than reconstruction of a named board.