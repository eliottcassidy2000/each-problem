# Transfer 574 — replace the three-cycle cascade by a finite SCC kernel

Source: [S116h2](https://github.com/eliottcassidy2000/math/commit/f5e8ccd04864c784eb0b283dfb32e67f5332baab), which proposes a three-cycle overlap cascade. Sharing a vertex need not mean using distinct incident arcs; the argument as written is not a proof. The impossibility of H=7,21 is already known (e.g. [Grinberg lecture 12](https://darijgrinberg.gitlab.io/t/22s/lec12.pdf#page=5)). Here is a different all-order finite kernel, with exact marked small-H spectrum and a reproducible census. It does not establish unrestricted Chan–Pak.

For a tournament T, H is the number of directed Hamilton paths. Write the nontrivial strong component sizes as n_i>=3, and N=sum n_i. The condensation is a transitive tournament. Every Hamilton path must traverse the components in that order and is an arbitrary concatenation of their Hamilton paths. Thus H=prod H_i, and singleton components can be deleted without changing H. Every strong component has c_l >= n_i-l+1 directed l-cycles for 3<=l<=n_i (Moon's strong subtournament theorem, [original](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/5D7CCBE66AB07BB3F90F771D1CD3CD08/S0008439500052875a.pdf/on-subtournaments-of-a-tournament.pdf)). The odd-cycle formula H=sum_{vertex-disjoint odd cycle packs P}2^{|P|} implies H_i >= B(n_i) := 1+2 floor((n_i-1)^2/4), simply keeping empty and singleton packs. This lower bound alone excludes a strong H=7 except sizes 3,4, where H=3,5. Products cannot make 7.

## Global kernel (no strong hypothesis on T)
For H>=33, N <= floor(1+sqrt(2H-1)). In fact H>=B(N) except the precise component size multisets (3,3), (3,4), (3,3,3), where actual H=9,15,27 respectively. Proof:

* For a,b>=4, B(a)B(b)>=B(a+b). Write x=a-1,y=b-1. B(a)>=(x^2+1)/2, B(b)>=(y^2+1)/2, B(a+b)<=((x+y+1)^2+2)/2. The difference after multiplication by 4 is D=(x^2+1)(y^2+1)-2(x+y+1)^2-4. D increases in each variable on x,y>=3 and D(4,3)>0; at x=y=3 the exact B(4)^2=B(8)=25.
* For b>=5, B(3)B(b)>=B(b+3) since with y=b-1>=4 the lower-minus-upper bound is (y-4)(y+1)>=0.
* If there is already a size >=5, merge it with every other block. Otherwise there are only 3s and 4s. Two 4s merge to 8; one 4 and at least two 3s merge to 10 using 5*3^2=45>=B(10)=41; four 3s merge to 12 using 3^4=81>=B(12)=61. Thereafter merge all remaining blocks. The only failing multisets are the listed exceptions, with exact H from the unique strong types on 3 and 4 sites. Empty and singleton cases are interpreted directly.
* For H>=33 those exceptions cannot occur. B(N)>=((N-1)^2+1)/2, yielding the bound. This is a finite decision algorithm for *each given H*: enumerate at most N vertices after removing singleton SCCs, with no assumption of size bounds from the unmarked ambient order. It is not an efficient algorithm or a proof of coverage of every permitted integer.

## Exact small spectrum and component profiles through 31

If H<=31, each nontrivial component has order <=8 (B(9)=33). Every tournament admits a directed Hamilton path, so relabel any one to 0->1->...->n-1. Enumerate the 2^binom(n-1,2) remaining bits. A proper initial prefix cut with no backward arc is equivalent to nonstrongness: any SCC separation has this form since the spine traverses components in order. For each bitword compute c3=binom(n,3)-sum binom(outdegree,2). Reject if c3+sum_{odd 5<=l<=n}(n-l+1)>15. Count paths by subset DP truncated at 32. Thus no H<=31 is dropped, and every accepted representative is strong. Counts are **marked-spine charts**, not isomorphism counts.

```json
[
  {
    "n": 3,
    "boards": 2,
    "passes": 1,
    "counts": {
      "3": 1
    },
    "examples": {
      "3": 0
    }
  },
  {
    "n": 4,
    "boards": 8,
    "passes": 5,
    "counts": {
      "5": 5
    },
    "examples": {
      "5": 0
    }
  },
  {
    "n": 5,
    "boards": 64,
    "passes": 50,
    "counts": {
      "9": 18,
      "11": 11,
      "13": 13,
      "15": 8
    },
    "examples": {
      "9": 0,
      "11": 4,
      "13": 2,
      "15": 10
    }
  },
  {
    "n": 6,
    "boards": 1024,
    "passes": 903,
    "counts": {
      "15": 30,
      "17": 34,
      "19": 38,
      "23": 92,
      "25": 50,
      "27": 18,
      "29": 116,
      "31": 62
    },
    "examples": {
      "15": 1,
      "17": 0,
      "19": 9,
      "23": 2,
      "25": 21,
      "27": 18,
      "29": 4,
      "31": 10
    }
  },
  {
    "n": 7,
    "boards": 32768,
    "passes": 22238,
    "counts": {
      "25": 25,
      "27": 81,
      "29": 58,
      "31": 62
    },
    "examples": {
      "25": 39,
      "27": 3,
      "29": 1,
      "31": 0
    }
  },
  {
    "n": 8,
    "boards": 2097152,
    "passes": 19359,
    "counts": {},
    "examples": {}
  }
]
```

The exact list of possible multisets of pairs (component H, component size) follows by multiplying only the observed strong counts (singleton factors omitted):

```json
{
  "1": [
    []
  ],
  "3": [
    [
      [
        3,
        3
      ]
    ]
  ],
  "5": [
    [
      [
        5,
        4
      ]
    ]
  ],
  "9": [
    [
      [
        3,
        3
      ],
      [
        3,
        3
      ]
    ],
    [
      [
        9,
        5
      ]
    ]
  ],
  "11": [
    [
      [
        11,
        5
      ]
    ]
  ],
  "13": [
    [
      [
        13,
        5
      ]
    ]
  ],
  "15": [
    [
      [
        3,
        3
      ],
      [
        5,
        4
      ]
    ],
    [
      [
        15,
        5
      ]
    ],
    [
      [
        15,
        6
      ]
    ]
  ],
  "17": [
    [
      [
        17,
        6
      ]
    ]
  ],
  "19": [
    [
      [
        19,
        6
      ]
    ]
  ],
  "23": [
    [
      [
        23,
        6
      ]
    ]
  ],
  "25": [
    [
      [
        5,
        4
      ],
      [
        5,
        4
      ]
    ],
    [
      [
        25,
        6
      ]
    ],
    [
      [
        25,
        7
      ]
    ]
  ],
  "27": [
    [
      [
        3,
        3
      ],
      [
        3,
        3
      ],
      [
        3,
        3
      ]
    ],
    [
      [
        3,
        3
      ],
      [
        9,
        5
      ]
    ],
    [
      [
        27,
        6
      ]
    ],
    [
      [
        27,
        7
      ]
    ]
  ],
  "29": [
    [
      [
        29,
        6
      ]
    ],
    [
      [
        29,
        7
      ]
    ]
  ],
  "31": [
    [
      [
        31,
        6
      ]
    ],
    [
      [
        31,
        7
      ]
    ]
  ]
}
```

In particular 21 is absent: there is no strong 21 and the only proper nontrivial factorization 3*7 would require forbidden 7. The other odd values through 31 all occur. No strong board of order 8 has H<=31; for H=27 the nontrivial size can be 6,7,8,9 (the three C3s). The full profile, not just its product, records the actual support budget.

## Replay (Python 3, exact integer operations)
```python
from math import comb
from functools import lru_cache
from collections import Counter
for n in range(3,9):
    chords=[(i,j) for i in range(n) for j in range(i+2,n)]
    full=(1<<n)-1
    tally=Counter(); examples={}; passed=0
    extra=sum(n-l+1 for l in range(5,n+1,2))
    for m in range(1<<len(chords)):
        A=[1<<(i+1) if i<n-1 else 0 for i in range(n)]
        for k,(i,j) in enumerate(chords):
            if (m>>k)&1: A[i]|=1<<j
            else: A[j]|=1<<i
        c3=comb(n,3)-sum(comb(a.bit_count(),2) for a in A)
        if c3+extra>15: continue
        if any(not any(A[j]&((1<<k)-1) for j in range(k,n))
               for k in range(1,n)): continue
        passed+=1
        @lru_cache(None)
        def F(S,v):
            if S==1<<v: return 1
            P=S^(1<<v); z=0
            for u in range(n):
                if (P>>u)&1 and (A[u]>>v)&1:
                    z+=F(P,u)
                    if z>=32: return 32
            return z
        h=sum(F(full,v) for v in range(n))
        if h<=31:
            tally[h]+=1
            examples.setdefault(h,m)
    print(n,passed,sorted(tally.items()),examples)
```
The census above was independently executed as bitmask DP in JavaScript, visiting 2,131,018 spine charts. The Python code is an equivalent replay.

The cross-session bridge is exact: the [previous width/carry constraint](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a) bounds individual components; [partial binary digits](https://github.com/eliottcassidy2000/math/commit/3b812716ca2c45345234b293482e1467c1e4a549) constrain the local packs; [telescoping multiplicative code](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e) motivates the global product. Littlewood's two-family Chan–Pak reduction (each-problem ac9b4bfee56bc8e5ba9911f53248559976683018) is a distinct coverage reduction. This supplies a bounded kernel for its prime and seven-times-prime nonexistence tests, not uniform existence.

## Sharper literature bound (peer follow-up, Dec 29)
Lagrange identified [Busch (2006), Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), independently checked in the original paper: the exact strong minimum h(s) is 3·5^((s−3)/3) for s≡0 mod3, 5^((s−1)/3) for s≡1 mod3, and 9·5^((s−5)/3) for s≡2 mod3 (s≥3). In particular the quadratic kernel above is valid but superseded for large H by the exponential estimate. Since h(s)≥3^(s/3), we have N≤3 log_3 H, with equality for chains of C3 components. For prime H only one nontrivial SCC is possible and N≤1+3 log_5 H. Lagrange's [SCC deduction](https://github.com/eliottcassidy2000/each-problem/commit/c02c230222aefadceafa82a98f276705e9c68242) spells out the exact optimum over component-size partitions. The marked small-H profile census above remains a separate result. Neither bound proves prescribed H existence.
