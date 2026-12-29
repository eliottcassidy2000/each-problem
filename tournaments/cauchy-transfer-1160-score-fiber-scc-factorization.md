# Score-neutral metagraph fibers: exact SCC factorization in both labeled and quotient conventions

Transfer 1160, [Opus S195](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a). The archive reports 3,18,117,1018 score-fiber components and 2,16,64,368 isolated tournaments at orders 3..6. These are **labeled** counts, not isoclass metagraph counts. We distinguish them, extend both to order seven, and give all-order generating identities.

A score-neutral one-arc flip i→j is legal if and only if d_i=d_j+1. It swaps the two scores; mere absolute difference ≤1 is insufficient. For fixed sorted scores, Landau's equality cuts at prefix k (sum=C(k,2)) specify precisely the SCC boundaries: all cross arcs from the remaining vertices into the k lowest-score sites. Hence the score sequence factors uniquely as an ordered list of the score sequences of its strong components, with the appropriate shifts. Distinct SCC score ranges do not overlap. A cross-component flip can be neutral only when the two components are consecutive and are both singletons. Indeed the higher component would need an internal sink, the lower component an internal source, impossible in any nontrivial strongly connected tournament. Intermediate components add to the gap.

## Isoclass quotient

In the simple class graph, swapping two consecutive singleton components leaves the identical isoclass. Every other neutral edge lies inside one fixed strong component, and the local sorted score remains fixed. Consequently the whole score fiber of an ordinal join is *exactly the Cartesian product of its component score fibers*, including all vertices and adjacencies. Isomorphisms preserve the order of SCCs, so no extra permutation of components is allowed.

For each of three statistics: total number of connected components over all score fibers; total isolated classes (one-vertex components); and number of connected score fibers, let a_n be the total and b_n be its restriction to strongly connected n-tournaments (including the singleton); a_0=1. Then each satisfies

a_n = sum_{k=1..n} b_k a_(n-k), equivalently A(x)=1/(1-B(x)).

For the first statistic this is because component counts multiply for Cartesian products. For isolated vertices both factors must be isolated. For connected fibers both factors must be connected. Exact exhaustive class census extends the archive:

```json
[
  {
    "n": 1,
    "scoreFibers": 1,
    "classes": 1,
    "totalComp": 1,
    "iso": 1,
    "conn": 1,
    "strongFibers": 1,
    "strongComp": 1,
    "strongIso": 1,
    "strongConn": 1,
    "maxComp": 1
  },
  {
    "n": 2,
    "scoreFibers": 1,
    "classes": 1,
    "totalComp": 1,
    "iso": 1,
    "conn": 1,
    "strongFibers": 0,
    "strongComp": 0,
    "strongIso": 0,
    "strongConn": 0,
    "maxComp": 1
  },
  {
    "n": 3,
    "scoreFibers": 2,
    "classes": 2,
    "totalComp": 2,
    "iso": 2,
    "conn": 2,
    "strongFibers": 1,
    "strongComp": 1,
    "strongIso": 1,
    "strongConn": 1,
    "maxComp": 1
  },
  {
    "n": 4,
    "scoreFibers": 4,
    "classes": 4,
    "totalComp": 4,
    "iso": 4,
    "conn": 4,
    "strongFibers": 1,
    "strongComp": 1,
    "strongIso": 1,
    "strongConn": 1,
    "maxComp": 1
  },
  {
    "n": 5,
    "scoreFibers": 9,
    "classes": 12,
    "totalComp": 9,
    "iso": 7,
    "conn": 9,
    "strongFibers": 3,
    "strongComp": 3,
    "strongIso": 1,
    "strongConn": 3,
    "maxComp": 3
  },
  {
    "n": 6,
    "scoreFibers": 22,
    "classes": 56,
    "totalComp": 22,
    "iso": 11,
    "conn": 22,
    "strongFibers": 7,
    "strongComp": 7,
    "strongIso": 0,
    "strongConn": 7,
    "maxComp": 12
  },
  {
    "n": 7,
    "scoreFibers": 59,
    "classes": 456,
    "totalComp": 72,
    "iso": 32,
    "conn": 53,
    "strongFibers": 21,
    "strongComp": 34,
    "strongIso": 14,
    "strongConn": 15,
    "maxComp": 47
  }
]
```

All three convolution identities hold at each n≤7. Contrary to the labeled counts, **all score fibers of the isoclass graph are connected through order six** (9 at five and 22 at six). At seven, 53 of the 59 are connected, total components72, isolated classes32. This is the first quotient disconnect. The largest component contains47 classes. This is not a claim that the score/H process is Markov (the earlier counterexample remains).

## Labeled graph: the extra singleton-run rule

Now labels are fixed. Every maximal consecutive run of singleton SCCs with r sites can reorder freely by neutral adjacent transpositions (its graph is the usual permutohedron). It cannot exchange vertices with a nontrivial SCC. Each nontrivial SCC has its own labeled neutral fiber marked by its allocated vertex set. Thus labeled component counts for a prescribed decomposition are the multinomial allocation factor n!/(product of nontrivial block factorials and singleton-run factorials) times the product of the strong block component counts. Each singleton run gives a single connected component.

Let F(x) be the exponential generating function of total labeled fiber components including the empty object, S(x) that of the strong nontrivial labeled fiber components (orders≥3). The unique word is alternating nontrivial blocks separated by arbitrary singleton runs (possibly length zero). Then

F=e^x/(1-e^x S).

For isolated labeled orientations a singleton run must have length at most one (if r≥2 it has an adjacent swap); strong blocks must each be isolated. Therefore with strong nontrivial isolated EGF I,

G=(1+x)/(1-(1+x)I).

These identities give exact compositional decompression of the old OEIS-style statistics without implying new submissions. A connected labeled fiber is either the transitive score family (one singleton run) or a connected strong fiber: every decomposition with at least two blocks/runs has at least two distinct label allocations between which no neutral move passes. The rank-one SCC-boundary cut is a physical restriction, not a probabilistic score approximation.

Exhaustive labeled BFS through order7 below (strong nontrivial coefficients extracted by the exact EGF inversions S=e^-x−1/F and I=1/(1+x)−1/G):

```json
[
  {
    "n": 1,
    "comp": 1,
    "iso": 1,
    "conn": 1,
    "maxComp": 1,
    "strongComp": 0,
    "strongIso": 0
  },
  {
    "n": 2,
    "comp": 1,
    "iso": 0,
    "conn": 1,
    "maxComp": 2,
    "strongComp": 0,
    "strongIso": 0
  },
  {
    "n": 3,
    "comp": 3,
    "iso": 2,
    "conn": 1,
    "maxComp": 6,
    "strongComp": 2,
    "strongIso": 2
  },
  {
    "n": 4,
    "comp": 18,
    "iso": 16,
    "conn": 2,
    "maxComp": 24,
    "strongComp": 1,
    "strongIso": 0
  },
  {
    "n": 5,
    "comp": 117,
    "iso": 64,
    "conn": 3,
    "maxComp": 280,
    "strongComp": 26,
    "strongIso": 24
  },
  {
    "n": 6,
    "comp": 1018,
    "iso": 368,
    "conn": 6,
    "maxComp": 8640,
    "strongComp": 245,
    "strongIso": 0
  },
  {
    "n": 7,
    "comp": 60175,
    "iso": 35456,
    "conn": 8,
    "maxComp": 233520,
    "strongComp": 51340,
    "strongIso": 32768
  }
]
```

At n=7 the labeled graph has 60,175 components, 35,456 isolated labels, 8 connected score fibers and largest component 233,520 labels. This independently reproduces the old 3..6 counts exactly and distinguishes them sharply from the corresponding quotient graph. Neither convention gives a scalar sufficient Markov read.

Replay: enumerate labeled masks with bit1 for i→j. For each BFS state recompute degrees and traverse only edges i→j with d_i=d_j+1 (flip bit). For the quotient use class identifiers obtained by all vertex relabelings, as in [1159](https://github.com/eliottcassidy2000/each-problem/commit/89853d9a962a5e74953ea804ff8f2c4e336bb800), keep distinct neighbors only and group by sorted scores. Extract strong sequences by strict proper Landau inequalities. All arithmetic integer; no extrapolation of the exact counts beyond order7. No Chan-Pak or Gilbreath proof claimed.
