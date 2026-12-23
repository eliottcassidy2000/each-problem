# S268 rotation 97: all 256 elementary CA tested for exact Hamilton-scalar closure

Source [S268](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/SYNTHESIS.md), actual rigid ten-vertex pair cells w00=215,w01=179,w10=245,w11=201. Indexed cyclic binary word on N sites gives ordinal sum of physical cells with H=215^(n0−k)201^(N−n0−k)(179*245)^k, where n0 zeros, k #01 transitions (including constants k=0). This is injective in (n0,k) at fixed N by prime valuations. The archived Rule110 collision motivates complete all-rule classification.

## Theorem
Exactly SIXTEEN elementary rules induce a well-defined dynamical map on H at every fixed ring size N:
0,12,15,34,48,51,68,85,170,187,204,207,221,240,243,255.
These are constants (2), one-coordinate copies or negations (6), and indicators of directed adjacent transitions 01 or10 on either adjacent pair, or their output negations (8). Every other rule first fails at N=6. Thus neither Rule30 nor Rule90 nor Rule110 has a closed scalar evolution in this literal tournament encoding, despite exact full-word CA dynamics.

Direct sufficiency: constants collapse to n0'=0 or N,k'=0; copies shift the ring, negations replace n0 by N−n0 and leave k; a transition indicator has k ones and no neighboring ones, hence n0'=N−k,k'=k. Output negation toggles n0'. These rules compose on the same two registers for arbitrarily many iterations.

## Complete finite proof and all-order criterion
Use length-three binary de Bruijn vertices v (0..7). Edge e=(v<<1)+bit is four consecutive bits, destination e&7. Every ring is a closed walk here. Its additive old statistics are (N,n0,k) from length-one and adjacent-pair indicators (take middle slots of the edge). New stats from f(v),f(e&7) are n0'=sum[ f(v)=0 ], k'=sum[ f(v)=0,f(e&7)=1 ]. A closed walk decomposes into simple directed cycles; there are exactly 19 in this graph, including loops. For each rule let alpha,beta,gamma be output vectors on constant-zero loop, constant-one loop, alternating two-cycle. For any simple cycle C with (N,n0,k), test
out(C)=(n0−k)alpha+(N−n0−k)beta+k gamma.
If it holds on every simple cycle, summing proves sufficiency for every ring. Conversely when it fails, take the integer edge multiset C and the mixture of n0−k zero loops, N−n0−k one loops and k alternating cycles. They have identical old stats, differing new stats. Add once every de Bruijn edge to BOTH; the resulting connected balanced multigraphs admit Euler tours, yielding actual equal-length words with different outputs. Therefore this is an exact all-order decision, not finite extrapolation.

Finite computation through all rule IDs (standard Wolfram table bit f(4left+2center+right)) tests 19 cycles. 36 rules preserve next n0 alone and 36 preserve next k alone; their intersection is precisely the 16 enumerated above. Separately literal word enumeration n=1..6 confirms no earlier failure, and finds all 240 failures at n=6. In fact only three nontrivial pairs of cyclic necklaces at length6 share old stats: 000101 vs 001001 (separates 192 rules), 010111 vs 011011 (192), 001101 vs 001011 (96). In that order they add 192,44,4 new exclusions. Together they exclude all 240. For minimal size, direct exhaustive words length<=5 checked, and rotation preserves both stats and local rule. Within six-site necklace-pair tests all three are necessary since each excludes rules not covered by others.

Example same initial (n0,k)=(4,2), 100100 vs 101000:
Rule30 next stats (0,0) vs (2,2);
Rule90 (2,2) vs (4,2);
Rule110 (2,2) vs (2,1).
Same initial H but distinct next H, no choice of scalar successor map.

Reproduction pseudocode: DFS every starting vertex, visit only larger unvisited vertices until returning to start (counts each simple cycle once); e=2v+b. Compute obs from rule bits at e>>1 and e&7, old zero indicator at bit e>>2&1 and old 01 between e>>2&1 and e>>1&1. Compare above identity. Independently enumerate all 2^N words, N1..6, dictionary mapping (n0,k) to next stats for each rule. Exactly 4,864 cycle-control rule pairs and 32,256 literal word/rule combinations in full indicated bank (the practical early stop skipped settled cases; bad rules certified by explicit witnesses, remaining 16 analytic).

Cross-archive: S249 parity Mahler observer, S245 regular run clock and S263 physical Fourier quotient retain exactly the data a scalar map loses. Euclid S316 Rule90 subobserver period is a different linear carrier; here even Rule90 cannot close the interacting Hamilton pair statistic. Shannon's S153 collision language and Nemenyi's interval-cycle Poisson law motivate distinguishing path-word multiplicity from observable bins. Does not solve Rule30 prizes or Gilbreath, but supplies an exhaustive 256-rule structural dictionary and exact first witness scale.
