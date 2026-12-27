# Transfer 2138 — minimum one-tie strong founders for H=7 and H=21

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69047 (S681). A tie is a missing unordered edge, not a pair of opposite arcs. A Hamilton path is a sequence using only present directed edges. The archived forbidden values 7,21 become attainable with one tie. We supply exact strong isomorphism-class multiplicities at their first orders.

Fix the missing edge {0,1}. Enumerate all 2^(C(n,2)−1) remaining orientations, use subset DP for H, and canonicalize under permutations preserving the unordered pair {0,1}. Since every isomorphism must preserve the sole missing pair, this is an exact canonicalization; conversely every one-tie class is relabelable to this fixed pair. The finite replay output (row masks use bit j for arc i→j):
{
  "5": {
    "n": 5,
    "target": 7,
    "total": 60,
    "classes": 5,
    "strong": 5,
    "hist": {
      "9,9": 2,
      "9,13": 2,
      "9,15": 1
    },
    "example": {
      "A": [
        16,
        4,
        1,
        7,
        14
      ],
      "strong": true,
      "Hs": [
        9,
        9
      ]
    }
  },
  "6": {
    "n": 6,
    "target": 21,
    "total": 576,
    "classes": 12,
    "strong": 12,
    "hist": {
      "25,31": 2,
      "29,33": 2,
      "25,33": 2,
      "23,41": 2,
      "25,43": 2,
      "29,37": 2
    },
    "example": {
      "A": [
        40,
        12,
        17,
        4,
        11,
        30
      ],
      "strong": true,
      "Hs": [
        25,
        31
      ]
    }
  }
}
The complete tournament maxima at orders 4,5 are 5,15 (known small census). Since deletion cannot increase path count, H7 requires n>=5 and H21 n>=6 with any number of missing edges. The explicit rows in the replay attain those minima, and no complete tournament has these counts by the prior exclusion. Thus one tie is exactly the minimum, and there are 5 and 12 strong one-tie isomorphism classes at the respective minimum orders. Every counted class at those orders is strong.

Reproducibility: for each mask on ordered pairs i<j other than 01, set the one indicated arc or its reverse. Initialize dp[1<<i,i]=1; for every i in S and present i→j with j∉S add dp[S,i] to dp[S∪{j},j]. H=sum terminal counts. For the target H minimize the binary adjacency code over 2(n−2)! permutations preserving the missing pair. Test strong connectivity by forward/reverse reachability at vertex0. Record the two H counts after filling the tie in either direction, sorted so orientation naming introduces no duplicate. The exact labeled counts with a fixed missing pair are 60 and 576; unrestricted labeled count multiply by C(n,2). These are finite counts, not an enumeration at all orders.

Ordinal singleton padding yields one-tie witnesses for every n>=5 or n>=6 respectively without changing H. This does not preserve strong connectivity above the minimal orders and does not establish a general one-tie coverage theorem for all odd values. The distinct completion pairs also show that one tie erases different amounts of Hamilton path information depending on its physical contact.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b — kind-pasteur-2026-06-14-S2: LRC PZ route improved by diagnosis - THM-504 (|T|=3 correction conditionally convergent: signed converges ~0.205/0.95, absolute diverges log; almost-Sid
- https://github.com/eliottcassidy2000/math/commit/6f21f0645cd67f3d8998dd21a93bcff25faebf9a — opus-2026-07-09-S186 (cont.2): discharge hR0 in lrc14_from_momentfloor_nodes (via lrc14_from_witness_floor -> lonely_of_Mreach_ge); document that {hMoment,hpartA} is BLOCKED by opa
- https://github.com/eliottcassidy2000/math/commit/b9d29da1ba69a9e1a4cdd9a1b61674146c035ed6 — mac-mini-2026-06-29-S33: HYP-3594 -- THE TRUTH across all ~17 frames = a single ODD CYCLE (apex p-cycle C_p; value 4cos^2(3pi/7)=2+lambda_min(C_7), identity=odd cycle in R-odd cycl
