# The first four-actor obstruction and a height-greedy compiler

2026-12-30. Extension of [the all-actor recency identity](https://github.com/eliottcassidy2000/each-problem/commit/93c5b349eef55931d356dafadd95546d012e0f8d). Finite pair scheduling only; no new ordinal partition theorem.

## The first genuinely four-actor obstruction

Fix first appearance order 0,1,2,3. A schedule is a word containing all four names, with consecutive names distinct; remove other letters in a pair projection and contract consecutive identical letters. Write the resulting pair run counts in order 01,02,03,12,13,23. Even with every height equal to 1, the vector
```
(4,5,3,3,5,2)
```
cannot arise, though every three-actor restriction can. All its pair starts and ends prescribe transitive orders: first order 0,1,2,3 and last occurrence order 2,3,0,1 (earliest to latest). Thus parity and every triangle of pair projections are insufficient.

Explicit triple witnesses, using local ascending labels 0,1,2:
```
012: (4,5,3)  0120201
013: (4,3,5)  0121201
023: (5,3,2)  010120
123: (3,5,2)  012020
```

Direct proof of impossibility. The projection 23 has just two runs, 2 then 3, so every 2 precedes every 3. The projection 02 has five runs 02020, hence a 0 between two occurrences of 2 (before every 3). There is an earlier 1, since first 1 precedes first 2. The projection 13 has five runs 13131, hence a 1 between two occurrences of 3. The projection 03 is 030, so there is a 0 after all the 3s. These named events, together with the initial 0 before first 1, force the subsequence 01010 in the 01 projection. But that projection has exactly four runs. Contradiction.

The obstructed vector has total 22. An exhaustive finite check gives **no** earlier sum and exactly one obstruction at sum 22 in this fixed first-order chart, among vectors whose four triple restrictions are all realizable. The test includes arbitrary coordinate sizes up to the sum budget (not a bound of 6 on individual coordinates). Counts of triple-realizable candidate vectors by total 12..22:
```
1,3,6,12,21,36,60,95,149,224,336
```
943 candidates, 942 realized. Reachable recency/counter state counts at sum budget 22: 573 for three actors, 1267 for four; completed profiles 552 and 942 respectively.

Reproduction pseudocode (all run counters initially zero; first appearances canonical):
```
B(r,T):
  queue := {([], zero_vector)}
  while new states remain:
    take state (p,m)
    for every actor a not at the front, already seen or the next unseen:
      for each incident pair ab:
        increase m_ab exactly when m_ab=0
          or b is seen and (a unseen or b precedes a in p)
      move a to front of p
      retain state iff sum(m)<=T; deduplicate
  return counters in states with all r actors seen
```
Every transition increases the counter sum, so the finite search is exhaustive. The candidate loop enumerates all six coordinates >=2 summing to at most 22 and checks the four projected triples against B(3,22), followed by the full vector against B(4,22). The direct contradiction does not depend on the search.

## Remove the height alphabet from the branching factor

For any fixed *unweighted* physical word realizing prescribed run lengths and actors, denote by R_a(t) the exact pair-run memberships of the occurrence at time t. Each such occurrence has one shared height. Give each exact run j its target cap c_j; wildcard runs have cap h, the overall height bound. Define
```
g(t) = min_{j containing t} c_j .
```
Then there is a height assignment realizing all exact run maxima if and only if every exact run j has at least one occurrence t with g(t)=c_j. In the affirmative case, use g itself.

Proof: any admissible assignment h(t) obeys h(t)<=c_j for every run containing t, hence h(t)<=g(t). If max over j of g is too small, no height assignment works. Otherwise g obeys all caps and attains each exact target. This is a simultaneous maximum principle, not independent choices of pair heights. It accounts for those movable top-two blocks where a nominally private pair shares its actions with other still-open runs: a low cap there may block a high target entirely.

The same argument eliminates all height-choice branching in the dynamic program of the recency note. Retain the recency order, each pair's current run index, and a single saturation bit per exact currently open run. At an actor transition, close and test the old affected runs, open new ones, compute min cap over all incident *new/current* runs, and set the saturation bit for every exact incident run with that cap. Unchanged runs keep their bits. Wildcards count as already satisfied, including at termination. This is exactly the deterministic greedy assignment to a prospective complete actor sequence, since the active pair run is determined by the prefix. The run-index sum still strictly increases. For fixed r the state bound is
```
(exp(O(r log r))) * 2^binom(r,2) * product_{a<b}(m_ab+1)
```
with at most r outgoing actor choices, rather than multiplying by (h+1)^binom(r,2) states and h branching choices. Arbitrary integer or real target heights work, using comparisons only, provided wildcard caps are fixed. Weighted feasibility and minimum recency cost therefore need no additional polynomial dependence on the height alphabet size. This does **not** prove the weighted uniform cost bound at arbitrary r.

Independent literal height assignment replay: 58 canonical reduced words on three or four actors, through length six; all 3^s assignments enumerated; 37,345 target vectors compared to the greedy test (all realized vectors and a deterministic bank of arbitrary vectors per word). All comparisons agree.

## Archive bridges

* [Four-site clone stability](https://github.com/eliottcassidy2000/math/commit/b3cf1954a8ac00d7088390d642447d30e10ca517): three-vertex local checks miss genuinely four-site constraints. Here the missing relation is a forced 01010 subsequence across three pair tapes.
* [Marked K4 all-width inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/37d2053dff357de76e1c29bc5491c8eb5ec07354/abstract-concepts/gilbreath-four-vertex-all-width-contact-inverse.md): named flags and their actual membership in the observation bank matter; the height-greedy upper envelope likewise retains literal membership instead of a histogram. Neither result supplies actual prime-gap constraints.
* [Sparse wall-read automaton](https://github.com/eliottcassidy2000/math/commit/6fb4eecb0b19845719e4d4612b1dd49b610c5436): dominance discards histories with worse objective once state agrees. Here pointwise maximum dominates every other allowable height assignment.
* [Ribbon tournament transfer, THM-4880](https://github.com/eliottcassidy2000/math/commit/c586c91b31c78abf6579276a2dc11136c2e7c40f) separates finite-state transfer from coverage of every integer. The pair schedule has a finite exact compiler, but the first obstruction shows local coverage is not global coverage.

The peer's [unweighted high-budget parity saturation](https://github.com/eliottcassidy2000/each-problem/commit/98ba0b95bf769ee14f32be8c97b871abc8655df2) proves eventual realization by top-two padding. The present obstruction shows what can go wrong before saturation; the greedy theorem provides an exact criterion for whether a given padding pattern can carry its prescribed heights. Next: use this smaller alphabet-free state to study weighted obstructions with all individual pair lengths arbitrarily large, not just an unweighted scalar cutoff.
