# F001: exact Hamilton-path / rooted tree cross moment

Source receipt: authenticated forwarded research handoff, F001, lines 241–480 (byte range [13097,26275), source SHA-256 bfa89c585a73bb52a5e43847ca60bb43fd635253d35f9342971500af9fd4ecd7). Read all 240 lines. Topics: switching sums and Prüfer alignment; odd Burnside sectors; rooted complete-Laplacian primary depth and Fourier overlap; trace-zero rank-one lattice versus actual Sha; binary matrix defect states; pentagon/pentagram cut coordinates; sixteen-address chart, triality and guarded toggles; metagraph degrees versus seam-preserving counts. The following is a derived result, not a republication of forwarded text.

## Theorem
For a uniform labeled tournament T of order n>=2 let H count directed Hamilton paths, and A_r count spanning arborescences directed toward a fixed root r. Then
[
\frac{\mathbb E[HA_r]}{\mathbb E[H]\mathbb E[A_r]}
=\sum_{k=0}^{\lfloor(n-1)/2\rfloor}\binom{n-k-1}{k}n^{-2k}.
]
The same relative covariance minus 1 is the average normalized within-cut-switching-fiber covariance: both conditional means are constant in every switching fiber. In particular the ratio is 1+1/n+O(n^{-2}), strictly above 1 for n>=3. It is a Fibonacci polynomial at n^{-2}, rather than an independence assumption.

## Proof
A directed path P and rooted oriented tree Q each prescribe n-1 independent edge bits. On each edge common to the underlying undirected supports, put epsilon=+1 if their requirements agree and -1 otherwise. Their joint probability, divided by 2^{-2(n-1)}, is the product of (1+epsilon) on common edges (either a factor 2 or a factor 0). Expand this product over subsets F of path edges shared with the undirected tree. This reduces to a signed forest count; the empty set yields n! n^{n-2}.

Fix the selected m path positions in a permutation. They partition the ordered path into c=n-m consecutive blocks, of sizes s_1,...,s_c, including singleton blocks. Any tree containing this forest is obtained by contracting the blocks. In the oriented tree toward r, each non-root block has a unique exit vertex (sink within that block). If its sink is the jth position, 1<=j<=s, the signed product on its internal edges is (-1)^{s-j}: edges after the sink go opposite the path. For a fixed sink in each nonroot block, the number of external completions is s_h n^{c-2}, where h is the root block. Indeed each nonroot block's outward arc starts at its sink and can end at any vertex of its parent block. The contracted rooted weighted Cayley formula sums product of parent sizes, giving s_h(sum s_i)^{c-2} via Prüfer (for c=1 this expression is 1). The root-block sink is r.

Now sum over the n! permutations for fixed positions. For each possible root position there are (n-1)! permutations. For each block, summing its sink sign over all positions gives zero for even size and one for odd size. If any block is even, either it is a nonroot block and its sink sum vanishes, or it is the root block and the sum over r's positions vanishes. Otherwise, the root block weight summed over choices is sum s_h=n, so the signed count is n! n^{c-2}. Thus the only surviving F have all block sizes odd, equivalently m=2k. Compositions n=s_1+...+s_c of c=n-2k positive odd sizes correspond to weak compositions of k into c parts, counted by binom(n-k-1,k). Divide by the empty-forest contribution n! n^{n-2} to get the claimed formula.

The individual means are n!/2^{n-1} and n^{n-2}/2^{n-1}. In each cut-switching class exactly one representative fits any specified oriented spanning tree, including Hamilton paths, so conditional means equal these unconditional means. Total covariance therefore equals the mean of within-fiber covariances. The k=1 term is (n-2)/n² and the tail k>=2 is O(n^{-2}) by binom(n-k-1,k)<=n^k/k!. This is a statement about random T and a mean over switching classes, not uniform positive covariance in each class or an extremal Hamilton theorem.

## Exact replay
Enumerated every tournament for n=2,3,4,5 with each permutation and each Prüfer tree and computed the ratio using rational arithmetic: 1, 10/9, 9/8, 701/625. All agree. The proof, not extrapolation, gives arbitrary n.

## Transfer
Cauchy's recent anti-involution orbit argument also stresses retaining physical arc identities before quotienting. Here the sign on each shared arc cannot be replaced by unsigned overlap; odd path-block sizes survive the sign sum. The proof gives a direct bridge to the archive's Fibonacci transfer polynomial and to root-labeled integral tree registers, without identifying a graph critical group with an arithmetic Sha. For Chan–Pak, the two conserved mean counts still do not supply an individual height witness. The next test is whether conditioned covariances can distinguish two switching classes with identical path moments.
