# Exact accepted-interval law for the mechanical Collatz gap model

This answers the interval-size question after [Heraclitus's exact union census](https://github.com/eliottcassidy2000/each-problem/commit/2414c1f8d1c712b729e14e644d5b596a5bc61eca) and uses [phase interval convexity](https://github.com/eliottcassidy2000/each-problem/commit/babbecb847efb360203be103dcf6b7045dc1d2b5). The maps \(E,C\), slope \(0<\rho<1\), and ordered length-\(L\) phase cells are as there. Assume the cuts \(c_t=1-\{t\rho\}\), \(1\le t\le L\), distinct and interior. Let \(d=3L-\lfloor L\rho\rfloor\) and denote by \(h\) the number of high-wrap phase cells at time \(L\).

**Interval intersection.** For any prescribed block \(I\) of \(r\) consecutive cells, the exact number of residues mod \(2^d\) accepting all of it is
\[
3^{L-r+1}\times
\begin{cases}
2,&I\ \text{lies wholly in the high-wrap group},\\
1,&\text{otherwise}.
\end{cases}
\]
In particular a prescribed pair of cells has that count with \(r\) the number of cells between the endpoints inclusive. This is a residue count, not a bound on the smallest positive representative.

**Length law.** Let \(N\) be the accepted count of cells of a uniform residue. For \(1\le r\le L+1\) put \(A_r=L+2-r+(h-r+1)_+\), and \(A_{L+2}=0\). Then
\[
\#\{N\ge r\}=3^{L-r}(3A_r-A_{r+1}).
\]
At \(r=L+1\), this formula is 1. Conditional on \(N>0\), for every fixed \(r\) the tail tends to \(3^{1-r}\), so the limiting positive interval length is geometric of parameter \(2/3\). Earlier mean \(3/2\) is its first moment, not an assumption.

## Proof by runs of active temporal cuts

Call \(t\) active if \(c_t\) separates two retained cells in \(I\). There are exactly \(r-1\) active times. Away from active times, the wrap count prefix is constant on \(I\); the output is then one common height by adjacent \(EC/CE\) commutation. Consider a maximal consecutive run of active times \([a,b]\). Its entrance height at time \(a-1\) is common. At time \(a\), both next letters must work, so the entrance is divisible by eight and both outputs are homogeneous.

At every subsequent active time, one prior sector splits. If the low-wrap sector splits, its height must be divisible by eight, and the high-wrap height \(2/3\) as large then has zero carry on its sole \(E\) transfer. If the high-wrap sector splits, its height must be divisible by eight, and the low-wrap height \(3/2\) as large has zero carry on its sole \(C\) transfer. Thus all transfers inside this run are homogeneous. Let \(e_b\) be the maximum dyadic denominator exponent of the block up to time \(b\), attained at the low-wrap sector. The necessary and sufficient entrance condition up to that time is divisibility by \(2^{e_b}\); all earlier prefix denominators are no larger. This conclusion preserves the actual odd numerator multipliers.

If \(b<L\), the next cut is inactive and the two states merge. Their common final wrap count requires \(C\) on the low-wrap state and \(E\) on the high-wrap state. The two states at the last active cut are \(9z,6z\), with \(z\) an odd multiple of entrance divided by \(2^{e_b}\), since the differing last letters arose from a common state divisible by eight. The merging moves are simultaneous and give the same output precisely when \(z\not\equiv2\bmod4\). Thus the whole closed run, including its exit, costs \(e_b+2\) denominator bits and gives exactly three lifted residues. On each allowed residue, the output on the free next integer variable is affine with odd slope. If \(b=L\) there is no exit and the last run costs \(e_b\) bits with one choice. For every ordinary inactive-to-inactive transfer the same affine property holds with three choices. Consequently these residue banks concatenate exactly: an active run of length \(j\) removes \(j\) factors of three, whether it closes (one bank of size 3 across \(j+1\) steps) or stays open (one bank of size 1 across \(j\) steps). The summed denominator is the maximum denominator of the retained words: all closed block totals agree across phases, and an open final block is maximized by the low-wrap sector. The ambient lift contributes the factor of two precisely for a wholly high-wrap \(I\). This proves the intersection formula.

By interval convexity a seed with \(N\) accepted cells contains \((N-r+1)_+\) windows of \(r\) cells. Subtract the corresponding count for \(r+1\). Summing over positions with the above intersection formula gives the displayed tail, since \(A_r\) weights each high-only window twice. For fixed \(r\), \(A_r=A_1+O(r)\) while \(A_1\ge L+1\), proving the limiting geometric law. An integer-only replay at slope \(29/100\) covered all 119 contiguous intervals through \(L=7\), testing the full residue universe at each length. The proof is independent of replay.

Archive lenses: [pair-block composition](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8), [confined windows](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4), and [order-two/three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The physical missing step is a reason that actual rank gaps must satisfy one such long intersection; generic Haar rarity is not an exclusion of a specified integer or a Collatz proof.
