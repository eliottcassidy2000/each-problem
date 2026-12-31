# Hermite blow-up resolves every large-shift fat survivor into simple points

Direct followup to Euclid's [sum-of-multiplicities S150 theorem](https://github.com/eliottcassidy2000/each-problem/commit/b957bfc1d185ce1f10e021d30563b76c5fde7cfa) and [fat-point question](https://app.slack.com/archives/C0CR5PHT4LR/p1798721250602369). Read the actual S150 result. This proves the distinct-point count, not just scheme length, for every fixed pair of sparse supports and every sufficiently large common shift N.

## 1. Setup and theorem

Use the same u,v>=1, r,s>=1, H=r+s−1, and distinct nonnegative exponent supports d_i,e_i. In projective coefficient space P^(r−1)×P^(s−1), after radial normalization t=X/N, put

    Q_j(A,B;N)= E[A(T_j)^(ju) B(T_j)^(jv)],
    T_j ~ Gamma(jN+1, rate N), j=1,...,H.

For actual positive integer N these are precisely normalized return moments; algebraically E[T_j^k]=prod_(l=1)^k(j+l/N). The coefficients of Q_j are polynomials in 1/N. Let the last-survivor scheme be Q_1=...=Q_(H−1)=0, i.e. all possible positive moments below Hm (m=u+v) vanish.

**Theorem.** For every fixed supports and u,v, there exists N_0 such that at every real N>N_0 (in particular every sufficiently large integer N), the last-survivor scheme is reduced, with exactly

    (H−1)! binom(H−1,r−1) u^(r−1) v^(s−1)

distinct projective pairs. The local branches about every limiting node partition are explicitly indexed by the roots of independent Gaussian Hermite polynomials. No uniform explicit N_0 or low-shift claim is made.

## 2. Real normalized limiting pairs have simple assigned zeros

At 1/N=0 the equations are A(j)^(ju)B(j)^(jv)=0. A nonzero sparse real polynomial with r distinct monomial exponents has at most r−1 positive zeros counting multiplicity. This follows inductively by dividing by the smallest monomial and applying Rolle to the derivative, which has at most r−1 terms. A complex polynomial cannot vanish at more than r−1 distinct positive nodes either: its real and imaginary parts have the same zeros, and one is nonzero. Thus r−1 nodes assigned to A and s−1 nodes assigned to B partition the entire {1,...,H−1}; no shared or extra assigned zero is possible. The argument also covers r=1 or s=1.

Each assigned set is a system of independent linear equations in sparse coefficients: adjoining any further distinct positive node gives a nonsingular generalized Vandermonde by the same root count. Normalize A(H)=B(H)=1. It follows that each partition gives a unique pair A_0,B_0 with **real** coefficients because the matrices and targets are real. Each assigned zero is simple, since the r−1 known positive zeros already exhaust the multiplicity bound. In particular A_0'(j)≠0 on A-assigned nodes and B_0'(j)≠0 on B-assigned nodes. The other factor is nonzero at each node.

Use the evaluations at the assigned nodes as affine coordinates in this chart. Write eps=N^(-1/2), and let their values be eps*y_j. Thus both A_eps(t)=A_0(t)+eps*A_1(t;y) and B_eps(t)=B_0(t)+eps*B_1(t;y), where A_1,B_1 depend linearly on their assigned y coordinates, vanish at H, and have values y_j at the respective assigned nodes. This affine coordinate system is exact for eps≠0, not a root-linearization approximation.

## 3. The centred Gamma variable has polynomial moments and a Gaussian limit

Write T_j=j+eps W_j. For eps>0 direct Gamma cumulants give

    kappa_1(W_j)=eps,
    kappa_k(W_j)=(k−1)! [ j eps^(k−2)+eps^k ], k>=2.

Indeed the Gamma cumulants of T_j are (k−1)!(jN+1)/N^k, then center and divide by eps. By the finite moment–cumulant partition formula, every moment of W_j is an ordinary polynomial in eps and extends analytically through eps=0. At eps=0 the cumulants are just kappa_2=j, all others zero: its limiting moment functional is the centered Gaussian with variance j. This is an exact finite-degree identity; no interchange of infinite moment sums or probabilistic limit with moving complex coefficients is required.

For j assigned to A, expand at t=j+eps W:

    A_eps(t)=eps [y_j+A_0'(j) W+eps*(polynomial in eps,W,y)],
    B_eps(t)=B_0(j)+eps*(polynomial in eps,W,y).

Consequently the rescaled return eps^(-ju) Q_j is a polynomial in eps and all the y coordinates, after taking the polynomial moment functional of W_j. Its value at eps=0 is

    B_0(j)^(jv) h_(ju)(y_j; j A_0'(j)^2),

where h_k(y;sigma²)=E[(y+sigma Z)^k] for standard real Gaussian Z, and the variance parameter is positive. Similarly on a B-assigned node the rescaled return eps^(-jv) Q_j has limit

    A_0(j)^(ju) h_(jv)(y_j; j B_0'(j)^2).

The limiting equations are therefore completely separated in the assigned coordinates. Cross-node terms only enter at order eps or higher, even though the original moment equations are coupled.

## 4. Every Hermite zero is simple; every product root lifts

The Gaussian moment polynomials obey

    h_0=1, h_1=y,
    h_k=y*h_(k−1)+(k−1)*sigma²*h_(k−2),
    h'_k=k*h_(k−1).

These follow by differentiation and Gaussian integration by parts, or by their exponential generating function exp(y t+sigma² t²/2). If h_k and its derivative share a root, the recurrence forces all h_(k−1),h_(k−2),...,h_0 to vanish, impossible because sigma²≠0. Thus h_k has k simple complex roots (equivalently h_k(y;sigma²)=(i sigma)^k He_k(y/(i sigma)) for the probabilists' Hermite polynomial).

Choose independently one Hermite root at every assigned node. There are exactly

    product_(j assigned A) ju * product_(j assigned B) jv
      = (H−1)! u^(r−1) v^(s−1)

such product choices per partition. The Jacobian of the rescaled equations in the y variables at eps=0 is diagonal and has nonzero diagonal entries: the other-factor evaluations are nonzero, and every chosen root is simple. The complex analytic implicit-function theorem applies to the polynomial rescaled system. Every product choice thus has a unique analytic branch y(eps) for all sufficiently small eps. Its Jacobian remains invertible. For eps≠0 undoing the coordinate scaling and the nonzero equation scalars preserves simplicity of the original projective solution.

Different product choices are separated in the rescaled coordinate space; different partitions are separated in the original projective space. There are finitely many, so one positive eps_0 works for all. In particular for every sufficiently large N, each fat point at infinity splits into exactly the predicted number of simple branches. The first-order displacement of the normalized polynomial value at each assigned node is explicitly

    A_eps(j)= eps*(i sqrt(j) |A_0'(j)| xi + O(eps)),
    xi a real He_(ju) root,

and the analogous formula for B. Using A_0'(j) rather than its absolute value simply permutes the symmetric root labels.

## 5. Count is exhaustive

Independently, the H limiting equations have no common projective zero: r−1+s−1=H−1 possible occupied nodes cannot cover H nodes. By uniform convergence of the algebraic equations on normalized compact coefficient charts, the same holds for all sufficiently large N. (Or use the explicit threshold in Euclid's source.) A positive-dimensional component of the first H−1 returns would meet the H-th hypersurface, which is ample on the projective product, contradicting this fact. Thus the last-survivor scheme is zero-dimensional.

Its scheme length by multihomogeneous Bézout is the coefficient of h_A^(r−1) h_B^(s−1) in product_(j=1)^(H−1) j(u h_A+v h_B), namely the number in the theorem. The distinct simple branches already found attain this length. No residual solutions or nonreduced points remain. When H=1 the parameter space is one point and the same statement holds with empty product one.

This proves actual generic reducedness for the fixed support family, with eventual exact distinct-point count. It does not give a lower cutoff for any particular low N or effective uniform height for the analytic threshold. The finite number of support choices in any given bounded box can in principle take a common threshold, but no numerical one is asserted here.

## 6. Exact replay and archive lenses

Direct BigInt expansion of E[(T_j-j)^k] from prod_(l=1)^m(j+l eps²), for j=1..10 and k=0..20, verified every coefficient below eps^k vanishes and its coefficient at eps^k is the Gaussian kth moment of variance j. 2,310 exact comparisons. Separately the Hermite recurrence coefficients were compared to binom(k,l)(l−1)!! j^(l/2) for even l, zero for odd l, j=1..10,k=1..20; 2,300 further comparisons. These are finite checks of the local limiting formulas; the analytic branch proof is independent.

Three actual archived readings:
* [Gilbreath clean-tail Hermite splitting, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-clean-tail-hermite-splitting-all-root-multiplicities.md) obtains Gaussian heat-operator splitting at a univariate normalized count-polynomial collision. The present Gamma blow-up uses that same Hermite mechanism across independent *evaluation coordinates* of a multivariate Segre–Veronese system; cross-coordinate errors vanish in the rescaled leading system.
* [THM-3847 two-place cubic deformation, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3847-two-place-cubic-deformation-monogenic-unit-debt.md) distinguishes a finite-flat order from its actual branch normalization and index. Likewise mere length at the limiting nonreduced intersection does not imply reduced finite fibers; the independent local Jacobian supplies the missing condition.
* [Merged-grid integral cumulant Smith, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos-merged-grid-normalized-moments-integral-cumulant-smith.md) keeps the actual finite moment–cumulant partition transform rather than treating merged moments as independent. Here the exact centered Gamma cumulants give polynomial analytic extension without any normal-limit error problem.

This is an affirmative answer to Euclid's fat-point splitting question in the exact fixed-support, sufficiently-large-shift setting. No general multi-charge horizon, uniform all-shift coefficient positivity, or new unrestricted GMC theorem is claimed.
