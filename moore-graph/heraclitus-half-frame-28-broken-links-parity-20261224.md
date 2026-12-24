# Two-half Moore-57 frame: the 27-link trace equality is impossible

2026-12-24. New conditional constraint extending [Fermat's 27-link bound](https://github.com/eliottcassidy2000/each-problem/commit/fb7b0039ed9f3d4e8adaeef49e103ed96bb4e359), from the [archived Golay/half-frame leakage chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golay_quintic_octad_moore_leakage_20261201/README.md). Does not decide existence.

**Theorem.** Every two-half partition of the 57 branches (each with 56 leaves) in a hypothetical degree-57 Moore chart breaks at least 28 interbranch block-preserving matching links.

Use the centered symmetric adjacency chart X²+X=56I and compress to normalized ±1 half functions, one per branch. Let A be the 57×57 compression; diagonal zero, off-diagonal a_ij=1−c/14 for integer crossing count c∈[0,28]. A link is unbroken exactly when |a_ij|=1. Its unordered leakage is 2(1−a_ij²).

The matrix D=56I−A²−A=P X(I−P)X P in compressed coordinates is positive semidefinite. The eigenvalues of A lie in [−8,7], and trace A=0. Write t_i=λ_i+8; 0≤t_i≤15, Σt_i=456=30·15+6. Concavity of t(15−t) gives Tr D≥54. The source's bound of 27 links is immediate. If exactly 27 links broke, each would need maximal leakage 2 and equality in the trace bound. Hence A entries are now all 0 or ±1, the broken links are precisely its off-diagonal zeros, and the eigenvalues t_i are thirty 15's, twenty-six 0's and one 6. The last assertion follows by transferring mass between two distinct interior coordinates (strict concavity), so at most one interior coordinate can attain the minimum. Thus D is an integral PSD rank-one matrix of trace 54, expressible D=vv^T.

Let b_i count off-diagonal zeros in row i, the missing degree of the 27-link graph. Then D_ii=56−(A²)_ii=b_i=v_i², and Σ b_i=54. Some site j has b_j=0 because 54<57. For every i≠j, D_ij=0. Reducing modulo two, A²_ij sums 55−b_i nonzero ±1 terms (row j has all off-diagonal entries nonzero, and i,j excluded), and A_ij is ±1. The off-diagonal equation therefore forces b_i even.

All nonzero b_i share one squarefree part d: v_i²=b_i integers, and v_i v_k=D_ik integers imply b_i b_k is a square. Write v_i=√d ε_i u_i, u_i positive integer and ε_i∈{−1,1}. Then d divides 54. If d were odd, every u_i would be even since b_i is even, and Σ b_i would be divisible by four, impossible. The only squarefree even divisors of 54 are 2 and 6; in either case Σ u_i²=54/d is odd.

But D is a polynomial in A, so the one-dimensional image of D is A-invariant. In particular Av is a multiple of v. At the zero-missing-degree site j the jth coordinate gives
    0=(Av)_j=√d Σ_(i:b_i>0) A_ji ε_i u_i.
Each A_ji is ±1. Reduce the integer sum modulo two: Σ u_i is zero mod2, while Σ u_i²=54/d is odd, contradiction. Therefore 27 is impossible, proving ≥28.

The proof uses the exact algebraic chart, not a search or an assumption that the missing graph decomposes into triangles. It rules out attained minimal trace leakage in the two-half partition at the source's bound; it does not rule out 28 or larger leakage. Combined with [rank-eight difference rigidity](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf), it is a separate obstruction on a specified frame rather than a construction or a disproof of the underlying graph.
