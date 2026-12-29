# Tournament root angles: exact arithmetic mean, blind spectrum, faithful marked Gram

Transfer 1102, [S20k](https://github.com/eliottcassidy2000/math/commit/1f347623665246232eaa321f8e56884e84537281). The archive computes angle pairs but leaves a closed all-order formula unclear. Use the oriented incidence root b_e=e_i-e_j for each actual arc i→j, norm sqrt(2). This is a concrete geometric register distinct from the owner's exact combinatorial Cassidy angle.

## Exact angle arithmetic
For three distinct vertices a transitive triple contributes two 60-degree pairs and one 120-degree pair of its three arcs; a cyclic triple contributes three 120-degree pairs. All 90-degree pairs have disjoint SUPPORT, so they are precisely unordered disjoint edges of K_n. Let N=binom(n,2), C=binom(n,3), c3 directed triangles. Then
`
N60=2(C-c3),
N120=C+2c3,
N90=3 binom(n,4).
`
These account for every unordered pair of distinct roots. Therefore the arithmetic mean angle in degrees at n>=3 is
`
theta_mean=90+30(4c3-C)/binom(N,2).
`
Its minimum is attained by transitive tournaments, exactly 90-40/(n+1). At odd n the maximum is attained by regular tournaments because c3=C-sum_i binom(d_i,2) is maximized at balanced outdegrees; its value is 90+60/(N-1). Even n uses nearly regular scores and the same exact formula. In particular the owner's 80.03887... is NOT this arithmetic mean for any ordinary tournament: at n=3 possible means are 80 and 120; for n>=4 the minimum is at least 82. This identifies what geometric interpretation must not be used, without touching the separate Cassidy construction.

## Whole spectrum is blind to orientation
Let B be the n by N matrix of oriented root columns. BB^T=nI-J regardless of arc orientations, so the Gram G=B^TB has n with multiplicity n-1 and zero with multiplicity N-n+1. Thus every closed trace moment of the signed Gram is identical for ALL tournaments at fixed n. Even the open all-ones moment is
`
1^T G^k 1=n^(k-1)||B1||², k>=1,
`
because G²=nG. Here B1 is the centered score vector, so the entire open moment tape reads only one score-square norm. Neither the spectral list nor moments can recover H in general, as the five-site score collisions already show.

## But the full unlabeled Gram is exactly converse-faithful
For n>=5, take the underlying nonzero off-diagonal pattern of G. It is the line graph of K_n. Its maximal cliques of size n-1 are precisely stars at vertices, since any three pairwise-intersecting edges not sharing a vertex form a triangle and no fourth distinct edge can meet all three. Recover the vertices as these maximal star cliques, each edge-root lying in exactly two stars. For n=4 the star and triangle cliques both have size three, but the product of their three signed Gram entries is +1 for a star and -1 for a physical triangle: reorienting individual columns multiplies each incident sign twice, so the product is invariant, and one can check it with any canonical orientations. Thus stars are intrinsically identifiable even at four sites. At n=3 the three physical vertices correspond to the three pairs of arc supports, reconstructed from the complete line graph. 

After recovering labeled supports up to vertex permutation, compare the two realized root orientations with same Gram. Each column differs from its counterpart by a sign epsilon_e. For any incident supports the Gram entry is nonzero; equality forces epsilon_e epsilon_f=1. The line graph is connected, so all signs agree. Global -1 is exactly tournament converse. Hence the whole Gram matrix up to simultaneous row/column permutation classifies tournaments up to isomorphism and converse at every n>=3 (trivial also n<=2), though its spectrum is universal. This is a precise full-information versus projected-spectrum separation.

Three archive lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [even-graph cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [literal Kneser coloring carrier](https://github.com/eliottcassidy2000/each-problem/commit/6dd8d7e55272223bc9c464345654cf168e31e8bc). The peer's [Kneser incidence linking forms](https://github.com/eliottcassidy2000/each-problem/commit/ef049729e1c25fb07546dc8a1d370819596903cd) likewise distinguish named incidence from spectral data. This is not a formula for the owner's exact Cassidy angle, a Hardy discrepancy bound, or a global Chan–Pak result.
