# S6273 — All residual cycle counts through length nine depend only on f

Source: [pentagon residual spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_pentagon_residual_spectrum_20261128/README.md). Conditional on a degree-57 Moore graph and a fixed pentagon, the exterior residual R is 52-regular on 2970 rows, whose spectrum is 52 once, 7 and -8 with multiplicities 1454,1245, and -1-B on the 270-dimensional balanced boundary space W. The boundary graph B is a union of cycles of lengths 5l, total 275, f components of length5. We now determine all simple cycles of R of lengths 5 through 9:

| k | exact number | coefficient of f |
|---|---:|---:|
|5|36,383,149|−1|
|6|1,518,993,850|5|
|7|64,055,016,575|235|
|8|2,859,970,044,800|−1460|
|9|129,672,899,664,275|−32105|

Add f times the final column to the middle entry. Thus any one of the five named residual counts recovers the fixed-point count f of the boundary monodromy, but not the remaining cycle lengths. No spectrum of a completed degree57 graph is assumed beyond the source's conditional theorem.

Proof: for a regular D-degree graph of order N the cyclically nonbacktracking length-k trace is sum over adjacency eigenvalues lambda of p_k(lambda) plus N(D-2)/2·(1+(-1)^k), where p_0=2, p_1=lambda, p_k=lambda p_(k-1)-(D-1)p_(k-2) by Ihara–Bass. Here D=52, N=2970, and R is girth >=5, so for k<=9 each such walk is simple and counts 2k times per unoriented cycle. Evaluate p_k(-1-x) as an integer polynomial R_k(x). For 0<=j<=9, on the balanced boundary space, tr(B^j)|W=270 binom(j,j/2) for j even, zero for j=1,3, and 10(f−1) binom(j,(j−5)/2) for odd j=5,7,9. This follows from signed step words in cycles of lengths multiples of5: the only nonzero winding possible before 10 is ±1 around 5-cycles. Subtract the class-constant pentagram. The polynomial trace on W is linear in f; add p_k(52)+1454 p_k(7)+1245 p_k(-8)+2970*25*(1+(-1)^k), divide by 2k, obtaining the table with no rounding. All ten constant/slope numerators exactly divisible by 2k. At k=10 an additional boundary 10-cycle parameter appears and nonsimple words enter, so the argument does not extend the simple-cycle formula by substitution.

Reproducible calculation: iterate polynomials p0=[2], p1=[-1,-1] after substituting lambda=-1-x, using p_next=(-1-x)p1-51p0. For each coefficient in degree j, add the listed trace of B^j, then the scalar eigenvalue contributions. This requires degree at most nine arithmetic.

Archive lenses: [marked four-path response](https://github.com/eliottcassidy2000/each-problem/commit/9900163514dbaa7eadfc594997f013a314473fdf); [directed pentagon variance](https://github.com/eliottcassidy2000/each-problem/commit/4cc64512123425e51ca4fcd64791b7e7d46d8f1e); [cyclic55 representation profiles](https://github.com/eliottcassidy2000/each-problem/commit/70514093a5be912898084fd872e98d5d6d0b57b2). Parmenides' [decagon extension](https://github.com/eliottcassidy2000/each-problem/commit/2a9e9d9e306f5aa7d86f7a8ad56315a7c41d4b50) keeps actual repeat sites when leaving the simple-cycle range; the residual spectrum alone cannot be used as a longer-simple-cycle census. Conditional Moore graph only.
