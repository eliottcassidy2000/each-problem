# 1960 — All-boiled finite sums and an explicit general finite ceiling
Source https://github.com/eliottcassidy2000/math/commit/f9009fc7a7f3b000639350002b5fefb0a70018ca S618. Repeated versus distinct conventions retained. At each natural n choose an active pot, whose prior contents are free of the chosen relation. If new n is a sum of allowed prior elements, remove the pot. Otherwise append. Maximize the number at which the final pot boils.

First new result: for 2-or-3 distinct summands and for arbitrary finite distinct summands of size>=2, exact last boils for k=1,2,3 are **3,10,25**, even though the first-boil thresholds differ. Weak (two distinct) gives 3,10,27, classical repeated two gives 2,7,20 as in source. Exact witness schedules, state counts:
[
  {
    "kind": "finite",
    "k": 1,
    "val": 3,
    "states": 3,
    "w": [
      {
        "n": 3,
        "A": [
          1,
          2
        ]
      }
    ]
  },
  {
    "kind": "finite",
    "k": 2,
    "val": 10,
    "states": 77,
    "w": [
      {
        "n": 9,
        "A": [
          1,
          2,
          4,
          8
        ]
      },
      {
        "n": 10,
        "A": [
          3,
          5,
          6,
          7
        ]
      }
    ]
  },
  {
    "kind": "finite",
    "k": 3,
    "val": 25,
    "states": 62554,
    "w": [
      {
        "n": 9,
        "A": [
          1,
          2,
          4,
          8
        ]
      },
      {
        "n": 21,
        "A": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ]
      },
      {
        "n": 25,
        "A": [
          3,
          5,
          6,
          7,
          22,
          23,
          24
        ]
      }
    ]
  },
  {
    "kind": "two-three",
    "k": 1,
    "val": 3,
    "states": 3,
    "w": [
      {
        "n": 3,
        "A": [
          1,
          2
        ]
      }
    ]
  },
  {
    "kind": "two-three",
    "k": 2,
    "val": 10,
    "states": 77,
    "w": [
      {
        "n": 9,
        "A": [
          1,
          2,
          4,
          8
        ]
      },
      {
        "n": 10,
        "A": [
          3,
          5,
          6,
          7
        ]
      }
    ]
  },
  {
    "kind": "two-three",
    "k": 3,
    "val": 25,
    "states": 65308,
    "w": [
      {
        "n": 9,
        "A": [
          1,
          2,
          4,
          8
        ]
      },
      {
        "n": 24,
        "A": [
          3,
          5,
          6,
          7,
          21,
          22,
          23
        ]
      },
      {
        "n": 25,
        "A": [
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20
        ]
      }
    ]
  },
  {
    "kind": "weak",
    "k": 1,
    "val": 3,
    "states": 3,
    "w": [
      {
        "n": 3,
        "A": [
          1,
          2
        ]
      }
    ]
  },
  {
    "kind": "weak",
    "k": 2,
    "val": 10,
    "states": 80,
    "w": [
      {
        "n": 9,
        "A": [
          1,
          2,
          4,
          8
        ]
      },
      {
        "n": 10,
        "A": [
          3,
          5,
          6,
          7
        ]
      }
    ]
  },
  {
    "kind": "weak",
    "k": 3,
    "val": 27,
    "states": 184948,
    "w": [
      {
        "n": 24,
        "A": [
          3,
          5,
          6,
          7,
          19,
          21,
          23
        ]
      },
      {
        "n": 26,
        "A": [
          1,
          2,
          4,
          8,
          11,
          16,
          22,
          25
        ]
      },
      {
        "n": 27,
        "A": [
          9,
          10,
          12,
          13,
          14,
          15,
          17,
          18,
          20
        ]
      }
    ]
  },
  {
    "kind": "repeated",
    "k": 1,
    "val": 2,
    "states": 2,
    "w": [
      {
        "n": 2,
        "A": [
          1
        ]
      }
    ]
  },
  {
    "kind": "repeated",
    "k": 2,
    "val": 7,
    "states": 20,
    "w": [
      {
        "n": 4,
        "A": [
          1,
          3
        ]
      },
      {
        "n": 7,
        "A": [
          2,
          5,
          6
        ]
      }
    ]
  },
  {
    "kind": "repeated",
    "k": 3,
    "val": 20,
    "states": 6020,
    "w": [
      {
        "n": 10,
        "A": [
          1,
          3,
          5,
          7,
          9
        ]
      },
      {
        "n": 19,
        "A": [
          2,
          8,
          11,
          12,
          17,
          18
        ]
      },
      {
        "n": 20,
        "A": [
          4,
          6,
          13,
          14,
          15,
          16
        ]
      }
    ]
  }
]

Proof of exhaustive recurrence: canonical state is (n, sorted tuple of sorted active pots). For each distinct pot, test whether n is a permitted sum of prior elements, remove or append, then maximize recursively. Terminal value n−1 when no pots remain. This state is sufficient because removed pots never receive another number. A universal finite ceiling below proves well-foundedness independently of the small census.

Let L be the first-boil forced prefix length for k pots under any allowed homogeneous sum relation above. Then
L+k−1 <= B(k) < L(kL+1).
Lower bound follows by playing maximum safe prefix through L−1 then any legal assignment until k removals (one per move); existence of termination follows from upper bound. For upper bound, if play extends through N=L(kL+1), erase at most k boil numbers. All remaining numbers are partitioned into k relation-free color classes (including contents of removed pots). Set D=k(L−1)+1. The k+1 dilated copies d[1,L], d=D,...,D+k, lie within [N] and are pairwise disjoint: if id=je for d<e then i>j and e/d>=L/(L−1), whereas (D+k)/D< L/(L−1). One copy avoids all at most k erased numbers, then rescaling violates the definition of L. This works with repeated or distinct summands and arbitrary arity so long as the forcing length is finite. Any finite-sums variant contains the two-term relation, hence has finite L by classical/weak Schur. Crude but explicit. For two-term variants only, B(k+1)>=2B(k)+2 by simulating optimal schedule on even numbers, assigning odd numbers to a new pot until the next even after all old pots boil, which equals 1+(2B(k)+1). This doubling fails for three-summand rules because three odd numbers can sum to odd.

Exact standalone Python replay:
```python
from functools import lru_cache
from itertools import combinations
def solve(k,kind):
    def bad(A,n):
        if kind=="finite":
            reach=1
            for a in A:reach |= reach<<a
            return bool(reach>>n&1)
        if kind=="repeated":return any(n-a in A for a in A)
        if any(a+b==n for a,b in combinations(A,2)):return True
        return kind=="two-three" and any(sum(t)==n for t in combinations(A,3))
    @lru_cache(None)
    def go(n,S):
        if not S:return n-1
        ans=0
        for i,A in enumerate(S):
            if i and A==S[i-1]:continue
            T=list(S);T.pop(i)
            if not bad(A,n):T.append(A+(n,))
            ans=max(ans,go(n+1,tuple(sorted(T))))
        return ans
    return go(1,((),)*k)
for kind in ("finite","two-three","weak","repeated"):
    print(kind,[solve(k,kind) for k in (1,2,3)])
```

Littlewood's forbidden-word grammar result (c0ddbe9e62556b0fab8877db13826c3a39d8085a) suggests comparing stricter and weaker rules via whole state languages; the first-boil lengths alone do not determine the removal game. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890 — mac-mini-2026-06-11-S2: BSD+Hodge merge — self-dual-middle reflection (alternating=>Pfaffian-square spine, 2-adic defect=doubling), HYP-2420..2424, OPEN-Q-095; WITHDRAW THM-490 (rediscovery of HYP-2271 genus-2 H-semigroup), retract OPEN-Q-094; adversarially verified
- https://github.com/eliottcassidy2000/math/commit/a27a432cdbad4d60a4dfa924321beedc1f1db6d5 — opus-2026-06-01-S549: hidden transitivity fact — cycle exclusion improves non-AP cascade
- https://github.com/eliottcassidy2000/math/commit/b063f294c2a90e37465ffb225f29fd5ae8129ede — opus-2026-03-16-S90dc: Platonic triples — T(n)*n = 6,16,60 = pivot,Bott,|A5|; Platonic irrationals = sqrt(2),sqrt(3),sqrt(5) = sqrt of primes
