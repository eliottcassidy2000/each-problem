# Transfer 614 — Opus S67b: pointwise quartic dominance

[Archive S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) proposed that integrated Walsh energy dominance proves pointwise extremality. These are different assertions: an L2 bound on the cube does not bound the sign of every contrast. We extend the finite quartic maximum test and compute the correct relative pointwise margin.

Write H(x)=sum W_K chi_K(x)/2^m with W the unnormalized FWHT of exact Hamilton path counts on all skew circulant orientations (mask bit i-1 chooses +i rather than -i, reversing this convention globally does not change H). Define Q=degree-four part, D_Q=Q(0)-Q(x), D_H=H(0)-H(x). At p=13,17,19, D_Q vanishes exactly on the scalar orbit of the interval board; elsewhere it is strictly positive. At p=19 the quartic maximizing orbit has 18 elements; exact maximum numerator over 512 is 6083294950360. The quartic/quadratic integrated energy ratio is 14.588957440855443, but the direct bound of interest is (D_Q-D_H)/D_Q.

For p=13,17,19 the largest adverse ratio on noninterval masks is respectively 0.683491, 0.101075, 0.054296 (rounded up). Thus all remaining degrees together use at most 5.43% of the quartic pointwise surplus at order19. This is an exact rational comparison, not an all-prime bound. Multiplication of the quartic term by any coefficient > the maximum ratio preserves strict interval optimality with other Walsh terms unchanged. The full degree-four energy alone cannot furnish such a statement.

Exact integers (all q,total,adverse multiplied by 2^m):
```json
{
  "13": {
    "min": {
      "i": 58,
      "q": 323232,
      "total": 522496,
      "adverse": -199264
    },
    "worst": {
      "i": 52,
      "q": 1277536,
      "total": 404352,
      "adverse": 873184
    },
    "ratio": 0.683490719635298,
    "den": 64,
    "offorbit": 52
  },
  "17": {
    "min": {
      "i": 248,
      "q": 14351491392,
      "total": 15726221824,
      "adverse": -1374730432
    },
    "worst": {
      "i": 238,
      "q": 41255707712,
      "total": 37085820416,
      "adverse": 4169887296
    },
    "ratio": 0.10107419136060802,
    "den": 256,
    "offorbit": 240
  },
  "19": {
    "min": {
      "i": 480,
      "q": 1262806137328,
      "total": 2868942614528,
      "adverse": -1606136477200
    },
    "worst": {
      "i": 494,
      "q": 8341965588208,
      "total": 7889036760064,
      "adverse": 452928828144
    },
    "ratio": 0.05429521655954194,
    "den": 512,
    "offorbit": 494
  }
}
```
Reproduction: enumerate H via Held-Karp path DP, or for translation-invariant boards enumerate paths starting at 0 and multiply by n; then apply FWHT twice, zeroing all non-four-bit masks in the second transform. For each mask q=Qnum[0]-Qnum[x], total=2^m*(H[0]-H[x]), adverse=q-total. Compare ratios by integer cross multiplication (BigInt). 
Finite energy records:
```json
{
  "7": {
    "start": 0,
    "max": 0,
    "min": 0,
    "hits": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "ratio": 0,
    "E": {
      "1": "0",
      "2": "2352",
      "3": "0"
    }
  },
  "11": {
    "start": -354.75,
    "max": 591.25,
    "min": -354.75,
    "hits": [
      2,
      29
    ],
    "ratio": 0.18848114169215086,
    "E": {
      "1": "0",
      "2": "379843200",
      "3": "0",
      "4": "71593280",
      "5": "0"
    }
  },
  "13": {
    "start": 16891.875,
    "max": 16891.875,
    "min": -24786.125,
    "hits": [
      0,
      7,
      9,
      12,
      21,
      26,
      37,
      42,
      51,
      54,
      56,
      63
    ],
    "ratio": 4.4246688936068965,
    "E": {
      "1": "0",
      "2": "185202865536",
      "3": "0",
      "4": "819461358144",
      "5": "0",
      "6": "0"
    }
  },
  "17": {
    "start": 124999242.625,
    "max": 124999242.625,
    "min": -59815369.125,
    "hits": [
      0,
      15,
      28,
      38,
      51,
      74,
      85,
      109,
      146,
      170,
      181,
      204,
      217,
      227,
      240,
      255
    ],
    "ratio": 11.941772016882117,
    "E": {
      "1": "0",
      "2": "10492790347194551296",
      "3": "0",
      "4": "125302510147138698240",
      "5": "0",
      "6": "53745218566522303488",
      "7": "0",
      "8": "0"
    }
  },
  "19": {
    "start": 11881435449.921875,
    "max": 11881435449.921875,
    "min": -4891283821.578125,
    "hits": [
      0,
      15,
      56,
      73,
      102,
      115,
      149,
      170,
      210,
      301,
      341,
      362,
      396,
      409,
      438,
      455,
      496,
      511
    ],
    "ratio": 14.588957440855443,
    "E": {
      "1": "0",
      "2": "213863882682311061929280",
      "3": "0",
      "4": "3120051082588337380393440",
      "5": "0",
      "6": "1652130289829240689287744",
      "7": "0",
      "8": "566431514094182332176",
      "9": "0"
    }
  }
}
```
The archive's proposed monotone ratio is supported through p19, but no all-order sign or monotonicity proof follows. The direct hyperplane margin is the target for future work, not variance dominance alone.
