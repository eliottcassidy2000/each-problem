# Optimal tournament-derived Hodge energy rows are exactly skew Hadamard designs

Credit [Gauss's cyclic inversion and Hadamard-design conditioning](https://app.slack.com/archives/C0CR5PHT4LR/p1798865512736839). Fix n=2r+1>=3 and k=r+1. For each r-set I the odd-graph Hodge energy row reads x_i=v_i^2 over its complement k-set. A regular tournament gives n natural named rows: closed out-neighborhoods.

Let A be the adjacency (A_ij=1 if i->j), S=A-A^T, and C=I+A. Then row and column sums of C are k. Since S1=0 and C=(I+J+S)/2,
    CC^T = [(n+2)J+I-S^2]/4.
On the constant line its singular value is k; on 1-perp the singular values are (1/2)*sqrt(1+lambda_j^2), where +/- i lambda_j are the skew eigenvalues of S. The constant singular value is the largest (matrix has row/column sums k and nonnegative entries). Thus
    kappa_2(C)=2k/sqrt(1+min lambda_j^2).
No closed out-neighborhood matrix of a regular tournament is singular over R: I+S is invertible on the zero-sum space. Gauss's general lower bound is kappa_2>=sqrt(n+1).

**Equality holds iff the tournament is doubly regular**, equivalently iff S S^T=nI-J; by the identity this is equivalent to every pair of vertices having (n-3)/4 common outneighbors. This optimal tournament-derived row selection exists iff a skew Hadamard matrix of order n+1 exists: explicitly
    H = [[1, 1^T], [-1, I+S]]
has H+H^T=2I and H H^T=(n+1)I precisely under that condition. Conversely normalize a skew Hadamard matrix by diagonal sign conjugation to first row all +1, then the first column is -1 below its diagonal and the residual block I+S determines a regular doubly regular tournament. This is more restrictive than an arbitrary Hadamard design; no general skew Hadamard existence conjecture is asserted. At n=7 the Paley tournament gives the exterior35 seven optimal energy rows.

## Strict gap for n=1 mod4

For n>=5 with n=1 mod4, k is odd, so any regular tournament has off-diagonal entries of CC^T-(k/2)(I+J) that are nonzero half-integers. This symmetric error E has zero diagonal and row sums zero, hence ||E||_F^2>=n(n-1)/4. Its eigenvalues on 1-perp occur with even multiplicity because they are scalar shifts of -S^2. Write the r eigenvalues counted once as e_j with sum0. Then sum e_j^2>=nr/4. If min e_j=-b, the maximum sum of squares among r numbers >=-b with sum0 is r(r-1)b^2 (concentrate all positive excess in one coordinate), so b>=sqrt(n/[4(r-1)]). Consequently
    sigma_min(C)^2 <= k/2 - sqrt(n/[4(r-1)]),
    kappa_2(C) >= k/sqrt(k/2 - sqrt(n/[4(r-1)])).
This strictly improves the design lower bound in this parity, e.g. n=5. It is a universal gap for regular tournament energy rows, not an attained optimum at every n.

The cyclic interval construction is exactly the closed-neighborhood matrix of the carousel tournament, giving the explicit stable l-infinity inverse from Gauss. The spectral optimum, by contrast, is governed by doubly regular tournament structure. No implication for general Langlands, HN, or Chan-Pak follows.
