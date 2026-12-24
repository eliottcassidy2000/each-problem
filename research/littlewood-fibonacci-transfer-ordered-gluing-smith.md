# Fibonacci transfer lift and exact ordered-component gluing

Transfer 315/5413, actual index 51, [KPS S25b](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48). The archived transitive determinant is correct, but its eigenvalues are not the bare Chebyshev nodes. The exact form extends to arbitrary ordered components and provides a Fibonacci factor even for nonabelian vertex-transitive blocks.

## Transitive board: full inverse, spectrum and Smith form

Number vertices 0,…,n−1, edges forward. For a<b, a two-root cover can exist only when b=a+1, since any intermediate vertex cannot enter either shore. If adjacent, the earlier vertices all belong to the incoming a-path, later ones to the outgoing b-path, yielding M_a,b=(-1)^a. Symmetry gives the other entries. The diagonal is (-1)^a, by unique Hamilton path. Therefore with D=diag((-1)^i), K the skew tridiagonal with +1 above and −1 below the diagonal,
M=D(I+K), DM=I+K, DKD=−K,
and M²=I−K².

The eigenvalues of K are 2i cos(kπ/(n+1)), k=1,…,n (conjugate the symmetric path adjacency by a diagonal of powers of i). On the conjugate eigenspaces D interchanges the +iω and −iω directions, so M has eigenvalue pair ±sqrt(1+4 cos²(kπ/(n+1))) for 1≤k≤floor(n/2). At odd n the zero K mode gives the additional +1 (trace M=1). DM instead has eigenvalues 1+2i cos(kπ/(n+1)). This corrects the archive's unshifted 2cos eigenvalues of M and indexing of DM.

Continuant recurrence for det(I+K) is d_n=d_(n−1)+d_(n−2) with d_0=d_1=1, so |det M|=F_(n+1). The (n−1)-minor from rows 0,…,n−2 and columns 1,…,n−1 is triangular with unit diagonal. Thus the integral Smith diagonal is (1,…,1,F_(n+1)), and the transfer cokernel is cyclic, not just of Fibonacci order. More explicitly the continuant inverse is
(M^−1)_ij=(-1)^min(i,j) F_(min(i,j)+1) F_(n−max(i,j))/F_(n+1).
Verify by multiplying the signed three diagonals, using the Fibonacci recursion and the standard determinant identity at the diagonal. This gives an exact integer numerator for every marked pair, unlike just the spectrum. The common denominator is sharp because the extreme pair entry has numerator ±1.

## Ordered-sum gluing theorem for arbitrary blocks

Let T be the ordered sum of boards T_1,…,T_k, with every earlier block pointing to every later one. Put n_j=|T_j|, h_j=H(T_j), H=prod h_j, p_j=sum_{l<j} n_l, and let E_j(a),B_j(a) be Hamilton endpoint counts within T_j. All nonempty tournaments have h_j>0. Then:
- Same-block diagonal submatrix j is (-1)^p_j (H/h_j) M(T_j). Earlier and later blocks must be wholly on the corresponding shores, or for a diagonal position count shift its position by p_j.
- Between blocks i<j, the transfer vanishes unless j=i+1: every intermediate block would have no legal place.
- For adjacent blocks j,j+1, it is the rank-one matrix (-1)^(p_j+n_j−1) H/(h_j h_(j+1)) E_j B_(j+1)^T. All vertices in the earlier marked block must be in the incoming path and all vertices in the later marked block in the outgoing path. Earlier and later spectator blocks contribute their H counts. Reverse entries follow symmetry.

This holds for arbitrary constituent tournaments, even if they are not SCCs. It is a rank-one block-tridiagonal gluing law; neither generic block-diagonal independence nor global path parity alone gives it.

## Vertex-transitive blocks: exact transfer determinant product

Now take each T_j vertex-transitive, hence odd order. Every E_j and B_j equals h_j/n_j. The off-diagonal total of a local transfer is zero by complementary shore cancellation; VT implies every row has sum h_j/n_j (diagonal uniform by alternating position sum). Thus the all-ones line in each block is invariant, and its orthogonal complement is invariant by symmetry. Between blocks only the ones lines couple.

Normalize the full matrix by H. On each orthogonal complement the local restriction is (-1)^(j−1) M(T_j)/h_j. On the normalized ones basis e_j=1_j/sqrt(n_j), the reduced k×k matrix equals R M(transitive k) R, where R=diag(1/sqrt(n_j)); because each size is odd, the alternating prefix sign is just (-1)^(j−1). Its determinant magnitude is F_(k+1)/prod n_j. The local restricted determinant magnitude is n_j |det(M(T_j))|/h_j^n_j. Multiplying proves the exact general formula
|det M(T)| = F_(k+1) H^n prod_j [ |det M(T_j)| / h_j^n_j ].
The formula still holds when some local restriction has determinant zero (the decomposition is direct). When each constituent is abelian Cayley, [pass 314](https://github.com/eliottcassidy2000/each-problem/commit/c87462b0a5e2c258a2e27172f9ffcdb36115a9b5) gives M_j=(h_j/n_j)I, so
|det M(T)|=F_(k+1) H^n / prod_j n_j^n_j.
For equal sizes m the entire normalized spectrum is the transitive k spectrum divided by m plus eigenvalues (-1)^(j−1)/m repeated m−1 times per block. The nonabelian order21 witness instead contributes its genuine nonconstant centered transfer eigenmodes, but the global Fibonacci factor is unchanged. Uniform vertex position is true for every VT board and is NOT stronger than scalarity in the claimed implication sense: that same 21-site board has uniform positions yet nonscalar transfer.

## Exact replay and numerical echoes

225 random ordered sums at sizes 2…10, independently compute all endpoint subset counts, diagonal alternating position counts and full two-shore transfer; every one of 6,796 independent upper-triangle coefficients matches the block law. The constituent sizes vary and can be even; only the special determinant product assumes VT (odd sizes). The transitive inverse and spectral argument are symbolic; no floating eigensolver used. At n=7, F_8=21, now explained by the continuant rather than by comparing the Hamilton path count to Fibonacci; at k=5 the quotient has determinant magnitude8. For a join of k identical triangles, H=3^k and normalized determinant magnitude F_(k+1)/3^(3k), so the unnormalized determinant is F_(k+1)3^(3k(k−1)).

Three archive lenses: [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [boundary matching](https://github.com/eliottcassidy2000/math/commit/971a0c09b4dab411334bd752e60c7bb2ce425e7e). The peer's [marked SCC divisor](https://github.com/eliottcassidy2000/each-problem/commit/dfb113491f413dbc3801835005a3474eca4ddebb) separately prices untouched blocks; the [clean-cut repair factorization](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351) also keeps neighboring windows. Here the blocks do not simply multiply: a rank-one adjacency coupling supplies one additional exact Fibonacci factor. This is not a general tournament transfer determinant formula.
