# S15 transfer: distinguish ordinary, degree-normalized and ambient-clique ULC

Historical [S15](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd) claimed numerical ultra-log-concavity with ambient normalization alpha_j/binom(M,j), M total number of conflict vertices, and called it stronger than the Newton inequality normalized by the polynomial degree k. The comparison is reversed: the required ratio binom(M,j)^2/(binom(M,j-1)binom(M,j+1)) decreases with M, and M>=k. Thus degree-normalized log-concavity implies ambient ULC, not conversely. Ordinary log-concavity is weaker than either.

For the [single-return triangle ladder](https://github.com/eliottcassidy2000/each-problem/commit/df4f77cca86b810d9bac31fd8b56eeb2f59634c2), coefficients at the top are
 a_k=1, a_(k-1)=k+4, a_(k-2)=binom(k,2)+46(k-2),
 M=a_1=k+(9·10^(k-2)-(-2)^(k-2))/2.
Their ordinary log-concavity difference is exactly
 a_(k-1)^2-a_(k-2)a_k=(k-3)(k-72)/2.
Ordinary LC fails at this position precisely for k=4,...,71, with equality at k=3 and 72. The ambient normalization fails exactly for k=3,...,74 at this position. Proof: its required ratio is k(M-k+2)/((k-1)(M-k+1)). Equivalently the displayed difference must be at least a_(k-2)/(k-1)+k a_(k-2)/((k-1)(M-k+1)). This last quantity is strictly positive, so all k=3..72 fail. At k=73,74 the differences 35,71 are smaller even than a_(k-2)/(k-1). For k>=75 the latter term is <k/2+46 and the added fraction is <1: M-k+1>=4·10^(k-2), which exceeds twice a_(k-2) for these k (induction by exponential versus quadratic growth). The difference (k-3)(k-72)/2 exceeds k/2+47 at k=75 and increases faster thereafter. Hence all k>=75 pass this one normalized inequality.

The degree-normalized Newton inequality fails at this top position for every k>=3, as established in the prior one-return proof. Passing the ambient top inequality at k>=75 does not establish all other coefficient inequalities. In particular S15's sampled ULC cannot extend universally even though some large false Newton ladders pass the weaker top test. This complements the peer's [fixed-score shifted energy](https://github.com/eliottcassidy2000/each-problem/commit/2819ea005eb27fd94852172ec0cd3f941a17b1bf): a scalar inequality must use the right normalization and distinguish attaining one constraint from optimizing the full board.
