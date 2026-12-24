# S268 — a single endpoint child suffices through order eight

Source: [reserved S268, superseded by HYP-3124](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43021) and [source witness scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_tournament_edge_witness_recursion_codex_20260627.py). The archive found 55/56 classes distinguished by depth-zero sectors and 56/56 by both children; here we extend the census and remove a recursive coordinate.

For each arc a→b, four sectors are labeled by (1[a→x],1[b→x]) on remaining vertices. N is the four counts; I adds canonical induced tournament within each sector. C_a and C_b are unrooted isomorphism codes of vertex-deleted child. The following are numbers of distinct **whole multiset decks**, not numbers of distinct individual rooted witnesses.

| n | classes | N | I | I+unordered child pair | I+ordered child pair | full including cross-sector | N+C_a | N+C_b | N+ordered children |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| 5 | 12 | 12 | 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| 6 | 56 | 55 | 55 | 56 | 56 | 56 | 56 | 56 | 56 |
| 7 | 456 | 438 | 447 | 456 | 456 | 456 | 456 | 456 | 456 |
| 8 | 6880 | 6455 | 6813 | 6880 | 6880 | 6880 | 6880 | 6880 | 6880 |

Thus for n≤8 even raw counts with a single named endpoint's deletion child are injective on whole classes. At n=8 dropping both child coordinates loses 425 classes with raw counts, and 67 with sector internal codes. Both endpoint children alone are overkill at this size. No claim for n≥9.

## Why one endpoint is effective

A raw arc-sector count determines the score d⁺(a)=1+N_10+N_11 precisely. Therefore on a tournament without sinks, the whole (N,C_a) deck recovers the degree-marked vertex-deletion deck: project every row to (d⁺(a),C_a), and divide multiplicity by the positive score. For head instead, divide by indegree n−1−d⁺(b), provided there are no sources. The plain vertex-deletion deck on eight vertices yields 6878 values for 6880 classes; exactly two doubletons, all others singletons. They are converse pairs with score multiset {3,3,3,3,4,4,4,4}; the degree mark distinguishes both. This explains why losing the role can be risky even if merely retaining one role is enough. The census of the original sector+child deck covers sinks/sources directly without the division argument.

A further general exact case: if every two distinct parent outdegree values differ by at least two, a single unrooted deletion child and the parent score *set* recover the parent. Each remaining vertex with child outdegree j had parent outdegree j or j+1. Exactly one is in the score set; this determines its arc to the deleted vertex. In particular one deletion card determines a regular odd tournament given its order and regularity. No such argument applies to the consecutive 3/4 score levels in the two doubletons above.

## Explicit collision receipt

Masks below use increasing lexicographic vertex pairs, bit 1 for smaller→larger, canonical children minimize this mask over permutations. n=8 representatives need not be canonical. The indicated permutation sends first board to converse of second.
```json
{"collisions":[[{"z":2267305,"child":[9336,9529,11369,11384,9522,9528,9848,9321],"deg":[3,3,3,4,3,4,4,4]},{"z":2267369,"child":[9336,9528,9848,9522,11384,9529,11369,9321],"deg":[4,3,3,4,3,4,4,3]}],[{"z":2275497,"child":[11384,11371,11369,11384,11384,22066,11369,11369],"deg":[3,3,4,3,3,4,4,4]},{"z":19052713,"child":[11369,11369,11384,22066,11384,11384,11371,11369],"deg":[3,3,4,3,4,4,4,3]}]],"conversePermutations":[[0,5,6,4,3,1,2,7],[2,6,0,5,4,3,1,7]],"census":[{"n":3,"classes":2,"stats":[{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]},{"unique":2,"max":1,"examples":[]}]},{"n":4,"classes":4,"stats":[{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]},{"unique":4,"max":1,"examples":[]}]},{"n":5,"classes":12,"stats":[{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]},{"unique":12,"max":1,"examples":[]}]},{"n":6,"classes":56,"stats":[{"unique":55,"max":2,"examples":[[344,345]]},{"unique":55,"max":2,"examples":[[344,345]]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]},{"unique":56,"max":1,"examples":[]}]},{"n":7,"classes":456,"stats":[{"unique":438,"max":3,"examples":[[664,665],[1192,1193],[1394,1395],[1460,1461],[4657,4722],[4658,4721,4728],[5237,5360,5369],[9332,9394]]},{"unique":447,"max":3,"examples":[[664,665],[1192,1193],[1394,1395],[1460,1461],[4658,4728],[5360,5369],[9384,9385,9386],[9388,9653]]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]},{"unique":456,"max":1,"examples":[]}]},{"n":8,"classes":6880,"stats":[{"unique":6455,"max":4,"examples":[[201461770,201461834],[151130130,151130194],[136445973,136446037],[136318998,136319062],[84021282,84021346],[69337125,69337189],[69210150,69210214],[18874411,18874475]]},{"unique":6813,"max":4,"examples":[[69210150,69210214],[2232372,2232436],[134353171,136450387],[16781906,16781914],[16908882,2101845,16908890],[16912978,16912986],[151126610,151130642,151130706],[2101781,16908826]]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]},{"unique":6880,"max":1,"examples":[]}]}]}
```

## Exhaustive algorithm (integer, no probabilistic graph hashing)

1. For n≤7 build an array of length 2^binom(n,2). Sweep masks upward, and whenever unassigned, mark its entire S_n orbit by permuting pairs and inverting when endpoint order reverses. Each array entry is the minimal orbit representative. Counts 1,1,2,4,12,56,456. (The empty sector code is 0.)
2. For n=8 take every one of the 456 order-seven representatives and every 7-bit choice of arcs to vertex 7 (58,368 extensions). Compute all edge decks using the preceding canonical arrays for deletions and sectors. Deduplicate within full edge-deck buckets by exact isomorphism backtracking: match vertices of same outdegree, and require orientations agree on every already-assigned pair. Since every order-eight board has a vertex deletion, coverage is exhaustive. Since the bucket key is isomorphism invariant, separation across buckets is safe regardless of whether that key is injective. This produces 6880 classes.
3. Count distinct sorted edge-record lists under each mode; independently group 58,368 extensions by sorted child tuple and deduplicate by the same exact isomorphism test; it gives 6880 classes and 6878 vertex-deck types. For the two nonsingleton buckets, enumerate all 8! permutations to verify converse correspondence and compute marked cards using each deleted vertex's outdegree.
4. A small full-deck replay pseudocode:
```
for a,b in arcs(T):
    G = [[],[],[],[]]
    for x not in {a,b}: G[2*(a->x)+(b->x)].append(x)
    N = tuple(len(g) for g in G)
    I = tuple(canon(T[g]) for g in G)
    A,B = canon(T-a),canon(T-b)
    X = tuple(sum(u->v for u in G[i] for v in G[j])
              for i<j)
    emit N; N+I; (N,I,sorted([A,B])); (N,I,A,B)
    emit (N,I,A,B,X); (N,A); (N,B); (N,A,B); (N,I,A); (N,I,B)
sort each emitted list as a literal multiset
```

## Broader crosswalk

The peer's [order-13 triple-overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) retains the relation between named rows rather than their totals; the child score mark is similarly joint, not merely a degree histogram. The archived [partial shadow/difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [edge flip-rank orbit coverage](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) and [signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) raise the analogous question: when can one end already label a coupled object? The archive's LRC Rprime overlap inequality is not resolved by deck injectivity.
