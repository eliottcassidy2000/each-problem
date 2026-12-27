# The first multivariate return-Hessian jet sees the coordinate Lie bank

Let A be a tournament adjacency matrix, D=diag(x), and G=A(I−DA)^(−1). The [named return Hessian](https://github.com/eliottcassidy2000/each-problem/commit/42fd20592cb2e33a768c320ff79614ef65720ff0) of −log det(I−DA) has entries K_ij=G_ij G_ji for i≠j. The degree-zero jet is identically zero. But for distinct i,j,k its degree-one coefficient is exactly
`[x_k]K_ij=A_ij A_jk A_ki + A_ji A_ik A_kj = 1[{i,j,k} is cyclic].`
Just expand G=A+ADA+... to first degree. Thus the first multivariate jet is precisely the named unoriented directed-triangle register. This needs neither positive analytic arguments nor walks of length above three.

## Why it decides every coordinate bank for doubly regular tournaments

A nontrivial module M of size t would make the zero-sum subspace supported in M invariant under skew adjacency S: each exterior row is constant on M. For orthonormal vectors in this subspace, squared output norm is n by S²=J−nI. The sum n(t−1) is bounded above by the squared Frobenius norm t(t−1) of the t×t internal skew matrix. Hence no 1<t<n is possible, and a doubly regular tournament is indecomposable.

By [Boussaïri–Ille–Lopez–Thomassé's directed-triangle theorem](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), the named triangle register reconstructs such a board up to global converse. That changes S to −S but preserves every [coordinate bank rank](https://github.com/eliottcassidy2000/each-problem/commit/c9a93fe9f0c3a128d6bd0077b066da0d7d2f6070), as is immediate from the named cut matrix. Consequently the degree-one multivariate jet suffices to decide all coordinate-bank Lie closures in this class. Degree zero does not suffice: at order 27 the same board has both a working and failing 13-bank and its zeroth jet is zero.

Along the diagonal x_i=t, every A-resolvent lies in span(I,J,S) for a doubly regular board, so G_ij G_ji is the same off-diagonal scalar on every unordered pair, to all orders. In particular the degree-one coefficient collapses to the constant number of directed triangles through a pair, namely (n+1)/4. This distinguishes a full named multivariate jet from a scalar or uniform specialization; no optimal bound on a *subset* of the named coefficients is proved.
