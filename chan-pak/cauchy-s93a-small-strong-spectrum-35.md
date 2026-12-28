# Small strong-spectrum certificate and the 7–21–42 cascade

Historical source: [Opus S93a](https://github.com/eliottcassidy2000/math/commit/f55a62b449a75a69438defc3ed50c56808d4628a). This is transfer 906, preserving the S163 cursor. Independent finite proof of the known low gaps, with a stronger strong-core threshold. No general Chan–Pak proof.

**Theorem.** Every strong tournament of order at least eight has at least 37 Hamilton paths. For orders 3 through 7 the minima are respectively 3, 5, 9, 15, 25. The Hamilton spectrum up to 35 of arbitrary tournaments is exactly the odd integers in that range except 7 and 21. In particular neither the product 7·3 nor the Bernoulli/Hurwitz occurrence 42 should be treated as a causal closure rule. A seven-vertex tournament with H=49 is given below.

## Why the bounded certificate suffices at every order

If a tournament contains an induced subtournament, each Hamilton path of the latter can be extended by inserting the new vertices one by one. For one insertion scan from the first vertex to the last: insert at the beginning if the new vertex beats the first, at the end if the last beats the new one, or at the first transition from a vertex beating the new vertex to a vertex beaten by it. Deletion recovers the original path, so the Hamilton count is nondecreasing under inclusion.

Every strong tournament on n≥4 has a strong induced (n−1)-vertex subtournament. Here is a direct proof, avoiding dependence on a cycle-count formula. A strong tournament contains a directed triangle (a shortest directed cycle must be a triangle). Choose a maximal proper strong subtournament S. If |S|≤n−2, a vertex outside S with both an in- and out-neighbor in S would extend S to a larger proper strong subtournament. Thus the outside splits into A dominating S and B dominated by S. Both are nonempty by strong connectivity, and there is an arc b→a from B to A (otherwise B cannot reach S or A). S∪{a,b} is strong, hence by maximality it is the whole tournament. Delete one vertex of S. Every remaining vertex of S reaches every other through b→a, and can reach b and be reached from a. The remaining tournament is strong. This proves the assertion.

Recursing gives a labeling beginning with a directed triangle, every prefix strong. Each new vertex must have both types of neighbors, and that suffices for strong connectivity of the extended prefix. Consequently the following enumeration can prune whenever H>35. It enumerates labeled prefix histories, not isomorphism classes or all labeled strong boards. Every strong board below the cap has at least one such history.

## Exact replay

Use bitmask adjacency, DP D[S,i] = number of Hamilton paths on S ending at i; append an out-neighbor outside S. Saturate counts at 36, which cannot change any decision <=35. All 7-prefix survivors are extended by all 254 mixed words. The next layer is empty. Output (H: number of histories):

```
[
  {
    "n": 3,
    "size": 1,
    "hist": {
      "3": 1
    }
  },
  {
    "n": 4,
    "size": 6,
    "hist": {
      "5": 6
    }
  },
  {
    "n": 5,
    "size": 84,
    "hist": {
      "9": 30,
      "11": 24,
      "13": 18,
      "15": 12
    }
  },
  {
    "n": 6,
    "size": 1596,
    "hist": {
      "15": 84,
      "17": 96,
      "19": 132,
      "23": 312,
      "25": 156,
      "27": 48,
      "29": 300,
      "31": 120,
      "33": 348
    }
  },
  {
    "n": 7,
    "size": 2364,
    "hist": {
      "25": 168,
      "27": 504,
      "29": 180,
      "31": 264,
      "33": 936,
      "35": 312
    }
  },
  {
    "n": 8,
    "size": 0,
    "hist": {}
  }
]
```

Self-contained Python equivalent (the actual replay used the same recurrence in JS):

```python
CAP=35
def H(a):
    n=len(a); N=1<<n
    D=[[0]*n for _ in range(N)]
    for i in range(n): D[1<<i][i]=1
    for s in range(1,N):
        for i in range(n):
            z=D[s][i]
            if not z: continue
            b=a[i]&~s
            while b:
                l=b&-b; j=l.bit_length()-1
                D[s|l][j]=min(CAP+1,D[s|l][j]+z)
                b-=l
    return sum(D[-1])
from collections import Counter
layer=[(2,4,1)]
for n in range(3,9):
    print(n,len(layer),sorted(Counter(H(a) for a in layer).items()))
    if not layer: break
    nxt=[]
    for a in layer:
        for s in range(1,(1<<n)-1):
            b=tuple(x | (0 if (s>>i)&1 else 1<<n)
                    for i,x in enumerate(a))+(s,)
            if H(b)<=CAP: nxt.append(b)
    layer=nxt
assert not layer
```

The ordered strong components of a tournament have all cross arcs in one direction; every Hamilton path is the concatenation of internal Hamilton paths. Thus H multiplies. A nonsingleton strong component has H≥3. Reading the displayed strong-spectrum and taking products ≤35 gives the claimed full spectrum. H=7 is impossible by primality, and the only nontrivial factorization of 21 is 3·7, which cannot occur. This proves a *logical dependence in the reducible case*, not a general multiplicative law for missing values. The irreducible 21 exclusion is independent of 7: no strong core has count 21.

For 49 the mask tuple (62,32,114,102,42,64,19) has exact H=49 (use the DP with CAP=49 or higher); concatenating k cyclic triangles gives 49·3^k. Thus attainability is multiplicatively closed, whereas nonattainability is not even closed under squaring. The 42 obstruction follows from Rédei parity, not from the 21 finite-core argument.

## Cross-topic interpretation

* The archive's S93a factorization audit separates structural and parity obstructions. The current exact cutoff makes the previously qualitative small-core argument independent of a chosen clique partition.
* [S92s cycle-support multiplicity](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef) explains why counting only distinct cycle supports need not recover H; the DP avoids that projection.
* [S92t twin-insertion census](https://github.com/eliottcassidy2000/math/commit/e0091bee562c27a2e78f32ececc4f2cab0bb5b52) warns that labeled growth histories have unequal multiplicity. No division by a universal factorial is made here.
* Nemenyi's current score-based H=7 lower bound is an independent coarse fence; the exact strong-prefix test gives the next small values without any assumption on score-order extremizers. The larger Chan–Pak coverage problem still requires a genuine constructive argument.
