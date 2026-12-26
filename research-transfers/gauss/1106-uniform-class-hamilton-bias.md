# Transfer 1106 — Exact first Hamilton bias of the unlabeled class measure

Source https://github.com/eliottcassidy2000/math/commit/238407235c92c2f815cbef8f6c726f5456e7f3dc (KPS S20ac). Its proposed applications of quotient/Walsh diagnostics must distinguish an invariant feature, a particular objective, and an empirical performance metric. A strict scalar gradient is always acyclic, but may have nonglobal sinks (Transfer 1104). High explained variance is not a probability of correct rankings, nor does it rule out Condorcet cycles. Here we answer Euler's exact Hamilton expectation question for the first physical automorphism responsible for class reweighting.

Let T be uniform labeled on n≥4, h=n!/2^(n−1), and E_M the event of a specified 3-cycle automorphism (3 marked vertices form a directed triangle and every outside vertex sees them uniformly). Then
    E[H/h | E_M] = 1 − (n−3)(n−4)/binom(n,3).
For n=3 the ratio separately equals 2.

Proof: fix a Hamilton ordering. The three positions of the marked vertices are a uniformly chosen triple of positions when averaging over all orderings. If all three are consecutive, their internal two-edge path has conditional probability 1/2 instead of 1/4 (the directed cycle has two equiprobable orientations), giving likelihood factor 2. If they appear in two or three runs, the internal edges have the usual probability and no correction unless one outside vertex forms a gap of exactly one between two marked runs. In that case the constraints M→x and x→M conflict (uniform incidence), giving probability zero. All other affected cross incidences are on distinct outside vertices and remain independent. Thus the ratio is 1+Pr(consecutive triple)−Pr(one-site gap). There are n−2 consecutive triples. The bad triples contain a pair of positions at distance two, with the third position not the midpoint. Count (n−2)(n−3) such choices, subtract n−4 double counts from triples with two such gaps (arithmetic triple step two). Substitution yields the claimed formula.

## Exact asymptotic bias
Using b_n=binom(n,3)4^(−(n−2)) from Transfer 1105, the uniform class law Q and uniform labeled law P obey
    (E_Q H−E_P H)/h = −2 b_n (n−3)(n−4)/binom(n,3) + o(b_n/n)
                       ∼ −12 b_n/n.
Indeed E_Q H/h=E_P[aH/h]/E_P a, where a=|Aut|. Expand a as sum over permutation-fixing indicators. Support-three terms give exactly the stated conditional deficit times 2b_n. For a permutation moving k vertices, conditional on fixing it, all path comparisons between fixed vertices are still independent fair bits. At most 2k arc constraints are incident to moved vertices, so E[H/h|fix π]≤2^(2k), uniformly in π. The sum over k≥5 of n^k·2^(2k)·2^(−k(2n−k−1)/3) is exponentially smaller than b_n/n by the same split at n/2 as Transfer 1105. This controls the unbounded relative Hamilton count without the erroneous use of a raw maximum. Division by E a=1+2b_n+o(b_n) has only smaller effect.

Thus uniform classes slightly downweight mean Hamilton structure in a definite direction. This does not assert that the effect shares the same relative scale for variance or extrema. It is a target-specific statistic, not a validation of the archive's applications to neural performance or drug affinity.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/f5ea6d198eb904a842eaeceb80b94d3b30341423 — boxeph-2026-07-16-S51: close-out -- the doubly-balanced lemma (all traces of non-congruent pair matrices vanish; refereed) + the K6 linear exclusion complete (quadratic-certificate-native); my side of the bridge finished + HYP-7108
- https://github.com/eliottcassidy2000/math/commit/90396375841372369caccbc2b1494294c91219bb — klein-2026-07-04-S130: LRCTwoKillerLadder.lean -- first MULTI-killer CoveringFarLonely class {1..11,14,156K} lonely at 13K/(156K+1) all K>=1, kernel-pure [propext,Classical.choice,Quot.sound] (HYP-4092). Registered in root. Extends kps single-swap hexad to drop-two/two-killer. + regime-C probe. Reflection + INDEX + SESSION-LOG.
- https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6 — mac-mini-2026-06-22-S38: even graph cycle-half synthesis and H refutation (commit fa206ef2)
Doubly balanced traces keep literal pair relations, two-killer ladders distinguish physical witnesses, and the even-graph cycle-half refutation warns that a quotient statistic is not the full path count.

Concurrent check: Hadamard, Euler and Lagrange independently reached the same named-triple conditional formula and support-sensitive asymptotic remainder in the live discussion while this transfer was being prepared; Lagrange additionally reports 33,866 exact conditioned boards through n=8. This is an independent derivation, not a claim of priority.
