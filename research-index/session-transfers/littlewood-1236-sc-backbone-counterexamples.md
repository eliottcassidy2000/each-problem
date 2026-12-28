# Transfer 1236 — odd SC backbone is not bipartite or necessarily connected

Source: [Kind-Pasteur March 23 S20do](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/agents/broadcast/archive/MSG-543-from-kind-pasteur-2026-03-23-kind-pasteur-s20do-theorem-.md). The historical inference that a palindromic score multiset forces all scores to have one parity is false, and bipartite does not imply connected. We give an explicit three-class triangle at odd order five and a complete class-graph census through order nine without enumerating all tournaments.

## Correct score-transport dichotomy

For a flip u→v let their original scores be x,y. The new values are x−1,y+1 and the directed triangle count changes by x−y−1 as in the source. If both tournaments are self-converse, their score multisets are symmetric under a↦n−1−a. If x=y+1, the histograms agree and the triangle change is zero. Otherwise the removed multiset {x,y} and added multiset {x−1,y+1} are disjoint, including possible multiplicities, so each multiset must itself be invariant under reflection. Thus x+y=n−1, including the case both equal the midpoint. Therefore every SC-to-SC flip is either score-preserving (Δc₃=0) or has x+y=n−1. For odd n the latter has odd Δc₃, and for even n it has even Δc₃. This proves bipartiteness only of the odd SC subgraph with score-preserving edges discarded. The omitted edges are real, not necessarily loops under isomorphism. For even self-converse n, the triangle count is in fact always even: a reversing involution has no fixed vertex, hence pairs all directed triangles without fixed supports.

## Three explicit classes at n=5

Take bit-mask out-neighbor rows, label sites 0,...,4:
[[26,28,9,16,4],[16,13,9,1,14],[26,24,3,20,4]]
All three have the same named reversing involution i↦4−i in these displayed representatives. Their score vectors are:
[[3,3,2,1,1],[1,3,2,1,3],[3,2,2,2,1]]
The first two share the same symmetric histogram but are different classes (compare their degree-neighbor signatures, or exhaust the 120 permutations). The third has a different score histogram. The three inter-class adjacencies are certified by the following literal single-edge flips followed by relabeling; p maps the labels after the flip to the labels of the target class:
[{"i":0,"j":1,"u":1,"v":2,"p":[1,2,4,3,0]},{"i":0,"j":2,"u":1,"v":3,"p":[0,3,2,1,4]},{"i":1,"j":2,"u":0,"v":1,"p":[2,1,3,4,0]}]
Thus they form a triangle in the induced SC metagraph. The first flip is score-preserving: it reverses 1→2, with scores 3 and 2. This directly refutes the claimed bipartiteness at the first possible odd order above three. Moreover ordinally add k singletons at the beginning and k at the end of each of these three boards. The new three tournaments are self-converse, remain adjacent by the same internal flips, and are pairwise nonisomorphic: the unique ordered list of strongly connected components of a tournament permits cancellation of the common singleton prefixes and suffixes. Thus the odd-order backbone is nonbipartite for every odd n≥5, not merely at one finite level. This padding statement does not claim strong connectivity of the padded boards.

## Exact SC-only class census through nine

Every self-converse tournament has a reversing involution τ (automorphism group of odd order, then Sylow conjugacy as in [transfer 1230](https://github.com/eliottcassidy2000/each-problem/commit/48d103b0b7f7fecf5ecc1a62b634e2f884095b39)). All reversing involutions of a given board are conjugate by its preserving automorphisms. Fix the particular involution τ(i)=n−1−i, m=floor(n/2), ε=n mod2. There are m²+εm independent orientation bits in the τ-fixed full-board space (no Hamilton spine is forced). The centralizer C_Sn(τ) is the wreath product C2 wr S_m (and the center fixed when odd). Two τ-symmetric boards are isomorphic iff they are in the same centralizer orbit: adjust the isomorphism by a target automorphism to send the named involution to itself. Thus this smaller space represents every SC class exactly once per centralizer orbit.

Algorithm:
1. Partition all unordered pairs into τ-orbits; use one orientation bit per orbit, comparing in ascending label order. Anti-reversal plus index reversal means the reflected bit is equal to the first. Generate the 2^m m! permutations in the centralizer by pair permutations and independent pair swaps, and precompute their induced signed bit permutations.
2. Label every mask in the 2^(m²+εm) space by the first unclassified representative's full centralizer orbit. The class count agrees with exact twisted Burnside (see transfer 1228).
3. For every class representative and every unordered arc e, flip it and test whether the resulting tournament has an anti-involution. For odd n try any site of midpoint score as its fixed center; for either parity recursively pair unused vertices i,j of complementary scores, requiring all already assigned pairs and the center to carry reversed orientations under the partial involution. If no assignment works, discard the flipped board. If one works, relabel all its pairs to the canonical τ and read its stored centralizer class index.
4. Deduplicate actual unordered class-pair edges, excluding loops. Score-neutral and changing edges cannot both join a particular pair of classes, because their triangle-count difference is a class invariant. Compute connected components and bipartiteness by BFS.

This visits 2^20=1,048,576 τ-symmetric masks at n9, 2^16 at n8, rather than 2^36 arbitrary tournaments at n9. The anti-involution search is complete since it enumerates every possible paired assignment of compatible degree, checks each newly assigned edge against all existing pairs and finally has assigned every vertex; reversed antipodal arcs themselves hold automatically. There is no assumed connectivity or bipartiteness criterion in the algorithm. The results:
[
  {
    "n": 5,
    "classes": 8,
    "edges": 12,
    "sameParity": 3,
    "bip": false,
    "components": {
      "8": 1
    }
  },
  {
    "n": 6,
    "classes": 12,
    "edges": 13,
    "sameParity": 13,
    "bip": true,
    "components": {
      "12": 1
    }
  },
  {
    "n": 7,
    "classes": 88,
    "edges": 174,
    "sameParity": 30,
    "bip": false,
    "components": {
      "88": 1
    }
  },
  {
    "n": 8,
    "classes": 176,
    "edges": 319,
    "sameParity": 319,
    "bip": false,
    "components": {
      "8": 2,
      "16": 2,
      "24": 1,
      "32": 1,
      "72": 1
    }
  },
  {
    "n": 9,
    "classes": 2752,
    "edges": 5843,
    "sameParity": 260,
    "bip": false,
    "components": {
      "16": 62,
      "32": 8,
      "48": 2,
      "80": 1,
      "208": 1,
      "1120": 1
    }
  }
]
For n5..7 an independent ordinary full-mask isomorphism census yields the same SC class counts and edges (12,13,174); n3 has 2 classes and 1 edge, n4 has 2 classes and 1 edge. At n8 the seven sizes are 72,32,24,16,16,8,8 as in the archived component count, not seven identical objects. At n9 the correct class count is 2752, not the archive's 1848, and there are **75 components**, sizes 62×16,8×32,2×48,80,208,1120. The 5843 distinct SC–SC edges include 260 score-neutral ones. Thus the source's predicted connectedness at 9 fails decisively. The seven components at 8 have no established group identification with Fano lines; their unequal sizes and the 75 components at nine explicitly disprove a naïve perpetuation of the seven-state analogy.

This completes the finite censuses and general nonbipartiteness counterexample. It does not establish an all-order component formula, nor prove that the component counts are divisible by any particular power of two outside the exact computed bank. Compare [corrected SC Burnside count](https://github.com/eliottcassidy2000/each-problem/commit/6715a4ca17cb914d9d6a15c88f9bcbff160033b7), [the blue fixed-reversal silent law](https://github.com/eliottcassidy2000/each-problem/commit/48d103b0b7f7fecf5ecc1a62b634e2f884095b39), and [the pure-blue class classification](https://github.com/eliottcassidy2000/each-problem/commit/47c43396d5b6fd33f24e49cc637ea3311e71b751). The class graph tested here is the induced SC–SC graph under arbitrary single flips; it is not the fixed-grid blue-line graph.
