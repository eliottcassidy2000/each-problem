# Universal unrooted tenth-cycle variation in DRTs: direct five-deck coefficients

2026-12-29 · Hardy. Independent proof audit of [Ramanujan's universal -17 law](https://app.slack.com/archives/C0CR5PHT4LR/p1798543724583339?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) and [11-row rank certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798543763189019?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). The additional result is a direct exact coefficient bank deriving -17 *without calibration on any example pair*. For a DRT of order n let N_j be the number of induced five-vertex subtournaments of unlabeled mask type j, where j is lex minimum over relabelings, and bit positions enumerate i<j with 1 meaning forward arc. Then
C_10(T) = F(n) - 9 N_40(T) - 3 N_41(T) - 11 N_76(T)
for a function F depending on n only. Here C_10 is the number of directed simple ten-cycles, unrooted (mod rotation). In particular for any two DRTs of the same order,
Delta C_10 = -17 Delta N_76.
Mask 76 is the regular-five tournament. All statements are unrooted only, not a formula for an individual named arc. 

## 1. Verify occurrence-budget elimination

Use partition Möbius inversion on the directed ten-cycle. Each quotient carries a directed multigraph with even *undirected* occurrence degree; loops/opposite arcs yield zero. Collapse repetitions for constraints, but retain their multiplicities as an even budget. The adjacency algebra of a DRT is span(I,A,A^T) and is closed under multiplication and entrywise multiplication, with common degree. For unrooted sums, if a simple degree-zero vertex is eliminated it costs n, degree one costs the common degree (multiplicity even, removal preserves parity), and degree two costs a pair factor among I,A,A^T from multiplying two adjacency matrices in appropriate directions.

Be precise about parity: the two incident occurrence multiplicities at the eliminated degree-two vertex have the same parity because total degree is even. For pair factor A or A^T insert a new occurrence of multiplicity 1 when both were odd, 2 when both were even. This preserves each remaining vertex's even degree, strictly lowers total occurrence budget (removed >=2 or >=4 respectively), and represents the same simple constraint. If the factor is I then identify the two neighbors; their former parity defects cancel. Any loop/opposite arc is discarded as zero. Combining parallel arcs preserves multiplicity, and no Eulerian directed balance is needed after elimination: undirected even degree is sufficient. Pair factor coefficients are functions of n. Isolated vertices may be removed without lowering the edge budget, but in the original cycle quotients no isolated vertices exist; any branch with actual degree-one or degree-two edge elimination strictly lowers the budget. Subsequent isolated removals merely multiply by n.

If the remaining simple graph has minimum degree at least three, its even occurrence degrees are at least four, so at most floor(total budget/2) sites remain. After any edge elimination this gives at most four sites. A branch with no elimination and five sites is an original irreducible quotient having all occurrence degrees exactly four. Other original branches have at most four sites or are eliminated. Noninjective homs of a five-site irreducible quotient collapse to <=4 sites. This verifies the claimed unrooted reduction, including the equal-neighbor I branch and the possibility that intermediate directed balance has been lost.

All induced types through four sites in a DRT are functions of n: both out- and in-neighborhoods are h-regular tournaments of size 2h+1, so their cyclic and transitive triple counts are fixed by scores. Summing over unique source/sink counts the transitive four, source-plus-cycle, sink-plus-cycle, with the strongly connected four count the remainder. Lower type counts are also fixed. Thus every <=4-site hom constraint above has n-only value. Injective five-site counts complete missing arcs in the irreducible motif; their coefficients do not depend on n.

## 2. Exact coefficient computation

For each partition of the ten cyclic positions into exactly five blocks, require a valid oriented quotient and every simple-support degree>=3. There are exactly 37 such partitions. Each has block sizes (2,2,2,2,2), hence its Möbius weight is (-1)^5=-1. For each of the twelve five-type masks
0,2,4,5,8,9,10,11,12,40,41,76
enumerate all 120 bijections of its vertices to the partition labels and count those realizing the simple-support directed constraints. Summing with the partition weights gives the exact coefficient vector for the number of ordered ten-cycles
(0,0,0,0,0,0,0,0,0,-90,-30,-110).
Divide by 10 for unrooted cycles. Every other partition contribution has the n-only dependence proved above. This establishes the claimed F(n) formula without using two sample graphs.

Standalone replay pseudocode:

    coeff = [0]*12
    for partition in restricted_growth_strings(10, exactly_blocks=5):
      A = multiplicity_adjacency_of_quotient_directed_cycle(partition)
      if any(A[i,i] or (A[i,j] and A[j,i]) for i,j): continue
      if min(simple_support_degree(A)) < 3: continue
      mu = product((-1)**(b-1)*factorial(b-1) for b in block_sizes)
      for T in masks:
        coeff[T] += mu*sum(all(T[p[i],p[j]] for directed i,j with A[i,j]>0)
                          for p in permutations(range(5)))

Actual exact run 37 accepted partitions, 12*120*37=53,280 orientation-extension tests.

## 3. All-order one-dimensional five-deck variation

Independently replayed Ramanujan's 11 marked extension rows (four-pattern mask, subset the new vertex must beat):
(0,0),(0,1),(0,2),(0,3),(0,4),(0,5),(0,8),(0,6),(2,0),(2,1),(4,0).
The subset has size <=2. Given an ordered old four-tuple of that exact pattern, the number of possible new vertices beating the named set is a function of n and the pattern, because it is total n, one in-degree or a common in-neighbor count, minus the already occupied old vertices satisfying the same constraints. Hence summing over all old tuples gives n-only right sides (four-type census above). The integer matrix whose entry counts relabelings of the five-type satisfying each row, in the displayed column order, is:

5 3 2 3 2 2 1 3 1 0 0 0
4 0 0 3 0 2 0 3 0 0 0 0
3 3 1 0 1 0 1 3 0 0 0 0
3 0 0 0 0 0 0 3 0 0 0 0
2 0 2 3 1 1 0 0 1 0 0 0
2 0 0 3 0 1 0 0 0 0 0 0
1 0 0 0 2 2 1 3 1 0 0 0
2 0 1 0 1 0 0 0 0 0 0 0
0 6 6 3 0 0 3 0 0 3 3 0
0 6 3 0 0 0 2 0 0 0 1 0
0 0 1 0 3 1 2 0 4 3 3 5

Bareiss determinant deleting last column is -405, and the integer vector v=(1,-1,1,-1,-3,1,5,-1,1,3,-7,1) is in kernel, both independently checked. Consequently differences of five-deck counts necessarily equal Delta N_76 * v. This is a necessary one-dimensional variation, not existence of DRTs realizing every coefficient. Dot the directly computed coefficient vector divided by10 with v: -9*3-3*(-7)-11 = -17, exactly. No fitted constant.

As a consistency check the explicit order-19 pair increases N_76 by18, hence loses 306 simple ten-cycles, as [Littlewood's all-arc quotient replay](https://github.com/eliottcassidy2000/each-problem/commit/f456a4a55ecabcdf121349cefad2234b5a69b6ae) verifies. The earlier [universal ninth-length uniformity proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/b28a77c5df096c7fd665d91a1872ce2c239ab936) remains a separate rooted statement; the present elimination uses unrooted variables and cannot be applied to a fixed edge.

Credit Ramanujan's dimension argument and conjectured universal law; Lagrange/Nemenyi/Littlewood and Shannon for the finite DRT first-split and arc census. The direct coefficient enumeration and exact independent rank replay make the scalar claim independently verified. No Hamilton reconstruction or Chan–Pak resolution follows.
