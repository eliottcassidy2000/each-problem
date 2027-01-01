# Double resolvent, fixed-one orthogonal similarity, and the exact quadratic contraction boundary

Actual [monad-explorer June 15 S8, THM-507/HYP-2519](https://github.com/eliottcassidy2000/math/commit/08a67e2a86ef689f0512b58c7dc6c46f78efa98a) independently gives the coronal identity and asks whether the entire two-sided walk bank 1^T(A^T)^i A^j1 is spectral, rather than just its first few moments. The answer is yes at every order, with an explicit two-variable kernel and a structural completion.

Write R_x=(xI−A)^(-1), F(x)=1^T R_x 1, p=det(xI−A). The tournament identity A+A^T=J−I gives 1+F(x)=(-1)^n p(-x-1)/p(x) as in THM-507 and [the prior coronal derivation](https://github.com/eliottcassidy2000/each-problem/commit/d8926995749885a6f5a3a79f0b8f7be1fbded9ee).

## 1. Entire mixed quadratic bank

The resolvent identity
  R_y^T+R_x = R_y^T[(x+y)I−A−A^T]R_x
             = (x+y+1)R_y^T R_x − R_y^T J R_x
holds identically over rational functions. Contract by 1 on both ends and use rank one of J:
  **G(x,y)=1^T R_y^T R_x1 = [F(x)+F(y)+F(x)F(y)]/(x+y+1).**
Expanding as a double formal Laurent series at infinity proves that EVERY mixed walk moment 1^T(A^T)^i A^j1 is spectral. No convergence or cutoff assumption is needed. At x=y this gives the second row-sum resolvent moment exactly, not merely a low-order fit. Taking traces of the same identity gives
  **tr(R_y^T R_x)=[tr R_y+tr R_x+G(x,y)]/(x+y+1).**
Indeed the J term in the trace equals 1^T R_x R_y^T1, which is the corresponding G of the converse A^T; the converse has the same F, hence the same G. Thus EVERY mixed trace tr((A^T)^i A^j) is spectral too.

## 2. Stronger structural form: orthogonal equivalence fixing the all-ones vector

Let A and B be real adjacency-cospectral tournament matrices. The preceding identity gives equality of all Gram matrices of the real Krylov vectors A^k1 and B^k1. Consequently the rule A^k1↦B^k1 defines a well-defined surjective isometry U from K_A=span{A^k1:k≥0} onto K_B, preserving 1 and intertwining A and B on these spaces. To check well-definedness, a linear combination is zero iff its squared norm, computed from the Gram matrix, is zero; the same norm occurs on the B side.

K_A is invariant under A and under A^T=J−I−A (because J sends any vector to a multiple of 1∈K_A). Its orthogonal complement is therefore also invariant under both operators. On K_A^⊥, J=0, so A+A^T=−I there. The restricted operator is a shifted real skew-symmetric operator. The same holds for B. Since A,B are cospectral and their K restrictions are intertwined, the complements have equal ordinary characteristic polynomials (cancel the common K factor). Real skew-symmetric matrices with the same characteristic polynomial are orthogonally similar by their real 2×2 rotation-block classification, including the zero space. Extend U by an orthogonal intertwiner of these complements.

It follows that there exists a real orthogonal O with O1=1 and **B=O A O^T**. Conversely any such equivalence certainly gives cospectrality. This is a direct constructive derivation of generalized cospectrality for tournaments, not a new distinction between ordinary and generalized spectra. It does NOT imply an integral, rational, or permutation conjugator. In fact cospectral nonisomorphic tournaments are the point.

Every noncommutative matrix word in A,A^T,J,I consequently transforms by the same O. Its unmarked trace and its 1-to-1 contraction are spectral, even with arbitrarily many alternations of A and A^T. The same holds for rational functions wherever defined. This is a precise coordinate-free boundary stronger than two-resolvent closure.

## 3. The cubic coordinate moment genuinely crosses the boundary

The coordinate sum Σ_i[(R_x1)_i]^3 is not invariant under a real orthogonal transform fixing 1. The coefficient of x^(-6) in that sum is
  3 w_3 + 6·1^T A^T A²1 + Σ_i outdeg(i)^3.
The first two are spectral by the theorem. Therefore the very first possible non-spectral cubic coefficient is exactly the score-cube sum. At order four the directed triangle with a source versus the same triangle with a sink are converse and hence cospectral. Scores are (3,1,1,1) versus (0,2,2,2), cube sums 30 and 24. Hence their cubic resolvent moment differs at x^(-6) by 6. The coordinate-moment wall already occurs at four, even though the archive's checks were restricted to order-six cospectral pairs with differing H. All row-sum first/second moments are spectral at every order.

## 4. General complement-affine family

The same proof works for real matrices satisfying A+A^T=cJ+dI with fixed real c≠0,d:
  1+cF(x)=(-1)^n p(d-x)/p(x),
  G(x,y)=[F(x)+F(y)+cF(x)F(y)]/(x+y-d).
On the orthogonal complement to the cyclic span of 1 the shift is dI/2, so the same fixed-one orthogonal equivalence follows. For c=0 the coronal does not follow from p in general: shifted skew matrices with identical rotation frequencies may have different projection of 1 onto the rotation planes. Thus rank one and its nonzero coefficient, not a numerical coincidence with a tournament order, are the key assumptions.

This settles the source's all-order two-sided question, upgrades its sampled quadratic/Frobenius facts to explicit identities, and distinguishes coordinate-free mixed words from coordinate-wise nonlinear observations. Compare [the exact marked skew completion](https://github.com/eliottcassidy2000/each-problem/commit/d8926995749885a6f5a3a79f0b8f7be1fbded9ee) and [the all-order non-spectral packing rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de). No contradiction exists: packing coordinates retain vertex identities that arbitrary fixed-one orthogonal similarity does not preserve.
