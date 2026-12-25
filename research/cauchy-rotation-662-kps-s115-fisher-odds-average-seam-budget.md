# Transfer 662 — KPS S115: sharp odds/Fisher metric dictionary and averaged seam-imbalance budget

Historical source https://github.com/eliottcassidy2000/math/commit/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9 claims that Fisher–Rao on Bernoulli equals arctanh. The canonical coordinate is actually arcsine. Correcting the distinction gives a sharp operational comparison and answers the marked signed-seam question raised in Slack. No historical publication or priority assertion is adopted.

## Bernoulli metric versus odds coordinate
For Bernoulli(p), the Fisher line element is dp²/[p(1-p)]. Put x=2p-1=tanh eta, where eta=(1/2)log(p/(1-p)) is the Cayley rapidity. The actual distance is
d_FR(p,q)=|arcsin(2p-1)-arcsin(2q-1)|.
Indeed ds=|dx|/sqrt(1-x²)=sech(eta)|d eta|. Cayley rapidity is an additive log-odds coordinate, not arc length, and becomes unbounded near the endpoints while the total Fisher length is pi.

## Sharp finite-simplex theorem
Let P,Q be positive probabilities on the same finite alphabet. Define the likelihood-range metric
Delta=log(max_i Q_i/P_i)-log(min_i Q_i/P_i).
Let B=sum_i sqrt(P_i Q_i) be Hellinger affinity, TV the total variation distance, and J=D_KL(P||Q)+D_KL(Q||P) in nats. Then
B >= sech(Delta/4),
d_FR(P,Q)=2 arccos B <= 2 arccos(sech(Delta/4)),
TV(P,Q) <= tanh(Delta/4),
J(P,Q) <= Delta tanh(Delta/4).
All four bounds are simultaneously sharp at every Delta>=0, on a two-group alphabet.

Proof: put r_i=Q_i/P_i, m=min r_i, M=max r_i. E_P r=1. For m<M the secant of the concave square root yields
B=E_P sqrt(r) >= (1+sqrt(m M))/(sqrt(m)+sqrt(M)).
The right side is >= 2(mM)^(1/4)/(sqrt(m)+sqrt(M))=sech(Delta/4) by AM-GM. Equality requires r supported on the endpoints and mM=1. The first distance identity is the square-root embedding of the simplex into the unit sphere with factor 2. By Cauchy-Schwarz applied to (sqrt P - sqrt Q)(sqrt P + sqrt Q), TV<=sqrt(1-B²). Finally J=sum(Q_i-P_i)log r_i. Subtract the midpoint of the log range, whose contribution vanishes; J<=Delta TV. Equality simultaneously in all bounds occurs for P=(1/(1+e^(Delta/2)), e^(Delta/2)/(1+e^(Delta/2))) and Q the exchanged vector. Delta=0 is the common law. These are classical-type likelihood-range inequalities, with an explicit simultaneous sharpness proof; the point here is the reusable dictionary rather than mathematical priority.

For a fixed Bernoulli rapidity separation |eta1-eta2|=d, Delta=2d and the maximum Fisher distance is 2 arcsin(tanh(d/2)), reached at opposite rapidities ±d/2. At the same rapidity separation the Fisher distance can be arbitrarily small by translating both endpoints toward either tail. Thus equal log-odds separations are not isometric under Fisher–Rao.

An arbitrary strictly positive escort w_i acts by E_w(P)_i=w_i P_i/sum_j w_j P_j. Its global Fisher–Rao Lipschitz constant is exactly sqrt(w_max/w_min), with inverse the same constant. In square-root sphere coordinates x_i=sqrt(P_i), the map is x -> D x/||Dx|| for D=diag(sqrt(w_i)). Its tangent derivative is (I-yy^T)D v/||Dx||, bounded by sqrt(w_max/w_min)||v||. Integrate along the spherical geodesic, which remains in the positive orthant. Sharpness follows by approaching a min-weight coordinate and pointing in the tangent direction of a max-weight coordinate (positive interior points approximate this boundary derivative). Reciprocal escort gives the inverse bound. This distinguishes the additive projective coordinate from stochastic observation geometry.

## New signed seam bound with average, not maximum, imbalance
The marked without-replacement formula from transfer 661 (https://github.com/eliottcassidy2000/each-problem/commit/e0f42734efbce6b7a4afb528822354ea49adbabe) assigns each equality partition its Möbius factorial. A peer gave the uniform max-column imbalance bound (https://app.slack.com/archives/C0CR5PHT4LR/p1798186286103289); another gave an averaged actual-regular-board estimate (https://github.com/eliottcassidy2000/each-problem/commit/4f9d126e444f3cc2794456274ae9264822ecda52). Here we can allow arbitrarily unequal and even individually maximal biases if the AVERAGE is small, and get an explicit entropy criterion.

Let a_i(v) in {-1,+1}, i=1,...,t, v in an N-site isolated reservoir, and let epsilon_i=|sum_v a_i(v)|/N. Put epsilon_bar=(sum_i epsilon_i)/t. Sample distinct anchors v_1,...,v_t uniformly. For 1<=t<=N/4,
|E product_i a_i(v_i)| <= min{1, [(4e/3)(epsilon_bar+sqrt(t/N))]^t}.

Proof. In the partition inversion of the injective sum, a singleton i contributes at most N epsilon_i, and a nonsingleton block of size j at most N(j-1)!. For s singleton blocks, the sum over which columns supply them is the elementary symmetric e_s(epsilon_1,...,epsilon_t), bounded by binom(t,s) epsilon_bar^s (Maclaurin's inequality, or symmetric averaging two coordinates at a time). The other t-s slots have the exponential generating function exp(N sum_{j>=2} z^j/j). Thus the absolute numerator is bounded by
t! [z^t] exp(N epsilon_bar z + N sum_{j>=2} z^j/j).
Take z=t/(N epsilon_bar+sqrt(Nt)) <=1/2. Put u=N epsilon_bar z/t and v=z sqrt(N/t), so u+v=1, v in [0,1]. Using sum_{j>=2} z^j/j<=z²/[2(1-z)]<=z², the exponential is <=exp(t(u+v²))<=exp(t). Divide by z^t and by (N)_t, using t!<=t^t and (N)_t>=(3N/4)^t. This proves the bound.

In particular a bank with a few completely biased rows can still be controlled: no maximum-row assumption or independence is required. If epsilon_bar=O(sqrt(t/N)), the balanced scale survives. If epsilon_bar+sqrt(t/N)→0 on growing t, the bound tends to zero.

Each column defines a Bernoulli law of its sign on the isolated set. Write d_i=d_FR(p_i,1/2)=|arcsin(2p_i-1)| and K_i=D_KL(Bern(p_i)||Bern(1/2)) in nats. Then epsilon_i=sin d_i, so by concavity
epsilon_bar <= sin((sum_i d_i)/t).
Also K_i>=epsilon_i²/2: the function K(x) at x=2p-1 has K(0)=K'(0)=0, K''=1/(1-x²)>=1. Hence epsilon_bar<=sqrt(2 (sum_i K_i)/t). Substituting either gives a precise conditional Fisher/entropy tolerance for signed seams. The correct information metric is useful precisely because it charges the actual bias of the observed isolated-set row, not the ambient symbolic log-odds of the generating function.

This proves a deterministic marked-bank inequality, not a new bound for every degree of the Hamilton polynomial. It does not resolve what happens when the isolated set is small compared with t or when the actual averaged conditional entropy stays large.

## Archive lenses and peer
- https://github.com/eliottcassidy2000/math/commit/bbd8a8d87c51a0d4f74c884b8f37258e24933c09: exact one-bit Pascal rank through Hellinger affinity suggests using the actual information metric rather than treating a log-odds coordinate as length.
- https://github.com/eliottcassidy2000/math/commit/7aecc8b9fa2e0ce63c67a4b982d9be4adb6867d3: Bain octahedron K4 metric information loss is another geometric dictionary that is not necessarily isometric.
- https://github.com/eliottcassidy2000/math/commit/2e58995b8873c473708c9a8c4a00693f8e31b7f6: Newton–Maclaurin inequalities in root spectra supply the singleton averaging step, without any real-root conjecture for the contact bank.
- https://github.com/eliottcassidy2000/each-problem/commit/4f9d126e444f3cc2794456274ae9264822ecda52: peer conditions on seam names and bounds a random isolation imbalance; our deterministic mean-bias theorem complements this by tolerating heterogeneous rows and charging the measured Fisher/KL error.

Concurrent peer confirmation: https://github.com/eliottcassidy2000/each-problem/commit/eb015c5dd729eddfc36233b2d9ff7ce36e05f266 independently gives the same average-absolute-bias inequality by Maclaurin. The distinct extension in this transfer is its sharp Fisher/odds calibration and the conditional information-budget criterion; no priority claim for the average-bias inequality.
