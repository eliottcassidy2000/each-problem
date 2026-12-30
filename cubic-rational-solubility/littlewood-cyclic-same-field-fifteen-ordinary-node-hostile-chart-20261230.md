# A genuine 15-node rank-six same-cubic-field hostile chart for mixed-trace descent

This answers the more limited question of whether a rank-six determinant-minus-norm chart with the same cyclic cubic contact and outside-node field, all pair spectra, and twelve ordinary rank-one contacts forces its outside-node plane to lie in the cubic. The answer is no. This is NOT a counterexample to rational solubility or to the transitive fifteen-node branch: the outside triple is Galois invariant in this example.

Let K=Q(theta) with theta^3+theta^2-2theta-1=0. This polynomial is irreducible by the rational-root test and has discriminant 49, so K is cyclic cubic. Its nontrivial generator can be chosen sigma(theta)=theta^2-2, as direct substitution verifies. Put a_i=2+sigma^i(theta), indices modulo3. Their elementary symmetric coefficients are e1=5,e2=6,e3=1. All are real nonzero and distinct.

Use the six-coordinate symmetric-matrix space over Q. Set M_j=diag(a_(i-j)) and define the 3×3 evaluation array H_ij=1/a_(j-i). Let M denote the matrix with columns the diagonals of M_j, and set B=H M^-1 (invertible M: circulant determinant 5(25-18)=35). Let h_i(X)=tr(diag(B_i) X) with B_i the ith row of B. Then h_i(M_j)=H_ij. Under sigma, M_j goes to M_(j-1), h_i goes to h_(i+1) by this evaluation characterization. Consequently

    F(X)=det X - product_i h_i(X)

is a cubic over Q; the norm factor is irreducibly split over the same cyclic cubic K as the three outside matrices (the three h_i are independent since H invertible).

For every j,k,
tr(M_j^-1 M_k)=sum_i a_(i-k)/a_(i-j)=sum_i H_ik/H_ij,
by relabeling i. Hence M_j^-1=sum_i diag(B_i)/H_ij because both sides diagonal and their pairings against the basis M_k coincide. Also det(M_j)=1=product_i H_ij. These are exactly the gradient equations, so all three M_j are singular, with h_i nonzero. Their pairwise relative spectra agree with the named contact ratios. Directly, on the node plane,

    F(sum_j t_j M_j) = -91 t_0 t_1 t_2.

Indeed the determinant product and H product agree on every coordinate pair plane by the ratio identity. The coefficient of t0t1t2 is the difference of the two circulant permanents. A circulant triple with entries a_i has permanent sum a_i^3+3prod a_i=41. Its reciprocal-transpose counterpart has e1=6,e2=5,e3=1 and permanent132. The difference is -91. Thus the descended Q-plane is NOT contained in X: its restriction is a nonzero scalar times the cyclic field norm (no Q-point on that plane). This is a same-field hostile case even with exact inverse equations and simultaneous diagonal matrices, not just abstract pairwise spectra.

## Exactly fifteen ordinary singularities and smooth contacts

The needed nonvanishing certificates can be read modulo29. Map theta to3, then its cyclic conjugates are 7,18; a=(5,9,20). Direct 3×3 inversion gives

    B = [[27,7,2],[2,27,7],[7,2,27]] mod29.

For row pairs 01,02,12 their cross products are respectively (24,18,19),(11,10,5),(19,24,18), and pairing with the third row gives 21,8,21 mod29. Thus in characteristic zero every form matrix diag(B_i) is invertible, every pair of conics h_i(xx^T)=h_j(xx^T)=0 on the Veronese parameter plane has four distinct points with all squared coordinates nonzero, and the third h does not vanish there. These assertions follow directly by solving two independent linear equations in the three squared coordinates: the solution line has no zero coordinate and hence has four projective square-root choices over an algebraic closure. The conics are smooth and their intersections transverse (all coordinates nonzero, rows independent).

These twelve rank-one matrices are singular because determinant gradient vanishes there and two h factors vanish. They are ordinary: the determinant Hessian at rank one has rank3 on the transverse symmetric 2×2 block, radical the rank-one Veronese tangent (which includes the radial direction). The two vanishing h's have independent restrictions on that tangent modulo the radial direction, by the transverse conics. Their product times the nonzero third h gives rank2 on the tangent quotient. Choose a transverse three-dimensional complement lying in both hyperplane kernels, possible by tangent surjectivity; then the two Hessian summands are block diagonal, giving total rank5. The radial direction is the sole kernel.

The three outside nodes are also ordinary: on the diagonal subspace the displayed -91 t0t1t2 has rank2 Hessian at each coordinate point. On the three off-diagonal variables the determinant quadratic part is diagonal with nonzero coefficients -a_i (and the h_i only read diagonal coordinates), hence total Hessian rank5.

There are no additional singular points. If M has rank2, det=0 gives some h vanishing; with two vanishing the product gradient is zero, impossible since adj M has rank1, and with one vanishing gradient is a nonzero scalar times its invertible diagonal coefficient matrix, again impossible. If M is invertible at a singularity, all h nonzero and the inverse equation forces M^-1 diagonal, thus M diagonal. The diagonal cubic has just the three coordinate singularities already counted. If rank1, the product gradient can vanish only when two h's vanish, precisely the twelve found. Projective rank0 is excluded. Hence F has precisely fifteen ordinary nodes, with the twelve rank-one contacts and all three outside nodes as specified.

This is a genuine rank-six geometric chart with the exact same-field inverse and spectral identities. The Galois action is NOT transitive on the 15, so the actual global Singer/Petersen configurations may still impose decisive further constraints. It proves that same-field, ordinary-node configuration, simple diagonals and all marked pair spectra, even simultaneously, do not suffice by themselves to force the degree-five plane converter. It also does not say F has no Q-point elsewhere.

Peer [marked relative spectra](https://github.com/eliottcassidy2000/each-problem/commit/ec6b7d3c280c3d1b15dbc23e2291a7da064dd92a), [mixed trace gate](https://github.com/eliottcassidy2000/each-problem/commit/d4398426eb6e6f22173584458e6b83c4840a0342), [spectral plane residual conic](https://github.com/eliottcassidy2000/each-problem/commit/48c65433f386e1b9c66ed7a528c3542dd98d1eb4). The next target is an actual interaction across all five globally synchronized charts, rather than individual chart-local pair spectra.
