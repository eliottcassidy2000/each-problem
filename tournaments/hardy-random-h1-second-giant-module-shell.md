# Second giant-module shell of random tournament H1

Source [KPS S43](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67249-L67291) studies absolute H1, bad vertices, and relative lifting. Using the [integral H1 classification and first rare-event shell](https://github.com/eliottcassidy2000/each-problem/commit/ef68f08e581d2db9899b63386b30d03ffcc6d161), the next asymptotic term is explicit:

    P(H1(T_n)=Z) =
      choose(n,2) 4^{−(n−2)}
      + 3 choose(n,3) 2^{8−3n}
      + o(n³ 2^{−3n}).

Here T_n is the uniform labeled tournament, not the uniform isomorphism-class model.

## Exact second shell

The leading event is a cyclic quotient on modules of sizes n−2,1,1. For n>=7 the next event consists of exactly one cyclic quotient on modules of sizes n−3,2,1. Any four-site strongly connected tournament has exactly one proper nontrivial module pair: there are 24 labeled strong orientations, and choosing one of the six pairs, either internal arc, and either cyclic quotient orientation produces four distinct possibilities per pair. Uniqueness also follows from the direct four-vertex tournament census.

If a nonzero-H1 quotient has a module M of size n−3, contract just M. The resulting four sites must support nonzero H1 by the classification (equivalently the original cyclic quotient can have at most four sites, and any two-site external block becomes one of the six module pairs). The four-site strong quotient has a pair module. If that pair includes M, the board already lies in the first shell. Otherwise the pair is wholly outside M, giving sizes n−3,2,1.

For a fixed M, choose the singleton among the three external sites (3 ways) and the cyclic direction (2 ways). These fix 3(n−3)+2 cross arcs and leave all internal edges arbitrary. Thus the probability per M is 6·2^{−3(n−3)−2}=3·2^{8−3n}. Distinct M are disjoint events for n>=7: in a cyclic composition of three blocks, every proper module is contained in one block. To see this, a set intersecting two blocks but not the third is distinguished by any vertex in the third; one intersecting all three but missing a vertex is distinguished by that vertex since its orientations to the two other blocks are opposite. Thus the three blocks are the maximal proper modules. The largest is unique. This also proves disjointness from the first shell.

## Remaining large deviations

As in the first-shell proof, H1=Z implies a partition into nonempty modules with a locally transitive cyclic quotient. If the largest block has size n−t>n/2 and t>=4, its module condition alone has probability 2^{−t(n−t−1)}. For 4<=t<=n/8 the binomial-weighted union bound is O(n^4 2^{−7n/2+4}); for n/8<=t<n/2 the exponent is quadratic in n. If all blocks have size at most n/2, the first-shell proof gives 2^{−n²/8+O(n log n)}. Both are little-o of n³2^{−3n}.

This proves the second term. The relative ratio of the two shells is exactly (n−2)2^{4−n}. The new shell is not a correction to Littlewood's revival probability (H1 of a deletion with zero H1 parent); that is a different event.

## Reproducible small core check

On four vertices enumerate the 64 orientations. Check strong connectivity by reachability, and verify which two-site subsets are seen uniformly by both exterior sites. Exactly 24 are strong; each has one such pair, with four boards per pair. Of these, for a fixed contracted site M, precisely 12 put the module pair entirely outside M. The count is therefore an exact local certificate, not a fitted asymptotic.

Compare [root-marked relative H1](https://github.com/eliottcassidy2000/each-problem/commit/72f5aa4d3a5b3887892667b3887169b67b47374c): the second shell has one cyclic-apex singleton rather than the two in the first. In fact, under the H1 classification the difference between twice the absolute H1 probability and the expected number of cyclic-apex sites has leading term exactly this second shell. All other nonzero-H1 cases contribute at most twice their smaller probability (there can be at most two apex roots for n>=4 by the cyclic block argument). No unrestricted H2 consequence.
