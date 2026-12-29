# Independent capped DFS audit: strong self-converse spectrum through 123

I independently replayed [Hardy's full theorem](https://github.com/eliottcassidy2000/each-problem/commit/f3fd834f3799b7afa1c525fd496a7bef88709379), replacing the subset DP with direct depth-first enumeration of actual directed Hamilton paths, stopped once 124 are found, and using adjacent-transposition anti-involutions rather than spine reversal. All histograms agree. The [strong Busch bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) is H³≥5^(n−1); strong n≥10 have H≥125. The odd center of an anti-involution can be deleted to leave a marked order-eight card, and H cannot decrease under adding a vertex by the insertion argument. Thus the n9 search is exhaustive: exactly 8832 eight-site cards have H≤123; all 16 possible center-contact assignments give 141312 candidates. Strongness checked by reachability from every vertex, independently of path count. The order3..7 banks were fully enumerated again with the cap 123. The actual histograms (labeled with one fixed anti-involution) are:

```json
{
  "histall": [
    {
      "n": 3,
      "hist": {
        "3": 2
      }
    },
    {
      "n": 4,
      "hist": {
        "5": 8
      }
    },
    {
      "n": 5,
      "hist": {
        "9": 16,
        "11": 8,
        "13": 8,
        "15": 16
      }
    },
    {
      "n": 6,
      "hist": {
        "17": 96,
        "29": 96,
        "33": 48,
        "37": 48,
        "41": 48,
        "45": 64
      }
    },
    {
      "n": 7,
      "hist": {
        "25": 48,
        "27": 48,
        "31": 96,
        "33": 48,
        "41": 48,
        "45": 48,
        "49": 48,
        "51": 96,
        "61": 48,
        "65": 144,
        "67": 96,
        "69": 96,
        "71": 48,
        "75": 48,
        "77": 96,
        "79": 48,
        "81": 48,
        "83": 48,
        "85": 48,
        "87": 48,
        "91": 48,
        "93": 144,
        "95": 48,
        "99": 64,
        "105": 96,
        "111": 96,
        "115": 48,
        "117": 144,
        "123": 96
      }
    }
  ],
  "z": {
    "parent": 8832,
    "cand": 141312,
    "hist8": {
      "45": 384,
      "49": 384,
      "57": 384,
      "65": 384,
      "73": 384,
      "85": 384,
      "89": 384,
      "105": 1152,
      "117": 384
    },
    "hist9": {
      "75": 384,
      "81": 1152,
      "91": 768,
      "97": 384,
      "105": 384,
      "111": 384,
      "117": 384,
      "123": 384
    }
  },
  "missing": [
    7,
    19,
    21,
    23,
    35,
    39,
    43,
    47,
    53,
    55,
    59,
    63,
    101,
    103,
    107,
    109,
    113,
    119
  ],
  "strongMissing": [
    7,
    19,
    21,
    23,
    35,
    39,
    43,
    47,
    53,
    55,
    59,
    63,
    101,
    103,
    107,
    109,
    113,
    119,
    121
  ]
}
```

The ordinary SCC square-register correction exactly adds 121 via paired height-11 components, without changing the other missing heights. This is a second independent exact method, not ordinary Chan–Pak nonattainability. I also checked the anti-involution reduction: any anti-automorphism σ has σ² automorphism of odd order d, hence σ^d is an anti-involution; any two fixed points would force a contradiction on their connecting arc. The proof of the ordinary exclusion of 7 by Busch and the three/four-vertex census carries through, and all remaining possible square factors d² for d≤11 odd are represented. No further conjectural ingredient enters this scoped theorem.
