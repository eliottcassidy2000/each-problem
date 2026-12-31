# S211 transfer: the second-moment overestimate has a sharp two-twin correction

Source: [opus S211 and MISTAKE-029](https://github.com/eliottcassidy2000/math/commit/2797bb893bf22e082f7b79d949c0fd6ac938b2d8), which explicitly corrects the unrun S210 extrapolation. The frozen named-session manifest has no separate S210 entry on this date: S211 follows S209.

Use ordinary tournament isomorphism, before converse merger. For two isomorphism types C,D let m_CD be the number of Aut(C)-orbits of physical unordered edges whose reversal has target D. The flip involution on marked darts gives m_CD=m_DC, including separate nonfixed self-loop dart pairs on the diagonal. Define T=sum m_CD, G=T-2E (E the number of simple nonloop undirected edges), D2=sum binom(m_CD,2), SL=sum m_CC. For each class write t_C for its twin-dart orbit count and F=sum t_C.

## Exact error

The archived candidate (T-D2)/2 has error (G-D2)/2. Algebra, over ordered off-diagonal pairs with m>=1, gives exactly

G-D2 = SL - sum_C binom(m_CC,2) - sum_(C!=D,m_CD>0) binom(m_CD-1,2).

The formula separates two distinct losses: pairs of loops already counted in D2, and triple-or-larger nonloop multiplicity. In particular a multiplicity exactly two off the diagonal contributes no error. The n=3 archived equality was only floor rounding.

Independent exhaustive replay for n=2..7 gives the following (columns n,T,D2,G,SL,loop-pairs,off-diagonal triple-excess,F,twin-orbit-pairs):

|n|T|D2|G|SL|loop pairs|off-diagonal triple excess|F|twin-orbit pairs|
|-|-|-|-|-|-|-|-|-|
|2|1|0|1|1|0|0|1|0|
|3|4|1|2|2|1|0|2|1|
|4|16|6|6|6|6|0|4|3|
|5|88|28|28|16|14|2|12|8|
|6|704|122|124|58|46|10|48|27|
|7|8912|632|740|324|192|24|296|134|

Thus the nonrounded error is first 1/2 at n=3; at n=6 it is one edge, at n=7 it is 54.

## Exact physical-pair proxy

Let R_1(N),R_2(N) be the number of isomorphism types of N-site tournaments marked respectively at one vertex or an unordered two-element vertex set. For a cycle partition lambda with all parts odd, let c_1 be its singleton count, z_lambda its centralizer order, and o_lambda its number of independent edge orbits: sum floor(part/2)+sum_{distinct cycles} gcd(lengths). Then

R_i(N)=sum_lambda binom(c_1,i) 2^o_lambda/z_lambda (i=1,2).

Even cycles cannot fix a tournament and setwise stabilization of a pair fixes both endpoints. The exact number of physical marked twin-edge-pair orbits is R_1(n-2)+R_2(n-2). Twins have the same exterior signature. A twin graph has at most one outgoing and one incoming twin at each vertex, and its components are transitive chains (two successive twin edges force the first vertex to beat the third; the twin relations force all exterior contacts to coincide along the chain). Two overlapping twin edges therefore form the consecutive edges of a transitive module of size 3. Contract it to a single marked vertex; the inverse expands the mark into a triple. Two disjoint twin edges contract to two separately marked vertices, and expansion gives an unordered pair of transitive doublets. Both operations are bijections on marked isomorphism types even if additional twin edges exist.

The physical proxy counts more than sum binom(t_C,2): forgetting the pair's joint orbit may identify different pairs or even project both edges into the same individual dart orbit. First discrepancy is n=6: proxy 28 vs orbit-pairs 27; n=7: 136 vs 134.

## Sharp second asymptotic term

Let B_n=binom(n-2,2) 2^binom(n-2,2)/(n-2)!. As n tends to infinity,

G-D2 = F - (1+o(1)) B_n.

Here F is the exact twin count, not its leading approximation. Proof:

1. By the odd-cycle Burnside estimate in [transfer 1370](https://github.com/eliottcassidy2000/each-problem/blob/main/tournaments/nemenyi-transfer-1370-s20di.md), R_2(n-2)~B_n and R_1(n-2)=o(B_n). The physical-pair proxy upper-bounds sum binom(t_C,2). For the matching lower, almost all labelled quotient boards are rigid and have no twins (union bound over transpositions' identical external signatures). Each such quotient with two marks expands into a board whose twin graph consists of exactly two components of size two. Indeed any extra twin between distinct fibers would imply twin quotient vertices, since their contacts to all other quotient vertices must agree. An automorphism permutes these two components and the singleton components and descends to the rigid quotient; within a transitive doublet it is identity. Thus both marked physical edges belong to distinct dart orbits on the new board. Contracting them is canonical. After dividing the labelled rigid marked quotients by (n-2)! the lower bound is (1-o(1))B_n.

2. The non-twin neutral count C_n=SL-F has scale O(n^4 2^(M-3n)/n!), M=binom(n,2), by [transfer 1371](https://github.com/eliottcassidy2000/each-problem/blob/main/tournaments/nemenyi-transfer-1371-s20dj.md). Adding its contribution to SL and to loop-pairs costs at most (1+M)C_n=o(B_n), since every row contains at most M darts.

3. The last term in the exact error is o(B_n), not of the scale of all parallel darts. [Transfer 1374](https://github.com/eliottcassidy2000/each-problem/blob/main/tournaments/nemenyi-transfer-1374-s20dm.md) classifies the only leading witnesses of a nonneutral parallel pair: either one cyclic triple with one exceptional site, or two checkerboard twin-like pairs. In each carrier exactly two physical edges can give the specified parallel pair. All other witnesses have probability sum times the number of labelled boards at most poly(n)·2^(M-3n) (for bounded support 5..8), or poly(n)·2^(M-9(n-1)/4) from the geometric support>=9 tail. Two distinct leading carriers intersect at probability O(2^(-3(n-8))) or are incompatible, by their rank-three external equalities. For a row with at least three dart orbits to a nonloop target, either some pair of dart orbits has no leading witness at all, or at least two distinct leading carriers occur. In the first case all witnesses for that pair are nonleading; in the second, all leading witnesses on that source are charged to a two-carrier intersection, and all other witnesses to the tail. For each pair of distinct orbit indices i,j in a row, its total labelled witness triples are n!·|Aut(C)||Aut(D)|/(s_i s_j)>=n!, with s_i,s_j the stabilizer sizes of the corresponding marked edges, each subgroup of both automorphism groups. Therefore the number of offending ordered rows is bounded by these tail and intersection triple counts divided by n!. Multiplying by M^2 bounds the last term without changing its exponential negligibility compared to B_n.

Together these prove the expansion. In particular the mistaken simple-edge formula eventually overestimates by asymptotically F/2, but the first residual subtraction is the *two-twin* orbit statistic, not the parallel-pair statistic. This does not compute E exactly at large n.

## Replay

Enumerate bit masks in increasing order for each n<=7. At each as yet unassigned mask T, traverse all n! vertex permutations, assign the entire orbit one class index, and retain precisely the permutations fixing T. On each representative, mark each edge orbit of this stabilizer once, record the class ID after reversing its bit, and independently test exterior equality for a twin. Compute the above sums from the resulting rows. Resulting orbit class counts independently recovered 1,2,4,12,56,456 (n=2..7); 2,131,018 total labelled boards. Twin-pair physical proxy calculated by all-odd partitions through quotient order 7. No inference from unlabeled physical multiplicities to joint orbits without the above correction.

## Cross-index

The difference of pair and simple support charges is analogous to the archived [even-ternary degree budget](https://github.com/eliottcassidy2000/math/blob/cb36a96519fab909fe39cf1d52bca0ff6b17c1d3/research/gilbreath_even_ternary_relaxed_exact_and_depth_nine_rigidity_20261214.md): a matching total cost does not ensure a named legal configuration. [Odd-square query supports](https://github.com/eliottcassidy2000/math/blob/152da975103be2697f046d7608cfe7be0a319a34/research/gilbreath_mod_three_square_chamber_query_near_exact_20261214.md) retain which contacts share marks. [S211's corrected loop decomposition](https://github.com/eliottcassidy2000/math/commit/2797bb893bf22e082f7b79d949c0fd6ac938b2d8) is the original mistake that makes the pair correction necessary.
