# S474: exact harmonic residual Gram and collapsing normalized conditioning

Source [S51h](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) observed that projecting off one bad-TT direction does not reduce the dimension of three deletion lifts. The exact balanced-fiber family from [S473](https://github.com/eliottcassidy2000/each-problem/commit/fbdc7abdc022679e8df25cc86291ee9a0d550269) shows how independence can persist while conditioning degenerates.

Take mask41 with two good transitive fibers P,Q each size t, three remaining marks 1,2,4. Put N=2t+2 (card order). Let f be the critical cochain f(1,Q)=−1, f(Q,4)=1, f(2,4)=1 with antisymmetric edges. For each deleted bad mark v let h_v be its unnormalized harmonic representative, zero-extended: h_v(i,j)=f(i,j)−(d_i−d_j)/N where d_i=Σ_(k≠v) f(i,k). It is zero on edges touching v. Its squared norm gives the normalized mandatory coefficient (S473).

In order (1,2,4), set a=t/2, d=t²/(t+1), b=t²/N², c=t²(N+1)/N². Then the Gram matrix is exactly
 [a c b; c d c; b c a].
Indeed each dot product sees only edges on the common card. For pair (1,4) only P−Q contributes t²/N²; for pair (1,2) the P−Q, P−4, Q−4 blocks contribute (2t²+t²(t+1)+t³)/N²=t²(N+1)/N², and similarly pair (2,4). Diagonal entries follow S473. Direct projection on t=1,2,3,10 agrees.

The antisymmetric eigenvalue is a−b>0, and the symmetric 2×2 sector determinant is
 (a+b)d−2c²=t³(2t²+5t+4)/[8(t+1)^4]>0.
For the critical boundary u=∂124, ||u||²=3 and its dot products with the harmonic rows are (t/N,0,t/N). Project each harmonic orthogonally off u. The residual Gram becomes G−(t/N)²(1,0,1)^T(1,0,1)/3. Its antisymmetric eigenvalue stays a−b and symmetric determinant becomes
 t³(2t²+11t+12)/[24(t+1)^4]>0.
Thus the orthogonal residuals retain all three dimensions for arbitrary t. In particular projecting off a compulsory algebraic TT coefficient is NOT the same operation as orthogonal projection.

Normalize the original lifts individually to unit length. The off-diagonal extreme-extreme correlation is r=t/[2(t+1)^2]; both adjacent correlations are s with s²=t(2t+3)²/[8(t+1)^3]. The antisymmetric eigenvalue is 1−r. The symmetric determinant is 1+r−2s²=(2t²+5t+4)/[4(t+1)^3]∼1/(2t); its larger eigenvalue tends to 2. Hence the smallest normalized Gram eigenvalue is asymptotic to 1/(4t). The limiting rank is two, although every finite matrix has rank three. This gives a precise quantitative degeneration and explains why floating rank tests can mistakenly lose a hidden direction as the fiber grows.

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [oblique coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), [hidden cycle lift](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). This is the archived TT-only complex and a particular family; it does not establish a universal rank bound for GLMY deletion.
