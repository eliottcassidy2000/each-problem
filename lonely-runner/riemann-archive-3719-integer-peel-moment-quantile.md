# S287: sharp integer peeling and a histogram certificate beyond Cauchy–Schwarz

Archive 155/5047, index 3719, Klein S287 2026-07-13. [Source THM-731](https://github.com/eliottcassidy2000/math/blob/e9ca51ae9320a9ef01aae6c43f83dda7aff6065a/01-canon/theorems/THM-731-covering-middle-order-x-integral-autocorrelation-discrepancy.md). It gives a rigorous Cauchy–Schwarz bound from autocorrelation discrepancy, with four numerical examples. Here the folded count is integer-valued, so retaining that fact gives a strictly stronger, exact *optimal two-moment* bound. Retaining the complete count histogram gives a still stronger optimal quantile bound; no Fourier expansion or numerical tolerance needed.

## 1. Sharp conditional two-moment problem

For any measurable leave-one-out good set G and speed v>0 put
Y(x)=sum_{j=0}^{v-1} 1_G((x+j)/v).
Y lies in {0,...,v}. Let m=EY=v|G|, T=EY². Let E be the bad phase arc of mass p=1/7, so the actual remaining safe measure is L=(m−z)/v where z=integral_E Y. The source certificate follows because disc_v=Var(Y)/v² and z<=pm+sqrt(p(1-p)(T−m²)).

Define phi(t)=k²+(2k+1)(t−k) for k=floor(t), 0<=t<=v. This is the convex envelope of the squares on the integer lattice. For any conditional mean u, min E[Y² | mean u]=phi(u), attained by the two adjacent integers. Maximum is vu, attained by {0,v}. Thus for any proposed z in [max(0,m−(1−p)v),min(m,pv)], the necessary and sufficient condition for an abstract joint law of Y and a p-event with the prescribed two moments is
p phi(z/p)+(1−p)phi((m−z)/(1−p)) <= T <= vm.
Both conditional groups can attain their adjacent- or extreme-point distributions, and mixing the two joint laws fills every intermediate T. No assumption about continuous support is used.

Therefore the sharp universal lower bound on L from v,m,T alone is (m−z_max)/v, where z_max is the largest feasible z. One may restrict to z>=pm since the independent event is feasible. The left-hand function is convex and nondecreasing there, piecewise linear with breakpoints pj and m−(1−p)j. Sort these rational breakpoints; the maximum is the last feasible one or the exact linear interpolation to T on the next segment. This is a rational calculation, no square root. It dominates THM-731 because phi>=square.

For L>0 alone there is an especially simple criterion: if m>pv it is immediate; otherwise the integer observer certifies strictly positive L iff T<p phi(m/p). Compare the original threshold T<m²/p. The improvement is p frac(m/p)(1−frac(m/p)), and is sharp within this integer moment model. Nonpositive source certificates cannot be treated as actual covers.

## 2. Histogram observer

If h_j=Pr(Y=j) is known, but not the placement of the bad phase arc, the optimal worst-case bad mass over *all measurable events of measure p* is obtained by taking the p largest quantile of Y. Equivalently z_max=min_c [p c+E(Y−c)_+], minimizing over integer c=0,...,v. Proof: on any event 1_E Y<=1_E c+(Y−c)_+, and take all values above c and the necessary fraction of the level set Y=c. The circle with Lebesgue measure is nonatomic. This is the best possible histogram-only bound, not necessarily achievable by an actual length-p arc. It dominates the integer two-moment observer and is positive exactly when Pr(Y>0)>p. The latter is the geometric projection-support gate, not a signed covariance claim.

For disjoint intervals G with rational endpoints, the histogram can be computed directly by a finite sweep: each interval [a,b) contributes floor(v(b−a)) uniformly, and one residual interval starting at {va} of length {v(b−a)}. Sort their signed starts/ends on the unit circle. This is O(r log r) arithmetic for r intervals, including full wraps and simultaneous event ties. The leave-out interval set itself is obtained by a sweep of all rational band cuts (14j±1)/(14u), u!=v.

## 3. Exact physical controls

S287's four examples, best peel as in source:

| V | v | integer-moment certified L | histogram certified L |
|---|---:|---:|---:|
| [1..12]+182 |182|41009/1849848|4637/194040|
| [1..11]+13,84 |84|3869/840840|563/105105|
| [2..14] |14|3/49|3/49|
| {1,3..13,182} |182|5/196|5/196|

For first two, the histogram observer equals the exact remaining safe measure; the actual centered bad mask already takes a highest quantile. This is not a claim that this happens generally.

Dense census: every covering 13-subset of [1,16] (112 sets), **every** one of its 13 possible peels, 1,456 exact sweeps. Positivity counts: source CS 1,276; integer two-moment 1,301; full histogram 1,320. Thus 25 peels rescued by the integer refinement and 19 additional by the quantile. In 300 sampled DC sets in [1,120] forced to contain 13,14 and 800 sampled dense DC sets in [1,22], fastest peel certifies all three ways. This is a finite sample, not universal fastest-peel proof. All exact comparisons verify quantile >= integer bound and mean consistency.

A single concrete board shows both strict gains: V={1,2,3,4,5,6,8,9,10,11,12,13,14}.
- Peel v=4: Y has masses h0=268292/315315, h1=69791/630630, h2=1/26. The original CS lower bound is nonpositive, but sharp integer bound = histogram bound =989/630630>0.
- Peel v=5: h0=424381/504504, h1=62105/504504, h2=3/364, h3=9/1274, h4=1/49. Both two-moment observers give no positive result, but the quantile lower bound 8051/2522520>0.

Replay recipes: represent the original leave-out time circle by denominator D=lcm(14u) across other speeds. At x=0 the initial bad count is the number of those speeds; enter at (14j−1)D/(14u) and exit at (14j+1)D/(14u), both mod D. Integrate intervals with bad count0. For a good interval of integer endpoints a,b, divide v(b−a) by D to get uniform count and remainder; start residual at v a mod D; sweep residual endpoints (including initial wrap count). Use integer lengths/D for all histogram probabilities. Exhaust covering combinations of 13 among 1,...,16 by the exact divisor test. This specifies all finite checks. Numerically reported S287 examples are now rigorous certificates.

## Three archive lenses and peer

* [Named CRT interactions and clean-tail damping](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/probability/heraclitus_named_crt_interaction_ratios_and_common_tail_damping.md): the scalar count loses named bucket choices. Here the histogram loses phase location but still yields the sharp arbitrary-event guarantee.
* [One-fourteenth coverage tariff](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-named-02451-one-fourteenth-radius-tariff.md): bounded k8 radius/coverage trade has exact 1/14 difference; here 1/14 is the actual threshold determining the bad mass1/7. Separate proof objects.
* [Marked Gilbreath collar to weighted answer](https://github.com/eliottcassidy2000/translations/blob/main/heraclitus-gilbreath-marked-collar-weighted-interval-to-date-20261215.md): individual reply histograms distinguish dates even where scalar means fail. Here the load histogram distinguishes physical peels beyond two moments.
* Peer [weighted marked-port metrics](https://github.com/eliottcassidy2000/each-problem/commit/0d8269e573eb2707841184a652173d3b8b55863e) preserves relevant ports rather than the entire graph metric; we retain projected support and the count quantile rather than all phase labels. The two are mathematical analogies, not equivalences.

Status: sharp general integer two-moment and histogram lower bounds, exact finite physical certificates. Missing uniform geometric support or moment bound over every DC board remains open.
