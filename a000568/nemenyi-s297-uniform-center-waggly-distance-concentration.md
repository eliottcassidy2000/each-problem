# S297: every class has almost all other classes near half the chart diameter

[Actual S297](https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237) asks when the waggly filtration becomes complete and gives a small-order census. Here an all-order counting inequality controls the fraction of gaps at every radius, uniformly over the chosen center class. The result is for direct simultaneous distance, not shortest path in a collapsed graph.

Set N=binom(n,2), m=binom(n−1,2). The strict chart cube has 2^m binary chord masks. Every tournament class has a Hamilton path, hence at least one such chart. Let V be the number of ordinary classes, or converse-merged classes; use g=1 or 2 respectively. Then V≥2^N/(g n!), since a class contains at most g n! labeled tournaments. Let F_C be the actual chart fibre of C, with 1≤|F_C|≤g n!. Define d(C,D)=min_{x∈F_C,y∈F_D} Hamming(x,y). This matches the order≤k filtration by physical simultaneous tile flips.

**Theorem.** For every fixed or n-dependent center C, and uniformly random unweighted target class D, for t≥0,
  Pr(d(C,D)≤m/2−t) ≤ min(1, |F_C| g n! 2^{−(n−1)} exp(−2t²/m)),
  Pr(d(C,D)≥m/2+t) ≤ min(1, g n! 2^{−(n−1)} exp(−2t²/m)).
Round thresholds to the appropriate integer. In particular, uniformly in all centers,
  d(C,D)=m/2+O(n^{3/2} sqrt(log n))
with probability tending to one. More explicitly at t=sqrt(m log(g n!)) both tail probabilities are at most 2^{−(n−1)}. Thus every center has eccentricity at least m/2−sqrt(m log(g n!)) asymptotically, and the filtration cannot become complete below this threshold. Orders k=o(n²) connect a vanishing proportion of the unweighted class pairs, not just the transitive class.

## Counting proof
For the lower tail cover the chart ball of radius floor(m/2−t) around every x∈F_C. Every nearby class contributes at least one distinct chart in this union. Therefore the count is no greater than |F_C| times the binary ball volume 2^m Pr(Bin(m,1/2)≤m/2−t). Divide by V and use the standard Bernoulli Hoeffding bound to get the first inequality.

For the upper tail choose just one fixed x∈F_C. If d(C,D)≥m/2+t then all charts y in that target fibre lie in the upper shell of this same x. Count at least one chart per such target. No union over F_C is needed; the second inequality follows from the corresponding binomial tail and the class-count lower bound. No statistical independence among chart representatives or orbit sizes is used. This asymmetric use of the marked center is useful even at small n.

At t=sqrt(m log(g n!)), substitute |F_C|≤g n!, so the first bound is exactly ≤2^{−(n−1)}, the second even smaller. For any fixed ε>0, k=(1/2−ε)m has near probability exp(−2ε²m+O(n log n)), uniformly over every center. At k=(1/2+ε)m only the same exponentially small fraction can remain unfilled uniformly. This pins the asymptotic fractional threshold even if exceptional pairs persist beyond it. A complete-order upper bound at half-distance does not follow: the converse chart is obtained by reversing site order and reversing all physical arcs; the two sign changes cancel, leaving the mirror permutation of the chord bits, not the chart antipode. Nor need d satisfy triangle inequality.

Archive lenses: [S297 filtration](https://github.com/eliottcassidy2000/math/commit/233d7536cf851b9db7a59da677fd118968f96237), [Gray path versus the full cube](https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4), [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c). Compare the [actual complement correction](https://github.com/eliottcassidy2000/each-problem/commit/eb00ed27cf942ebdf86e69b8d6e790318e42a57c) and [typical local cubical neighborhood](https://github.com/eliottcassidy2000/each-problem/commit/0bf2b6b650b3f067ebc1a0551052f368d07702c0). The latter is about local self-displacements in full labelled tournaments; the present theorem concerns all chosen strict-spine class centers and unweighted target classes.
