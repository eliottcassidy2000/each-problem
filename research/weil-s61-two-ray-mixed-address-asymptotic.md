# Two-ray address census and mixed-address excess
Source: [Opus S61 §5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/legality_language_goldbach_free_perfect_companions_20261026.md).

For 2<=x<=N, count row addresses x=2^j r (r>=1,j>=0) and power addresses x=r^k (r>=2,k>=1), identifying the common base address j=0=k−1. The exact total is
2N−2−s_2(N) + sum_(k=2)^floor(log₂N) (floor(N^(1/k))−1) +1
=2N−1−s_2(N)+sum_(k>=2)(floor(N^(1/k))−1).
Indeed each x contributes 1+v2(x)+sum_(k>=2)1[x is a kth power]. Summing v2 from 1 to N yields N−s2(N), and sum of base addresses is N−1. Thus the mean address count is 2+N^(−1/2)+O(N^(−2/3)log N), while the distribution converges to Pr(A=t)=2^(-t), t>=1, since non-perfect-powers have A=1+v2(x). Perfect powers occupy O(sqrt(N)) positions but contribute the first explicit correction.

For the combined grid augment by all mixed tuples (j,k,r) with j>=1,k>=2,r>=2, x=2^j r^k. The total extra addresses are exactly
E(N)=sum_(j>=1,k>=2) max(0,floor((N/2^j)^(1/k))−1).
Here r=1 is deliberately excluded from mixed addresses because its exponent is undefined as an address; pure powers of 2 retain their original row/power addresses. The k=2 contribution is (sqrt(2)+1)sqrt(N)+O(log N), via the geometric series sum_(j>=1)2^(-j/2). For k>=3 each term is O(N^(1/3)); there are O(log² N) feasible pairs, hence
E(N)=(sqrt(2)+1)sqrt(N)+O(N^(1/3)log²N).
The mixed addresses thus have a precise asymptotic excess despite being sparse relative to the ordinary N-size carrier. These counts include distinct literal tuples producing the same integer, not just the cardinality of the union.

Source reconciliation: S61 Theorem P already proves the stronger all-exponent divisibility condition (2^a−1)|(Nperfect−1) iff a|(p−1). The alternative gcd proof in our S60 transfer independently recovered its single-prime row-source consequence; priority belongs to the archived theorem.
