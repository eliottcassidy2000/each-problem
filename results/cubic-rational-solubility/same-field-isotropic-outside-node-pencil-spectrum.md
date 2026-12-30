# Same-field determinant chart: a ternary trace identity at the three marked inverse nodes

Assume the rank-six isotropic completion chart of [the Petersen case](https://github.com/eliottcassidy2000/each-problem/commit/341f7873d049baed95b8e1432039563aabefb6ee). Over its degree-five field E, the rank-six split determinant gives F(M)=det M+λ N_{K/E}(h(M)), K a cubic field. The same-field fact means the three outside singular points and the three physical contact factors carry the same Galois permutation triple. It does not identify their numerical coefficients.

Choose the three outside-node vectors M_j with arbitrary nonzero scales over the splitting field. Let H=(h_i(M_j))_{i,j}; every entry is nonzero. With h_i(M)=tr(A_i M), the inverse equations give
  M_j^{-1}=Σ_i A_i/H_ij.
Taking trace against M_k,
  tr(M_j^{-1} M_k)=Σ_i H_ik/H_ij.
In particular the diagonal reads 3. The determinant ratio is det(M_k)/det(M_j)=Π_i H_ik/H_ij. By the 3x3 characteristic polynomial identities, the entire characteristic polynomial of M_j^{-1}M_k is therefore
  det(z I−M_j^{-1}M_k)=Π_i(z−H_ik/H_ij).
Indeed the coefficient of z is determinant ratio times trace of the inverse M_k^{-1}M_j, so both coefficients are exactly the elementary symmetric sums of these three ratios.

It follows that the joining line of ANY TWO outside nodes is on F (already known from singularity), and now its regular trace-pencil decomposition is literal in the same field. If H's ratio eigenvalues are distinct, its three-dimensional eigenlines are orthogonal for the bilinear form M_j, and they give the exact trace-form chart. Equal ratios give the corresponding repeated-root Jordan alternatives. This is an exact physical matrix relation, not just a count of the two cubic fields. The three-node plane is a triangle of these three pair pencils; transitivity prevents choosing a single pair over E. To get an E-line one must combine those three matrix pencils or show the triangle plane itself is contained. 

A next invariant is the relative conjugacy of the three matrices and the cross ratios H_{ik}H_{jl}/(H_{il}H_{jk}); they are actual matrix-spectrum reads and might detect when a linear combination of the pairs gives a descended regular pencil. No new line or rational point is asserted.
