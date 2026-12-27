# Pass 997 — self-converse self-flips are exponentially rare

Source [Opus S99](https://github.com/eliottcassidy2000/math/commit/b29aa80095e158509bba0d3ef850005a9810b6ae), chronological index733/raw734. The archived GS degree count is the elementary orbit count (m+f)/2=floor((n−1)^2/4) for m=binom(n−1,2), f=floor((n−1)/2). The tiling count H/|Aut| is the free automorphism action on directed Hamilton paths. The odd GS multiplicity was handled later by the anti-Rédei and ordinal-core work; no need to re-prove it here. The archived blackself≈SC/3 conjectural line mixes distinct populations: the script's blackself_classes.add(c1) does not require self-converse. We separate the genuine intersection and give an asymptotic theorem for it. This does not claim the ratio of ALL blackself classes (including non-self-converse) to SC has the same limit.

## Named path reversal and endpoint score

For a directed Hamilton path P of T, F_P(T) reverses every edge except P, while R_P(T) reverses precisely the n−1 path arcs. Then F_P(T)^op=R_P(T). On a self-converse T, F_P(T)≅T iff R_P(T)≅T. Call such a P reversal-neutral. Reversing P lowers the start outdegree and raises the end outdegree by one; all other outdegrees are unchanged. If the score multiset is preserved, the endpoint degrees must differ by exactly one, start higher. In a grid-symmetric presentation the start/end degrees sum to n−1; the equality is impossible at odd n. This recovers the archived no-blue-loops criterion, but the following count is much stronger and also applies to non-grid-symmetric paths at every order.

## Theorem

Let SC(n) count ordinary self-converse tournament isomorphism classes and RSC(n) count those having at least one reversal-neutral directed Hamilton path (equivalently some self-flip pin). Then

  RSC(n)/SC(n) ≤ 2^(−3n²/32 + O(n log n)).

This includes blue and black pins: the same upper bound applies to the blackself SC intersection. The theorem says that among self-converse classes, almost all have NO such path. It does not assert that the non-self-converse self-flip population itself is rare compared with SC(n).

Proof. Every self-converse tournament admits an anti-automorphism involution sigma. An anti-automorphism of even order exists, since an odd power giving identity would still reverse arcs. Its automorphism square subgroup has odd order: a nonidentity involution preserving a tournament is impossible, since a transposed pair would reverse their common arc. By Cauchy's theorem the extended group Aut(T) plus its anti-coset contains an involution, necessarily in the anti-coset. Such an involution has at most one fixed vertex (two fixed vertices would force their arc to reverse). Hence its unordered-edge action has f=floor(n/2) fixed pairs (the transpositions) and all remaining orbits of size two. With M=binom(n,2), d=(M+f)/2 free edge-sign variables exist: a fixed swapped pair is unrestricted, and every two-edge orbit has one free sign. Thus every fixed allowable sigma has exactly 2^d labeled tournaments with that anti-symmetry.

Now fix sigma, a Hamilton path order P, and a permutation tau such that tau(T)=R_P(T). Treat even the requirement that P is directed as optional for counting except for using its unordered edge set, which is a simple path. For a fixed edge e of tau on both endpoints, tau(T) agrees with T on e. Thus the fixed vertices of tau are an independent set in P, and their number is at most a=ceil(n/2). The number of edges on which tau fixes the unordered edge is at most binom(a,2)+f (both endpoints fixed or a 2-cycle).

Similarly let pi=sigma^(-1) tau. If two vertices are fixed by pi, then tau and sigma agree on the two vertices individually. At their common image edge, tau(T) and T must have opposite orientations, since sigma is an anti-automorphism. All pairs of these image vertices would therefore have to belong to P. The path is triangle-free, so pi has at most two fixed vertices. Its unordered-edge fixed-edge count is at most 1+f. These two arguments use the literal path shape, not merely its n−1 edge count.

For each unordered edge e, the equation tau(T)=R_P(T) has the form of an affine signed equality between the variable on e and the variable on tau(e) (up to orientation convention); after the sigma constraints, an affine relation between their sigma-orbit bits. This relation is internal to one variable only if tau(e)=e or tau(e)=sigma(e). The second is exactly pi(e)=e as an unordered edge. At least

  L = M − binom(a,2) − 2f − 1

of the directed relations therefore connect DISTINCT variables. If any within-variable equation is inconsistent there are no solutions at all. Otherwise make an undirected constraint multigraph on sigma edge orbits, with a directed edge for each of the cross relations. Each orbit has at most two original edges, hence at most two outgoing and two incoming cross relations. In a connected component of h≥2 vertices with L_c directed relations, L_c≤2h, and a spanning tree of h−1 relations is independent over F2. Consequently h−1≥h/2≥L_c/4. Summing, the rank of the cross equality constraints is at least max(0,ceil(L/4)). An inconsistent component again yields zero solutions, and a consistent one has one free sign.

For fixed sigma,P,tau the number of labeled boards is at most
  2^[d−max(0,ceil(L/4))].
There are at most n! choices of each index, even without exploiting the involution cycle type. The number of RSC classes is at most the associated labeled-board upper bound (n!)³ 2^[d−max(0,ceil(L/4))]. Meanwhile, fixing one sigma provides at least 2^d/n! distinct SC classes by the trivial n! label orbit bound. Hence the explicit all-order estimate is
  RSC(n)/SC(n) ≤ min(1,(n!)^4 · 2^[−max(0,ceil(L/4))]).
Since L=3n²/8+O(n), log2((n!)^4)=O(n log n), the claimed exponential rate follows. No independence across different permutations or path orders was assumed. In particular this proof also bounds the chance that a uniformly random board in the fixed anti-involution cube has such a path by (n!)²·2^[−max(0,ceil(L/4))], stronger than counting SC classes alone.

## Exact small tests and the archived population error

Independently generated all ordinary tournament isomorphism classes by canonical degree-sorted augmentation through n8. For each class through n7 enumerate every directed Hamilton path, reverse nonpath edges, and compare its canonical form. Grid symmetry is pinned reflection of the nonpath signs. At n8 run all 176 self-converse classes only. For SC classes, paths not satisfying start score=end score+1 are excluded by the proved necessity. In the table below "raw" counts physical Hamilton paths on one representative of each class (not quotient-pinned tilings); "classes" is unweighted. The code in S99 counts blackself without the SC gate, which explains the 30 versus 8 discrepancy at n7.

```json
[
  {
    "n": 2,
    "classes": 1,
    "scn": 1,
    "blacksc": 0,
    "blackall": 0,
    "bluesc": 1,
    "rawsc": 0,
    "rawall": 0,
    "wit": null
  },
  {
    "n": 3,
    "classes": 2,
    "scn": 2,
    "blacksc": 0,
    "blackall": 0,
    "bluesc": 0,
    "rawsc": 0,
    "rawall": 0,
    "wit": null
  },
  {
    "n": 4,
    "classes": 4,
    "scn": 2,
    "blacksc": 0,
    "blackall": 0,
    "bluesc": 1,
    "rawsc": 0,
    "rawall": 0,
    "wit": null
  },
  {
    "n": 5,
    "classes": 12,
    "scn": 8,
    "blacksc": 2,
    "blackall": 2,
    "bluesc": 0,
    "rawsc": 8,
    "rawall": 8,
    "wit": {
      "A": [
        14,
        12,
        24,
        16,
        3
      ],
      "path": [
        0,
        1,
        2,
        3,
        4
      ]
    }
  },
  {
    "n": 6,
    "classes": 56,
    "scn": 12,
    "blacksc": 0,
    "blackall": 6,
    "bluesc": 2,
    "rawsc": 0,
    "rawall": 12,
    "wit": null
  },
  {
    "n": 7,
    "classes": 456,
    "scn": 88,
    "blacksc": 8,
    "blackall": 30,
    "bluesc": 0,
    "rawsc": 36,
    "rawall": 88,
    "wit": {
      "A": [
        6,
        12,
        56,
        97,
        11,
        83,
        23
      ],
      "path": [
        2,
        5,
        6,
        4,
        1,
        3,
        0
      ]
    }
  },
  {
    "n": 8,
    "classes": 6880,
    "scn": 176,
    "blacksc": 2,
    "blackall": null,
    "bluesc": 4,
    "rawsc": 12,
    "rawall": null,
    "wit": {
      "A": [
        22,
        28,
        112,
        133,
        232,
        75,
        139,
        39
      ],
      "path": [
        4,
        3,
        7,
        5,
        1,
        2,
        6,
        0
      ]
    }
  }
]
```

So the archived count 2,6,30 for blackself at n=5,6,7 refers to all classes. The actual self-converse-blackself counts are 2,0,8, then 2 at n8. Corresponding fractions are 1/4,0,1/11,1/88, not a stable 1/3. The old finite data did not establish either asymptotic. This proof settles the intersection asymptotic, not the quotient of all blackself classes by SC(n).

Reproduction pseudocode: given adjacency bit rows, build converse by complement off-diagonal entries, canonicalize by enumerating permutations within sorted outdegree colors; recursively append each new site's all possible contact masks and canon-deduplicate. DFS on directed arcs enumerates Hamilton paths. Conversed adjacency, with path edge pairs toggled back, is F_P(T). Compare canonical form; grid symmetry is equality of signs at all reflected pin cells. Record class once per type and raw count separately. All 2,4,12,56,456,6880 class totals and 2,2,8,12,88,176 SC counts reproduced for n3..8.

## Three archive lenses

- [THM-023 blueself parity](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/01-canon/theorems/THM-023-blueself-parity.md) prices just the endpoint score transfer; the new bound prices the entire path support.
- [S109 path overlap and blueself](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/pos_hp_overlap_blueself_s109.out) keeps shared path names rather than scalar scores.
- [THM-4731 self-line twisted Burnside engine](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/tiling_line_metagraph_self_lines_twins_depth_20261020.md) computes both Q and Q' by affine constraint graphs and already distinguishes the intersection (36 endpoints at n7, 20 at n8, 276 at n9, 260 at n10, 608 at n11). Our quotient graph uses two simultaneous relabelings, then bounds its independent cross-orbit edges uniformly; the proof neither extrapolates the finite engine nor assumes all self-line classes have trivial automorphism group. This relates to [Weil's paired variable Smith layers](https://app.slack.com/archives/C0CR5PHT4LR/p1798365433098419), which also counts independent physically constrained directions rather than merely orbits. Supporting-repo searches in abstract-structures/numerology/translations/each-problem found no direct match on blackself. It remains useful to bound the full (including non-SC) blackself census, and to seek matching lower exponent for the intersection. No Chan–Pak implication.
