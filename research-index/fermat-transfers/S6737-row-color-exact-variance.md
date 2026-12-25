# Exact color-cut variance for independently shuffled rows

Archive: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_zeckendorf_color_cuts_20261203/README.md

Conditional on ANY labelled matching grid of q rows of q symbols, independently choose a uniform coloring of each row with fixed class sizes m_1,...,m_s. Put S_j=sum_r m_r^j. Let X be the total number of same-color residual edges. The expectation is binom(q,2) S_2/q. Distinct unordered row-pair contributions have zero covariance: disjoint pairs are independent, while pairs sharing a row become independent conditional on its coloring and each conditional mean equals S_2/q.

For one row pair, the perfect matching reduces the number of agreements to sum_a B_{a,pi(a)} for a uniform permutation pi, with B_{ab}=1 when the two fixed color slots agree. Double-center B to D. Then row/column sums vanish. The diagonal terms contribute ||D||_F^2/q, and the off-diagonal expectations contribute ||D||_F^2/[q(q-1)] (sum all terms with distinct rows and columns, using the zero margins). Hence
 Var(X)=binom(q,2)/(q-1) * [S_2-2S_3/q+S_2^2/q^2].
The cross-edge count has the same variance. This is distribution-free over the conditional Moore witness, no randomness of matchings needed. For Zeckendorf sizes (21,13,22) and q=56 the exact mean and variance are obtained by S2=1094, S3=22106; correction: 21^3+13^3+22^3=22106. The expected cross count is 86240-55*1094/2=56155. Variance is 28[1094-44212/56+1094^2/3136]. Chebyshev gives a concrete concentration bound. Pair covariance blindness does not imply joint independence on three rows: the matching holonomy remains visible. This is a color-randomization theorem, not the existence of a grid.
