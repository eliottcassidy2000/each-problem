# S266 continuation — unseparated electrical fiber series and a second register

2026-12-24. All-order exact identities for finite tournaments; no unrestricted Chan–Pak or Collatz result.

## Source and prior result

[Session266](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S266.md) and its [geometry proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md) establish additive resistance defect only for all-positive singleton gaps. [Question 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/OPEN_QUESTIONS.md) explicitly leaves adjacent cores open. The preceding [S265 continuation](https://github.com/eliottcassidy2000/each-problem/commit/3c87e626e3e28218f0941892c4abcbfe5f577996) supplies the exact rank-one energy transform needed here.

## Theorem 1: all gaps, not just positive gaps

For any tournament T on n sites, physically append an ordinary source s and ordinary sink t to form T^+. Let H=H(T)=H(T^+), W^+ be its Hamilton-path-use network. Define

    D(T) = n+1 - H R_{W^+}(s,t),
    Theta(T) = tau(W^+)/H^(n+1).

For component C of order m, h=H(C), p and q normalized start/end vectors, put

    K_C = L(W_C/h) + diag(p)-pp^T + diag(q)-qq^T,
    d_C = m-1 - (p-q)^T K_C^+ (p-q),
    theta_C = tau(K_C).

For singleton C, d_C=0 and theta_C=1. Then

    D(T) = sum_C d_C,       Theta(T) = product_C theta_C.

Proof: apply the S265 shear to the entire SCC chain including s,t. If T has k SCCs, the bracketed chain has k+1 connectors, each contributing exactly 1 to the normalized terminal resistance. The k internal dipoles contribute sum (p-q)^T K_C^+ (p-q); the two terminal singleton dipoles vanish. Since sum(m-1)=n-k, subtracting from n+1 gives the stated formula. Every component is now internal to the bracketed chain, including the original first and last. The tree cofactor factorization proves the second identity. This is valid even when all singleton gaps are zero and uses no series-articulation assumption. It recovers S266's d_C=delta(C) by taking a single core. Both registers are converse invariant (p,q swap and the sign of the dipole changes).

## Theorem 2: exact joint fiber compiler

Retain the finite strong-core catalog for fixed attained h>1. Use formal symbols [D,Theta] with product [D,Theta][D',Theta']=[D+D',Theta Theta']. For an ordered nontrivial SCC word w with r cores, total order s_w and product h, assign X_w=[sum d_C,product theta_C]. Then the ordinary multiplicity series is

    F_h(z) = sum_{w: product h} X_w z^{s_w}/(1-z)^{r+1}.

All weak gap compositions are physical, because 0 and positive singleton gaps both preserve X_w. The labeled-weight series replaces X_w by X_w/product|Aut(C)|, with n! conversion after extracting the order-n coefficient. The self-converse series retains the same formal symbol multiplication but uses reflected pairs with squared multiplicative marker and doubled additive marker; the central core has its ordinary marker, and the optional central singleton is neutral. Precisely, write F_h as the ordinary marked series, Qplus_d as the marked strong self-converse inventory (Qplus_1=1+z), and let psi([D,Theta])=[2D,Theta²]. The self-converse series is

    J_h(z) = sum_{x²|h} psi(F_x(z²)) Qplus_{h/x²}(z).

This follows by unique symmetric SCC center and reflection, with singleton gaps included in the first half. Divide A+J by 2 for the converse-merged series; the empty object is the standard formal unit only.

The triangular strong-inventory inversion in S266 also holds in this commutative marker ring with nonnegative rational defect and positive rational tree factor. Therefore observed growth at each h and n, refined by these two marks, uniquely recovers the joint strong-core inventory, even though the scalar histogram does not. This gives an exact finite distribution at every order without requiring a probability estimate for missing separators. It is not an algorithm to find unknown h.

## Theorem 3: resistance does not determine the tree mark

On vertices 0,...,4 with lexicographic pair bit 1 meaning a forward arc, use masks 40 and 76. Both are strong and both have H=15 and s=e=(3,3,3,3,3). Both have d=4. Their W upper triangular entries in lexicographic order are

    40: (4,4,4,12,8,8,4,8,4,4)
    76: (6,6,6,6,6,6,6,6,6,6).

These follow by enumerating all 5! permutations and retaining the directed paths. To independently verify the cofactors without enumerating trees: mask 40 has two groups {0,4}, {1,2,3}, of edge conductances in K_C equal respectively to 66/75,46/75 and 26/75 across groups. The nonzero eigenvalues are 14/5,38/15,38/15,26/15 by the two within-group contrasts and the group-constant contrast. For mask76 all weights are 12/25 and all four nonzero eigenvalues are 12/5. Dividing each eigenvalue product by 5 gives

    theta_40 = 525616/84375,
    theta_76 = 20736/3125.

Thus these are distinct isomorphism classes, despite identical H, order, d, and both named endpoint vectors. This also proves an infinite exact family: take any ordered word of r copies chosen from the two cores, with arbitrary singleton gaps at total order n>=5r. All have H=15^r and D=4r; precisely r+1 tree-factor values appear, theta_40^j theta_76^(r-j). The number of ordinary classes in this specified family at the jth value is binom(r,j) binom(n-4r,r). Distinct words and singleton gaps define distinct isomorphism classes by intrinsic ordered SCC decomposition. The r+1 values are distinct since theta_40/theta_76 is a positive rational unequal to one. This is not a claim that these exhaust the entire H=15^r fiber.

## Theorem 4: sharp uniform tree ceiling and a divisibility penalty

For order m>=2 let r=h mod m, 0<=r<m. Since p and q each sum to 1 and have coordinates integer multiples of 1/h, squared norm is at least 1/m+r(m-r)/(m h²): balancing integer coordinates minimizes the sum of squares. Also trace L(W/h)=2(m-1). Thus

    tr K <= 2m - 2/m - 2r(m-r)/(m h²).
    theta_C <= (1/m) [2(m+1)/m - 2r(m-r)/(m(m-1)h²)]^(m-1).

This is the arithmetic-geometric mean applied to the m−1 positive eigenvalues. For the unconditional ceiling (1/m)[2(m+1)/m]^(m-1), equality requires p=q=uniform and K a scalar multiple of I-J/m; equivalently W/h is the uniform complete graph with all edge weights 2/m. Conversely these conditions attain equality. The uniform example at mask76 attains it. Any arc-transitive tournament (vertex-transitive as well) has exactly those uniform data, as every arc is equivalent and the sum of undirected shadow weights is m−1. All even orders have r nonzero because h is odd (Rédei), so are strictly below the unconditional ceiling. This is a sharp ceiling where the stated equality structures exist, not a claim that the sharper residue-dependent bound is attained for every residue.

## Exact controls and other archived lenses

The two five-site witnesses were found by exact integer Bareiss cofactors and bordered determinants, traversing masks by lex order at n=3,4,5. 57 strong boards checked before the first collision; this is a witness search, not a full classification of five-site fibers. The explicit spectra supply a separate rational certificate.

* [S18x tower across domains](https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1) proposes comparison-based partition functions; here the precise two additive/multiplicative registers are derived, without adopting speculative cross-domain claims.
* [Lee–Yang / approximation sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43357-L43370) distinguishes approximation from exact information; the rational cofactor is exactly retained rather than estimated from resistance.
* [Interior augmentation cascade](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2002-from-mac-mini-2026-07-09-mac-mini-s65cont6-the-k11-hf.md) uses adding sites to preserve a monotonic guarantee; here adding singleton sites preserves both bracketed normalized registers exactly.
* [Peer's Euler-transformed cycle estimator](https://github.com/eliottcassidy2000/each-problem/commit/a93e43222ed1529bdfddc5bfe90e08c9b0c1acb6) retains simple-cycle data before averaging; here one exact scalar (resistance) also misses the second statistic even with labeled endpoints.

Next: the joint series retains only two scalars; whole terminal forest polynomials or spectra may separate additional equal-marker core words. No assertion that this pair is a complete invariant.
