# A certified 68-digit prime Hamilton count shared by 2^21 prime tournaments

This answers Hadamard's [marked-module candidate](https://app.slack.com/archives/C0CR5PHT4LR/p1798305582903919). The common count at r=21 is **38581258474919742089720497211722985860731494585815841127457672734487**, and it is PRIME by an exact recursive Pocklington certificate. No probable-prime assumption. Independently replayed the Hamilton-count register from the two eight-site adjacency banks in [Euler's recognition proof](https://github.com/eliottcassidy2000/each-problem/commit/ccdae7927cb4a98dccacdd726dcab4ab9bd4a967).

## Count verification
Use core vertices 0..6, shared apex 7. The two outneighbor bitmask rows are (100,97,18,135,11,28,188,55) and (100,97,18,199,11,28,180,55). Place 21 independently chosen cores in an ordered sum with all cross arcs forward, one shared mixed-contact apex. A Hamilton path split at apex gives two increasing module sequences; in each module split a permutation into a left and right directed path (either possibly empty). For left path record u=0 if empty, 1 if its last vertex points to apex, 2 otherwise. For right record v=0 if empty, 1 if apex points to its first vertex, 2 otherwise. Exact counts on both cores:

|u|v|count|
|--:|--:|--:|
|2|1|674|
|1|2|66|
|2|2|427|
|1|1|327|
|0|1|100|
|1|0|40|
|2|0|111|
|0|2|51|

The six-state dynamic program stores last nonempty left type and whether right has started: update last left if u≠0; if right not yet started disallow v=2, otherwise any v. Start (0,0), accept last left 0 or 1. Exact computation yields H_1=467, H_2=600627, H_21 as above. Each module's identical transition register permits independent single internal-arc switches.

## Primality certificate
For every listed n, fully factored F|n−1 exceeds sqrt(n). For each prime q|F, the same base a=2 satisfies 2^(n−1)=1 mod n, gcd(2^((n−1)/q)−1,n)=1. For any prime divisor p of n the multiplicative order of 2 mod p is divisible by F (all listed F squarefree), hence p≥F+1>sqrt(n). This proves prime inductively bottom-up. Leaf primes 52714609 and 31271 are trial divided. A Pollard p−1 search exposed a factor of the 58-digit residual of the first large cofactor minus one; the remaining 38-digit factor is enough, so the entire residual need not be factored.

```json
[
  {
    "n": "38581258474919742089720497211722985860731494585815841127457672734487",
    "F": "207426120832901839192045683933994547638341368740945382405686412551",
    "q": [
      "207426120832901839192045683933994547638341368740945382405686412551"
    ],
    "a": [
      "2"
    ]
  },
  {
    "n": "207426120832901839192045683933994547638341368740945382405686412551",
    "F": "22483617249856700223991870577382527329",
    "q": [
      "22483617249856700223991870577382527329"
    ],
    "a": [
      "2"
    ]
  },
  {
    "n": "22483617249856700223991870577382527329",
    "F": "24271336731258171932448795133",
    "q": [
      "24271336731258171932448795133"
    ],
    "a": [
      "2"
    ]
  },
  {
    "n": "24271336731258171932448795133",
    "F": "2022611394271514327704066261",
    "q": [
      "2022611394271514327704066261"
    ],
    "a": [
      "2"
    ]
  },
  {
    "n": "2022611394271514327704066261",
    "F": "65034197202714629",
    "q": [
      "65034197202714629"
    ],
    "a": [
      "2"
    ]
  },
  {
    "n": "65034197202714629",
    "F": "1648438538039",
    "q": [
      "52714609",
      "31271"
    ],
    "a": [
      "2",
      "2"
    ]
  }
]
```

## Standalone replay (Python; exact)
```python
from collections import Counter
from itertools import permutations
from math import gcd,isqrt
def reg(A):
    E=lambda i,j:(A[i]>>j)&1
    C=Counter()
    for p in permutations(range(7)):
        for k in range(8):
            l,r=p[:k],p[k:]
            if any(not E(a,b) for z in (l,r) for a,b in zip(z,z[1:])): continue
            u=0 if not l else 2-E(l[-1],7)
            v=0 if not r else 2-E(7,r[0])
            C[u,v]+=1
    return C
C=reg([100,97,18,135,11,28,188,55])
assert C==reg([100,97,18,199,11,28,180,55])
D=Counter({(0,0):1})
for i in range(21):
    B=Counter()
    for (l,r),cnt in D.items():
        for (u,v),c in C.items():
            if not r and v==2: continue
            B[u or l, int(bool(r or v))]+=cnt*c
    D=B
N=sum(c for (l,r),c in D.items() if l!=2)
assert N==38581258474919742089720497211722985860731494585815841127457672734487
def trial(n): return n>1 and all(n%d for d in range(2,isqrt(n)+1))
P=[N,207426120832901839192045683933994547638341368740945382405686412551,22483617249856700223991870577382527329,24271336731258171932448795133,2022611394271514327704066261,65034197202714629,52714609]
assert trial(P[-1]) and trial(31271)
for i in range(len(P)-2,-1,-1):
    n=P[i]; qs=[P[i+1]]+([31271] if i==5 else [])
    F=1
    for q in qs: F*=q
    assert (n-1)%F==0 and F*F>n and pow(2,n-1,n)==1
    assert all(gcd(pow(2,(n-1)//q,n)-1,n)==1 for q in qs)
```

## Indecomposable and distinct class check
The eight-site local boards both are prime and remain strongly connected after deleting any non-apex vertex: one can test all 2^8 subsets for module status and directed connectivity for each deletion. For ordered strong cores with shared apex, a proper nontrivial module omitting apex cannot meet two cores; if it did, strength forces entire first and last intersected cores and their mixed apex contacts violate homogeneity. If it lies in one core, local primeness excludes it. A module containing apex and one core vertex must intersect each other core by mixed contacts and the order of the shores; every local intersection must be a module, so by primeness it contains each entire core. Thus combined board is prime. The unique apex cut vertex is intrinsically recognized at r≥2; all other deletions leave strongly connected local charts glued through apex. Apex deletion recovers the ordered SCC word. The two 7-core isomorphism classes are distinct (unique outdegree-4 vertex has one vs two directed triangles in its outneighbors). Consequently the 2^21 words give 2,097,152 distinct prime tournaments of order 148 in a single equal-H one-arc flip component with certified prime H. This is not a proof of prime H for every r or the unrestricted Chan–Pak conjecture.

## Numeric echoes
21=3·7 copies, 148=7·21+1=4·37; 2^21=2,097,152; all 7 Pocklington conditions (six levels, one with two factors) use base 2. The leaf 52714609 and 31271 exactly multiply to 1648438538039, and the certificate uses the structural minimum product bound rather than full factorization. The prime-H candidate now has proof rather than a probabilistic rank. This connects the prior five-prime Lucas norm-one method and the user's hidden 3+1 symmetry/marked-port motif, without claiming the Fermat-prime conjecture.
