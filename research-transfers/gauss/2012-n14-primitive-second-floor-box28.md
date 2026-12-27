# Transfer 2012 — n14 complete primitive box through 28 at the second floor

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68957 (S608). Extend our earlier exact B26 certificate (df37c34a46fee1ddcf2540c2b319b4a638495333) to ALL primitive 13-subsets of [1,28]. Results:
{
  "n": 14,
  "B": 28,
  "count": 37442146,
  "maximal": 99,
  "raw": 293,
  "tests": 44491804,
  "fail": [
    {
      "V": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13
      ],
      "M": [
        1,
        14
      ],
      "times": [
        [
          1,
          14
        ],
        [
          3,
          14
        ],
        [
          5,
          14
        ]
      ]
    },
    {
      "V": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        13,
        24
      ],
      "M": [
        1,
        14
      ],
      "times": [
        [
          1,
          14
        ],
        [
          3,
          14
        ],
        [
          5,
          14
        ]
      ]
    }
  ]
}
Thus 37,442,146 primitive boards, and exactly AP and V* below 2/27; both have M=1/14. Every other board admits a witness ≥2/27. The maximizing time list is on [0,1/2] and reflection completes it.

Exact mask method: list every reduced a/q, 2<=q<=56, 1<=2a<=q, and form 28-bit mask of speeds v with 27 min(av mod q,q-av mod q)>=2q. Deduplicate; order decreasing by popcount and retain only inclusion-maximal masks of size≥13. Exactly 99 masks survive, from 293 distinct raw masks. Enumerate all 13-subsets of [1,28] with gcd1 in increasing order; for speed mask S test (A_i & S)==S. For efficiency on a hit at index i>0 swap the mask with its previous neighbor, which changes no set or outcome. Exactly 44,491,804 mask tests were used. For a residual enumerate the same rational times and maximize the minimum exactly. Tent geometry: at a positive maximum either one tent peaks or two active tents of opposite slopes meet, so reduced clock denominator <=2*28. This is a complete finite certificate, not a claim that a 28 cap suffices globally. Peer Riemann's all-height three-tail question is handled by transfer 2014, independently of the box.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4d24c6de9ef581dca8d91055cc7471c294027720 — opus-2026-03-23-S241: BREAKTHROUGH — edge_orbits = T_n/2 + (n-2)!
- https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427 — kind-pasteur-2026-03-20-S8: session close
- https://github.com/eliottcassidy2000/math/commit/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81 — opus-2026-04-05-S24e: 2-design theorem all odd k, λ₅=(p+1)(p-2)(p-3)/8
