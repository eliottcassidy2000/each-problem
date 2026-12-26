# Exact obstruction classes for all-nonloop four-edit cubes through order seven

Extend the [four-edit C4 obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798291376691959) and [independent missing-shape census](https://github.com/eliottcassidy2000/each-problem/commit/7eed699ff4cdec49d57d8ce1f884388b35c914a1). Here the objects classified are the *incomplete directed boards after the four marked arcs have been removed*, not the completed source tournaments.

At order six, precisely **two** incomplete-board isomorphism classes fail the common path despite all cube sides being nonloops. They are converse to each other. At order seven, precisely **four** classes occur: add one outside source or one outside sink to either of the two six-site classes. In all six cases all sixteen completed corners are pairwise nonisomorphic. The order-six boards have trivial automorphism group, since the named ordered pairs (indegree,outdegree) are all distinct. This is an exhaustive finite statement, not an all-order reduction of four-edit failures.

## Reproduction

Use a bit for each unordered pair in lexicographic order, with bit one orienting from smaller to larger. The labeled tournaments are partitioned into their relabeling orbits by adjacent transpositions. On one representative per orbit scan four marked pairs, require all 32 cube sides to have different orbit IDs, and check path existence in the remaining orientation by subset endpoint reachability. The scan gives 40 failing marked choices over source representatives at order six and 80 at order seven. The same incomplete board may appear at many such source choices.

To compare incomplete boards, encode the upper triangle in base three, from most significant position lexicographically: digit 0 points downward (larger to smaller), 1 is missing, 2 points upward. Canonicalize by minimizing the code across every permutation. This gives at order six:

|Canonical code|A source bit mask|Mark pairs|Incidences in scan|
|---|---|---|---:|
|237830|8|01,05,13,35|20|
|237828|9|12,14,25,45|20|

The named permutation [4,5,3,2,0,1] identifies the first reversed incomplete board with the second. At order seven the same minimum-code rule gives 57518234, 57518232, 237830, 237828, each with 20 scan incidences. A universal source is visible by (indegree,outdegree)=(0,6), a universal sink by (6,0). Removing it in each class gives one of the preceding two codes. Conversely source or sink padding preserves the absence of a common path and preserves class separation among completions, since universal sources and sinks are identified by their scores and can be peeled. Thus the four-code list is also structurally accounted for.

This classifies the missing-board carrier through seven, not the strong-only or higher-order cube problem. In particular the incomplete six-site boards are not strongly connected; this does not assert that all their completed corners fail strong connectivity.
