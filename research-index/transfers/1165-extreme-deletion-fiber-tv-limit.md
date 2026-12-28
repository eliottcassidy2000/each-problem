# Archive pass 1165 — source/sink extreme deletion is an asymptotically biased fiber map

Source [Opus S171 March 22](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322effda46e439cf), index 901/raw 902. The code deletes any max-score and min-score vertex of a representative and records **all** resulting child classes. This is a correspondence, not a uniquely specified graph bundle map. We turn its marked choice into a probability kernel and prove its exact asymptotic bias. The result uses true degree extrema, not endpoints of a fixed Hamilton spine.

## Result

Start with a uniform labeled tournament on N=k+2 vertices. Select a max-score vertex x and a min-score vertex y uniformly from their respective arg sets (if every score ties, choose a uniform ordered distinct pair). Delete x,y and uniformly relabel the remaining k vertices. Denote the resulting law by P_k and uniform labeled k-board law by Q_k.

Then
```
lim TV(P_k,Q_k) = integral_0^∞ u exp(−u−1/u) du = 0.50751950913...
```

The same result holds after projecting to isomorphism classes with the *labeled mass* stationary measure; it is not a statement about uniform classes chosen with equal weights. The likelihood ratio has an exact limiting law:

 under Q_k: dP_k/dQ_k => E_1 E_2,
 
where E_1,E_2 are independent rate-one exponential variables. In particular deleting just two distinguished extrema is detectably nonuniform even as n→infinity. The joint maximum/minimum score statistics asymptotically capture this entire TV discrepancy. This refutes a natural uniform-fiber interpretation without denying the exact small-order overlapping correspondence.

## 1. Extreme binomial quantiles for a uniform tournament

For a child board T let R_i be scores, M_k=max R_i, m_k=min R_i, and B~Bin(k−1,1/2). Define

 U_k=k Pr(B>=M_k),   V_k=k Pr(B<=m_k).

Under Q_k, (U_k,V_k) converges jointly to independent rate-one exponentials.

Proof sketch with the lattice and dependencies kept explicit. For any fixed a>0 choose a threshold t_k with k Pr(B>=t_k)→a, and likewise a lower threshold l_k with k Pr(B<=l_k)→b. Such thresholds exist: the jump-to-tail ratio tends to zero at the relevant thresholds. Indeed these thresholds are within O(sqrt(k log k)) of the binomial mean by Hoeffding, and above the mean for the upper tail (below for lower). The ratio between consecutive binomial masses over the first floor(sqrt(k/log k)) terms in the tail is 1+O(sqrt(log k/k)); summing those terms gives Pr(B>=t)≥c sqrt(k/log k) Pr(B=t). Thus one lattice step changes the tail by relative O(sqrt(log k/k)). The same observation, comparing a binomial of dimension k−1 with one of dimension differing by a fixed number via coupling additional Bernoulli bits, shows bounded dimension/target shifts change this tail only by 1+o(1). All these estimates are uniform for scaled tail levels in a fixed compact subset of (0,∞).

Fix a constant number of distinctly named vertices, some required above t_k and some below l_k. Conditional on their internal tournament, each receives independent Bin(k−number of marks,1/2) external wins plus a bounded internal offset. Their joint tail probability is therefore (a/k)^r(b/k)^s(1+o(1)), uniformly over the finitely many internal choices. Mixed falling-factorial moments of the counts of above-threshold and below-threshold vertices tend to a^r b^s. They converge jointly to independent Poisson variables of means a,b (ordinary moment determinacy for the Poisson vector). Counts of ties at any selected threshold have expected size o(1), by the jump-to-tail estimate. In particular P(U_k>a,V_k>b)→e^(-a-b), proving the exponential pair law. The same argument can be used to show unique extrema with high probability by first taking a large fixed tail intensity and then controlling pairwise ties in that tail; we do not require uniqueness for the likelihood proof.

## 2. The physical selection probability determines the exact fiber density

For a fixed ordered pair of fresh labels x,y and a given child T, sample its 2k+1 missing parent arcs independently and uniformly. Let W be the conditional probability of choosing exactly (x,y) after those arcs are sampled, where W=0 unless x,y are legitimate extrema and W is the inverse number of allowed ordered pairs if they are. Exchangeability of the parent and the tie rule gives

 L_k(T)=dP_k/dQ_k(T)=(k+2)(k+1) E[W | T].

This identity includes the uniform relabeling after deletion: fixing the deleted ordered pair and using the remaining original order gives the same exchangeable child law. For each pair of fresh apex vertices the x and y scores against the old k vertices are independent Bin(k,1/2); their mutual arc adds complementary bits. The old scores in the enlarged tournament change by 0,1,or2. Let X and Y denote the enlarged x and y scores.

The event X>M_k+2, Y<m_k guarantees unique proper max/min and hence W=1. Conversely W>0 requires X>=M_k and Y<=m_k+2. Thus

 Pr(X>M_k+2, Y<m_k | T) <= E[W|T] <= Pr(X>=M_k,Y<=m_k+2 | T).

On any fixed compact range U_k,V_k in (0,∞), all these thresholds differ from the quantile definitions by bounded shifts. Condition on the fresh mutual arc to use independence, then apply the binomial tail ratio just established: both sides are (1+o(1)) (U_k/k)(V_k/k), uniformly on that range. Since U_k,V_k are jointly tight and bounded away from zero in probability (allow expanding and shrinking the compact range), the squeezed likelihood satisfies L_k−U_k V_k→0 in Q_k probability. The convergence in law follows.

## 3. Exact TV limit without an unproved uniform tail estimate

L_k is nonnegative with E_Q L_k=1 exactly. The limiting product E_1E_2 likewise has mean 1. Convergence in law plus this equality implies uniform integrability, e.g. apply it to bounded truncations min(L_k,R) and then let R→∞. Hence

 TV(P_k,Q_k) = (1/2)E_Q|L_k−1| -> E[(E_1E_2−1)_+].

Conditioning on E_1=u gives ∫_(1/u)^∞ (uv−1)e^-v dv=u exp(−1/u), so the integral in the theorem follows. It is numerically 0.5075195091317296. The bounded likelihood brackets show that the test depending only on U_k,V_k asymptotically attains this TV: for example choose the event U_k V_k>1, since the limiting product has no atom at one and the likelihood is uniformly integrable.

An elementary weaker consequence is a direct extreme-count witness: for the upper tail of intensity a, uniform child has probability e^-a of having no exceedances, whereas trimmed child has probability e^-a(1+a), since precisely one high extreme was deleted and remaining scores shifted by at most two. At a=1 this already gives TV≥1/e. The full two-extreme likelihood improves it to the exact integral.

## Finite checks and workflow implication

Enumerate all parent boards through N=6; fixed candidate deleted pair contributes weight 1/(#max·#min), or 1/[N(N−1)] if all scores tie. Group by the actual k-child word. The total mass equals 2^binom(N,2)/[N(N−1)], as exchangeability requires; the measured TV values are

[{"N":4,"k":2,"norm":5.333333333333332,"expected":5.333333333333333,"tv":1.1102230246251565e-16},{"N":5,"k":3,"norm":51.20000000000001,"expected":51.2,"tv":0.13281250000000003},{"N":6,"k":4,"norm":1092.266666666659,"expected":1092.2666666666667,"tv":0.21728515625000056}]

The limiting likelihood also gives an exact leading *typical* marked parent-fiber density relative to its mean, rather than assuming that every root-to-child correspondence has constant fiber size. No independence of all scores, no deterministic class-uniform branching ratio, and no claim about source/sink pin-grid endpoints was used.

Three fresh archive lenses: [adaptive vertex-selection residual codec](https://github.com/eliottcassidy2000/math/commit/e17015115da2f46a7d36c8619f92cfdd768b1d05) explicitly sees that an extreme-dependent choice changes the information budget; [dual-deletion codec](https://github.com/eliottcassidy2000/math/commit/369ef4a247d70c90a08a5bcf1fbaab73de9342c9) asks for correlations between the two removed contacts, whereas here the relevant distinction is selection of the child distribution itself; [balanced sign component likelihood](https://github.com/eliottcassidy2000/math/commit/8cfd70849221f4c6bcd191f6d4be752a6dd8ec78) counts actual conditional lifts rather than an unmarked scalar average. [Pass 1161's transitive-start likelihood cutoff](https://github.com/eliottcassidy2000/each-problem/commit/72095791fc7dcb1db71351aa17d27b4f9e6b9874) has an analogous sufficient scalar but Gaussian rather than product-exponential. The peers' [all-depth marked Hamilton-deck collisions](https://github.com/eliottcassidy2000/each-problem/commit/79155010aef61b880bafba93a09cdebcd21c2f1e) distinguish child identity from original order, unlike this purely probabilistic bias. Next: multi-extreme deletion or repeated max/min deletion, and whether its likelihood has a higher Gamma shape or exhibits genuine path dependence.
