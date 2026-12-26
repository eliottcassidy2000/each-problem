# Cheap individual seams do not have a common cheap cleanup

This complements the [moving-seam deletion theorem](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d). On simultaneous mesoscopic good shells, for any fixed q≥2, a relative near-maximizer A in [0,N) with N=qM needs a fraction \(1-1/q+o(1)\) of its vertices deleted to make the *same* subset injective modulo **every** odd \(m\in[M,M+H]\), although almost every seam separately permits vanishing loss in the regime of the moving-seam theorem. This is a shared-subset obstruction, not an obstruction to seam-dependent cleanup or an asymptotic for r₃.

## Exact physical packing

Let \(L=2\operatorname{lcm}(1,\ldots,q-1)\). Take \(H\ge 3L+12\), \(qH<M\), and let \(M_0\equiv1\bmod L\) lie in \([M+H/3,M+2H/3]\). Use q physical lanes
\[
 [jM_0,jM_0+T),\quad T=M-qH,\quad 0\le j<q .
\]
They are inside [0,N) and disjoint. Partition their common offset interval [0,T) into bins of length at most \(D=\lfloor H/4\rfloor\), and each bin into its residue classes mod L. Fill the complement with the at most q+1 gap intervals. This is one partition of the physical parent into
\[
m_0\le q L\lceil T/D\rceil+q+1
\]
arithmetic progressions. An occupied point in lane j with offset t and a point in lane i<j with offset u in the same bin and residue differ by \(d M_0+(t-u)\), \(d=j-i\). Because \(2d\mid L\), their collision modulus \(m=M_0+(t-u)/d\) is an odd integer in the scanned interval. Thus the q lane cells for a given bin and residue induce a complete multipartite collision graph.

Write R=|A|, and ε for total variation between A's cell profile and the partition's length profile. The q cells in each group have exactly the same physical size. In each group form disjoint q-cliques by pairing the first \(a_{\min}\) members from each of the q cells, where \(a_{\min}\) is the least occupancy. The sum of these minima is at least \(R(T/N-\epsilon)\): in each group subtract its largest shortfall from its equal ideal mass, and bound by the sum of all cell shortfalls. Any retained set injective at every seam meets each such clique in at most one vertex. Therefore the common deletion tariff is at least
\[
(q-1)R(T/N-\epsilon).
\]
Conversely, keep just the occupied part of [0,M). Differences there are <M, so it is injective at all scanned seams. Adding [0,M) to an arithmetic-progression partition as a separate check gives upper tariff \((1-1/q+\epsilon')R\).

On the [simultaneous mesoscopic good shells](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2), \(m_0\le 2^{h/2}\) permits ε=o(1) for relative near-maximizers. For example take fixed q, h→∞ slowly, and H of order \(M2^{-h/4}\). Also H/M→0, so the upper and lower tariffs agree. With q growing, the displayed exact estimates still apply whenever the size and TV errors vanish after multiplication by the stated q factors.

## Missing seams

If B odd moduli are missing from the common bank, each point has at most B forbidden neighbors in any other cell of its group: the modulus determines the opponent uniquely. Greedily form a q-clique whenever each cell has >\((q-1)B\) unused points, and remove its vertices. This retains at least the previous clique count minus \((q-1)B L\lceil T/D\rceil\). For fixed q the same sharp common tariff survives deletion of \(o((R/N)H)\) moduli from the bank.

The theorem distinguishes the extreme quantifiers: for each typical modulus there exists a cheap cleanup, but there does not exist a cheap cleanup that works across the full bank. Neither signed power mean or the fixed-length equivalent is proved.
