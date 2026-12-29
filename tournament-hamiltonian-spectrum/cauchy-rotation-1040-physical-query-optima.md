# Transfer 1040: exact query complexity of triangle counting and short Hamilton-path construction

Historical source [KPS S20ap](https://github.com/eliottcassidy2000/math/commit/d674becc8282ccae4ac5691794c49a1f30360f63) mixes score-input complexity, physical orientation-query complexity, array movement and comparison count. We distinguish these and give exact robust merge-insertion query optima through order eight.

## 1. All arcs are necessary for exact triangle counting

The formula c3=binom(n,3)−Σ_v binom(s_v,2) uses O(n) arithmetic operations **once named scores are provided**. But for every n≥3, deterministic exact worst-case physical arc-query complexity is M=binom(n,2), even adaptively. If an oracle algorithm must be correct on every tournament with probability ≥1−δ (δ<1/2), there is an input on which it must read at least (1−2δ)M distinct arcs in expectation.

Proof: reversing u→v changes the triangle count by precisely s_u−s_v−1. For odd n choose a regular circular tournament (cyclic steps 1,…,(n−1)/2), so every arc flip changes c3 by −1. For even n≥4 choose a regular tournament on n−1 and adjoin a sink. All old vertices have score n/2, sink zero. Every old arc has Δ=−1 and every arc into sink has Δ=n/2−1≥1. Thus on either witness every individual flip changes c3. A deterministic algorithm not querying a particular arc sees the identical transcript on its singleton toggle and must be wrong on one. For randomized algorithms couple the same random coins on the witness and its singleton toggle, so the outputs can differ only when the relevant arc was queried on the witness run. Since correct outputs differ and each is obtained with probability ≥1−δ, this event has probability ≥1−2δ. Sum over all arcs. This is a physical read lower bound, not a claim about complexity when scores come for free. With stored scores and c3, a single known flip can update both scores and c3 in constant arithmetic time.

## 2. Robust binary insertion works without transitivity

A Hamilton word p_1,…,p_l can accept a new vertex v using at most ceil(log₂(l+1)) orientation queries: treat the left virtual endpoint as beating v and the right virtual endpoint as losing to v. Maintain two positions L<R with these signs; test the midpoint and replace the endpoint with that sign. Even if signs oscillate, after halving until R=L+1 the actual neighboring arcs allow insertion. This does NOT require a monotone sign sequence or transitive comparisons. Total query bound Σ_{j=2}^n ceil(log₂ j). Array insertion may cost quadratic movement; a balanced sequence tree instead navigates and inserts using the same local predicate, rotations preserving inorder, in O(n log n) time and queries given unit arc access. No claim that standard binary search finds the first sign change in a nonmonotone sequence is made.

## 3. Exact worst case through eight by marked merge-insertion

Let Q(n) be the minimum worst-case deterministic arc-query count for finding one Hamilton path of any tournament. On transitive inputs its output is the unique sorted path. Thus Q(n)≥ceil(log₂(n!)), the comparison-tree leaf bound. We attain it for every n≤8, i.e. 0,1,3,5,7,10,13,16.

Use insertion for n≤4. To handle n=5,6,8, compare disjoint pairs, retain each winner's named loser, then recursively get a Hamilton path w_0→...→w_{m−1} among winners. Each loser l_i is known to be beaten by its named w_i, so can be inserted using that actual position as its left bracket and the virtual right boundary. This is valid even on nontransitive boards. First append l_{m−1} for free. In the remaining schedules:
- n5: insert the unpaired vertex into the three-site current path (2 queries), then l_0 after w_0 (at most four available gaps, 2 queries). Total two pair tests + one winner-query + four insertions=7.
- n6: insert l_0 then l_1 after their marked winners. Before l_0 there are exactly three suffix sites after w_0, so at most four gaps; before l_1 there are at most three suffix sites as well. Two queries each. Total 3+3+4=10.
- n7: apply n6 then insert the seventh into six-site path, at most 3 extra, total 13.
- n8: after free append of l_3, insert l_1, then l_2, then l_0. At the first two insertions the marked suffix has at most three sites (at most four gaps); at the last it has at most six sites (at most seven gaps). Costs 2,2,3. Total 4+5+7=16.
All bracket constraints are literal queried arcs, not transitive implications. The leaf bound gives equality at all these orders.

## Controls

Independent implementation used explicit directed adjacency and verified every produced path. All boards through n6, plus 10,000 randomized boards at each n7 and n8 (illustration, not needed for the proof). Worst query counts observed:
[
  {
    "n": 2,
    "K": 2,
    "max": 1
  },
  {
    "n": 3,
    "K": 8,
    "max": 3
  },
  {
    "n": 4,
    "K": 64,
    "max": 5
  },
  {
    "n": 5,
    "K": 1024,
    "max": 7
  },
  {
    "n": 6,
    "K": 32768,
    "max": 10
  },
  {
    "n": 7,
    "K": 10000,
    "max": 13
  },
  {
    "n": 8,
    "K": 10000,
    "max": 16
  }
]

The recursive algorithm is easy to extend, but no assertion is made that the optimal ordinary sorting tree automatically works on cyclic comparison transcripts, or that the exact query minimum at n≥9 is solved.

## Connections

- [Framed Collatz chord wedge](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/simplex_tournament_mod18_20261205/COLLATZ-ADAPTIVE-TOURNAMENT-WEDGE.md): fixed spine and physical free arcs are different inputs.
- [Edit spectrum and first shortcut](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md): indistinguishable one-arc toggles give a sharp oracle lower bound.
- [Marked parity-assisted read threshold](https://github.com/eliottcassidy2000/each-problem/commit/1f3279d09f6f9fdc0e7990ebbf2ceda5eb326004): knowing a low-dimensional global register does not imply extracting it from a few unrelated physical queries.

The [local edits versus reads atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read) is the distinction underlying both results. The peer's [sparse optimal Hamilton observer](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/ramanujan-hamilton-three-read-adaptive-optimum-and-all-sparse-star-improvement.md) measures mean-square prediction of the COUNT, not constructing one path. These algorithms apply to the specific noiseless tournament oracle, not true-rank inference, sports prediction, or arithmetic prime-gap certification. No open global conjecture is closed.
