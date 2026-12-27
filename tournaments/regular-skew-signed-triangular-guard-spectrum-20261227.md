# Signed triangular guard: regular skew spectral law

Let p>=1, m=p+1, s_i=(-1)^(p-i) (1<=i<=p). Put D=diag(s_i), U the p-dimensional upper shift, and K=[[D A D,-2*1],[0,1]], where A=I-2 sum_{r=1}^{p-1} U^r. Thus K has unit diagonal, every upper entry ±2, and every lower entry zero. Its row sums are ±1: before the final guard a row of D A D has sum 1 or 3, by the alternating signs. The guard subtracts 2.

For each pair of sites use orthonormal coordinates v_i=(1,-1)/sqrt(2), u_i=(1,1)/sqrt(2). In that ordered split define S=[[0,K],[-K^T,0]]. In the actual site coordinates every off-diagonal entry is ±1: a cross-pair block is K_ij v_i u_j^T - K_ji u_i v_j^T, exactly one summand of coefficient ±2. The within-pair edge is likewise ±1. Row sums are ±1 because K1 has entries ±1. Consequently R=J S J^T, J=[I;-1^T], is a genuine regular tournament of order 2p+3; det S=1. Its skew pseudoinverse on 1-perp is represented by G^(-1/2) S^(-1) G^(-1/2), G=I+11^T. In pair coordinates G acts trivially on v and by I+2*11^T on u. Thus all positive singular values of R are duplicated.

## Explicit giant and bulk

A=(I-3U)/(I-U), so T=A^(-1)=(I-U)/(I-3U), with diagonal 1 and entries 2*3^(j-i-1) for j>i. Decompose

T=(2/3) a b^T + E, a_i=3^(-i), b_j=3^j,
E=(I-U^T)/(3I-U^T).

The norm of E is <=1/2: for L=U^T,  ||(3I-L)x||²-4||(I-L)x||²=5||x||²-3||Lx||²+2 Re<x,Lx>>=0.
 
K^(-1)=[[D T D,2D T D 1],[0,1]]. Its rank-one term is (2/3) (Da,0) (Db,2 b^T D1)^T. The residual norm is O(sqrt(p)). Compression by the metric G on the u side is a contraction and affects the norm of (Da,0) by a relative factor 1+O(1/p), since the sum of its coordinates is bounded relative to its Euclidean norm. The rank-one term has norm asymptotic to sqrt(3)*3^p/4: the unguarded norm is (3^p-3^-p)/4 and (b^T D1)/||b|| tends to 1/sqrt(2). Hence the least nonzero skew singular value is

sigma_min(R) ~ 4/(sqrt(3)*3^p).

Only one duplicated pair has exponential smallness: all remaining positive singular values are >= c/sqrt(p), by the bounded-rank approximation above. This is an explicit spectral construction, not an optimal amplification rate.

More precisely the empirical distribution of the m positive singular values converges to the law sqrt(3+1/sin²(theta/2)), with theta uniform on [0,2pi]. To see this, replace U^T by the cyclic shift C in E. The two rational functions differ by rank <=1, by the resolvent identity. The singular values of (I-C)/(3I-C) are |1-exp(i theta_j)|/|3-exp(i theta_j)|. All of the following changes have bounded rank: adding the rank-one exponential term, multiplying by diagonal signs (orthogonal equivalence), adjoining the guard row/column, and applying the centered metric (rank-one change from identity on u). Singular-value counting functions therefore differ by O(1) for every threshold, before normalization. Reciprocating at positive thresholds gives the asserted law; the limiting distribution has no mass at zero in the inverse picture. In contrast, a doubly regular tournament has all positive skew singular values sqrt(n), by RR^T=nI-11^T.

## Archive connections

The exact rational shift presentation is the same algebraic mechanism as the [binary seam Pascal blocks](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/ramanujan_binary_seam_full_smith_universal_pascal_blocks_20261211.md), but here the issue is singular values rather than Smith exponents. Compare [named ordinary jet endpoint pricing](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/heraclitus-bsd-ordinary-jet-named-endpoint-price.md) for the distinction between coordinate price and intrinsic price, and [logarithmic lag Toeplitz identification](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/ramanujan-log-frequency-fixed-lag-toeplitz-identification.md) for the difference between exact inversion and norm stability. The signed triangular guard supplies a regular deterministic family with a fully identified limiting bulk and separate exponential outlier.

Exact BigInt checks: 10415 entries of K K^(-1) checked for p=1,...,30, along with actual skew signs, near-regular scores and score balance through regular order 63. The algebra is all-order. Neither optimal exponential rate nor superexponential regular conditioning is asserted.
