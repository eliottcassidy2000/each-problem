# One-apex module blocks cannot fill the seven-founder output rail

For the [sole-exit seven founder](https://github.com/eliottcassidy2000/each-problem/commit/d43aa68318b8a413ae965407d9887bd9193cb40e), substituting a nonempty tournament B gives a strong tournament with count 7p where
`p=32 F_B−H_B,    F_B=Σ_(U⊆B) H(B[U])H(B[B−U])`
and empty H is 1. One-run skeletons contribute 441H_B, two-run skeletons 224(F_B−2H_B), so this formula does not need B to be transitive. Strongness follows by lifting routes through arbitrary members of the module. Under ordinal joins both H and F multiply by the order of the joined components along each induced path. This explains the 21-minus extension: a C3 has (H,F)=(3,12); joining s singleton spectators gives p=3(2^(s+7)−1). Direct subset-DP verified the five predicted strong early rungs at counts 63,147,315,651,1323.

Here is a limitation of enlarging the module by **any number** of ordinally joined one-apex blocks. Write α=log_3 2. For every ε>0, the number of distinct output factors p≤X in this whole block monoid is O_ε(X^(α+ε)). For a single one-apex block it is O(X^α). Thus this natural grammar is too sparse to yield all prime factors p; the statement does not constrain arbitrary substituted tournaments.

## Literal formula for a one-apex block

Write the contacts along the n-site increasing spine as bits b_i, with 1 meaning spine to apex. Let N=n+1. For each pair i<j with b_i=0 and b_j=1 put g=j−i−1. Then
`H_B=1+Σ_(such pairs) [2^g+1_(g=0)],`
`F_B=2^N+Σ_(such pairs) 2^(N−2−g)(3^g+1).`

For H, a path whose last pre-apex site j is later than its first post-apex site i can distribute the g intervening sites freely between the runs. The remaining interior endpoint pairs are adjacent 10 walls. Adding the two empty-side possibilities gives 1 plus the number of adjacent 01 walls, by telescoping the changes of the bits. Equivalently H_B=1+2 times the number of odd cycles: the pair i,j yields one odd cycle per even-sized subset of its g intervening sites. This same formula holds on every induced card. In F_B, color the vertices with two colors to assign the two path runs; only the color containing the apex can have an odd-cycle correction. Each odd cycle of size L contributes 2^(N−L+2) to the sum because it must be monochromatic. Summing over even internal subset sizes gives exactly the displayed (3^g+1) term.

These closed formulas were checked on all 511 contact words through eight spine sites against a literal subset path DP. Exact enumeration of the resulting one-block factors up to 100,000 gives 98 distinct factors, with prime factors 127,1019,4091,6389,7151,8191,25589,32749,68023,71089,81569. In particular 6389,25589,68023,71089,81569 are concrete further strong 7p outputs. To replay the finite list, only N≤11 is needed from F_B≥2^N and p≥(63/2)F_B.

## Active span and products

If there is a 0-before-1 pair, trim the leading all-1 prefix and trailing all-0 suffix. They are ordinal spectators; their total size s multiplies F by 2^s without changing H. The remaining core has ℓ≥2 spine sites, starts 0, ends 1, and thus contributes the pair with g=ℓ−2. The formula gives F_B≥2^(s+1)3^(ℓ−2). Since F_B≥2H_B, p≥(63/2)F_B. With F_B≤Y, for each s there are at most Σ_(ℓ:2^(s+1)3^(ℓ−2)≤Y) 2^(ℓ−2) possibilities. Summing over s is a geometric series of order Y^α. The all-transitive blocks give only O(log Y) extra signatures. This proves O(Y^α) distinct signatures (H_B,F_B) of one-apex blocks with F_B≤Y; it is stronger than just counting distinct output factors.

For any real u>α the sum of F^(−u) over distinct such signatures converges. Since F≥2 for each nonempty block, the product of (1−F^(−u))^(−1), taking one factor per signature, also converges. Its expansion sums (product F)^(−u) over all multisets of block signatures. Ordinal join order does not affect either H or F, so every output is represented by a multiset, and the number with product F≤Y is O_u(Y^u). Apply p≥(63/2)F to conclude the bound. The counting argument is about a graph-construction grammar, not primality heuristics or a general bound on the spectrum.
