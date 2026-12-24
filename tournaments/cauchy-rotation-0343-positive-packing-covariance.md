# Rotation 343 — nonnegative cross-covariance of all positive odd-cycle packing statistics

Source: [Opus March 7 S35c4](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3). The archival elementary OCF proof was completed in that session, with multi-component contiguity flagged for audit. Rotation 342 supplied a direct arbitrary-fugacity block-permutation bijection. Here we exploit its stronger sign structure to obtain an exact all-type noise covariance theorem.

For any nonnegative weighting w of the length multiset of a disjoint odd-cycle collection, define X_w(T) as the sum of w over all such collections (including empty). This includes individual typed counts, arbitrary nonnegative linear combinations of them, and I_T(x) for x>=0. The Walsh coefficient at an edge set S vanishes unless S is a union of vertex-disjoint even paths. Proof: each contributing collection must cover all S-edges; a full odd-cycle component or a path of odd length has orientation-reversal cancellation, preserving the type weight. For a union of even paths every contributing orientation has the SAME reference sign epsilon_S. Thus for every w>=0,
X_w_hat[S]=epsilon_S A_w(S), A_w(S)>=0.
The connected paths are necessarily contiguous, since each internal path vertex already has its two required neighbors; disjoint components occupy disjoint intervals, so they cannot interfere. The analogous cycle-block contraction is equally bijective. This is not a global monotonicity claim in the individual tournament edge bits.

Let T,T' be coupled uniform tournaments where corresponding edge signs have correlation rho_e in [-1,1], independent across edges, and each marginal is uniform. Orthogonality on the coupled cubes gives
Cov(X_w(T),X_v(T')) = sum_(S nonempty) A_w(S) A_v(S) product_(e in S) rho_e.
Hence every two positive typed packing statistics have nonnegative covariance whenever every rho_e>=0, and also whenever all rho_e have one common nonpositive sign, since surviving degrees are even. In particular their covariance in the SAME uniform tournament is nonnegative, and for usual homogeneous noise rho it is a polynomial in rho² with nonnegative coefficients. It is nondecreasing in |rho|. This applies to every pair of individual odd-cycle lengths/pair packing types, not only to the total H count. For x,y>0 and n>=3, the degree-two path monomial has a positive triangle contribution in each I_T(x), I_T(y), so covariance is strictly positive for every nonzero homogeneous rho.

Important limitation: this does not prove full positive association for arbitrary increasing functions of packing statistics, because multiplying them can create new Fourier signs. The statement is for the specified nonnegative linear sums of typed collection counts. Arbitrary mixed-sign edge correlations also need not preserve covariance.

## Exact fugacity covariance by named component count
For I_T(x), use the prior EGF to set
A_x(n,k,r)=2^(r−n) r!s! [u^r v^s] e^((2−x)v) ((1+u+v)/(1−u−v))^(x/2), s=n−2k−r.
For k>=1 and 1<=r<=min(k,n−2k), the number of even-path forests of total 2k edges and r nontrivial components is
N(n,k,r)=binom(k−1,r−1) (n)_(2k+r)/(2^r r!).
Indeed order the r components, choose their positive half-length composition, injectively list their constituent vertices, then divide by independent path reversals and component permutations. Isolated vertices need not be ordered. Consequently
Cov(I_T(x),I_T'(y)) = sum_(k>=1,r>=1) N(n,k,r) A_x(n,k,r) A_y(n,k,r) rho^(2k)
for homogeneous noise. This gives a full positive kernel in x,y,rho without enumerating tournaments. At x=y=2 the archived Walsh energy is recovered. At x=0 one argument is constant, giving zero. The r factor is a genuine named-block count, not the spectator overcount recently corrected in the archive.

Retrieval: S35c arbitrary-fugacity closed form, S35 position characters, S33 shifted gamma positivity. Peer Fermat's full-cube forest count and Noether's return-arc endpoint structure show why merely preserving univariate totals loses physical constraints. This theorem retains every named Fourier direction where sign alignment is exact. No claim about prime adjacency, random temporal cellular automata, or Chan–Pak completeness.
