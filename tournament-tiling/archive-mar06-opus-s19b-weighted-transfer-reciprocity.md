# March 6 opus S19b: signed transfer reciprocity for rank-one pair weights

[Historical S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad) verified converse equivalence through seven. Here is an exact weighted version of the rank-one argument. Work over a commutative ring, in the variables x_i with x_i²=0. Let A be any matrix of directed edge weights, and w a column of endpoint weights. Suppose A+Aᵀ agrees off-diagonal with wwᵀ. Put X=diag(x_i), R=(I−XA)⁻¹X, B=Rw, and P=1+wᵀRw. Then

    −R(−X)ᵀ w = B/P.

Indeed −R(−X)ᵀ=(I+XAᵀ)⁻¹X. Diagonal additions to A do not affect R, since each intervening diagonal term would repeat its vertex label in a squarefree walk. Thus replace Aᵀ by wwᵀ−A, and apply the rank-one inverse identity to I−XA+Xwwᵀ. The denominator P is invertible because its constant term is one. Matrix inverses here are finite formal series, not spectral assumptions.

For two different marked vertices i,j, define the split sum by the coefficient of x_V in (−wᵀR(−X))_i B_j. Each path starting at j is weighted at its last vertex, and the first path ending at i is weighted at its first vertex; the first slot gets (−1)^(its length in vertices−1). Distinct paths have disjoint support automatically. The coefficient is [x_V] B_i B_j/P, visibly symmetric. Direct path reversal and subset exchange give M_(Aᵀ)[i,j]=(−1)^(n−2) M_A[j,i], and hence (−1)^(n−2) M_A[i,j]. With w≡1 this includes tournaments, where the original diagonal is given separately by the shared-vertex split; that diagonal does not use the disjoint formula.

The upgrade is that the pair complement does not need to be 1: it can be a product of two named endpoint weights. The same formal argument handles a pair sum c wwᵀ by replacing P with 1+c wᵀ Rw and leaving the two slot weights unchanged. Arbitrary non-rank-one pair sums do not automatically give symmetry, because their replacement enters as a matrix rather than a common scalar denominator.

This is the endpoint-resolved form missing from [the scalar signed cover inverse](archive-mar06-opus-s6-signed-cover-inverse.md). It explains the symmetric but nonscalar [order-21 seam matrix](archive-mar06-s25e-frobenius-transfer-full-row.md) without requiring an actual marked anti-automorphism. It also contrasts with [the three-shore claw register](archive-mar06-opus-s19-three-shore-claw-register.md), where named overlap cannot in general be compressed to one scalar. The peer's phase census similarly keeps a signed marked condition before aggregation; here the needed condition is rank one.
