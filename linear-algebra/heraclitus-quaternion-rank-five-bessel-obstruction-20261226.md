# Quaternion-linear projection: a higher-rank obstruction stronger than the polygon inequality

Direct extension of [Gauss's multi-line maximum](https://github.com/eliottcassidy2000/each-problem/commit/d9a229350573a5b604a026941a3aa93182b52e45), Lagrange's low-rank polygon construction, and the one-line signed partition obstruction. Let U,V be quaternion Hilbert spaces, viewed as real Euclidean spaces, and P the real Frobenius orthogonal projection of real-linear maps onto quaternion-linear maps. Singular values s_1>=s_2>=...>=0 of a real map A are prescribed.

**Theorem.** Independently of the quaternion dimensions and real rank,
```
||P(A)||_F^2 >= (1/4) max(0,s_1-s_2-s_3-s_4)^2,
```
where missing singular values are zero. In particular for rank5 singular values (4,1,1,1,1), the polygon inequality is exactly satisfied, yet the minimum is at least1/4 in every number of quaternion lines. This is a true higher-rank obstruction; we do not claim this lower bound always sharp.

Proof: take real orthonormal singular frames u_i,v_i so A=sum s_i u_i v_i^T. A real rank-one term projects in quaternion coordinates to (1/4)u_i v_i^*, i.e. real Frobenius norm s_i/2 after multiplying by its weight; follows by averaging the four quaternion unit rotations. For unweighted terms set W_i=2P(u_i v_i^T), real unit vectors in the quaternion-linear matrix space. Their inner products satisfy
  |<W_1,W_i>| <= |u_1^*u_i| |v_1^*v_i| = a_i b_i.
The real orthogonal projection onto the quaternion line spanned by u_1 has squared norm a_i² on u_i. Its real dimension is four; Bessel for the real orthonormal frame gives sum_{i>=2} a_i²<=3 after removing u_1. Same for b_i. In particular a_i b_i<=1 and sum_{i>=2} a_i b_i<=3 by Cauchy–Schwarz. Sorted singular values then give sum_{i>=2}s_i a_i b_i <= s_2+s_3+s_4: this is just the optimum of a nonnegative fractional budget of three with individual cap one. Pair with W_1 and take the nonnegative part:
  2||P(A)||>= <W_1, sum_i s_i W_i> >= s_1−s_2−s_3−s_4.
Squaring proves the assertion.

An explicit upper example for (4,1,1,1,1) on two quaternion lines gives energy1/2: use u_1=v_1=(1,0). Let p_2,...,p_5 be the four centered regular tetrahedron vectors in the imaginary quaternions of norm sqrt(3)/2, pair dot product −1/4 (e.g. half the four sign triples of even minus parity). Set v_i=(p_i,1/2), u_i=(-p_i,1/2), i=2,...,5. Both real singular frames are orthonormal: p_i pair inner −1/4 cancels the 1/4 external term, and each p_i is imaginary. Sum u_i v_i^* = diag(-3,1) over the four small terms, off diagonal vanishes by sum p_i=0. Including the weighted first term gives diag(1,1); quaternion coordinate projection divides by4, real Frobenius square=4*(1+1)/16=1/2. Thus the new nonzero minimum lies in [1/4,1/2], not settled. Frame alignment rather than ordinary polygon closure is the obstruction.

This is a pure linear-algebra result, not a claim about Collatz dynamics or a computational/security system.