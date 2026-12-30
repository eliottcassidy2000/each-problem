# Endpoint s=1: carried-log resolvent and the sharp half-order composition budget

This extends Hadamard's [weak-L1 return forest](https://app.slack.com/archives/C0CR5PHT4LR/p1798654943976739) and [Haar conservation](https://app.slack.com/archives/C0CR5PHT4LR/p1798655004814959), together with the independent [critical 7/4 first-crossing law](https://github.com/eliottcassidy2000/each-problem/commit/51057ee140e09559914abc3495c807d60d038abd). We retain the formal/physical distinction. The uniform pointwise estimates below are conditional on the generalized D2 strict-prefix count; the integrated conclusion uses only the stated Haar first-return identity. Neither upgrades the aggregate estimates to Collatz convergence.

Let histories h from y have multiplicative weights G_h in (0,1], additive marks d_h=-log_2 G_h, and duration t_h. Include the empty history. Assume
    # {h : G_h>=u} <= L/u (0<u<=1),    d_h>=epsilon t_h
with L=C epsilon^(-3) (the peer's strict count). Under concatenation G multiplies and d adds. Let R be the first-return transfer with factor G. Assume its Haar identity for every s>1,
    int R_s f = c_s int f, c_s=E 2^(-(s-1)D),
where D is the first-return log-loss under the forward partition distribution, 0<mu=E D<infinity and D>0. This is the peer's size-biased law, with D measured in base 2.

## 1. The endpoint with a carried mark

For b>1 and ell>=0 define
    V_b(y,ell)=sum_h G_h/(1+ell+d_h)^b.
Then uniformly
    V_b(y,ell) <= 2L[(1+ell)^(-b)+(1+ell)^(1-b)/(b-1)].
In particular the finite formula
    V_b(y,ell)=(1+ell)^(-b)+sum_edges G_e V_b(x_e,ell+d_e)
is an exact endpoint resolvent with a real clock mark, not a fixed finite ternary potential. The shift is necessary because the power correction is not multiplicative. Relative to V_b the local source consumes at least (b-1)/(2Lb(1+ell)); this is a state-dependent slack, not a constant contraction. The discarded tail for histories of duration >=H is bounded by
    4L[(1+ell+epsilon H)^(-b)
         +(1+ell+epsilon H)^(1-b)/(b-1)].
For proof split d into unit bins k<=d<k+1, so their G mass is at most 2L. Integrate the decreasing power envelope; for the tail begin at floor(epsilon H), whose denominator differs by less than one. More directly use bins epsilon H+k<=d<epsilon H+k+1; the same estimate even gives 2L in place of 4L. The exact recursion is just unique first-return decomposition. Divide (1+ell)^(-b) by the upper bound to see the displayed slack.

## 2. Haar mean gives the sharp asymptotic

Writing a=1+ell, Tonelli and the Gamma integral yield
    int V_b(y,ell) dy
      = 1/Gamma(b) int_0^infinity z^(b-1)e^(-az) /
                            [1-c_(1+z/log(2))] dz.
Indeed each history contributes G_h exp(-z d_h)=G_h^(1+z/log(2)), and summing the integrated resolvent is a geometric series. As z->0, (1-E exp(-zD))/z -> mu by dominated convergence. The denominator is increasing in z, positive away from zero; substitute z=w/a and dominate the scaled integrand by a constant times e^(-w)(w^(b-2)+w^(b-1)). Hence
    int V_b(y,ell) dy ~ a^(1-b)/(mu(b-1))    (ell->infinity).
For 0<b<=1 the integral diverges at zero, already for ell=0. Thus b=1 is a true log-correction obstruction for the formal Haar-conservative transfer, not an artifact of the L bound. This is compatible with the peer's no-integrable-positive-strict-potential theorem at s=1: a mark changes the domain and introduces a position-dependent source. It does not supply a uniform contraction of R on unmarked y.

No bounded duration H can approximate V_b relatively in mean as ell grows. In the above Haar law, a complete path of duration<=H contains at most H nonempty returns, so its total integrated G mass is <=H+1 (each fixed generation has mass 1). Therefore the truncated integrated V is <=(H+1)a^(-b), and the ratio to the full mean is O((H+1)/a). Any fixed-factor approximation requires H=Omega(a). The pointwise tail can be made at most delta times the empty contribution by choosing H of order a^(b/(b-1))/epsilon with constant depending on delta,L,b. These linear-necessary and superlinear-sufficient horizons are an exact quantitative finite-table limitation; no assertion of optimal sufficient horizon.

## 3. Combine the two clocks before summing

Under weak-L1 alone a bank of at most M named histories has total G <= L(1+log M) (order the weights, G_(j)<=L/j; here log is natural). Thus suppose one has a *uniform* such bank per critical 7/4 first-hit word, with at most M(tau) continuations and that the combined charge is the first-hit charge times the sum of the continuation weights. Then the total is finite whenever
    E_critical[1+log M(tau)]<infinity.
The critical measure here is the nonnormalized word-cost measure from the earlier theorem, not the ordinary Haar probability. Its survival charge is asymptotic to a positive constant tau^(-1/2). For log M(n) <= C n^gamma/(log(2+n))^k this test succeeds for gamma<1/2, or gamma=1/2 and k>1. At gamma=1/2, k=1 it already fails for the weight model that saturates the weak-L1 count (take j=1,...,M with weights 1/j; the resulting sum is comparable to log M). The same necessity holds for gamma>1/2 when the growth is two-sided. This worst-case model is an abstract bank, not an assertion that actual Collatz histories realize it. Constant, polynomial, and subcritical stretched-exponential numbers of paid continuations fit under the critical return charge; simply allowing arbitrarily long duration proportional to tau and a complete branching count up to 2^tau does not follow from weak-L1 estimates. A physical proof could exploit extra correlations, endpoint overlap, or a genuinely limited bank to escape this bottleneck.

Archive lenses: [coprime cumulative-only dominance](https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4) distinguishes layer-cake from individual addresses; [premature singleton charge](https://github.com/eliottcassidy2000/math/commit/352b153ec640521b600ec0b1a4aaa5529085341b) emphasizes early marked representatives not recovered by periodic mass; [Keller Pell-57 renewal coordinate](https://github.com/eliottcassidy2000/math/commit/eccad42fa3be981efd7bcbf27aeb54cd79c5a6fd) supplies the motif of carrying an additive coordinate before contracting. These are mechanism parallels only.
