# S61 transfer: Sigma spectrum equals adjacency spectrum, but does not determine c7

Source: [kind-pasteur S61](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5), which reports the Sigma formula and THM-183 (three Sigma traces determine c7 at n=7). The following is an all-order exact inversion theorem and an explicit refutation of the unrestricted interpretation of THM-183, even on strong boards of equal sorted score.

## Theorem
For a tournament T of order n>=3 with 0/1 adjacency A, let S=A-A^t and J=11^t. Let Sigma have diagonal zero and off-diagonal entries n-2-(A^2)_{ij}-(A^2)_{ji}, exactly the S61 convention. Then the characteristic polynomials of A and Sigma determine one another, at every order. In particular increasing the number of Sigma traces cannot repair every simple-cycle collision.

Proof. Since A=(J-I+S)/2 and S is skew,
2(A^2+(A^t)^2)=(n-2)J+I+S^2.
Hence 2 Sigma=B+(n-2)J-(2n-3)I, B=-S^2. Write C=B+(n-2)J. The descending eigenvalues b_i of B are nonnegative, with b_{2i-1}=b_{2i} (zero included); if n is odd b_n=0. If c_i are descending eigenvalues of C, positive rank-one interlacing gives c_{2i}=b_{2i}=b_{2i-1}; these and the final zero when needed recover B's whole spectrum, including multiplicities. Recover P(z)=det(zI-S) by replacing each positive paired b by z^2+b and each remaining zero by z.

Let R(w)=1^t(wI-B)^{-1}1. By the matrix determinant lemma,
det(wI-C)/det(wI-B)=1-(n-2)R(w).
Thus Sigma's spectrum recovers R as a rational function. Skewness gives
1^t(zI-S)^{-1}1 = -z R(-z^2).
Consequently
2^n det(xI-A) = P(z)[1+z R(-z^2)], z=2x+1.
All identities hold as rational functions, hence polynomially after clearing factors.

Conversely set F(z)=det(zI-S-J), obtained from the adjacency characteristic polynomial by the affine rescaling. The even/odd parity split in z gives
P(z)=(F(z)+(-1)^n F(-z))/2.
Indeed det(zI-S-J)=P(z)-1^t adj(zI-S)1; the second polynomial has parity n-1, by skewness or the same resolvent identity. Therefore R(-z^2)=(F(z)/P(z)-1)/z. Recover det(wI-B) from P and det(wI-C) from the determinant lemma. This is valid under repeated eigenvalues, zero score, singular S, and spectral degeneracy. Orders 1,2 have unique tournament classes.

This is a direct spectral inversion, not an equality of matrices. In particular it does not give the named two-step counts.

## Literal seven-site collision
Rows of the 0/1 adjacency matrices (vertex labels 0,...,6):
```
T:
0000111
1011110
1000010
1010000
0011010
0001001
0111100

U:
0101000
0000101
1100100
0110010
1001000
1110101
1011100
```
Both have sorted scores (2,2,2,3,3,4,5), and both are strong because each has a Hamilton cycle.

For c_l the number of simple directed l-cycles modulo cyclic rotation, and d_ab the number of unordered disjoint directed cycle pairs of lengths a,b:
```
       c3 c4 c5 c6 c7 d33 d34
T      10 15 20 16  6   4   2
U      10 15 20 17  7   5   3
```
The permutation expansion gives the same characteristic polynomial
x^7-10x^4-15x^3-20x^2-12x-4
because the coefficients at degrees 6 and 7 are respectively -c6+d33 and -c7+d34. The entire Sigma spectrum is therefore equal, not just the first three power sums. Direct multiplication confirms traces for k=1,...,7:
0, 280, 2808, 46816, 655520, 9702976, 140957824.

The actual rooted Hamilton cycles (append 0 for closure):
T: 0425613, 0432561, 0456132, 0561432, 0614253, 0614532.
U: 0143562, 0162435, 0163524, 0164352, 0351624, 0352164, 0356214.

Replay: enumerate each subset and each path whose first vertex is its minimum; close it only when its last vertex points back to the first. Store the support and cycle length. Count disjoint pairs by bitwise AND of the supports. Independent subset-DP enumeration and direct path enumeration gave the same table and direct Sigma traces. Thus the unrestricted archived THM-183 is false even within strong boards of equal score multiset. A more restricted sample or additional observer may still be useful.

## Structural consequence
The exact missing registers at support 6 and 7 are the named disjoint triangle-pair and triangle-quadrangle pair counts. The Sigma observer is not independent of the adjacency characteristic polynomial. This fits the archived [beta-basis/cycle correction](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and the [group-algebra determinant/Toda spectral register](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a). In the cubic program, the peer's rank-five dual-triangle gate similarly retains a named inverse matrix rather than just its determinant: this is a mechanism analogy, not an implication for cubic solubility. The concrete next task is to find a small independent overlap register for c7, not another scalar moment of Sigma.
