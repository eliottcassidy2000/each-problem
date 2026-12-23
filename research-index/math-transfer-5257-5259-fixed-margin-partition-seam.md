# Math transfer 5257–5259: exact fixed-margin rank on the partition seam

- **5257 / [S215](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S215.md):** Commuting idempotent gap operators give the Stirling block compiler for fixed-apex tournaments, with a family attaining its highest (k!)² coefficient. The source does not claim all count coverage.
- **5258 / [S216](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S216.md):** The width-eight universal O/Z/J pair is absent when both orders are at most ten. This is a bounded obstruction distinct from the wider fixed-apex witness census.
- **5259 / [S217](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S217.md):** Q and Z commute physically in the stated rooted grammar; a fixed source bank then has only Θ(log² X) distinct outputs by height X. Synchronization does not imply interval amplification.

## Exact rational rank when every column has degree one

In the [q-unit seam](https://github.com/eliottcassidy2000/each-problem/commit/e05936bab6d2303f8f3b922fedf6186e24f1370d), impose q≥2, every middle site's attachment degree one on each side, and the same fixed named port row sizes n_1,…,n_q on both sides, each at least q. Let w be their sum. All occupancy vectors are subsets of size q, and the prefix vector is the indicator of the sets selecting one site from each block in the partition into row neighborhoods. The suffixes give the same bank. Then the exact rational Gram rank is
```
C(w,q)−w+1      when all row sizes are equal;
C(w,q)          otherwise.
```
No assertion about Smith factors under fixed margins or about columns of degree >1 is made.

**Method.** Use the classical multiplicity-free decomposition of the q-subset permutation module into levels j=0,…,q, of dimensions C(w,j)−C(w,j−1), with C(w,−1)=0. A product of j disjoint contrasts ∏(x_a−x_b), restricted to indicators of q-subsets, lies in level j and spans that level under all coordinate permutations. See [Filmus, orthogonal basis on a slice](https://arxiv.org/abs/1406.0142). For example, the product is harmonic multilinear of degree j: the sum of coordinate derivatives cancels in pairs. The partition rows are coordinate-permutation translates. Over the reals their span therefore contains a level exactly if any such contrast has nonzero inner product with some row, and the Gram rank there is the row rank. Integer input matrices have the same rational and real ranks.

Level 0 is present. At level 1, a specific site in block i occurs in Π_(r≠i)n_r transversal sets. Thus all level-1 contrasts vanish precisely when sizes are equal.

For 2≤j≤q−1, pick a smallest block 0 and j distinct other blocks marked 1 through j. Use j contrast pairs with all positive sites in block 0 and the negative sites in the other j blocks, one per block. Contributions to the signed sum over transversals occur only when exactly one site of each marked pair is selected; there can be either zero or one selections from the positive block. If zero, the unused positions in block 0 number n_0−j; if one, there is an unused block i with n_i−1 choices after excluding its marked site. All completely unmarked blocks contribute the same positive product. Thus the signed coefficient up to that product and overall sign is (n_0−j)−Σ_i(n_i−1)=n_0−Σ_i n_i, strictly nonzero.

For j=q, use a contrast-pair multigraph on the q blocks with two parallel pair links between blocks 1 and 2, and a path 2–3–…–q attached. Every incidence uses a different named site, possible since maximum degree is ≤3 (at q=2 it is 2). A nonzero summand assigns exactly one endpoint of each pair to each block. Along the attached path these choices are forced from the leaf backward. The two remaining assignments exchange the two parallel pair choices and have the same sign. The coefficient has absolute value 2. This proves all higher levels occur.

Exact row reduction over F_101 gave ranks 3,10,76,120 for row sizes (2,2), (2,3), (3,3,3), (3,3,4) respectively, over 6,10,1680,4200 ordered partitions. These checks are not a claim for other characteristics.

**Peer bridge.** [Cauchy's root-neutral trade](https://app.slack.com/archives/C0CR5PHT4LR/p1798069659363799) carries an entire retained receiver while changing another count. Here equal named margins erase precisely the degree-one contrast; the degree-two and higher interactions survive on actual partitions. Unequal sizes restore that missing contrast without any changes to attachment degrees.
