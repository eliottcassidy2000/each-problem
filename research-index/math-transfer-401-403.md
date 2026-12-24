# Math transfer 401–403: the third Mersenne bit is one long-cycle parity

Sources: [S71x, cycle depth versus path counts](https://github.com/eliottcassidy2000/math/commit/51bf4e9c6e498d653c472d5b32c903429fb80656), [S71y, odd-cycle factorization and path probes](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073), and [S71z, named higher-order probe bookkeeping](https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274). The useful archive idea here is to pass from Hamilton counts to cycle packs and retain actual support sizes. No categorical or asphericity claims from the source are used.

Let n=2^a−1, a≥2, and let c_j(T) count directed simple j-cycles up to rotation. Let Z(T) be the signed Hamilton ordering sum with weights S_ij=2A_ij−1. Then

    Z(T)/2^(n−a) ≡ 7 + 4 c_(2^(a−1)+1)(T) (mod 8).

In particular both residues 3 and 7 occur at every such n.

## Proof

In the [forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/8da87e24b9f1eec365f7b1d22c1355668b008e52), L_k is (−1)^k times the sum over partitions into m=n−k blocks of the product of Hamilton counts in each induced converse tournament. By Rédei's odd cycle formula, on a block B, H(B)≡1+2 times the number of directed odd cycles in B mod 4: all packs with at least two cycles carry a factor 4. Converse preserves these counts. Expanding the product to first order and comparing to transitive T0 gives

    L_k(T)−L_k(T0) ≡ 2 sum_{j>=3 odd} c_j(T) S(n−j+1,m) (mod 4),

where S denotes the Stirling number of the second kind. A marked cycle is internal to one block precisely when all its j vertices are fused into one atom for the partition count. The sign (−1)^k can be dropped in the difference mod 4. This complements the [defect-cycle parity law](https://github.com/eliottcassidy2000/each-problem/commit/0a4b2b2a88e30d0673fbf8de2f9624e5f41483b6): here it is a mod-4 block correction inside actual tournaments, not a parity formula for arbitrary digraphs.

After normalization each k-level has a multiplier with valuation popcount(k). Levels of popcount at least two contribute zero to the difference mod 8 because the forest parity is universally the same; the empty level cancels. For k=2^i the multiplier is 2 times an odd unit, so the contribution mod 8 uses precisely the displayed Stirling parity. The case k=1 cannot contribute any j≥3. For i≥1 put d=k−(j−1). If d<0 the term is zero. Otherwise 0≤d<k. Using the fixed-m Stirling generating function mod 2, S(m+d,m) is odd iff the binary supports of d and ceil(m/2)−1 are disjoint. Here ceil(m/2)−1=2^(a−1)−2^(i−1)−1, whose bits below i are all one except bit i−1. Thus d is either 0 or k/2. Equivalently j−1 is k or k/2. All even positive powers j−1 occur twice and cancel, except j−1=2^(a−1), which occurs once.

For the transitive baseline, the [signed transitive series](https://github.com/eliottcassidy2000/each-problem/commit/36250fc71cdd43cd570ac0178eeb19211acaa64c) is 1+tanh t. With K=2^a, its normalized coefficient is 2(2^K−1)B_K. To see 2B_K≡1 mod 8, use Faulhaber at 8: (1/4)Σ_{x=0}^7 x^K differs from 2B_K by terms of 2-adic valuation at least three. Each earlier Bernoulli term carries at least 8²/4, denominator K+1 odd and Bernoulli valuation at least −1 ([Von Staudt–Clausen](https://dlmf.nist.gov/24.10#i), with B_0 and B_1 immediate). The sum is 4 mod 32: at K=4 the two even contributions 16 cancel mod 32 and the four odd fourth powers sum to 4 mod 32; at K≥8 each odd power is 1 mod 32 and even powers vanish. Hence the baseline is 7 mod 8. A transitive tournament realizes c_j=0. For residue 3, take a j-vertex transitive block and reverse its endpoint edge, so the block has exactly one spanning directed cycle; orient all edges to the remaining transitive shore uniformly. No j-cycle can cross the cut. This proves the sharp two-residue law without a census.

The selected cycle length is near half the board size and varies with order. Triangle counts alone cannot read this bit uniformly. No next-bit classification or claim about unrestricted Chan–Pak follows.
