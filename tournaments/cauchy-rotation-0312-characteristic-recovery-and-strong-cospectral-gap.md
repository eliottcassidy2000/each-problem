# S20: exact rank-one skew spectral recovery, and strong cospectral Hamilton gaps

Source [opus Mar6 S20](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3), walk_gf_symmetry.py. Its proposed eigenvalue shift of the skew spectrum is correct only under a regularity condition. We give the exact replacement, show why ordinary unmarked walk spectral data cannot recover Hamilton counts, and propagate a literal cospectral gap to strongly connected tournaments of EVERY order >=8. Transfer symmetry was settled by the actual squarefree path coefficients in [rotation299](https://github.com/eliottcassidy2000/each-problem/commit/82ed75cc784bb00f3dc6a60e1ce6b3f7bd81aeeb).

## Characteristic polynomial is a complete orthogonal invariant for the marked skew pair

For a real weighted c-tournament (A+A^t=c(J-I), c nonzero), write delta=c/2, A=S−delta I+delta J, S skew. Set
P(t)=det(tI−S), Q(t)=1^t adj(tI−S)1.
By rank-one determinant lemma (polynomial identity valid also at singular t),
F(t)=det((t−delta)I−A)=P(t)−delta Q(t).
P has parity n, Q parity n−1 by transpose and negation of adjugate, so recover them EXACTLY from the single characteristic polynomial:
P(t)=[F(t)+(-1)^n F(-t)]/2;
Q(t)=[(-1)^n F(-t)−F(t)]/(2 delta).
Hence the adjacency spectrum determines the skew spectrum and the scalar marked resolvent R(t)=Q(t)/P(t).

Over the reals, S admits orthogonal decomposition into kernel and frequency spaces with S²=−lambda²I (lambda>0), with orthogonal complex structure S/lambda on each. On each such space the marked resolvent contribution is
w_lambda t/(t²+lambda²), where w_lambda=||projection of 1||². Kernel contribution is w_0/t. All weights recover from R by unique partial fractions, and frequency multiplicities from P. Conversely these invariants determine the marked pair (S,1) up to orthogonal simultaneous equivalence: within each frequency use a unitary isometry intertwining the complex structures and taking the first projected vector to the second (same norms), within kernel use an orthogonal isometry. Therefore two real c-tournaments of the same c with identical characteristic polynomial are exactly orthogonally similar by a matrix fixing the all-ones vector. This is not generally permutation similarity.

The simple shift formula eigenvalues delta(n−1) and −delta+i lambda_j holds iff S1=0 (regular weighted row sums). Sufficiency is the invariant orthogonal splitting. Necessity for delta>0 follows because an eigenvector of A with real part delta(n−1) must lie in the line span(1): taking its Hermitian Rayleigh real part gives the maximum of delta(J-I). For delta<0 the analogous minimum works. Equivalently A normal iff [S,J]=0 iff S1=0. The rank-one shift CANNOT be treated as commuting in a generic tournament. All unmarked determinant ratios det(I+zA^t)/det(I−zA) and all marked scalar resolvents are nevertheless determined by F.

## Exact non-reconstruction at n6

Two n6 tournament boards (full unordered pair masks bit1 low→high)
T:21053 and U:21099
have the same adjacency characteristic polynomial
lambda^6−6lambda^3−7lambda²−6lambda−2,
but H(T)=29, H(U)=25. Explicit out-neighbor lists:
T [[1,3,4,5],[2],[0,3],[1,4],[1,2,5],[1,2,3]]
U [[1,2,4],[2,3],[3],[0,4],[1,2,5],[0,1,2,3]]
The entire two-variable block-convolution vectors a_s=sum_{|X|=s}H(X)H(V-X), computed by endpoint subset DP, are
T [29,54,51,52,51,54,29], U [25,54,51,44,51,54,25].
Thus B(T)=sum a_s=320, B(U)=304. The characteristic polynomial, skew spectrum, and named scalar resolvent all agree, while the Hamilton count and split-path register differ. A squarefree/multivariate record may retain more information; this counterexample specifically concerns the univariate walk determinant and all ordinary all-ones walk moments. It also gives an all-order cospectral gap n>=6 by transitive ordinal tails (though the latter are not strong).

## Strong propagation with exact exponential gap

For k>=1, replace T or U by an old block X, append singleton x and transitive k-site block Y, with macro orientations X→x→Y→X. The result is strong. Since the same orthogonal equivalence on old X fixes 1, extend it by identity on x and Y: every interblock all-ones rectangle is preserved. Thus the two enlarged adjacency matrices are orthogonally similar and cospectral, and all their ordinary marked scalar walk moments remain identical.

An actual Hamilton path visits Y in at most two runs, because only x can enter Y after leaving it. If all Y follows x, the old block splits arbitrarily before x and after Y, contributing B(X). If all Y precedes X then x is last, contributing H(X). Otherwise choose a nonempty proper subset of Y for its initial run (2^k−2 choices, each run has unique transitive order); follow by a NONEMPTY path in X, then x, remaining Y, and optional last X path. This contributes (2^k−2)(B(X)−H(X)). Conversely these are all possibilities because x has no outgoing arcs except into Y and no X vertex enters Y. Hence exactly
H_ext=(2^k−1)B+(3−2^k)H.
The cospectral Hamilton-count difference is
16(2^k−1)+4(3−2^k)=12*2^k−4>0.
This is a strong pair at every order n=7+k>=8. At first order8 the actual counts are349 and329; as k grows the difference is exponential. Therefore the univariate spectral/Cayley walk approach cannot by itself recover the OCF evaluation or Hamilton heights, even within strong tournaments and with the scalar all-ones walk record included.

Roots S20 rank-one walk GF, S299 squarefree Walsh coefficients, S303 split path hook, S304 spectral quotient. Peer [rooted return hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/39dcf912d614abd6aba286e7e8b55d9f1da497bf) similarly retains named components before aggregation; here B is precisely the lost split-path information. Neither general Chan–Pak nor any other unrestricted open problem is solved.

Independent endpoint-subset replay for k=1,2,3 gives pairs (349,329),(931,887),(2095,2003), differences20,44,92. Peer [S322 exact Verblunsky support and width coefficient](https://github.com/eliottcassidy2000/each-problem/commit/5d4587730b323d720bf3212162d1f6117ac97afe) also separates a spectral measure from the geometric sidecar: our unmarked path-split B is absent even from the entire recovered marked orthogonal orbit.
