# Rooted Cayley integrality is a binary determinant test

Source [Klein S81](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539). For tournament skew adjacency S, Cayley U=(I−S)(I+S)^{-1}. Switch by a diagonal ±1 matrix so the chosen root has S_{0i}=1 for each i>0. Let A be adjacency on the remaining switched vertices; its skew is A−A^T. Then

I+S = [[1,1^T],[-1,I+A−A^T]].

Integral row/column elimination gives diag(1, I+A−A^T+J)=diag(1,2(I+A)), since A+A^T=J−I. Thus the full integer Smith factors of I+S are 1 followed by twice the Smith factors of I+A. This is exact at all primes, not just a spectral relation.

Since U+I=2(I+S)^{-1}, U is integral over Z_2 iff every 2-adic Smith exponent of I+S is at most one, equivalently det(I+A) odd. More generally the least k≥0 with 2^k U integral over Z_2 is the largest 2-adic Smith exponent of I+A (for k=0 the term −I in U cannot cancel fractional entries). The test and exponent are independent of chosen root although A changes. For a transitive T with source root, A is strictly triangular so k=0. For root-source cone over a directed 3-cycle, det(I+A)=2, so k=1. This is an actual arithmetic chart obstruction linking a marked tournament to its Cayley transform, not an identification with an absolute shtuka.

The underlying full matrix U is invertible back to S, but its spectrum is not a reconstruction register. The next step is to describe odd-prime Smith ladders using marked ports of I+A.