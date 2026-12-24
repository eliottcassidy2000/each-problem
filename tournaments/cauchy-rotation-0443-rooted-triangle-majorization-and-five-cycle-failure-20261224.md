# S64 transfer 443: rooted localization is exact for triangles, fails already at length five

Source [S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5). The archived chain from additive energy and spectral concentration to cycle localization needs a named proof rather than replacing simple cycles by closed walks.

## Universal rooted triangle majorization
In any regular tournament of odd order n=2m+1, fix root u. Let J_3(u,v) count directed triangles containing both u and v, v!=u. The multiset of 2m such entries is majorized by (1,1,2,2,...,m,m); this is attained at every root of the cyclic interval tournament. Equality of sorted vectors holds exactly when both the out-neighbor and in-neighbor induced tournaments at u are transitive.

Proof. Put O=N^+(u), I=N^-(u), each of size m. For x in O the triangle count is the number of outgoing arcs from x into I, hence J_3=m-d^+_O(x). For y in I it is the number of incoming arcs from O, hence J_3=m-d^-_I(y). For an arbitrary tournament on m vertices, the sum of the k largest outdegrees is at most binom(k,2)+k(m-k), since the internal arcs of those k vertices contribute binom(k,2), while arcs out of the set contribute at most k(m-k). Its score vector is majorized by (0,...,m-1), and so is its complement m minus that vector by (1,...,m). Apply to both shores, then concatenate (equivalently apply every convex function to both shores). Equality of the concatenated sorted vectors forces equality of sum of squares on both shores. In fact
 
 2 sum_{r=1}^m r² - sum_{v!=u} J_3(u,v)² = 2(c_3(O)+c_3(I)).
 
This follows from sum binom(d^+,2)=binom(m,3)-c_3 on each shore; the total degrees are fixed, so their square deficits are twice the respective cyclic triangle numbers. Thus equality iff both shores have no directed triangle. In a tournament absence of directed triangles is equivalent to transitivity. On the interval circle both shores really are intervals with a transitive ordering. The inequality applies rootwise, without circulancy or primality. For a DRT all J_3=(m+1)/2, the minimum under convex functions. For a circulant the exact expression is J_3(0,v)=m-|S intersect(S+v)|. This isolates the correct difference correlation, rather than confusing it with the sum convolution.

## The tempting next step fails
For rooted simple 5-cycles compare the vector J_5(u,v)/J_5(u,u), v!=u, of conditional inclusion probabilities for a uniformly sampled rooted 5-cycle. It has common total 4. The interval board does NOT universally majorize this vector, even within prime circulants. Small exact witness at p=11:
- interval S={1,2,3,4,5}, J_5=[220,78,84,87,91,100,100,91,87,84,78];
- S={1,2,4,5,8}, J_5=[250,98,114,88,95,105,105,95,88,114,98].
The largest normalized entry of the second board is 114/250 > 100/220 (strict comparison by 25080>25000). Thus a rootwise normalized majorization law fails at length 5 even though the triangle law is exact. This does not decide the archived full Hamilton extremal conjecture. Among all 2640 labelled regular seven-vertex tournaments, 1440 fail the corresponding interval-majorization at fixed root 0; mask 22066 in lexicographic pairs (bit=1 means i->j for i<j) is one such witness with rooted vector [25,15,20,16,16,16,17] vs interval [20,13,13,14,14,13,13].

## Exact circulant replay
For each skew set, deduplicate by the smallest bitmask among all nonzero multipliers. DFS simple directed paths from 0 with 5 distinct vertices and close to 0; every rooted cycle counted exactly once. For each visited set increment its vertex labels. Sort nonroot entries and compare cumulative sums by integer cross multiplication, no floating point.
```json
[
  {
    "p": 7,
    "base": [
      20,
      13,
      13,
      14,
      14,
      13,
      13
    ],
    "N": 2,
    "fail": 0
  },
  {
    "p": 11,
    "base": [
      220,
      78,
      84,
      87,
      91,
      100,
      100,
      91,
      87,
      84,
      78
    ],
    "N": 4,
    "fail": 1,
    "first": {
      "S": [
        1,
        2,
        8,
        4,
        5
      ],
      "j": [
        250,
        98,
        114,
        88,
        95,
        105,
        105,
        95,
        88,
        114,
        98
      ],
      "prefix": 1
    }
  },
  {
    "p": 13,
    "base": [
      490,
      140,
      152,
      159,
      165,
      174,
      190,
      190,
      174,
      165,
      159,
      152,
      140
    ],
    "N": 6,
    "fail": 2,
    "first": {
      "S": [
        12,
        11,
        3,
        4,
        5,
        6
      ],
      "j": [
        530,
        152,
        180,
        205,
        192,
        166,
        165,
        165,
        166,
        192,
        205,
        180,
        152
      ],
      "prefix": 3
    }
  },
  {
    "p": 17,
    "base": [
      1680,
      343,
      373,
      394,
      410,
      425,
      443,
      468,
      504,
      504,
      468,
      443,
      425,
      410,
      394,
      373,
      343
    ],
    "N": 16,
    "fail": 4,
    "first": {
      "S": [
        16,
        15,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      "j": [
        1840,
        353,
        453,
        491,
        480,
        473,
        509,
        474,
        447,
        447,
        474,
        509,
        473,
        480,
        491,
        453,
        353
      ],
      "prefix": 13
    }
  },
  {
    "p": 19,
    "base": [
      2760,
      492,
      534,
      565,
      589,
      610,
      632,
      659,
      695,
      744,
      744,
      695,
      659,
      632,
      610,
      589,
      565,
      534,
      492
    ],
    "N": 30,
    "fail": 5,
    "first": {
      "S": [
        18,
        17,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "j": [
        2980,
        502,
        638,
        678,
        665,
        661,
        708,
        748,
        698,
        662,
        662,
        698,
        748,
        708,
        661,
        665,
        678,
        638,
        502
      ],
      "prefix": 16
    }
  },
  {
    "p": 23,
    "base": [
      6380,
      905,
      977,
      1034,
      1080,
      1119,
      1155,
      1192,
      1234,
      1285,
      1349,
      1430,
      1430,
      1349,
      1285,
      1234,
      1192,
      1155,
      1119,
      1080,
      1034,
      977,
      905
    ],
    "N": 94,
    "fail": 11,
    "first": {
      "S": [
        22,
        21,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      "j": [
        6720,
        921,
        1141,
        1183,
        1154,
        1138,
        1222,
        1294,
        1354,
        1418,
        1339,
        1276,
        1276,
        1339,
        1418,
        1354,
        1294,
        1222,
        1138,
        1154,
        1183,
        1141,
        921
      ],
      "prefix": 20
    }
  }
]
```
A count of failing orbit types is listed, not a claim about all n. The 5-cycle DFS proof uses paths with no repeated vertices; trace alone can give unmarked totals (closed 5-walks in a tournament are simple) but not the normalized joint profiles. Closed 6-walks are the first length with a repeated directed triangle, an important scope correction to the archived general walk discussion.

Archive lenses: [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61), [marked Hamilton observer tilt](https://github.com/eliottcassidy2000/each-problem/commit/f59a74104692e93c67da01c9eb72d9631296d11d). Peer [DRT deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/06a13406f11bfddca4d47bfe0b6bf06cefd341bb) recovers low cycle incidences but distinguishes them from actual arcs; here an exact shore-score chart at length three cannot substitute for the rooted five-cycle chart. No all-degree or global proof.
