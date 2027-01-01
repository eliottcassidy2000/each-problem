# Named transfer 681 (KPS 2026-07-04 S6): exact prime doubling-cycle residual sieve

Source [S6](https://github.com/eliottcassidy2000/math/commit/4192c030c5d9dce16b5b6cd72d5e22a40cbaabd6) and actual [LRCEndgameAssembly.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCEndgameAssembly.lean) read. The endgame assumes a lower-order LRC citation and compressed covering-case predicate. It is not a proof of LRC14. Extend the source's noncovering denominator sieve by a sharp finite obstruction on four additional prime grids.

Let p in {29,31,37,41}, and V be a thirteen-speed family with no v divisible by p. Write G=F_p^*/{±1}, size g=(p-1)/2, and S={class(v^-1): v in V}. At a grid point t=a/p, a nonzero residue, threshold 1/14 requires av mod p NOT in {±1,±2}, since 2<p/14<3. Thus the exact forbidden signed numerator set is S∪2S, and a safe grid point exists iff S∪2S != G. A p-divisible runner kills this entire grid, so that premise is essential.

Multiplication by 2 on G decomposes into equal-length directed cycles, of length l=ord_G(2). Let lengths be l_i (the argument works for any permutation with cycles), o the number of odd cycles, C=sum ceil(l_i/2). Failure sets S are precisely vertex covers of these disjoint cycles, equivalently their complements T=G\S are independent sets. The least cardinality of a failure set is C, and for a given k=|S| the **sharp minimum number of safe signed numerators** is

    if k>=C: 0;
    if k<C, Δ=C-k: max(Δ,2Δ-o).

Proof: with t_i=|T∩cycle_i|, a safe class is one with both it and its predecessor in T. The number of such edges is at least max(0,2t_i-l_i), attained by spacing missing sites as evenly as possible around each cycle. For t_i<=floor(l_i/2) choose an independent set. Beyond this maximum independent size, the first added site in an odd cycle costs one safe edge, each subsequent site costs two; all added sites in an even cycle cost two. Distribute Δ extra complement sites among cycles, using one extra in each odd cycle first. This attains the formula, including Δ exceeding o. In particular the minimum at fixed k is not just an independent-volume pigeonhole bound: odd cycle components impose an extra term.

## Exact failure cardinality histograms

For a cycle of length l≥3 the number of independent t-subsets is l/(l-t) binom(l-t,t), for 0<=t<=floor(l/2). Count cyclic placements by marking one of t chosen sites and assigning the positive gaps of unchosen sites, then divide by t; for t=0 the formula gives 1. Multiply these polynomials over cycles; reverse powers to obtain failure counts by |S|.

Exhaustive replay of 2^14+2^15+2^18+2^20=1,359,872 signed supports verifies the following:
- p=29, cycles 14, C=7: counts at k=7..14: [2,49,196,294,210,77,14,1].
- p=31, cycles 5,5,5, C=9: counts at k=9..15: [125,375,450,275,90,15,1].
- p=37, cycles 18, C=9: counts at k=9..18: [2,81,540,1386,1782,1287,546,135,18,1].
- p=41, cycles 10,10, C=10: counts at k=10..20: [4,100,825,2640,4290,4004,2275,800,170,20,1].

Thus the odd 5-cycle decomposition at 31 imposes at least 9 signed residue classes even though the naive union-size bound is ceil(15/2)=8. In particular any p=31 unit bank of <=8 signed classes already supplies a 1/14 witness, and at the exact failure boundary there are just 125 patterns. The sharp number of safe signed numerators at k=7 is 2, whereas for even-cycle contexts the deficit formula differs.

For a compressed covering family, test these four primes after the source sieve (and the [two-far peel](https://github.com/eliottcassidy2000/each-problem/commit/65b672ae8e95fc61ee89f0a674b75b1333772859)). Any failed unit grid imposes a named cycle-cover constraint. Literal CRT can combine them across primes, but all prime-divisible branches remain, and there is no universal finite-bank assertion. In particular a family divisible by the lcm of any preset denominator bank survives every such purely rational test after scaling unless one normalizes; even primitive families can have distinct runners covering different grids.

This is a semantic extension of the source's compressed-case reduction, not a closure. Compare the peer [divisor-closed sharp grid census](https://github.com/eliottcassidy2000/each-problem/commit/128744bd4a5b4aeeb44a3f1b8b9e17bcbb22deef), which counts the full open good components for a different residue-compression setting, and [exact covering interval cap](https://github.com/eliottcassidy2000/each-problem/commit/e10c39fe6f6b75df244980076d9af6cd9823171e). No independent Lean replay.
