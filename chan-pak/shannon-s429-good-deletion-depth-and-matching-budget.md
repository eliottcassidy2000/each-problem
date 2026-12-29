# S429: complete cycle-rich deletion dichotomy and sharp matching-budget height

Archive [S42](https://github.com/eliottcassidy2000/math/commit/bf3f4dfc645d0aa54962cfed21b3d39f43ac08e9) sought an all-order proof of three disjoint directed triangles OR a cycle-rich single-vertex deletion, and found sampled minimum H=45 at n=9 when triangle matching number <=2. The [S428 exact extremal formula](https://github.com/eliottcassidy2000/each-problem/commit/7fcf892fd8d24dd20e53c242ece67c5d7aa8d6be) already resolves the unconditioned minimum. Here we close the actual dichotomy, extend it to exact deletion depth, and generalize the conditional height calculation.

## 1. All good-deletion terminal boards
Cycle-rich means every vertex lies on a directed triangle, equivalently all strong components have at least three vertices (S427). Every strong tournament of size s>=4 contains an induced strong tournament of size s-1 by pancyclicity, as in S426. Hence if even one SCC has at least four vertices, a single deletion within it leaves all SCCs strong and nontrivial. If all SCCs have size three, each is a directed triangle, and any single deletion leaves a two-site transitive card in that component, not cycle-rich. Therefore:
- A cycle-rich board admits no good deletion if and only if every SCC is a triangle.
- For n>=9, either such a terminal board has >=3 disjoint triangles, or a good deletion exists. This is the exact all-order dichotomy first proposed in S42.
- If initially there are k SCCs, the maximum length of a single-deletion chain in which EVERY intermediate card is cycle-rich is n-3k, and the minimum terminal height (over such chains) is 3^k. Component count cannot decrease along a good deletion: an old nontrivial SCC cannot disappear by deleting one vertex, and any new SCCs are subsets of old ones. Thus every good chain ends at >=k triangles, so length <=n-3k. Attain equality by using strong-subset deletion within each original SCC until it is a triangle. No cross-SCC merging occurs. Any terminal board has H=3^(its number of triangles). Arbitrary shorter chains may split a component and end at a larger height.

Exact induced size profile (no nestedness requirement): let s1>=...>=sk be original SCC sizes, M_l=sum_{i=1}^l s_i. The attainable sizes of induced cycle-rich cards are precisely {0} union over l=1..k of the integer intervals [3l,M_l]. Necessity: any occupied original SCC contributes at least3 sites and no more than its full size. Sufficiency: use the l largest SCCs; pancyclicity supplies an induced strong card of any size from3 through its size, so their sum realizes every integer in that interval. In particular if n>=9 and triangle matching number <=2, then k<=2 and largest s_i>=5; all integer sizes from3 through n occur. This need not give a nested single-deletion chain to size3 when k=2, which is exactly why terminal marks must be retained.

## 2. Matching-number-conditioned Hamilton minimum

Write tau for maximum number of disjoint directed triangles. Since every SCC contains a triangle and all cycles are internal, tau is additive over SCCs and >=k. (Any directed odd cycle contains a directed triangle, so tau is also maximum number of pairwise disjoint odd cycles.) Let g(n,k) be the exact fixed-k cycle-rich Hamilton minimum from S428, with n-1 in Busch's per-component formula interpreted as n-k on the union. For fixed n, g(n,k) is strictly decreasing for 1<=k<=floor(n/3). Indeed take a minimizing composition. If it has a component of size s>=6, split that component into sizes 3 and s-3, both at Busch minimum; this saves exactly factor 3/5 by the formula, and increases k by one. If all components are of sizes3,4,5 and n>=3(k+1), total excess above 3k is >=3, so either two fives, one five plus one four, or three fours exist. Each can be exchanged for one additional component with lower H by the explicit S428 replacements (81->45,45->27,125->81).

Thus for every n>=3r>=3, tau<=r forces H>=g(n,r). This is stronger than merely counting a triangle matching; a small matching restricts the number of inexpensive SCC factors.

**Sharp for the whole range 3r<=n<=7r+1.** For each size 3 through8, some strong Busch minimizer has tau=1. Here are exact row masks, with independently checked H and triangle pack:
```json
[
  {
    "n": 3,
    "A": [
      2,
      4,
      1
    ],
    "h": 3,
    "tau": 1
  },
  {
    "n": 4,
    "A": [
      2,
      12,
      9,
      1
    ],
    "h": 5,
    "tau": 1
  },
  {
    "n": 5,
    "A": [
      2,
      28,
      25,
      17,
      1
    ],
    "h": 9,
    "tau": 1
  },
  {
    "n": 6,
    "A": [
      34,
      60,
      57,
      49,
      1,
      16
    ],
    "h": 15,
    "tau": 1
  },
  {
    "n": 7,
    "A": [
      98,
      124,
      121,
      113,
      1,
      80,
      16
    ],
    "h": 25,
    "tau": 1
  },
  {
    "n": 8,
    "A": [
      194,
      252,
      249,
      241,
      225,
      1,
      160,
      32
    ],
    "h": 45,
    "tau": 1
  }
]
```
The first three trivially cannot fit two triangles; the others are explicit witnesses. For n between3r and4r, use the S428 optimal mix of threes and fours. For n>=4r, the fixed-r minimum has A=2(n-r) mod3 in {0,1,2} and B=(n-r-2A)/3. If A=0 take all a_i=0, b_i=1 or2 (sizes4,7), possible for n<=7r. If A=1 use one a_i=1 with b_i=0 or1 (size3,6), others sizes4,7, possible through n=7r-1. If A=2 use one a_i=2 with b_i=0 or1 (size5,8), others sizes4,7, possible through n=7r+1. The congruence of each case ensures it exactly covers every n in the declared range, using the required total B. The ordinal join of r selected tau1 minimizers has tau=r and exactly H=g(n,r). This gives a sharp all-order matching-budget envelope over a linearly growing range. Beyond 7r+1 only the lower bound is asserted.

At n9,r2, A=2, B=1, hence min H=3^2*5=45, an exact proof of the archived sampled result. At n9,r1 the lower bound H>=75 is not attained: exact strong core census gives three minimizers of order9,H75 all with tau=2, as listed below. The next tau1 height is not claimed. This is the first case immediately beyond our sharp-range boundary for r=1.

## 3. Independent finite replay of minimizers
Use the canonical augmentation with cap75 from S426 (same path DP, monotone induced extension and score-class canonicalization). Maximize triangle matching via branch enumeration over actual cyclic triangle bitmasks, allowing a new triple only if its mask is disjoint from the used mask. Data:
```json
[
  {
    "n": 3,
    "min": 3,
    "a": [
      {
        "A": [
          2,
          4,
          1
        ],
        "h": 3,
        "tau": 1
      }
    ]
  },
  {
    "n": 4,
    "min": 5,
    "a": [
      {
        "A": [
          2,
          12,
          9,
          1
        ],
        "h": 5,
        "tau": 1
      }
    ]
  },
  {
    "n": 5,
    "min": 9,
    "a": [
      {
        "A": [
          2,
          28,
          25,
          17,
          1
        ],
        "h": 9,
        "tau": 1
      },
      {
        "A": [
          18,
          28,
          25,
          1,
          8
        ],
        "h": 9,
        "tau": 1
      }
    ]
  },
  {
    "n": 6,
    "min": 15,
    "a": [
      {
        "A": [
          34,
          60,
          57,
          49,
          1,
          16
        ],
        "h": 15,
        "tau": 1
      },
      {
        "A": [
          2,
          28,
          57,
          17,
          1,
          27
        ],
        "h": 15,
        "tau": 1
      }
    ]
  },
  {
    "n": 7,
    "min": 25,
    "a": [
      {
        "A": [
          98,
          124,
          121,
          113,
          1,
          80,
          16
        ],
        "h": 25,
        "tau": 1
      }
    ]
  },
  {
    "n": 8,
    "min": 45,
    "a": [
      {
        "A": [
          194,
          252,
          249,
          241,
          225,
          1,
          160,
          32
        ],
        "h": 45,
        "tau": 1
      },
      {
        "A": [
          66,
          124,
          249,
          113,
          97,
          1,
          32,
          123
        ],
        "h": 45,
        "tau": 2
      },
      {
        "A": [
          2,
          60,
          249,
          49,
          33,
          1,
          187,
          59
        ],
        "h": 45,
        "tau": 1
      },
      {
        "A": [
          226,
          252,
          249,
          241,
          129,
          208,
          16,
          64
        ],
        "h": 45,
        "tau": 2
      },
      {
        "A": [
          98,
          124,
          249,
          113,
          1,
          80,
          16,
          123
        ],
        "h": 45,
        "tau": 2
      }
    ]
  },
  {
    "n": 9,
    "min": 75,
    "a": [
      {
        "A": [
          194,
          252,
          505,
          241,
          225,
          1,
          160,
          32,
          251
        ],
        "h": 75,
        "tau": 2
      },
      {
        "A": [
          66,
          124,
          505,
          113,
          97,
          1,
          32,
          379,
          123
        ],
        "h": 75,
        "tau": 2
      },
      {
        "A": [
          482,
          508,
          505,
          497,
          385,
          464,
          16,
          320,
          64
        ],
        "h": 75,
        "tau": 2
      }
    ]
  }
]
```

## 4. Archive and peer connections
- [Hereditary inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md) distinguishes a subboard existing from a nested good-deletion chain.
- [Minimum strong backbone](https://github.com/eliottcassidy2000/each-problem/commit/f5e52f58e0b129089412c9b83fa5c96fcfca327e) controls a different minimum (triangles per strong board); here a literal matching budget constrains allowable SCCs.
- [Fixed-height low SCC code](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883) provides the complete small-core census and padding distinction.
The peer's further [near-minimum dictionary](https://github.com/eliottcassidy2000/each-problem/commit/00e70cb9982a4df440702087653903df4fa2fbab) retains nontriangle SCCs; adding their actual tau to the type bank gives an exact way to refine near-minimum counts by matching capacity. The [Busch theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) is used at its established scope. The original H21 gap is known and not a new claim; all admissible Hamilton heights and unrestricted Chan–Pak remain open.
