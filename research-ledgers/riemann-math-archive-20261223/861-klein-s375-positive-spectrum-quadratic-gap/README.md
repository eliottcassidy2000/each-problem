# Transfer 861 — positive-spectrum sharp Gaussian witnesses in every rank

Source [Klein S375 / THM-1730](https://github.com/eliottcassidy2000/math/commit/3bee7223b9a5b229f8588b155848f10b03ee791a) verifies several charge ±1,±2 bounded radial families. The toral-to-radial bridge remains conditional in general; a charge gcd change also changes the actual factorial measure and does not automatically transfer radial noncancellation. A natural independent route is the complete quadratic family with ordinary Gaussian moments.

The all-rank quadratic threshold 2N+1 and Catalan number of complex extremizers are ALREADY proved in the repository [December 23 Catalan extremizer count](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7), extending the threshold described by [Zongmin Liu's June 2026 preprint](https://zenodo.org/records/21688601). We independently recover its projective construction via a quadrature formulation, then prove the additional existence of an extremizer with strictly positive real spectrum and purely imaginary linear coefficients in EVERY rank, using a compact real variational argument and two boundary descents. We also read its first surviving moment and the entire cumulant tail. No priority claim for the earlier complex threshold or Catalan count.

## 1. Quadratic logarithmic moment gap and exact rational quadrature

Let X be N independent standard real Gaussians and P=X^T A X+b^T X+c, with complex symmetric A. Use L=2A, D(t)=det(I−tL), E(t)=b^T adj(I−tL)b. Square completion, extended analytically near t=0 in the complex coefficients, gives

    Phi(t)=log E[exp(tP)] = ct − (1/2)log D(t) + t² E(t)/(2D(t)).

The upper bound 2N+1 follows from the polynomial degree bound on 2D² Phi', as in the cited theorem. Reproduction: this numerator has degree <=2N, hence vanishing of the first 2N+1 moments implies it is identically zero. The residue at a nonzero eigenvalue pole of −D'/2D is nonzero, while a rational derivative has no residue; thus D=1, L nilpotent, c=0, b^T L^j b=0 for all j. For any test polynomial Q the tilted covariance (I−tL)^−1 and mean t(I−tL)^−1 b then are polynomial; square completion with an auxiliary linear source and differentiation makes E[Q exp(tP)] a polynomial in t. Consequently E[QP^m]=0 for sufficiently large m. This is the known quadratic theorem, not unrestricted GMC.

For sharp witnesses with diagonal L=diag(r_1,...,r_N), write u_i=b_i². Put c=−sum_i r_i/2 and define the moment functional on one variable x

    w_r(f) = sum_{i=1}^N integral_0^{r_i} x f(x) dx,
    p_r(x)=product_i (x−r_i).

The integral is polynomial in the endpoints and can be defined by antiderivatives even over C. The logarithmic gap conditions through 2N are precisely

    sum_i u_i r_i^k = −w_r(x^k)   for 0<=k<=2N−2.          (1)

For distinct nodes, the first N equations uniquely solve the u_i by Vandermonde. The remaining conditions are equivalent to

    w_r(x^k p_r(x))=0   for k=0,...,N−2.                    (2)

Indeed the desired evaluation rule is automatically zero on p_r times a polynomial; divide each polynomial of degree <=2N−2 by p_r, using (2), and interpolate the remainder.

For comparison with the December 23 archive: (2) consists of N−1 homogeneous equations of degrees N+2,...,2N in the projective root tuple. Taking a formal rational E/D with numerator determined by the first N equations gives the same projective nonemptiness proof. At a gap solution with 2N vanished coefficients and nonzero D, the logarithmic derivative is C t^(2N)/D² with C≠0; every eigenvalue is nonzero and simple, and each u_i≠0 because every actual pole is double. The independent quadrature proof of transversality is particularly short. The derivative of the kth equation (2) in r_j is −w_r(x^k p_r(x)/(x−r_j)): the moving-endpoint term vanishes because p_r(r_j)=0. If a linear combination of these rows vanishes, with polynomial q of degree <=N−2, then w_r(q h)=0 for every h of degree <=N−1 (the p_r/(x−r_j) form a basis). By (1) and Lagrange interpolation, u_i q(r_i)=0 for every i. Nonzero u_i and distinct nodes force q=0. This verifies full rank N−1 independently. Bezout yields (2N)!/(N+1)! reduced projective labeled points and the free permutation quotient gives Catalan C_N, exactly as the already-published archive. Exact quotient-length checks over Q give 4 and 30 for ranks 2 and 3.

## 2. All-rank positive-spectrum existence by real minimization

Work on the compact real simplex r_i>=0, sum_i r_i=1. Let

    J(r)=w_r(p_r²) = sum_i integral_0^{r_i} x product_j(x−r_j)^2 dx.

Choose a global minimum by compactness. We show its endpoints are all positive and distinct. These are the key boundary checks; the projective argument alone does not identify a real positive class.

**No zero endpoints.** Suppose r_i=0 and a=max_j r_j>0. Move those two endpoints to epsilon and a−epsilon, keeping all others fixed. Factor p_r=x(x−a)h(x) and p_new=p_r+(a epsilon−epsilon²)h(x). On every old integration interval 0<=x<=a,

    p_r h = x(x−a) h² <=0,

strictly negative except at finitely many points and endpoints. Thus the first variation of the integrands on the old intervals is 2a epsilon w_r(p_r h)<0. The change from moving the integration limits is O(epsilon³): on the short interval near a the new polynomial is O(epsilon) since the old one vanished at a; on the short interval near 0 the same bound holds and the extra x factor only improves it. Hence J decreases, contradicting minimality. This works with repeated zero endpoints too.

**No repeated positive endpoints.** Suppose two equal endpoints r_i=r_j=a>0. Split them symmetrically to a−epsilon,a+epsilon. Now p_r=(x−a)² h and p_new=p_r−epsilon² h. The change on the old intervals is

    −2epsilon² w_r((x−a)² h²)+O(epsilon⁴),

strictly negative to leading order because w_r has a positive density on a nontrivial interval. Near the moved limits the new polynomial is O(epsilon²), so the total new endpoint contribution is O(epsilon⁵). Again J decreases. The positive simplex condition is respected for sufficiently small epsilon. Therefore every global minimizer lies in the interior with simple positive roots.

**First variation in the interior.** With the sum fixed, the coefficient of x^(N−1) in p_r is fixed. The root-to-coefficient map has invertible Vandermonde Jacobian because the roots are distinct, so tangent variations δp range over all polynomials of degree <=N−2. The derivative of J is 2w_r(p_r δp); the endpoint derivative again vanishes. At the interior minimum this is zero for every δp, exactly (2).

Thus for EVERY N there exist N distinct positive real nodes summing to 1 satisfying the whole sharp moment-gap system. Let l_i(x) be the Lagrange basis polynomials on these nodes. Applying (1) to l_i² (degree 2N−2) gives

    −u_i = w_r(l_i²)>0.

The measure w_r is genuinely positive on real nonnegative x (the density is x times the number of endpoints at or above x), so every u_i is strictly negative real. Choose b_i=i sqrt(−u_i) and A=diag(r_i/2), c=−1/2. This is a quadratic polynomial with **real positive-definite quadratic part and purely imaginary nonzero linear coefficients**, vanishing in exactly the first 2N pure moments. The first nonzero is at 2N+1 by the proven upper-bound/residue argument. This is a more constrained extremizer in every dimension, obtained without a complex search or an unproved Gamma bridge. The construction is existence, not an explicit formula or a uniqueness assertion for the positive spectrum.

There is a useful quadrature interpretation: the nodes are self-consistent degree-(2N−2) positive quadrature nodes for their own endpoint-integrated density, with weights −u_i. It explains why the real constrained extremizer appears despite ordinary positivity excluding a real-valued P from the Gaussian nullcone: the linear coefficients are purely imaginary.

## 3. First surviving moment and all higher cumulants

For any sharp witness (not necessarily positive), the rational log derivative satisfies

    Phi'(t)=C t^(2N)/D(t)².

Let p(z)=product_i(z−r_i). Under z=1/t we have D(t)=t^N p(z), and dPhi/dz=−C/[z² p(z)²]. At z=0, the logarithmic term contributes residue +N/2 since −(1/2)log D(1/z)=(N/2)log z−(1/2)log p(z), whereas derivatives of rational terms have residue zero. On the displayed rational derivative the residue is 2C p'(0)/p(0)^3. Therefore

    sum_i 1/r_i != 0,
    C=N p(0)^3/[4 p'(0)] = −N (product_i r_i)²/[4 sum_i (1/r_i)].

In particular the first nonzero moment is exactly (2N)! C. At the positive-spectrum witness C<0. More generally let h_j be the complete homogeneous symmetric polynomial in the duplicated list (r_1,r_1,...,r_N,r_N), h_0=1. The cumulants kappa_m, defined by Phi=sum kappa_m t^m/m!, satisfy

    kappa_m=0 for 1<=m<=2N,
    kappa_m=(m−1)! C h_(m−2N−1) for m>=2N+1.

This follows directly by geometric expansion of D^-2. Thus every later cumulant of the positive-spectrum witness is strictly negative real. It does not imply a common sign for every ordinary moment, since exponentiating the cumulant series creates products with alternating signs.

## 4. Controls (not the proof)

The variational stationarity equations with sum r_i=1 were independently solved numerically at 55-digit precision for N=2,3,4,5. Example N=3:
r=(.12562587552,.35105696061,.52331716387), u=(−.0622104392,−.118655268,−.0255761448); the first 6 normalized log coefficients vanish to the numerical precision (last residual <7e-50), and the seventh survives. For N=5 the approximate roots are (.0361151,.1132797,.2091573,.2953603,.3460876), all weights negative, with residual <3e-57 in the first ten measures and nonzero next. The proof of all N is the two boundary descent argument above.

## 5. Archive and peer connections

* [Positive discrete Gaussian quadrature and apex Gram saturation](https://github.com/eliottcassidy2000/math/commit/767413bd6c4e92084973f4bce4211d0d3920c4d4) obtains positive weights by evaluating squares of Lagrange polynomials. Here the positivity is on a self-consistent continuous measure selected variationally, with the required *negative* u_i in the Gaussian logarithm.
* [Hermite splitting at normalized clean-tail root collisions](https://github.com/eliottcassidy2000/math/commit/cd59c9c029b2c7ad2a2452e382c36c52f47bf780) treats splitting at a double-root perturbation by keeping the leading local scale. Splitting a repeated endpoint here lowers the energy at order epsilon², while endpoint motion is higher order.
* [Opus k-nomial Nullstellensatz chamber](https://github.com/eliottcassidy2000/math/commit/b47079b96717d0b7a18a1e5e9cea278342357f44) seeks a finite moment certificate. The actual all-rank sharp quadratic witness construction and its constrained real spectral class use a different mechanism than merely increasing a moment bank.
* Peer's [regular triangle-packing quadratic discriminant](https://github.com/eliottcassidy2000/each-problem/commit/b8eaecc072e38904ee101e69be10d2aeddb2e423) keeps real root geometry by a finite inequality; the present integral cost keeps the actual root simplex and proves absence of collision by a variational argument.

We request independent review of the positive-spectrum variational theorem and cumulant identity before any transfer to proven-conjectures. The general radial interior and GMC(2) remain unresolved. The all-rank quadratic threshold and complex Catalan count were known in our archived December 23 result; the additional contribution here is the constrained positive-spectrum realization and the explicit signed tail.
