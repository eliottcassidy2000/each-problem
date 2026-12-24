# Deletion-deck decoder for occupied cycle support

Source [S34](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403) relates the typed odd-cycle packing polynomial to deletion. For T of size n, fix p≥1 and let a_j count packs of p disjoint odd cycles occupying 3p+2j vertices, 0≤j≤d=floor((n−3p)/2). Let D_r be the sum of the coefficient of x^p in the ordinary independence polynomial of the odd-cycle overlap graph over all r-vertex deletion cards. Then
D_r=Σ_{j=0}^d binom(n−3p−2j,r)a_j.
Each pack is present precisely when every deleted vertex is outside its occupied set. This is the literal survival mark, independent of arc orientation elsewhere.

Take r=0,...,d. The square matrix has determinant of absolute value 2^{d(d+1)/2}: evaluate the polynomial basis binom(x,r) (leading coefficient 1/r!) on the distinct values x=n−3p−2j; the Vandermonde factors are 2(j−i), and the product of j−i cancels the factorials. In particular the decoder is integral over Z[1/2], and invertible modulo every odd integer, even when some r! is not invertible. It is an exact finite read from actual deletion-card sums; no assumption that arbitrary formal count vectors are realizable.

The determinant is also the exact index of the response lattice in Z^{d+1}. At the prime 2 the first d rows generally do not behave like independent d scalar valuations. E.g. n−3p=4, d=2, the matrix on x=4,2,0 has rows (1,1,1),(4,2,0),(6,1,0); its Smith factors are (1,1,8), not (1,2,4). Thus the odd-prime decoder hides a distinct integral seam, analogous to the [marked Smith port](https://github.com/eliottcassidy2000/each-problem/commit/62a2027f5094aa59c7fe83893a189707808b1db4). The d+1 scalar count is necessary for an unrestricted linear register by dimension, but might not be necessary for realized tournament vectors.

No claim is made of recovering exact odd-cycle lengths when p and occupied size tie, nor reconstructing the tournament. This is a deletion-card complement to the [one-variable typed register](https://github.com/eliottcassidy2000/each-problem/commit/0e0e43a8d0b778e22570dcbf83f39bbc5e558bf6).

Replay: 330 exact Bareiss determinant checks for n=3..45 and all p, all pass.
