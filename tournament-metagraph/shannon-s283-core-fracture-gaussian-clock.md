# S283 transfer: Gaussian fluctuations of the core-fracture clock

**Proved** for sequences of bounded-core transitive blowups under the independent labelled arc-flip process. Source: [S283 separator heat law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md), which proved only the mean limit. We prove uniform-on-compact law of large numbers and finite-dimensional Gaussian fluctuations, with an explicit covariance kernel. No uniform-isomorphism-class law or Chan–Pak claim.

Let T_n start with bounded reduced core rank b_n<=B fixed. Its initially homogeneous pairs are precisely adjacent vertices along its maximal transitive chains, forming a disjoint path forest F_n with n-b_n edges. Write e_j for initial separator counts. Use the source's inherited bound e_1<=n+C_B and core identity b(T)=n-e_0(T). Let every arc have an independent rate-one Poisson flip clock. Rescale time t/n with t>=0, and write E_n(t)=e_0(T_n(t/n)).

## 1. Approximate the whole path by isolated original adjacent pairs

Define I_i(t)=1 if no arc incident to either endpoint of original homogeneous pair i has experienced ANY flip by physical time t/n, and J_n(t)=sum_(i in F_n) I_i(t). This is decreasing in t. It counts a simpler object in the same actual flip process, not an independent model.

For fixed T>0 we prove
    E sup_(0<=t<=T) |E_n(t)-J_n(t)| = O_{T,B}(1).
Every J-pair is homogeneous. A pair initially at separator d>=1 can ever become homogeneous before T/n only if for each of its d original unequal outside incidences at least one of the two associated arcs flips. These d disjoint arc pairs have independent clocks. Thus the probability is at most [1-exp(-2T/n)]^d. Summing e_1 O(1/n) plus at most binom(n,2) O(1/n^2) for d>=2 gives O(1) expected *distinct* new homogeneous pairs over the whole interval.

For an initially homogeneous pair to remain/become homogeneous at some time after it has ceased to count in J, either its shared internal arc flipped, or there is an exterior vertex at which both arcs flipped at least once, or one arc flipped at least twice. This is necessary because separator parity must return to zero after some nonzero flip activity. The first event has probability O(T/n), the others have total O(n(T/n)^2), by a union bound over exterior vertices. There are n-b_n such pairs. This proves the displayed bound, uniformly over time. In particular sup error divided by sqrt(n) tends to zero in probability. This reduction preserves the physical clock, not just the one-time parity marginals.

## 2. Mean, uniform LLN, and covariance kernel

The union of arcs incident to k specified vertices has size kn-k(k+1)/2. Hence
    E I_i(t)=exp[-(2n-3)t/n],
    E J_n(t)=n exp(-2t)+O_{T,B}(1).
For a fixed t, the variance calculation below is O(n); Chebyshev gives J_n(t)/n -> exp(-2t) in probability. Monotonicity of J_n(t) and uniform continuity of exp(-2t) extend this to a fixed finite mesh and then the entire compact interval in probability. By section1,
    sup_(0<=t<=T)|b(T_n(t/n))/n-(1-exp(-2t))| -> 0 in probability.
Thus fracture is typical in the full macroscopic window, not simply an expectation statement.

For s<=t classify ordered pairs i,j in F_n:
* i=j: both marks require no incident flips until t; limit covariance exp(-2t)-exp(-2(s+t)).
* distinct pairs sharing one endpoint: the three endpoints have horizons s,t,t. The incident arc total hazard differs from s+2t by O(1/n), so limit covariance exp(-s-2t)-exp(-2(s+t)).
* disjoint: union hazard is sum of the two marginal hazards MINUS the four shared cross-arc hazards s/n. Thus exact covariance is exp[-(2n-3)(s+t)/n]*(exp(4s/n)-1).

There are n+O_B(1) same-pair choices, 2n+O_B(1) ordered neighboring choices (path forest), and n^2+O_B(n) disjoint choices. Consequently
    lim Cov(J_n(s),J_n(t))/n = K(s,t)
with symmetric kernel
    K(s,t)=exp(-2 max(s,t))
           +2 exp(-min(s,t)-2 max(s,t))
           +(4 min(s,t)-3) exp(-2(s+t)).
In particular the variance coefficient at t is
    K(t,t)=e^(-2t)+2e^(-3t)+(4t-3)e^(-4t).
The small but positive cross-arc correction 4t e^(-4t) survives despite individual disjoint covariances of order 1/n. Treating distinct pairs as independent even when their endpoints are disjoint loses this term.

## 3. Joint Gaussian limit by the overlap-cluster cumulant argument

Fix r index/time marks (i_l,t_l) with all t_l in [0,T]; repeated indices allowed. Join indices whose original homogeneous pairs share a vertex. Suppose there are c overlap components. For any subset A of these r named marks, set the horizon h_v=max(t_l over marks l in A whose pair contains v), or zero. The probability all demanded no-flip events occur is
    exp[-(1/n) sum_(u<v) max(h_u,h_v)].
Across the c full overlap components, this moment factors into the individual component moments times
    exp[(1/n) sum_(components a<b) sum_(u in a,v in b) min(h_u,h_v)].
Vertex sets of different components are disjoint. Within-component factors are actual probabilities <=1, and each cross sum is bounded by 4 r^2 T.

We show the joint cumulant is O_{r,T}(n^{-(c-1)}). Introduce a separate formal parameter theta_ab replacing 1/n in each cross-component exponential. Use the usual joint cumulant polynomial in subset moments, keeping the within-component moments fixed at their actual n values. If a set of cross parameters is supported in a disconnected graph on the c components, then every moment factors across that split; the mixed joint cumulant is identically zero. One algebraic proof uses the coefficient of the product of r independent nilpotent label variables in the logarithm of the moment generating polynomial; a factorization makes the logarithm additive. Consequently every Taylor monomial of the cumulant whose support does not connect all c components vanishes. A connecting support needs at least c-1 edges, hence degree >=c-1. Uniform bounds on the remaining analytic Taylor series follow because r is fixed, the cumulant polynomial has finitely many terms, the within-component moments are bounded by1 and all exponential coefficients are bounded by 4r^2T. Evaluating at theta_ab=1/n proves the claimed bound, including c=1 where the cumulant is O(1).

For fixed r, the number of ordered r-tuples of forest edges having c overlap components is O_{r,B}(n^c): choose an anchor for each component and grow it within at most r consecutive forest edges, with finitely many choices for label placements/repeats. Thus summing the preceding joint-cumulant bound gives O(n) for every fixed order r, also when the time slots are different. For every fixed linear combination of centered J_n(t_i)/sqrt(n), cumulants of order r>=3 tend to zero, the first is zero and the second converges to the kernel quadratic form from section2. The moment-cumulant relations yield convergence of all moments to those of the centered Gaussian with this variance. The Gaussian is moment determinate (the zero-variance case follows directly from Chebyshev), so Cramér-Wold gives joint Gaussian convergence.

Finally transfer from J to E by the uniform probability error in section1. Since b=n-E and replacing E J by n exp(-2t) costs O(1), we obtain for any finite list of fixed nonnegative times
    ( [b(T_n(t_i/n))-n(1-exp(-2t_i))]/sqrt(n) )_i
         -> centered Gaussian vector with covariance K(t_i,t_j).
K(0,t)=0 and K(t,t)>0 for t>0, as follows by multiplying by exp(4t) and noting exp(2t)+2exp(t)+4t-3>0. This proves the fluctuation law and uniform LLN; it does not prove functional CLT tightness or variance convergence of actual rank (the approximation was in L1, enough for distribution transfer).

## 4. Exact finite controls

Construct the transitive founder and three-cycle transitive blowups on n=3,4,5,6 (three shores assigned by floor(3i/n)). Enumerate all parity-flip subsets, 67,728 boards total, with rational independent flip probability p=1/n; assign exact integer weight (n-1)^(binom(n,2)-r) for a subset of size r, denominator n^binom(n,2). Compute actual homogeneous pairs from their separator masks, and J from originally homogeneous pairs whose endpoints have no parity flips. For these one-time controls its expectation is m0*(1-p)^(2n-3), m0=number of initial homogeneous pairs. Its second moment is the mean plus twice the sum over unordered distinct original pairs with k distinct endpoints of (1-p)^(kn-k(k+1)/2). All eight exact weighted moment comparisons pass. The expected absolute difference between actual homogeneous count and the parity-isolation proxy on these small boards is at most 4/3. The controls confirm the local combinatorial classification and weights only; the Poisson-time Gaussian limit is proved by sections1-3. The parity-isolation proxy in the replay differs from the no-activity Poisson proxy only by the treatment of multiple flips, handled explicitly in section1.

## Three archive lenses

- [Quotient-cube topology](https://github.com/eliottcassidy2000/math/commit/93a71001e162c44732584fbee3a89fcc33f93994): the labelled cube differs from quotient topology; a distribution induced by its clocks is not uniform over isomorphism classes. The old finite clique computations are not used as theorem inputs.
- [Finite skeleton and density-floor separation](https://github.com/eliottcassidy2000/math/commit/58706532aef7c67ce0d15a032afa1bd5d6c47f8d): separate an exact finite graph grammar from the limiting numerical estimate. Here the named path forest gives the exact cumulant combinatorics, followed separately by the n-scale expansion.
- [Pigeonhole width and odd-prime clustering](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2146-from-opus-2026-07-12-opus-s245-combinatorial-searc.md): weak per-pair constraints do not decide joint clustering; retain the literal components before expansion.

Peer [shared-phase covariance and conditional shift law](https://github.com/eliottcassidy2000/each-problem/commit/beac3922578a736c617df8701ef76b9c7b063594) similarly distinguishes pairwise vanishing from true joint structure. Here even disjoint physical pairs share four arc clocks, changing the Gaussian variance. Next: prove functional tightness of this explicit Gaussian clock, or extend it to growing reduced-core size with a controlled initial separator profile. No conjecture about unrestricted Hamilton counts follows.
