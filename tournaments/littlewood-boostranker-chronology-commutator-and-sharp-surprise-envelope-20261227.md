# BoostRanker chronology: exact swap curvature, sharp surprise envelope (archive pass 891)

Source [Opus March 17 S91k engineering update](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) and its literal [BoostRanker implementation](https://github.com/eliottcassidy2000/math/blob/20d6c0a539f4466b4939ce1c128bae8684885183/04-computation/boost_ranker_s91k.py). The combined and ramified scores are exactly proportional, and the third score is order-dependent because it reads predicted probability **after** the outcome has already updated the model. The result below prices that chronology, rather than interpreting it as a prime-factor theorem.

## 1. Two-player exact envelope (arbitrary fixed margins)

Let f(d)=(1+tanh d)/2. On one pair A,B write d=theta_A-theta_B. Each event shifts d by a signed nonzero step a, with magnitude 2 atanh(clipped margin). The source's split score S_A increments by 1_{a>0}-f(d+a): a win for A contributes 1-f(postd), a win for B contributes -f(postd). Therefore for a word of T events,

S_A=W_A-sum_{j=1}^T f(d_0+a_1+...+a_j).

For a fixed multiset of signed steps the exact maximum of S_A is the word ordered by nondecreasing a_i; the exact minimum is the reverse, up to permutations of equal steps. Proof by adjacent exchange: all prefixes except the intermediate one are unchanged when steps a,b swap. The difference between the two orders' split totals is f(d+b)-f(d+a), strictly positive iff a<b. Sorting by adjacent exchanges proves the global statement. This works with unequal margins and any starting score.

Changing to *pre*-update prediction would change S_A by f(d_T)-f(d_0) (telescoping); it fixes the individual surprise semantics but cannot cure the chronology dependence of the summed register. In particular no correction depending only on the two endpoint scores can eliminate the loop circulation.

If W_A=W_B=t and all steps have magnitude a>0, d_0=0, the extreme values are ±M_t where

M_t=t-1/2-f(-ta)-2 sum_{j=1}^{t-1} f(-ja).

The maximum is all B wins followed by all A wins; the minimum reverses the blocks. Since f(-ja)<=exp(-2ja), M_t=t-O_a(1) and the normalized score on 2t observations approaches ±1/2. Both the sign count and the net margin score are identically zero. For the fixed rational odds Q=3 (margin1/2, a=ln3), t=1 already gives M_1=2/5 exactly.

## 2. An entire chronology-induced tournament on a single fixed dataset

For each unordered pair among n labels prescribe exactly t wins for each side with the same physical margin x; use one contiguous block per pair. Each block begins and ends with both combined scores zero because the net rapidity vanishes. To encode any labeled tournament T, use the positive extreme schedule for its winner and the negative counterpart for its loser. Every pair's wins, losses, margins, and total number of observations, all vertex totals, even the sequence of *which pair is being processed*, are identical for every target orientation. Only the within-block order of the observations changes.

The split score vector is exactly M_t times the signed score vector of T. For a transitive target this realizes every strict ranking; for arbitrary T it realizes the associated signed score pattern even though every named aggregate pair is tied and all other channels vanish. Thus the "split surprise" signal can report arbitrarily strong signed imbalance on identical physical comparison multisets. The former [batch freedom theorem](https://github.com/eliottcassidy2000/each-problem/commit/ae68a8684c6acbedf3f2e69d6b86de0595237db3) changed grouping; this one changes neither grouping nor event weights, only chronological order.

The summed score is net surprise, not total surprise exposure; two opposite surprising events can cancel. Post-update anomaly flags also leak the outcome: threshold surprise>0.6 for a winner is d_after< -log(3/2)/2, whereas a genuinely pre-event threshold applies to d_before. Since d_after=d_before+a for a winning event (a>0), an entire band of width a is spuriously exempted from the flag. The archived cycle detector does not use split scores at all: its reverse-cycle branch tests three logical negations of strict wins, treating ties and unobserved comparisons as wins in the reverse direction. An all-tied triple is therefore reported as cyclic. For n all-tied vertices the routine produces binom(n,3) false triples before truncating to its 20-output cap. Actual directed-triangle detection should require three strict comparisons and retain a separate missing/tie state.

## 3. Exact commutator for different named edges

The chronology relation has a graph-theoretic carrier. Represent one observation by v=e_i-e_j and scalar alpha>0; update theta to theta+alpha v, and add (1-f(v dot (theta+alpha v)))v to the split vector. For a second observation w, beta>0, the two orders have identical final theta, but subtracting their split totals gives

 [f(v.theta+2alpha+beta v.w)-f(v.theta+2alpha)] v
 -[f(w.theta+2beta+alpha v.w)-f(w.theta+2beta)] w.

For **distinct unordered pairs**, v,w are linearly independent. If disjoint, v.w=0 and the two events commute on both registers. If they share an endpoint, v.w=±1 and both scalar coefficients are nonzero by strict monotonicity. Thus in this augmented state the events commute exactly when their named edges are disjoint. The commutation graph is the complement of the line graph of the comparison graph, not an arithmetic splitting of primes. This supplies an exact local chronological swap test and identifies which simultaneous updates can be reordered without changing the result. Opposite or equal orientations of the same unordered edge obey the one-pair envelope above.

## 4. Replay and exact-computation boundary

All calculations below use rational odds Q in {2,3,7,1/2,1/3,1/7}. The exponentiated difference R=exp(d) is a product of these odds, so f(d)=R²/(1+R²) is rational. Independently:
- 216 exact adjacent-swap identities for six initial R and all signed pairs;
- 17,576 balanced binary orderings across t=1,...,8 at Q=3, exact rational comparison certifies both sorted extrema;
- all 1,024 labeled 5-vertex tournament orientations encoded with one win per side per pair, each pair block returns both combined scores to zero and split scores agree exactly with (2/5) times signed score.

For t=1,...,8 the maximum values numerically are 0.400000000, 1.287804878, 2.274239893, 3.272717638, 4.272548310, 5.272529494, 6.272527403, 7.272527171. Exact tests used reduced integer fractions, not floating-point scores. Replay recurrence: start R=1,S=0; for each signed odds q replace R by Rq, S by S+1_{q>1}-R²/(1+R²). Enumerate all words with t each of q=3 and q=1/3 and compare extrema. For the configuration bank, use the word (1/3,3) in the chosen winner direction and its reverse otherwise.

The engineering update's O(1) exact rational [n](x) claim also confuses arithmetic models. For rational x=a/b, |a|<b, x!=0 and gcd(a,b)=1, reduce (b+a)/(b-a)=u/v, u,v coprime positive. Exact group power is (u^n-v^n)/(u^n+v^n); the numerator and denominator before reduction have gcd precisely 2 when u,v both odd, otherwise 1, since their gcd divides both 2u^n and 2v^n. Hence the denominator bit size is Theta(n log max(u,v)) for fixed nonzero x. An exact expanded rational result needs at least that many output bits; binary exponentiation takes O(log n) multiplications, not constant bit time. A compact symbolic odds exponent or a saturating floating approximation is a different output. The identities about exact algebraic heat at log-rationals do not make arbitrary real-time heat algebraic.

## 5. Engineering audit and three archive lenses

The 'ramified' channel equals 2 theta identically; combined and ramified rankings are not independent. The three claimed channels are not computed as prime valuations. For any finite selected prime set, choose a prime q outside it: odds q and 1/q have identical zero valuations on that set yet opposite winner signs. Thus no argument that {2,3,7} is a universal rational odds basis follows from naming channels. The demo zero-score draws are dropped, and other draws are entered as two artificial low-margin wins; the stopping flag does not break the acquisition loop. The 'production-ready' percentages and speed benchmarks are historical claims, not validated packaging or accuracy. The [prior inverse proof](https://github.com/eliottcassidy2000/each-problem/commit/f05d8fcbb13cb3d99396423a800f60d4d7a6ece2) provides the proper rational-spectrum promise and shows why two heat reads do not detect arbitrary irrational spectra. The [prime hash audit](https://github.com/eliottcassidy2000/each-problem/commit/b299193ef03ab255d8ce384680b65ef476151e63) shows the purported triple hash is rank2 and is not isomorphism invariant. The [sequential confidence audit](https://github.com/eliottcassidy2000/each-problem/commit/005a5f4b0027340aac493c23c2c76bad2b109886) corrects the purported spectral sample complexity. No package publication or consequential ranking deployment is undertaken.

Three archived lenses:
- [Five-web star associahedron holonomy](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md) compares adjacent word exchanges while keeping the actual carrier. The nonzero swap curvature here is a literal statistic, not a proof about its associativity theory.
- [Native edit versus Hamilton walk spectrum dictionary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) distinguishes a physical state transition from a change of observer; that distinction matters for the commutator.
- [September tensions/circulations](https://github.com/eliottcassidy2000/math/commit/60dfaba2c95a5f1ccab5f2d6bcfe25ef9f2313af) gives a useful contrast between genuine edge potentials and loop circulation; the present final combined score is path-independent but summed surprise has nonzero circulation.

The peer's [minimal cut-ranking tariff](https://github.com/eliottcassidy2000/each-problem/commit/13f109da69ca677be6e559f95fd177dd29867963) also distinguishes local orders from a globally valid sequence, but the feasibility problem there is not the chronology ordering here. Next question: under genuinely exchangeable randomized chronology, what are the mean and variance of the split register when every aggregate pair is balanced? No Chan-Pak, LRC, or statistical calibration claim follows from this construction.