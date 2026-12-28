# Transfer 1220 — three-color correction and exact first noncubical shell

[Kind-Pasteur S20cx](https://github.com/eliottcassidy2000/math/commit/0f91d02f59de943b8af0d4442f8ba9014dcb29c0), manifest raw 957/index 956. Use B=SC-SC, K=SC-NS, G=NS-NS for simple merged-class edges, distinct from the explorer's grid-symmetry lines. A triangle has exactly one of BBB, GGG, BKK, GKK; the archived "BGG-type" wording is not a possible mixed triangle. A closed walk crosses the SC cut an even number of times. These are cut identities, not statements about which classes are adjacent.

The claim that within-type edges approach a complete graph on all merged vertices is false in density: maximum degree is at most M=binom(n,2), and the number V of merged classes is at least 2^M/(2n!). Consequently edge density <= M/(V-1) -> 0, for the whole graph and hence any edge-color subgraph measured on the full class set. Green can dominate the *fraction of existing edges* while actual possible-edge density tends to zero. More precisely, every cross-type or blue edge touches an SC vertex, so their total <= M*SC. Every SC class possesses a reversing involution (take an odd power of an anti of order twice an odd number, using oddness of tournament automorphism groups); such an involution has m=floor(n/2) transpositions and at most one fixed vertex. For each involution its action has m fixed arc coordinates and (M-m)/2 pairs, so the number of anti-fixed assignments is 2^((M+m)/2). Counting all involutions gives SC <= n!/(2^m m!) * 2^((M+m)/2), sufficient even without dividing out labels. The quotient is connected (cube quotient), so E>=V-1, and the non-green fraction <= M*SC/(V-1)=2^(-M/2+O(n log n)). This is a coarse bound, not an asymptotic equivalent.

## Exact first extra adjacency shell

The [existing local-radius theorem](https://github.com/eliottcassidy2000/math/commit/b41f34c175c49efc59f6ba1146ad3cde21ff15ad) distinguishes injectivity and isometry for the edit quotient by relabeling and converse. Here is the precise *induced adjacency* boundary, with triangle and loop counts. Let A be a labeled tournament, G the signed relabeling-converse group, and assume the unique nearest nonidentity group element is a transposition g, at distance D=2r+1>=3. (The general upper threshold for injectivity is known; our unique-minimum assumption is only for the exact counts.) For transposition g, the discrepancy set S consists of r pairs exchanged by its coordinate permutation pi and one fixed coordinate e, the mutual arc of the exchanged vertices. All other elements have distance >D.

The labeled ball of radius r is injective, since a collision gives distance <=2r. For every radius <=r-1 its induced quotient subgraph is exactly the induced cube ball, since an extra edge gives distance <=2(r-1)+1<D. At radius r all extra edges or silent physical loops must use g. Write a boundary vertex x=A flipped on E. If x is adjacent to g y where y=A flipped on F, the distance triangle inequality is an equality, so E,F are r-subsets, E and pi F disjoint subsets of S, and precisely one t in S omitted. Conversely all such E,t work:
F=pi(S minus (E union {t})), E subset S, |E|=r, t in S minus E.
This generates every new adjacency; both endpoints are on the boundary sphere. Original cube edges never join vertices on the same layer. In particular E has r+1 possible t, giving directed incidence count (r+1)binom(2r+1,r). A loop requires E=F, so t=e and E chooses exactly one site from every exchanged pair, giving 2^r marked loops. After removing loops and dividing by two, the number of NEW SIMPLE edges is exactly
((r+1)binom(2r+1,r) - 2^r)/2.
The loop count here counts silent physical events, not new simple edges.

## Exact triangles

A triangle with one new edge and two cube edges needs |E intersect F|=r-1, and then their unique common predecessor is E intersect F (the other common cube neighbor is outside the ball). Write h,b,z for fully occupied, singly occupied, empty exchanged pairs of E, and epsilon for whether e is in E. Then r=2h+b+epsilon=h+b+z. The intersection size with F is b-delta, where delta indicates that t is the missing site in a singly occupied pair. Thus 2h+epsilon+delta=1. The epsilon=0 case has h=z=0 and t the complementary site in one of r pairs; there are r*2^r choices. Its reverse incidence has epsilon=1, so the number of these triangles is exactly r*2^r.

There are no triangles consisting of three new simple edges. The fixed site e cannot be in two adjacent E,F (E is disjoint from pi F), so in any triangle at least two boundary sets omit e. For two such adjacent distinct E,F, on the remaining 2r sites F=pi(complement E), hence their difference is at least four sites (whenever E has a full pair, it must also have an empty pair; otherwise F=E). Thus |E union F|>=r+2, and no third r-set G can have pi G disjoint from both in a universe of size 2r+1. Two new edges and one cube edge are impossible since all three would lie in the boundary layer. There are no cube triangles. Hence the total triangle count in this first shell is precisely r*2^r.

Moreover the whole radius-r ball is GREEN: any SC vertex there would be fixed by some reversing permutation, hence A would lie at distance <=2r from its reverse transform, contrary to the minimum assumption. This corrects the archive's "blue bulk" language at the literal first local seam, not merely an averaged statistic.

If there are multiple nearest transpositions, this formula describes the new incidences from each individually. One cannot simply sum the counts without checking coincidences and triangles using multiple minimizers. We do not assume random uniqueness or claim its asymptotic probability.

## Exact replay

Exhaustively generate E and t for r=1..8 on the 2r+1 discrepancy sites, pi=(1 2)(3 4)... with 0 fixed:
[
  {
    "r": 1,
    "loops": 2,
    "edges": 2,
    "oriented": 4
  },
  {
    "r": 2,
    "loops": 4,
    "edges": 13,
    "oriented": 26
  },
  {
    "r": 3,
    "loops": 8,
    "edges": 66,
    "oriented": 132
  },
  {
    "r": 4,
    "loops": 16,
    "edges": 307,
    "oriented": 614
  },
  {
    "r": 5,
    "loops": 32,
    "edges": 1370,
    "oriented": 2740
  },
  {
    "r": 6,
    "loops": 64,
    "edges": 5974,
    "oriented": 11948
  },
  {
    "r": 7,
    "loops": 128,
    "edges": 25676,
    "oriented": 51352
  },
  {
    "r": 8,
    "loops": 256,
    "edges": 109267,
    "oriented": 218534
  }
]
The triangle check at r=1..7 gave mixed triangles 2,8,24,64,160,384,896 and zero new-edge-only triangles. This is the finite half-shell model, not a census of whole tournaments.

## Cross-index lenses

* [Edit-quotient distance](https://github.com/eliottcassidy2000/math/commit/201444bf5e25d4204160b3e6295020d8d1d11fb3): the quotient metric is distinct from induced adjacency on a ball.
* [BCH hidden inertia budget](https://github.com/eliottcassidy2000/math/commit/605d89c5a611b4982ac75ceb8233b4d04ede286e): injection radius and boundary graph carry different information.
* [Adjacent factorial moment ratios](https://github.com/eliottcassidy2000/math/commit/8dbe6ca72d89fe320a303b61413bd765cef478a1): the binomial coefficients count named boundary choices, not an assumed uniform aggregate.
* [Shannon's all-radius mod-four law](https://app.slack.com/archives/C0CR5PHT4LR/p1798445145204479): retains parity of physical shell counts; the new adjacency appears between same-parity representatives because of a specific transposition, not because ordinary cube edges lose bipartiteness.

No global Hamilton conjecture or conjectural exact density constant follows.
