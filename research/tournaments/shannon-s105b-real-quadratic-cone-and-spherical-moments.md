# S105b: the actual quadratic geometry of Hamilton Walsh level two

Actual archived 605-line script https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af calls the quadratic isotropic and compares the H distribution to a triangular density with relative variance 1/3. A symmetric triangular distribution on [0,2mu] actually has variance mu²/6, whereas uniform on that interval gives mu²/3. The numerical Phi_3 evaluations do not imply forbidden H. Here is the actual continuous quadratic, its spherical section law, and finite-cube moments, all orders.

Orient the m=binom(n,2) edges of K_n in a fixed reference order. Let B be the signed vertex-edge incidence matrix and x∈R^m. The mean-normalized degree-two Hamilton Walsh polynomial restricted to ±1^m is
 Q(x)=(2||x||²−||Bx||²)/(n(n−1))=x^T M x,
 M=(2I−B^T B)/(n(n−1)).
Indeed each adjacent arc pair contributes −2 times the incidence product divided by n(n−1), from the even two-edge path coefficient, and there are no diagonal terms. Bx is the actual signed score vector. At n=3,4 the whole normalized H equals 1+Q; at n>=5 higher even path modes contribute.

Since BB^T=nI−J, its cut space has dimension n−1 and cycle space dimension m−n+1. M eigenvalues are (2−n)/(n(n−1)) on cuts, 2/(n(n−1)) on cycles. The quadratic is indefinite for every n>=3, not isotropic. On the sphere ||x||²=m, its zero locus is the product
 S^(n−2)(sqrt(n−1)) × S^(m−n)(sqrt(m−n+1)),
in the orthogonal cut/cycle coordinates. In particular it is a Clifford-type product, not a solid cone volume; on the hypercube Q measures the cut energy alone.

## Exact spherical law
Uniform on that radius-sqrt(m) sphere, let U=||proj_cut x||²/m. By the normalized independent Gaussian construction, U~Beta((n−1)/2,(m−n+1)/2) and Q=1−nU/2. The relative quadratic variance is (n−2)/(m+2), rather than the actual tournament (n−2)/m. Thus the spherical replacement reduces variance by factor m/(m+2), not exactly the old numerical 1/3 at n=3,4. Its third central moment is 8m² tr(M³)/[(m+2)(m+4)] by the isotropic sixth-moment formula (or the Beta moments). This is an exact continuous counterpart with the same cut/cycle decomposition, not a claim that the discrete sample is uniformly spherical.

## Exact finite-cube third and fourth moments
Let c=1/[n(n−1)], D=2(n−2), T_l=tr M^l. Since M has zero diagonal and every row has D nonzero off-diagonal entries of magnitude c, independent Rademacher bits satisfy
 E Q=0, E Q²=2T_2=(n−2)/m,
 E Q³=8T_3=−8(n−2)(n−4)/[n²(n−1)²],
 E Q⁴=12 T_2²+48 T_4−32mD(3D−1)c⁴.
Reason: Q=2 sum_{i<j}M_ij x_i x_j. Three factors survive exactly on a triangle in the coordinate-interaction graph. Four factors survive if one edge repeats four times, two edges each repeat twice, or four distinct edges form a cycle. Write S=sum_{i<j}M_ij⁴, W=sum over unordered incident edge pairs M_ij² M_ik². Then tr M⁴=2S+4W+8 sum_{4-cycles}prod M. Expanding the fourth moment gives 12T_2²+48T_4−128S−192W. Substitute S=mDc⁴/2 and W=m binom(D,2)c⁴. Both traces are explicit from the above two eigenvalues.

Independent exact BigInt replay all 33,864 labeled boards n=3..6. Using numerator q=(2m−||Bx||²), fourth moments were checked by integer cross-products. Normalized expected numerator powers (first through fourth):
 n3: 0,12,48,336
 n4: 0,48,0,3072
 n5: 0,120,−480,30720
 n6: 0,240,−1920,153600.
At n3 the actual skew is positive, n4 zero, n>=5 the level-two skew is negative: an exact sign transition the cone analogy cannot see. Higher moments here concern Q, not all of H when higher modes exist. The full H asymptotic variance is credited to the prior all-degree result, not replaced by this geometry. No unrestricted Chan–Pak proof.
