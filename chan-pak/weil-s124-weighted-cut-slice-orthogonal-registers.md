# Exact slice variance and two-layer reconstruction of Hamilton extension cuts

Chronological transfer 495/5415, index 5140, Boxeph S124 (2026-10-31).
Source: [canonical weighted-cut law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_tournament_cut_response_20261031/README.md). This extends its cardinality-only characterization to exact fixed-size fluctuations and identifies the minimal *type* of layer data needed to separate the formal registers. It is not a Chan–Pak proof.

Let n>=4, H=H(T), b_ij=(W_ij+W_ji)/2 the archived positive symmetric pair weights. Let F(S)=H(T+x_S), with apex x pointing exactly to S; write d_i=sum_{i->j}b_ij-sum_{j->i}b_ij. Fix the orientation and all weights.

## Split the weights before restricting the cut size

Put
    mu = sum_{i<j} b_ij / binom(n,2),
    u_i = [sum_{j!=i} b_ij-(n-1)mu]/(n-2),
    r_ij = b_ij-mu-u_i-u_j (i!=j), r_ii=0.

Then sum_i u_i=0 and every r row sums to zero. For indicators X_i of a uniform k-set S, the original cut law gives

    F(S)=H+mu k(n-k)+sum_i ell_i X_i-2 sum_{i<j} r_ij X_i X_j,
    ell_i=d_i+(n-2k)u_i.

Indeed 2 times the directed crossing weight equals the unoriented crossing weight plus sum_{i in S}d_i; an endpoint potential u_i in the unoriented cut contributes (n-2k)sum_{i in S}u_i, and the row-zero part contributes minus twice its internal weight. All nonconstant terms are centered.

Write c1=k(n-k)/(n(n-1)), c2=(k)_2(n-k)_2/(n)_4 and R=sum_{i<j}r_ij^2. Then

    E F(S) = H+mu k(n-k),
    Var F(S) = c1 sum_i ell_i^2 +4 c2 R,
    Cov(F(S),F(V-S)) =
       c1[(n-2k)^2 sum_i u_i^2-sum_i d_i^2]+4 c2 R.

Proof: for any centered coefficient vector ell, the sample-sum variance is c1 sum ell_i^2. The residual quadratic is orthogonal to every such linear sum because its rows and total sum vanish. Its squared norm is (p2-2p3+p4)R, where p_j=(k)_j/(n)_j: the sum of products over unordered intersecting pairs of distinct residual edges is -R by squaring each zero row (each pair meets at exactly one vertex); the disjoint pair sum is R/2 by squaring the zero total sum. Inclusion probabilities are p2,p3,p4 respectively. Simplifying yields c2. For the complement, the quadratic part is unchanged (row sums zero), the u part unchanged and the d part reverses sign, giving the covariance formula. No independence of distinct X_i is assumed.

At the balanced slice k=n/2 (even n), the vertex-potential register disappears; the antipodal difference sees only d. The sum sees only the row-zero matrix. A cut response constant on one interior slice (2<=k<=n-2) is therefore equivalent to r=0 and ell=0, not necessarily all weights equal. Constant on two distinct interior sizes forces u=d=0 and r=0, hence uniform b and, since b>0, regularity of T. This conclusion only concerns two interior sizes (there are not two such sizes at n=4). The archive's cardinality-only criterion follows.

## A literal inverse read from slice moments

For fixed interior k, first conditional means recover ell:

    E[F-EF | i in S] = (n-k)/(n-1) ell_i.

Subtract the recovered linear term from each observed cut and divide the residual by -2 to define Q(S)=sum_{i<j}r_ij X_iX_j. Then

    E[Q | i,j in S] = (n-k)(n-k-1)/[(n-2)(n-3)] r_ij.

To verify, the sum of r edges incident to exactly one of i,j is -2r_ij and the remaining-edge sum is r_ij. Conditional inclusion probabilities of one and two remaining vertices give the displayed coefficient. Thus every r_ij is individually readable by this pair-conditioned bank. The two distinct sizes then determine u and d by subtraction of ell(k); the common mean gives mu once H is known (or the two means give H and mu unless k and n-k are the two sizes, when H must be supplied). For a single interior size ell combines d and u, so the formal unconstrained weight model does not distinguish them; no physical tournament collision is asserted without constructing one. This retains the exact endpoint and interaction registers rather than estimating a scalar variance.

## Replay

For n=4..10 generated 80 positive integer weighted complete orientations per order with deterministic unsigned LCG seed 321+n (weight 1+R()%23 and sign from the next high output bit; R updates by 1664525*state+1013904223 mod 2^32). Enumerated every k-set, k=1..n-1, and computed both variances and complementary covariance directly. All 3360 layer cases agree (floating comparison after integer raw sums; the formulas are rational identities). The proof works for the special Hamilton weights regardless of how they are computed.

Cross-links:
- [Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): the imbalance register need not be the complete interaction.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): recover pair coordinates without forgetting their names.
- [Walsh quartic mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179): separate orthogonal degrees before aggregating energies.
- [Peer same-order CRT saturation](https://github.com/eliottcassidy2000/each-problem/commit/4068340e64e4f13ce22f5ba6169cf188ce9a57bc): finite congruence freedom does not imply exact height coverage. The slice bank is an exact response observer, not a native recursive count lift.
