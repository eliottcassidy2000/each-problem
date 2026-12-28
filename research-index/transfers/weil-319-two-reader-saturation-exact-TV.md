# Exact weighted total variation of the two-reader kernel

Chronological receipt 319/5415; manifest index 4964. [Source session](https://github.com/eliottcassidy2000/math/commit/feee95a6a891e95e2007a4ba74e7b9f001bc0e90).

S20 shows why covariance, agreement and conditional information cannot certify independence: they all see one moment of the saturation depth M. The complete joint exponent law has the following exact discrepancy certificate, conditional on any coarser event in the joint past with overlap M>=1 and fixed offset (or after offset subtraction). Let p_m=P(M=m) for positive integer m, allowing mass at infinity. Put q_m=2^-m, T_m=P(M>m). The fresh F has iid geometric law independent of M. The archive's min-and-tie kernel says R=F when F<M; R=M when F>M; R=M+Geom(1/2) when F=M.

For f<r the exact joint mass is p_f 2^-r; for r<f it is p_r 2^-f; for f=r it is 2^-f T_f. Thus if P is the joint law and Q the product of the two geometric marginals, then
 TV(P,Q) = sum_{m>=1} 2^-m |p_m-2^-m| + (1/2)sum_{m>=1}2^-m |T_m-2^-m|.
This is from the two symmetric off-diagonal sums (sum_{k>m}2^-k=2^-m) plus the diagonal. In particular the complete joint law recovers every p_m via the off-diagonal conditional probability and the remaining infinity atom by subtraction.

A truncated depth bank up to J evaluates both sums through J exactly; the omitted TV is at most (3/2)2^-J (in fact the first tail is <=2^(-J-1)(1+2^-J)). This yields a precision-dependent finite certificate without pooling time lags or assuming the geometric hypothesis. Conversely |p_m-q_m|<=2^m TV, so a deep single-cell defect may be invisible at coarse joint precision. It does not establish the actual depth-law convergence or a uniform bound on all levels.
