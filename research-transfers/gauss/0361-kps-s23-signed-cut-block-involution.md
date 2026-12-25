# Transfer 361 — KPS 2026-03-06 S23: cut the marked r-edges, not the cycles

Archive: [S23](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735). The archived computations found the odd r-powers in the two-endpoint signed path convolution vanished and asked for an involution. The six-way cancellation on unexpanded terms is not an obstacle: expand the edge factors first.

## The cut-block involution

Let s be any skew-symmetric matrix over a commutative ring, and let t_ij=r+s_ij for distinct i,j. For marked distinct a,b, sum over ordered disjoint paths P ending at a and Q starting at b, together covering the n named vertices. The weight is (-1)^(|P|-1) times the product of all arc weights. This is the archived M[a,b].

In each expanded monomial mark exactly q arcs carrying r; cut these arcs. The remaining blocks are directed lists carrying s only. Two root blocks contain a,b respectively. All other q blocks are free, including singleton blocks. Fix the two ordered root blocks.

1. If any free block has even vertex size, reverse the free block whose least vertex label is smallest among such blocks. Exactly an odd number of s-arcs reverse, so the sign changes while the r-marks and the left vertex count remain unchanged. This is an involution.
2. Otherwise all free blocks have odd vertex size. Record them as one ordered list: the blocks of P before its root block, then the blocks of Q after its root block. Let j be the number on the left. Each j from 0 through q is legal, and all have the same product of s-weights. The only j-dependent sign is (-1)^j. For odd q pair 0 with 1, 2 with 3, etc. This is a sign-reversing involution, obtained by moving one odd block across the two root blocks and reconnecting the marked r-arcs.

The two rules have disjoint invariant domains. Hence every odd r-coefficient vanishes integrally, not just after evaluating a particular tournament. The surviving even q coefficient can be computed by summing over oriented root blocks and unordered partitions into q free odd blocks, with each block weighted by the sum of its skew Hamilton paths. Multiply by q! and by (-1)^(|root_a|-1) times the root skew products. The factor q! comes from ordering the free blocks and the alternating sum over the split j, which is one for even q. No cyclic completion, global reversal theorem, or division is required.

## Multiport extension

Use k named distinct roots, one fixed start or end per path, and assign each root epsilon_i in {+1,-1}. The sign of path i is epsilon_i^(|P_i|-1). Repeat the expansion. An even free block cancels under reversal. For q free odd blocks, each signed split across the k paths is a weak composition (j_1,...,j_k) of q. Each ordered list and composition defines exactly one concatenation of blocks, regardless of which roots are starts or ends. The coefficient for fixed root blocks and unordered free blocks is therefore q! times

[z^q] product_i (1-epsilon_i z)^(-1),

times the skew path weights and the root-block signs. With u positive and v negative ports, this is [z^q](1-z)^(-u)(1+z)^(-v). Equal numbers u=v give the exact even-r law and the coefficient binom(u+q/2-1,q/2) for even q. More generally the coefficient vanishes for all odd q iff u=v (among nonempty port banks over the integers, as witnessed already at q=1 with singleton blocks). This generalization concerns formal weighted covers, not ordinary Hamilton existence or an arbitrary arc-dependent symmetric perturbation.

## Context bridges

- [General-d ceiling](https://github.com/eliottcassidy2000/math/commit/2b4655805a187c7d4e9fa0e20defa2ea2d188de1): an apparent per-piece accumulation can cancel after keeping the common coordinate. Here the common coordinate is the ordered free-block word.
- [Three-gap reframe](https://github.com/eliottcassidy2000/math/commit/b3f0a795fc3de91dd8eda824e5b4aa0ba6bd7309): a gap list carries information the aggregate size loses, analogous to the compositions at fixed q.
- [Fourier entanglement](https://github.com/eliottcassidy2000/math/commit/46f56b1bb159e5a066a9e478daee4446c24ff71c): keep the signed projection rather than an absolute tail; the generating factor is exactly signed.
- [Hadamard's cotree repair DP](https://github.com/eliottcassidy2000/each-problem/commit/10d71783fd7544bc8286911cd72d55e236412f9d) similarly retains local decomposition before combining counts. The present block decomposition depends on the marked r-edges, not an intrinsic tournament module or cotree.
