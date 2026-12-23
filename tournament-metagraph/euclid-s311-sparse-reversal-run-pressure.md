# Opus S311: literal sparse reversed-arc run pressure and Gaussian limit

Archive pass 82 (record3793), [S311 transitive star](https://github.com/eliottcassidy2000/math/blob/729c2a8c96ba5f41c4373ef3dc72f35ec436ed15/agents/broadcast/MSG-2280-from-opus-2026-07-15-opus-2026-07-15-s311-the-tran.md). Credit classical single-reversal count and the later THM-4748 two-arc formulas. S311's all-n black self-line law is false and preceding S310 extension established factorial-ratio separation on both parities. Here we pursue the separate transitive-star numeration lens: the true Hamilton count of a sparse random reversed-arc board has an exact exponential run pressure, plus a sharp Gaussian fluctuation limit.

## 1. Deterministic all-r coverage product (distinct endpoints)

Start with a transitive order on n names, reverse r arcs y_i→x_i with x_i<y_i, all 2r endpoints distinct. Put C(v)=#{i:x_i<v<y_i} for every ordinary nonendpoint name v, and
  P=∏_(v ordinary) (1+C(v)).
Then
  P <= H <= e·r!·(r+1)^(2r) P.
More precisely the number of Hamilton paths using ALL r reversed arcs is exactly P times the number of orders i_1,...,i_r with x_(i_j)<y_(i_(j+1)) for every j<r. There is at least one such order, namely increasing upper endpoints y.

Proof. Split a Hamilton path into maximal increasing runs; its descents are precisely used reversed arcs. Fix their order. When all r are used, each y_i ends one run and x_i starts the next. Consecutive descents must have x_previous<y_next, and this is sufficient for the marked endpoints to sit legally in their runs (all endpoints distinct). For an ordinary name, the admissible run positions are those above the preceding lower endpoint and below the next upper endpoint (allow −∞ and +∞ at the ends). Since every run's lower endpoint is less than its upper endpoint, the excluded lower/upper conditions are disjoint; the count is r+1−#{starts after v}−#{ends before v}=1+C(v). These choices are independent. Sorting each run yields a path: all reversed arcs are used as descents, so their two endpoints lie in distinct runs and none can invalidate an increasing run. This proves the exact product. For a subset of j used arcs, all ordinary names have at most 1+C(v) admissible positions; the unused marked endpoints cost at most (r+1)^(2r). Ignore any invalid increasing adjacency for this upper bound. Sum the number of ordered subsets Σ_(j=0)^r r!/(r−j)!<=e r!. No assumption of minimum feedback-arc number or arbitrary endpoint sharing.

In particular
  log H = Σ_(ordinary v) log(1+C(v)) + O(r log(r+1))
uniformly over the entire distinct-endpoint shell. This makes the overlapping interval count, rather than the total covered span alone, the exact leading pressure.

## 2. Fixed-radius law and two-arc explicit limit

Sample r uniformly random distinct free reversed arcs (condition also on endpoints distinct). For fixed r, dividing log H by n converges in distribution to
  Z_r=∫_0^1 log(1+Σ_{i=1}^r 1[min(U_i,V_i)<x<max(U_i,V_i)]) dx,
where U_i,V_i independent uniform[0,1]. Couple via rounding; changes near the 2r endpoints cost O(r log(r+1)/n), negligible. The limit is a continuous *named chord* functional, not a uniform sample of distinct realized H.

At r=2, in base2, sort the four endpoints and let A,B,C be the three interior spacings. The matching on them is uniformly one of disjoint, crossing, nested. Thus log_2 H/n has mixture limit A+C with probability1/3, and A+C+ηB with probability2/3, η=log_2 3. In either case the five spacings have Dirichlet(1,1,1,1,1) law. The disjoint density is 12x(1−x)^2 on [0,1]. For overlap, (X,Y,Z)=(A+C,B,outer sum) is Dirichlet(2,1,2), density 24XZ on X+Y+Z=1; integrate X=t−ηY. Its density is
  12 t²(1−t)/η + 4(η−1)t³/η²    for 0<=t<=1,
  4(η−t)³/[η²(η−1)²]             for 1<=t<=η,
and zero elsewhere. Thus the mixture mean log_2 H/n is 2/5+2η/15. The 3 in the crossing formula of THM-4748 now has a literal continuum distribution meaning.

## 3. Growing sparse-radius Gaussian law

Let r=r_n→∞ with r=o(sqrt n). Draw r independent random chords, rounding to vertices and conditioning on distinct endpoints and nonconsecutive spans. Collision probability is O(r²/n), excluded adjacency probability O(r/n), so the conditioning changes asymptotic distribution by o(1). This is the uniform named sparse free-arc shell in the stated regime. Then in natural logs,

  sqrt r · [ (log H)/n − log r − (log 2−2) ]
     converges in law to Normal(0, π²/6−1).

Proof. For each x, C_r(x) has Bin(r,p(x)) law with p(x)=2x(1−x). The deterministic pressure bound and endpoint discretization give normalized error O(r log r/n), which after sqrt r scaling is o(1). Let I_i(x) be the continuous chord indicator. Linearizing the continuum integral gives
  ∫ log((1+C_r(x))/r) dx = ∫log p(x) dx
                 + (1/r) Σ_i Z_i + O_P(log r/r),
  Z_i=∫ (I_i(x)−p(x))/p(x) dx.
Here the remainder is controlled as follows. If rp>=1, on C>=rp/2 Taylor's derivative bound gives expected absolute remainder O(1/(rp)) including the added 1. On C<rp/2, a binomial lower-tail estimate times 1+log(rp) gives the same bound. When rp<1, the expected absolute linear term is <=2 and the log term is at most log(1/(rp))+rp in expectation. Integrating the first region yields O(log r/r), and the edge region O(1/r). Markov makes the remainder o_P(1/sqrt r). The elementary integral ∫log p=log2−2.

The Z_i are iid:
  Z_i = (1/2)|logit U_i − logit V_i| −1.
Its mean is zero by Fubini (the chord integral has mean1). Its variance is E[(logit U−logit V)^2]/4−1=π²/6−1: uniform logit variance π²/3 follows by integrating log² x and log x log(1−x). Apply the ordinary iid CLT. This gives the exact leading per-name rate and Gaussian scale for physically sparse perturbations, despite log count being far from an additive star proxy.

## Validation and historical connections

239 literal n<=8 distinct-endpoint configurations (up to r=floor(n/2)) checked by exhaustive Hamilton permutations; all-descent path count exactly matched P times legal arc orders, and full H satisfied lower bound. Upper proof covers every r distinct endpoints. Credit THM-250/S311 star, THM-4748's run derivation/two-arc formulas, THM-830 gap chart and S313's marked figurate run bank. Peer S20aq endpoint-star H mean / remote determinant is an independent uniform-random-neighborhood model; peer C3[TT_m³] run pressure uses a different dense block measure. Here an actual sparse perturbation's entropy and fluctuations come from interval overlaps. Neither distinct-H spectrum coverage, Chan–Pak, Collatz nor toothpick automaton universality is claimed.