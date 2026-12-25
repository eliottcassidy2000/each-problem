# Twenty-six consecutive prime-count tournament orders, through 28

The [width-six frontier compiler](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a) extends the [order 25 chain](https://github.com/eliottcassidy2000/each-problem/commit/b842ec777ba78b7072afaf408c13de34f950b9f7) by three rungs, using exact BigInt state counts:

|order|new backward port|Hamilton paths|peak frontier states|
|---:|---:|---:|---:|
|26|12|52141951964471|52543|
|27|23|112795914145007|52543|
|28|24|278581040754131|52543|

The order-26 count independently agrees with [Parmenides' full port bank](https://github.com/eliottcassidy2000/each-problem/commit/cc80e6e1cb04ef91c546a5e68b8ff05cafb8320d). The precise construction is the directed triangle followed by port list `0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10,12,23,24`. Each addition preserves strong connectivity. All three primes are rigorously certified recursively: for each N below, the prime factorization of N−1 and an element of multiplicative order N−1 are provided. Start with 2. Modular exponentiation verifies a^(N−1)=1 mod N and a^((N−1)/q)≠1 mod N for each prime q dividing N−1. Hence order N−1 divides φ(N), forcing N prime.

```json
{
  "3": {
    "factors": [
      [
        2,
        1
      ]
    ],
    "a": "2"
  },
  "5": {
    "factors": [
      [
        2,
        2
      ]
    ],
    "a": "2"
  },
  "7": {
    "factors": [
      [
        2,
        1
      ],
      [
        3,
        1
      ]
    ],
    "a": "3"
  },
  "11": {
    "factors": [
      [
        2,
        1
      ],
      [
        5,
        1
      ]
    ],
    "a": "2"
  },
  "13": {
    "factors": [
      [
        2,
        2
      ],
      [
        3,
        1
      ]
    ],
    "a": "2"
  },
  "17": {
    "factors": [
      [
        2,
        4
      ]
    ],
    "a": "3"
  },
  "19": {
    "factors": [
      [
        2,
        1
      ],
      [
        3,
        2
      ]
    ],
    "a": "2"
  },
  "23": {
    "factors": [
      [
        2,
        1
      ],
      [
        11,
        1
      ]
    ],
    "a": "5"
  },
  "41": {
    "factors": [
      [
        2,
        3
      ],
      [
        5,
        1
      ]
    ],
    "a": "6"
  },
  "47": {
    "factors": [
      [
        2,
        1
      ],
      [
        23,
        1
      ]
    ],
    "a": "5"
  },
  "67": {
    "factors": [
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        11,
        1
      ]
    ],
    "a": "2"
  },
  "83": {
    "factors": [
      [
        2,
        1
      ],
      [
        41,
        1
      ]
    ],
    "a": "2"
  },
  "89": {
    "factors": [
      [
        2,
        3
      ],
      [
        11,
        1
      ]
    ],
    "a": "3"
  },
  "101": {
    "factors": [
      [
        2,
        2
      ],
      [
        5,
        2
      ]
    ],
    "a": "2"
  },
  "113": {
    "factors": [
      [
        2,
        4
      ],
      [
        7,
        1
      ]
    ],
    "a": "3"
  },
  "809": {
    "factors": [
      [
        2,
        3
      ],
      [
        101,
        1
      ]
    ],
    "a": "3"
  },
  "941": {
    "factors": [
      [
        2,
        2
      ],
      [
        5,
        1
      ],
      [
        47,
        1
      ]
    ],
    "a": "2"
  },
  "997": {
    "factors": [
      [
        2,
        2
      ],
      [
        3,
        1
      ],
      [
        83,
        1
      ]
    ],
    "a": "7"
  },
  "1619": {
    "factors": [
      [
        2,
        1
      ],
      [
        809,
        1
      ]
    ],
    "a": "2"
  },
  "2713": {
    "factors": [
      [
        2,
        3
      ],
      [
        3,
        1
      ],
      [
        113,
        1
      ]
    ],
    "a": "5"
  },
  "3217": {
    "factors": [
      [
        2,
        4
      ],
      [
        3,
        1
      ],
      [
        67,
        1
      ]
    ],
    "a": "5"
  },
  "7477": {
    "factors": [
      [
        2,
        2
      ],
      [
        3,
        1
      ],
      [
        7,
        1
      ],
      [
        89,
        1
      ]
    ],
    "a": "2"
  },
  "12101": {
    "factors": [
      [
        2,
        2
      ],
      [
        5,
        2
      ],
      [
        11,
        2
      ]
    ],
    "a": "3"
  },
  "12953": {
    "factors": [
      [
        2,
        3
      ],
      [
        1619,
        1
      ]
    ],
    "a": "3"
  },
  "35759": {
    "factors": [
      [
        2,
        1
      ],
      [
        19,
        1
      ],
      [
        941,
        1
      ]
    ],
    "a": "11"
  },
  "699463": {
    "factors": [
      [
        2,
        1
      ],
      [
        3,
        3
      ],
      [
        12953,
        1
      ]
    ],
    "a": "3"
  },
  "36474181": {
    "factors": [
      [
        2,
        2
      ],
      [
        3,
        1
      ],
      [
        5,
        1
      ],
      [
        17,
        1
      ],
      [
        35759,
        1
      ]
    ],
    "a": "10"
  },
  "3501521377": {
    "factors": [
      [
        2,
        5
      ],
      [
        3,
        1
      ],
      [
        36474181,
        1
      ]
    ],
    "a": "10"
  },
  "52141951964471": {
    "factors": [
      [
        2,
        1
      ],
      [
        5,
        1
      ],
      [
        997,
        1
      ],
      [
        7477,
        1
      ],
      [
        699463,
        1
      ]
    ],
    "a": "26"
  },
  "633684910927": {
    "factors": [
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        2713,
        1
      ],
      [
        3217,
        1
      ],
      [
        12101,
        1
      ]
    ],
    "a": "3"
  },
  "112795914145007": {
    "factors": [
      [
        2,
        1
      ],
      [
        89,
        1
      ],
      [
        633684910927,
        1
      ]
    ],
    "a": "5"
  },
  "27858104075413": {
    "factors": [
      [
        2,
        2
      ],
      [
        3,
        2
      ],
      [
        13,
        1
      ],
      [
        17,
        1
      ],
      [
        3501521377,
        1
      ]
    ],
    "a": "5"
  },
  "278581040754131": {
    "factors": [
      [
        2,
        1
      ],
      [
        5,
        1
      ],
      [
        27858104075413,
        1
      ]
    ],
    "a": "2"
  }
}
```

Verification pseudocode: for each N recursively verify all listed distinct factors q, multiply q^e to recover N−1, and check the two modular exponentiation conditions above. The certificate was generated by exact trial factoring and checked with BigInt modular powering. No probable-prime assertion is being used as proof.

This gives 26 consecutive size levels from 3 through 28. It is still only finite coverage, not a proof of infinitely many prime Hamilton counts or of Chan–Pak.
