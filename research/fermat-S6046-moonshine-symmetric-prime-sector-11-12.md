# S6046 — complete order 11/12 symmetric prime-partner sector

Source: [moonshine prime blocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/README.md). Its marked group reduction proves that strong H=7p tournaments with p≥11 and order<14 have Aut either trivial or C7, and every nontrivial orbit is a single seven-vertex module. Paley module is excluded by its internal order21 group, leaving the carousel. The archive closes the sector through order10. We extend it exactly through order12.

The carousel on Z/7 with differences 1,2,3 has outgoing masks (14,28,56,112,97,67,7). Its ordered **nonempty** covers by 1,2,3 paths are Q=(175,1638,6678). For a quotient with distinguished root0, compress the seven-module to root-run words. The root-run coefficient tuple (a,b,c) gives H=175a+1638b+6678c. At quotient order≤6, four visits require six outside vertices between them and are impossible. Strongness of the quotient is equivalent to strongness of this nontrivial uniform blowup.

Enumerate every labeled tournament on quotient orders4,5,6 with fixed root0. Strong counts are 24,544,22320. Of these 24,24,6960 respectively give H/7 prime ≥11. At order10 the two values593,827 reproduce the archive. At order11 there is **exactly one** rooted-isomorphism type, quotient masks (24,1,3,6,14), triple (11,17,4), p=8069, H=56483. At order12 there are **58** rooted-isomorphism types and **23 distinct prime quotients**:

| p | H | one quotient mask witness | (a,b,c) |
|---:|---:|---|---|
| 2113 | 14791 | 4,49,2,7,13,29 | 19,7,0 |
| 2297 | 16079 | 2,32,3,7,15,29 | 17,8,0 |
| 2531 | 17717 | 54,16,2,7,12,30 | 17,9,0 |
| 3433 | 24031 | 8,49,3,6,13,29 | 25,12,0 |
| 3517 | 24619 | 60,17,2,6,12,30 | 19,13,0 |
| 3767 | 26369 | 8,37,17,6,11,29 | 29,13,0 |
| 3851 | 26957 | 28,33,2,6,14,29 | 23,14,0 |
| 4051 | 28357 | 4,33,18,7,11,29 | 31,14,0 |
| 4937 | 34559 | 32,41,3,5,15,28 | 29,18,0 |
| 4987 | 34909 | 16,41,3,5,14,29 | 31,18,0 |
| 5839 | 40873 | 32,37,17,7,11,28 | 37,21,0 |
| 6073 | 42511 | 32,49,3,7,13,28 | 37,22,0 |
| 7243 | 50701 | 32,17,3,7,13,30 | 37,27,0 |
| 8219 | 57533 | 38,8,2,5,15,30 | 17,17,4 |
| 9689 | 67823 | 24,41,3,4,14,29 | 29,22,4 |
| 9923 | 69461 | 20,33,2,7,14,29 | 29,23,4 |
| 13669 | 95683 | 10,36,17,6,11,29 | 37,30,6 |
| 15427 | 107989 | 26,40,3,4,14,29 | 31,30,8 |
| 16981 | 118867 | 24,33,3,6,14,29 | 37,36,8 |
| 23053 | 161371 | 40,49,3,6,13,28 | 43,45,12 |
| 26987 | 188909 | 34,20,1,7,13,30 | 29,47,16 |
| 28123 | 196861 | 40,17,3,6,13,30 | 37,51,16 |
| 36809 | 257663 | 48,1,3,7,14,30 | 23,57,24 |

Why the class count is exact: a quotient automorphism fixing root extends to an automorphism of the blowup fixing every vertex of the carousel. But the resulting host has H=7p and order≤12; its group contains C7 and, by the archive order bound (or p>12 for every hit), equals C7. The only group element fixing the carousel pointwise is identity. Thus each rooted quotient orbit has (q−1)! labelings, giving 24/4!=1 and 6960/5!=58. Conversely the unique size-seven orbit is intrinsic to the actual host automorphism group, so distinct quotient-root types give distinct inflated isomorphism types. This classification is only the symmetric strong sector, not the rigid sector or all prime targets.

## Finite replay

Compute all Q_j by subset Hamilton DP and nonempty ordered partition convolution; for each small quotient external permutation and root-slot insertion choices count legal words. A faster subset DP has states (used outside mask,last label,root visits); there are no consecutive root visits. Initialize root-only state with visits1 and every outside singleton visits0. Append any unused outside vertex if its last arc is legal; append root from an outside endpoint with legal arc, increasing visits by one (process visits in ascending order at the same used mask). Sum at full outside mask by last label. This counts each legal word exactly once. Trial division proves primality of every reported quotient and rejects nonprime candidates. The direct replay below avoids any isomorphism software:

```python
from itertools import permutations
from functools import lru_cache
C=(14,28,56,112,97,67,7)
@lru_cache(None)
def h(s,v):
    if s==1<<v:return 1
    return sum(h(s^(1<<v),w) for w in range(7) if w!=v and s>>w&1 and C[w]>>v&1)
def H(s):return sum(h(s,v) for v in range(7) if s>>v&1) if s else 1
@lru_cache(None)
def Q(s,k):
    if k==0:return int(s==0)
    z=0;t=s
    while t:
        z+=H(t)*Q(s^t,k-1);t=(t-1)&s
    return z
assert [Q(127,j) for j in (1,2,3)]==[175,1638,6678]
def strong(R):
    n=len(R)
    for i in range(n):
        s=1<<i
        for _ in range(n):
            for j in range(n):
                if s>>j&1:s|=R[j]
        if s!=(1<<n)-1:return False
    return True
def profile(R):
    n=len(R);N=1<<(n-1)
    D=[[[0]*4 for _ in range(n)] for _ in range(N)]
    D[0][0][1]=1
    for v in range(1,n):D[1<<(v-1)][v][0]=1
    for s in range(N):
        for k in range(4):
            for v in range(1,n):
                if s>>(v-1)&1 and k<3 and R[v]&1:
                    D[s][0][k+1]+=D[s][v][k]
            for v in range(n):
                for w in range(1,n):
                    if not s>>(w-1)&1 and R[v]>>w&1:
                        D[s|1<<(w-1)][w][k]+=D[s][v][k]
    return [sum(D[-1][v][k] for v in range(n)) for k in range(1,4)]
def prime(p):
    from math import isqrt
    return p>=11 and all(p%d for d in range(2,isqrt(p)+1))
for n in (4,5,6):
    edges=[(i,j) for i in range(n) for j in range(i+1,n)]
    count=hits=0;P=set()
    for b in range(1<<len(edges)):
        R=[0]*n
        for k,(i,j) in enumerate(edges):
            if b>>k&1:R[i]|=1<<j
            else:R[j]|=1<<i
        if not strong(R):continue
        count+=1
        Hval=sum(x*Q(127,j) for j,x in enumerate(profile(R),1))
        assert Hval%7==0
        if prime(Hval//7):hits+=1;P.add(Hval//7)
    assert (count,hits,len(P))=={4:(24,24,2),5:(544,24,1),6:(22320,6960,23)}[n]
```

Three historical roots: Monster 2A centralizer's marked stabilizer valuations, rational 2-isogeny endpoint/nonrational edge at 29/41/59/71, EE8 involution sublattices. The common transfer is that the **actual orbit** survives contraction, not a scalar divided profile. Compare Shannon's [size-weighted slot spectrum](https://github.com/eliottcassidy2000/each-problem/commit/974f7c710b73d9bce23a8e0e920540494dcde1eb): slot symmetry differs from vertex orbit symmetry. No general prime selector follows.
