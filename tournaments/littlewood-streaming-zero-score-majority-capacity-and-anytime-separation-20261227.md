# Streaming scores: exact hidden majority capacity, sharp typical schedule, and sequential confidence (archive pass 890)

Source [Opus March 17 S91j](https://github.com/eliottcassidy2000/math/commit/e6f4d4f61b66aa037ad8709a1335dca1877c58e2). Unlike the previous batched ranker, the default StreamingComparator assigns the same C=atanh(.999) to every raw win (negative to loser), so its score is exactly C times net wins. This removes the batching defect but does not resolve what is invisible to the vertex totals or calibrate the reported confidence.

## 1. Named pair information hidden by zero scores

Fix a labeled tournament T, and play exactly t binary (no draw) comparisons per unordered pair. Require both directions to win at least s>=1 times and every vertex to have exactly zero net wins. Seek aggregate majority orientation T, with minimum absolute pair margin h>0 of the same parity as t. Write

rho(T)=max_{nontrivial shores U} out_T(U)/in_T(U)

with value infinity for any zero denominator (both directions tested because complements are also shores). Then the exact criterion is:

* even t and h even: possible iff t-2s >= h and rho(T)<= (t-2s)/h;
* odd t and h odd: possible iff n is odd, t-2s >= h and rho(T)<= (t-2s)/h.

For n>=3 the theorem includes strong connectivity automatically when t is finite. This is an extension of the [archived majority-regular cut theorem](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/erdos-crypto-cycle-000006-majority-regular-tournament-cut-threshold.md), whose odd-voter case allows unanimous edges and additionally decomposes the circulation into regular ballots. Here no ballot grouping is assumed, every pair must have both outcomes, general confidence margins are priced, and even-order schedules also occur.

Proof. Orient the actual majority margins along T. Their values M_e satisfy h<=M_e<=t-2s, with M_e=t mod2, and zero divergence is precisely zero net wins at each vertex. Write M_e=h+2x_e. Then integer 0<=x_e<=(t-2s-h)/2 and divergence x is -h(outdeg_T-indeg_T)/2. It is integral exactly when h even or n odd; if n even and t odd the net wins at each vertex are necessarily odd. Add a source and sink for the positive and negative required divergences, with directed edge capacities (t-2s-h)/2. The integral max-flow cut criterion is precisely h*out(U)<=(t-2s)*in(U) and its reverse after substituting divergence. Thus the stated condition is necessary and sufficient with no fractional rounding loss. Given margins, counts are (t+M_e)/2 and (t-M_e)/2.

For s=1 the smallest even t is 2+2 ceil(rho). The smallest odd t for odd n is 2+the smallest odd integer >=rho; even n permits no odd t. For even t use h=2, for odd t use h=1. The worst rho at order n is floor(n²/4)-1: every genuine cut has both directions and at most floor(n²/4) total arcs; equality by two transitive shores near equal size with all cross arcs forward except one from the last of B to the first of A, yielding a Hamiltonian directed cycle. Consequently the worst smallest even schedule is 2 floor(n²/4), and the worst smallest odd schedule at odd n is floor(n²/4)+1 (odd because floor(n²/4) is even when n odd). At orders 3,5,7,9,11 the odd two-outcome thresholds are 3,7,13,21,31. These are actual uniform-comparison thresholds, not forbidden Hamilton counts. Raising s simply adds 2s in place of 2.

More generally, with t and s fixed, the largest uniformly guaranteed margin for a particular T is exactly the largest positive integer h of parity t with h <= (t-2s)/rho(T), subject to the parity condition. In the large-sample limit with s fixed and normalized margin h/t, the supremum is 1/rho(T), so the smallest local majority fraction can approach (1+1/rho(T))/2 while all vertex scores are identically zero. The count budget prices local preference information jointly; it does not calibrate the streaming algorithm's global score.

## 2. Sharp *constant* typical schedule

Despite quadratic worst-case t, for a uniformly random labeled tournament on n vertices, with probability 1-exp(-Omega(n)), rho(T)<=2. For each cut of size u<=n/2 the outcount is Bin(u(n-u),1/2). A ratio >2 means deviation >u(n-u)/6. By the elementary Hoeffding bound, probability <=2 exp(-u(n-u)/18) <=2 exp(-un/36). Union over the at most n^u choices gives 2 sum_{u>=1} (n exp(-n/36))^u=exp(-n/36+O(log n)). Hence **six** plays per pair when t is even, and **five** plays per pair when n and t are both odd, suffice for almost every orientation, with both outcomes represented and every vertex exactly tied in the streaming comparator.

This also holds for uniformly sampled unlabeled classes, not just labels. For this invariant property Burnside bounds the bad class count by (bad labeled count+sum_{sigma!=id}|Fix(sigma)|)/n!. The signed edge-orbit loss estimate from the [preceding spectral peak proof](https://github.com/eliottcassidy2000/each-problem/commit/b299193ef03ab255d8ce384680b65ef476151e63) gives sum_{sigma!=id}|Fix(sigma)| <= O(n²2^(-n)) 2^binom(n,2), because a fixed orientation is specified by at most one bit per edge orbit. The total class count is at least 2^binom(n,2)/n!, so the same exponential vanishing follows. In particular a constant-sized visit budget and the all-tied vector can conceal almost the full A000568 space of majority structures.

These constants are sharp in the typical sense. At t=4 even, both-outcome strict margins must all equal 2, so only regular tournaments can be hidden (none at even n). At t=3 odd, all margins must equal 1, likewise only regular. The labeled probability of regularity is at most the probability one prescribed vertex has exactly half wins, O(n^-1/2) by the central binomial estimate. Applying the same Burnside bound converts this to unlabeled rarity. Lower schedules cannot support a strict majority with both outcomes. Thus 6 and 5 are the sharp typical thresholds.

### Exact finite replay

I enumerated every labeled tournament n=3..6 and 2,000 deterministic samples at n=7. For every strong board calculated rho using all nonempty proper cut masks, ran integer max flow for the tight even/odd capacities and the preceding smaller capacity; all 53,246 boundary-flow checks agreed. The c=ceil(rho) histogram (even schedule t=2+2c) is:

- n=3, strong 2: 1→2
- n=4, strong 24: 3→24
- n=5, strong 544: 1→24, 3→280, 5→240
- n=6, strong 22320: 2→2640, 4→13440, 7→3360, 8→2880
- n=7 (sample), strong 1607: 1→1, 2→74, 3→319, 5→956, 9→160, 11→97

Replay: encode each tournament by lexicographic upper-edge bits; enumerate cut out,in; reject zero denominator. With c=ceil(rho), run max flow on directed T edges of cap c-1 and source/sink demands -(outdeg-indeg), corresponding to margins in units of 2. For odd n set c' to the smallest odd >=c, capacity (c'-1)/2 and half demands. Test failure at c-1 or c'-2 whenever positive. Recover x from integral flow as in the theorem.

## 3. Sequential confidence is not the spectral gap

For the literal default clamp C=atanh(0.999)=log(1999)/2 and just one A-B comparison, the score difference is ±2C and the reported confidence is tanh(2C)=(1999²-1)/(1999²+1)>0.999999. At true p=.51 the chance the first winner is the worse item is .49, even though the code reports "need zero more" at target .95. For any stopping rule that waits until net wins hit ±b, under independently sampled Bernoulli(p) with p>1/2 the exact probability of declaring the wrong sign is r^b/(1+r^b), r=(1-p)/p, by solving the gambler's-ruin second-order recurrence with absorbing endpoints ±b. The confidence threshold in the archive merely fixes such a boundary b (not a calibrated p-value) and cannot give uniformly small directional error over all p>1/2: let p decrease to 1/2. There is no stationary evidence-ranking process whose comparison count is established by the unrelated arc-flip spectral gap m/4.

An exact sequential alternative for a *named pair*, when binary observations have conditional win probability <=1/2 under the null, is

E_t^+ = 2 integral_(1/2)^1 (2p)^W (2(1-p))^L dp
       = 2^(t+1) W! L!/(t+1)! Pr[Bin(t+1,1/2)<=W].

Each fixed-p likelihood ratio is a nonnegative supermartingale for this null: the expected one-step multiplier is <=1. Integrating preserves that property and starts at E_0=1, so stopping at E>=1/alpha has type-I probability <=alpha by the nonnegative supermartingale maximal inequality (stop on first crossing before a finite horizon, then let it grow). For the opposite direction swap W,L and assign error budgets appropriately, including across multiple tested pairs. This gives an anytime-valid *test*, not an estimated predictive win probability. It depends on both W,L, not their difference alone. E.g. all wins yield (2^(t+1)-1)/(t+1); the first time this exceeds20 is t=7, not one. When sampling pairs adaptively, the same result holds if the conditional null bound is valid at each selected observation; heterogeneous or dependent data require their own assumptions.

The source's simulated A/B draws also expose a semantic bug: observe_draw calls observe(a,b,weight=0) but still increments pair_wins if a is the lexicographically earlier name. Swapping draw argument order can change its pair count without changing any evidence score. Moreover repeated independent observations cause the cumulative score sigmoid to saturate toward 0/1 under any nonzero drift, not the actual predictive probability. In the shown conversion example rates .12 and .15 yield conditional discordant comparison win probability for the second page .15*.88/(.15*.88+.12*.85)=.5641..., not 100%. The source's timing is a historical synthetic benchmark, and these defects rule out treating the tool as a calibrated A/B or consequential ranking decision procedure. No deployment or hiring recommendation follows.

## Cross-index lenses

- [Majority-regular cut threshold](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/erdos-crypto-cycle-000006-majority-regular-tournament-cut-threshold.md) supplies the exact odd-circulation predecessor.
- [Cyclic thirteen positive CRT cut height](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cyclic-thirteen-theta-positive-crt-cut-height.md) retains actual oriented cycle support, unlike a scalar score.
- [Fixed-score square mask lifting](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_square_mask_two_opposites_four_faces_and_fixed_score_lifting_20261210.md) isolates the feasible lattice in a known score section; here exact cut capacity and parity give the hidden majority range.

The [peer's physical phase flag shuffle obstruction](https://github.com/eliottcassidy2000/each-problem/commit/723ee3aefc01e5c3d33f9d1accb139b3cc4ae44c) is a useful contrast: there the signs/clearance are constrained by circular geometry, not an arbitrary win-count circulation. The present exact typical constant means even the fully observed global tied score cannot recover named phase covariance or majority shape. Next target: count the *minimal-margin* realizations of a typical tournament at t=6 (not merely their existence), comparing the integral flow polytope and tournament tilings. No absolute Chan-Pak, Collatz or general LRC result.

## 4. Two cycles sharing a directed path: exact ranking-vote extension

In response to Gauss's [named one-cycle tariff](https://github.com/eliottcassidy2000/each-problem/commit/dbb3e88263d6dff84eaed9e125f994a6d166e401), let a directed partial comparison graph consist of one common directed path U from a to b and d internally vertex-disjoint directed return paths V_i from b to a, all internally disjoint from U. There are exactly d simple directed cycles U union V_i. Suppose M strict linear rankings are to give at least r_e supporting votes to each named arc e, 0<=r_e<=M. Define the missing-vote capacities c_e=M-r_e. The exact necessary and sufficient condition for the partial graph is

sum_{e in U} c_e + sum_{e in V_i} c_e >= M for every i.

Necessity holds since each ranking must open every directed cycle. For sufficiency, place a missing common-path edge in min(M,sum_U c_e) distinct ranking slots, using at most c_e copies of each edge (there is no need to omit two U edges in one slot). For each remaining slot, independently place a missing edge on every return path; the individual inequalities guarantee enough capacity on each V_i. Each slot's retained constraints contain no directed cycle, so choose any topological order of them and extend to a linear ranking of all vertices. Extra agreements are harmless for lower bounds. This construction works for any number of disjoint return arms. Thus sharing a single path does not itself demand an extra joint budget; partial graph cycle-overlap patterns without a common path, additional edges, and equality (rather than lower-bound) vote requirements are separate problems. This literal opening-slot argument concerns strict rankings, unlike the arbitrary binary pair outcomes in sections 1–2.