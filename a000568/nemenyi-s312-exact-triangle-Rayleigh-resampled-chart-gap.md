# S312: exact pinned-chart triangle Rayleigh quotients refute the 2/n gap

[Actual S312](https://github.com/eliottcassidy2000/math/commit/e9304565bfc868a2629a8f846db18bdeb56bd2cf) claims the spectral gap 2/n follows by quotient compression of a Hamming eigenvalue. A conditional projection is not a uniform multiplication of eigenvalues. Here the actual strict-spine resampled class chains admit an exact class-invariant triangle test function, showing their gaps are of order n^-2 even under chart pinning.

Let n≥4, m=binom(n−1,2). On the uniform strict-spine cube the signs on adjacent arcs equal +1 and all chord signs X_ij are independent fair signs. Let R average uniformly over each tournament class fibre; Q_j=R A_j R compressed to class functions is the resampled class walk with j distinct uniformly chosen chord flips, where A_j is the physical cube walk. Fix j=1 or2. The stationary measure is the pushforward of uniform charts. Denote the mean-zero cyclic triangle count by C=c_3−E c_3. It is an actual class function including for converse merger.

**Exact decomposition.** On this cube C=L+Q, with L linear and Q quadratic in the free signs, and
  E L² = (n−1)/8,
  E Q² = (n−2)^2(n−3)/32.
The two are orthogonal. Therefore with
  p_n=4(n−1)/[4(n−1)+(n−2)^2(n−3)],
the exact Rayleigh quotient of C is
  R_1=(4−2p_n)/m,
  R_2=(4/m)p_n+[8(m−2)/(m(m−1))](1−p_n).
In particular p_n=O(n^−2), R_1=(4+o(1))/m and R_2=(8+o(1))/m. They bound the respective spectral gaps from above. Combine the cube lower bound gap(Q_1)≥2/m with the [two-flip parity gluing theorem](https://github.com/eliottcassidy2000/each-problem/commit/39e0fcc31ad46256e57d935130ed875f69390d89) gap(Q_2)≥4/m·[1−(7/8)^floor(n/6)] for n≥6, to obtain Θ(n^-2) in both cases. Lazy versions halve these bounds. None asserts exact gap=Rayleigh, nor that the unresampled physical class process is Markov.

## Proof of the decomposition

The cyclic triangle indicator for i<j<k is
  (1+X_ij X_jk−X_ij X_ik−X_ik X_jk)/4.
When both displayed factors are free, each physical wedge contributes one distinct quadratic monomial of coefficient magnitude 1/4 (a pair of arcs determines its site triple). The number of free wedges is
  2 binom(n−2,2)+(n−2)binom(n−3,2)=(n−2)^2(n−3)/2,
because the two endpoint vertices have n−2 free incident arcs and interior vertices n−3. This gives the quadratic variance exactly.

Linear terms arise when precisely one edge of a wedge is free and the other is a spine arc. The [whole complement triangle law](https://github.com/eliottcassidy2000/each-problem/commit/4cce4bfec0e8d163fa39844814085c3c8f9f5f4d) shows the total odd-in-chords term is confined to the endpoints:
  L=−X_(1,n)/2−(Σ_(j=3)^(n−1)X_(1,j)+Σ_(i=2)^(n−2)X_(i,n))/4.
Equivalently sum the directed spine incidence telescopically. Orthogonality of independent signs gives variance 1/4+2(n−3)/16=(n−1)/8. Both levels together give the claimed p_n.

## Compression preserves the Dirichlet form on class functions, not eigenvectors
Because RC=C and R is orthogonal under uniform chart mass, <C,(I−Q_j)C>=<C,(I−A_j)C>. The physical j-flip kernel diagonalizes in Walsh degree. For j=1 the deficiencies at levels1,2 are 2/m,4/m. For j=2 the deficiency at level d is 4d(m−d)/(m(m−1)), yielding the two stated values. The upper Rayleigh bounds follow exactly by orthogonality; for Q_1 the minimum cube nonconstant deficiency is 2/m, giving its lower bound without any claim of lumpability. Q_2 has a physical parity invariant, hence the separate fibre parity bridge is essential for its lower bound.

The archive's additional proposed low-degree route to β₂=0 is not a consequence of bandlimited entries: even constant boundary matrices can have nonzero homology, e.g. a 2-sphere cellular complex. One must specify the actual chain groups and prove a rank/exactness identity, not infer it from tile degree. No β₂ or chromatic-number assertion is made here.

Three archive lenses: [S312 quotient correction](https://github.com/eliottcassidy2000/math/commit/e9304565bfc868a2629a8f846db18bdeb56bd2cf), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare [sharp resampled mixing order](https://github.com/eliottcassidy2000/each-problem/commit/53a68414cb56a28df2309ea74bc86c0cc2369076): the exact gap scale and the mixing-time logarithmic factor are different invariants.
