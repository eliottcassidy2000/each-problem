# Transfer 454 — exact arc-flip response for the entire raw path polynomial

Source: [Opus 2026-03-08 S45](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff), raw path counts and the identity Δ|A3|=(n−3)Δ|A2|. Keep the archived distinct-vertex convention. This is a counting theorem, not a path-homology claim.

## Theorem
Let P_T(z)=sum over U⊆V of H(T[U]) z^|U|, with empty-set value 1. Let W_T(t)=sum over packs of pairwise vertex-disjoint odd directed cycles of length ≥3 of 2^#cycles t^#covered sites (including empty pack). The odd-cycle factorization theorem for Hamilton paths, applied separately to each induced subboard, gives the exact identity

P_T(z)=(1+z)^n W_T(z/(1+z)).

Indeed a pack covering w vertices contributes 2^#cycles to precisely the subsets containing its support. The remaining n−w sites contribute (1+z)^(n−w). In particular the transform is invertible: W_T(t)=(1−t)^n P_T(t/(1−t)). This identifies all raw path counts with the weighted support histogram, not the entire typed packing histogram.

For an arc e=u→v reversed to e'=v→u in T', we have

P_T−P_T' = 2 sum_{odd C containing e} z^|C| P_{T−V(C)} − 2 sum_{odd C' containing e'} z^|C'| P_{T'−V(C')}.

Cycles are counted once up to rotation. All unaffected packs cancel. Each affected pack has exactly one cycle containing the flipped arc, hence the residual pack runs on the induced complement. Because both endpoints are removed, the residual induced board is independent of which orientation the arc had. The formula retains the named complement rather than only the contraction.

Write Δ for T−T', c_j for number of directed j-cycles and d_2 for number of unordered disjoint pairs of directed triangles. The coefficient of z^(r+1) is |A_r|. Therefore
- Δ|A2|=2Δc3;
- Δ|A3|=(n−3)Δ|A2|;
- Δ|A4|=binom(n−3,2)Δ|A2|+2Δc5;
- Δ|A5|=binom(n−3,3)Δ|A2|+2(n−5)Δc5+4Δd2.
Terms with support exceeding n are zero. Thus the archive's proportionality is the last one before a new odd-cycle length enters.

## Explicit first obstruction
On 0,1,2,3,4 use upper-triangle mask 12 (bit order lexicographic pairs, 1 = smaller→larger); flip arc 3→1 to 1→3 (mask 44). There are four directed triangles in each board, but H=11 and 13 respectively. The two boards have respectively one and two directed 5-cycles, by the identity or direct enumeration. Hence all raw path counts through A3 agree but A4 differs by 2.

Replay: enumerate permutations of all k-subsets and check each successive arc. For k=3, binom(5,3)+2·4=18; for k=4, binom(5,4)+2·4·2=21. The common counts are 5,10,18,21, and the differing final counts 11,13. 

## Connections
- [Two-anchor avoidance tail](https://github.com/eliottcassidy2000/math/commit/516bb6dc4a0e8c7ae72b5617098715359db1cf9e): a marked event retains the minimum data required; here the deleted support is the marked event.
- [Dyadic gate ladder / blowup spectrum](https://github.com/eliottcassidy2000/math/commit/f0abaf9bdcfa7aa43a1a4a84322c60dada02d3e8): binomial transform changes the readout but does not create new support information.
- [Apex as reflection co-observer](https://github.com/eliottcassidy2000/math/commit/ba5fdd6eff45181b758ef3a70a12a41733694076): keeping the actual complement gives an endpoint-sensitive observer.
- [Raw Euler support inversion](https://github.com/eliottcassidy2000/each-problem/commit/ca461d57d6586a1bd549db04b39a2ad11b2f595f): complementary support extraction; this flip identity localizes it.

Next: characterize when the two signed families of residual support polynomials cancel even though the two sets of marked odd cycles differ.
