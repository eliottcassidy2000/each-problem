# Pass 998 — sharp score-fiber size and conditional edge privacy

Source [Opus S100](https://github.com/eliottcassidy2000/math/commit/16d3363f7b7f4269175153bd624bde0f92872e01), index734/raw735. The original toolkit proposes publishing scores while keeping matchups hidden, and treats a finite regression R² as a recovery/accuracy percentage. R² is not a uniform reconstruction guarantee. Even the labeled score vector of a transitive tournament determines every edge, so there is no unconditional k-anonymity bound. The following exact results give the strongest worst-case score-only edge bound, and exact minimum labeled fiber sizes for strong boards.

## Score fibers and strict smoothing

Write N(d)=#{labeled tournaments on [n] with outdegree vector d}. Labels are fixed, not quotient-isomorphism classes and not sorted-score-only fibers. If d_i≥d_j+2 and N(d)>0, then
  N(d−e_i+e_j)>N(d).
Indeed fix all arcs among the other n−2 vertices. Their required scores determine how many of i,j each beats (0,1,2), or render that outside board impossible. Let U count sites beaten by both i,j, and m those that split their two contacts. The choices on each split site contribute one win to exactly one of i,j; the edge ij contributes one further win to one of the pair. If the total pair score agrees with 2U+m+1, completions of the fixed outside board are counted by
  binom(m+1,d_i−U).
The balancing transfer changes the second argument from r to r−1. Because d_i−d_j=2r−(m+1)≥2, every old nonzero binomial is strictly increased. Outside boards with zero old completions contribute nonnegatively. At least one old completion exists, proving strict inequality. This argument uses literal named pair contacts rather than assuming a product law for the scores.

By ordinary integer majorization, the count is strictly Schur-concave on realizable score vectors up to permutation: a more balanced distinct sorted sequence has strictly more labeled realizations. For completeness, in descending order, if x majorizes y and differs from it, choose the first excess index i and the first subsequent deficit j. The prefix differences stay ≥1 between i and j, and x_i−x_j≥2 (using y_i≥y_j). A unit transfer retains majorization, and re-sorting cannot reduce the leading-prefix sums. Repeat: each step strictly decreases Σx_i², so the process terminates precisely at y. Intermediate vectors remain realizable by the binomial proof. Thus balanced regular (odd) or near-regular (even) score vectors maximize labeled fiber size. This is a count of orientations within a score class, not a Hamilton maximum.

## Strong fibers have at least 2^(n−2) boards, sharply

Let d sorted ascending. Its prefix slack at k is E_k=Σ_{i<k}d_i−binom(k,2), exactly the number of edges from the k smallest-score vertices to the rest. An E_k=0 forces all such cross arcs downward and is precisely a cumulative SCC boundary: SCCs of a tournament have a transitive order, and scores in two consecutive SCCs lie in disjoint successive integer ranges (earlier sinks have maximal outdegree below the next component's minimum). There are no zero cuts inside an SCC, as strong connectivity forces an outgoing cross arc from every proper nonempty set. Thus all boards with a named vector have the same ordered SCC vertex sets; within each block every cross contribution to the score is constant. Fiber sizes factor literally into the internal score-vector fiber sizes of these blocks.

For a strong score vector all E_k≥1 at interior cuts. The vector e=(1,1,2,3,…,n−3,n−2,n−2), more unambiguously e_0=1,e_(n−1)=n−2,e_i=i for 1≤i≤n−2, has E_k=1 everywhere interior. Hence e majorizes every strong score vector. Our strict smoothing theorem implies N(d)≥N(e), equality exactly for permutations of e.

To count N(e), index labels in increasing score order, break tied scores by fixed label. Start from downward transitive arcs. Every upward edge i→j covers cuts i+1,…,j and exactly one upward edge covers each interior cut. Therefore the upward intervals partition the cut line without overlap or gaps. They form an increasing chain from label 0 to n−1, with arbitrary subset of the n−2 interior indices as break points. All remaining edges are downward. Conversely every such chain realizes e; direct prefix slack computation shows the vector, whether or not all vertices occur in the chain. Thus N(e)=2^(n−2). In particular for any prescribed ordered SCC sets of sizes s_i (s_i=1 or ≥3), the minimum over compatible named score fibers is ∏_(s_i≥3) 2^(s_i−2), attained by these least-slack internal sequences.

## Sharp conditional edge bias

For a uniform board with fixed named scores, an edge whose endpoints are in distinct SCCs is completely revealed by the scores. Within the same s-site strong SCC both orientations are possible. In fact:

  2^(−(s−2)) ≤ Pr(i→j | named scores) ≤ 1−2^(−(s−2)).

Proof (the shortest-path reversal injection). Work within one SCC and write F+ for orientations with edge i→j, F− for those with edge j→i. In any board from F+ take a deterministic shortest directed path from j back to i, then reverse all edges of the resulting directed cycle. This sends F+ to F− preserving every score. The path has at least one interior vertex, all distinct. By shortestness, every arc between nonconsecutive path vertices goes backwards along that path (otherwise there was a shortcut). After reversing its consecutive edges and the endpoint edge, the target board restricted to that marked subset is a transitive reverse path order, EXCEPT the single endpoint edge j→i. Remove that endpoint edge; every other pair is ordered, and the old endpoints remain comparable through any interior vertex. The resulting order is unique. Thus knowing the target board and the subset of interior labels determines the original path and hence the entire source board. There are ≤2^(s−2)−1 nonempty subsets. Therefore |F+|≤(2^(s−2)−1)|F−|. Repeat in the other direction. Both sets are nonempty by strong connectivity and directed-cycle reversal, so division by |F+|+|F−| proves the bound.

Sharpness comes from e: the rare arc 0→n−1 occurs iff the increasing chain has no interior marks, exactly one out of 2^(n−2) boards. The same example can be embedded in any SCC block of size s. This is a sharp worst-case probability under uniform scoring fibers; score-only privacy is exponentially fragile despite every internal edge being logically ambiguous. In a nonuniform adversarial prior there is no such probability guarantee.

One more exact inequality: with δ=d_i−d_j in the same SCC, condition on the other internal arcs as in the smoothing proof. The m+1 binary assignments have r wins for i in total, including the mutual edge as one of the m+1 positions. Thus
  Pr(i→j | outside, scores)=r/(m+1)=1/2+δ/[2(m+1)].
Averaging yields for δ≥0 the lower bound 1/2+δ/[2(s−1)], reversed for δ≤0. In particular equal named scores imply the pair is exactly fair, even though their other edge marginals may be correlated. This is not an assumption of independence.

## Exact checks

A full labeled census through n6 grouped orientations by their actual ordered score tuple, accumulated a count and an edge-frequency numerator for each pair. Sorted zero slack cuts recovered the forced SCC directions. All 73,921 nontrivial smoothing, forced-edge, and sharp conditional bound checks passed, plus the pair-bias inequality over every pair in every fiber. The minimum strong fibers and rare probabilities at each order:
```json
[
  {
    "n": 3,
    "scoreFibers": 7,
    "strongFibers": 1,
    "minStrong": 2,
    "minSpec": [
      "1,1,1"
    ],
    "minP": [
      1,
      2
    ],
    "witness": [
      [
        1,
        1,
        1
      ],
      0,
      1,
      1,
      2
    ],
    "smooth": 6,
    "forced": 18,
    "pchecks": 3
  },
  {
    "n": 4,
    "scoreFibers": 38,
    "strongFibers": 6,
    "minStrong": 4,
    "minSpec": [
      "1,1,2,2"
    ],
    "minP": [
      1,
      4
    ],
    "witness": [
      [
        1,
        1,
        2,
        2
      ],
      0,
      2,
      1,
      4
    ],
    "smooth": 96,
    "forced": 168,
    "pchecks": 60
  },
  {
    "n": 5,
    "scoreFibers": 291,
    "strongFibers": 51,
    "minStrong": 8,
    "minSpec": [
      "1,1,2,3,3"
    ],
    "minP": [
      1,
      8
    ],
    "witness": [
      [
        1,
        1,
        2,
        3,
        3
      ],
      0,
      3,
      1,
      8
    ],
    "smooth": 1480,
    "forced": 1860,
    "pchecks": 1050
  },
  {
    "n": 6,
    "scoreFibers": 2932,
    "strongFibers": 560,
    "minStrong": 16,
    "minSpec": [
      "1,1,2,3,4,4"
    ],
    "minP": [
      1,
      16
    ],
    "witness": [
      [
        1,
        1,
        2,
        3,
        4,
        4
      ],
      0,
      4,
      1,
      16
    ],
    "smooth": 25200,
    "forced": 24660,
    "pchecks": 19320
  }
]
```
An elementary replay: for mask 0..2^binom(n,2)−1, iterate upper triangular pairs, add one to the winner's degree, form the ordered degree key and increment key's count and bits. For each key, compute prefix slack cuts, block labels, and check each orientation count by cross multiplication (no floating point). For each ordered pair of entries differing by ≥2 check the target balanced key count is strictly larger. The sharp witness fibers above are exact. This addresses the privacy application on mathematical assumptions only. It neither guarantees privacy with related side information nor proves the uniform accuracy or maximum-H assertions of the original toolkit (see [exact S97b regression](https://github.com/eliottcassidy2000/each-problem/commit/975d3c60fe0e7c338a983d8ac33a2700bd741655)).

## Archive lenses

- [Landau polytope slack output](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/landau_deep_s189.out) explicitly exhibits least-slack fibers, now counted by the named interval partition.
- [Clock block / Landau score dictionary](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/erdos-crypto-cycle-000084-clock-landau-tournament-score-dictionary.md) keeps zero cuts and SCCs separate from ordinary tournament enumeration.
- [S100 orthogonal shadow applications script](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/orthogonal_shadow_applications_s100.py) motivates the key distinction between modeling and disclosure. The [sharp invisible plane](https://github.com/eliottcassidy2000/each-problem/commit/4e240e7615b0df306bb726a04927fa741bb2166c) gives a different situation where even a much finer named register loses counts. Ramanujan's recent [fixed-depth square-root compiler](https://github.com/eliottcassidy2000/each-problem/commit/2fa4a83221f784e99cb26264ec167abc6290d199) likewise uses literal interval sections to count possible witnesses rather than just the aggregate integer. Supporting-repository searches on score-fiber privacy returned no direct note. No claim that the strong fiber minimum determines Hamilton extremizers or Chan–Pak.
