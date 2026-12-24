# Global even-order extremizer of the five-cycle/shared-edge statistic

This answers the open even-order question in [transfer 197–199](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832). Its identity is c5+2o2=C_n+(||Ss||²−(n²−6)||s||²)/32, where S is skew adjacency, s=S1, C_n=n(n²−1)(n²−9)/160.

**No irregular even tournament beats the two-transitive-shore optimum at any order; the optimum is unique up to isomorphism.**

For even n write D=diag(sign s), T=DSD, w=|s|=1+u, Delta=||s||²−n=sum u_i(u_i+2). Every score is odd, so u_i is nonnegative even: ||u||_1<=Delta/4 and ||u||²<=Delta. T is a skew tournament matrix, ||T1||²<=B=n(n²−1)/3 by the cyclic triangle identity, and ||T||_op²<=n(n−1)/2 by pairing singular values. Switch the signs BEFORE bounding. Since ||Tu||<=sqrt(n)||u||_1 for the cross term, and its operator-norm bound suffices for the square,
```
||Ss||² = ||T(1+u)||²
 <= B + 2 sqrt(B) sqrt(n)||u||_1 + n(n−1)||u||²/2
 <= B + [n(n−1)/2 + n sqrt((n²−1)/3)/2] Delta.
```
For n>=6 the bracket is strictly below (4/5)n²<n²−6. Thus any Delta>0 gives a strictly smaller statistic than the nearly regular board with two transitive shores (whose ||Ss||²=B). The gap is at least Delta*(n²−6−n(n−1)/2−n sqrt((n²−1)/3)/2)/32. At n=4 any irregular board has ||s||²>=12, so the generic bound gives correction numerator <=−4||s||²<=−48, below the transitive-shore value B−(n²−6)n=−20. Order two is trivial.

For n=2m the two transitive score shores P,M have m vertices each. In their internal forward orders a_i,b_j, the cross matrix [a_i→b_j] must have row sums i and column sums m−j+1 to reach desired total outdegrees m and m−1. First column is all ones, forcing row1's only one there; delete that row and column and induct. Thus [a_i→b_j]=[i>=j] uniquely. It attains the required scores and is the cyclic interval R_(n+1) with one vertex deleted.

The exact global maximum is C_n−n(2n²−17)/96, uniquely attained up to isomorphism. Scope: this cycle statistic, not Hamilton path extremality. The crucial extra discrete fact is each nonzero u_i>=2, rather than a continuous bound on ||s||. 
