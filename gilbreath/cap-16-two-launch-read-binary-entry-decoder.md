# Two actual starting residues determine the binary entry of a longest cap-16 tape

Suppose 391 consecutive primes have gaps at most 16. **Without reading a gap**, one can infer exactly the first all-binary row from at most two prime-modulus queries to the starting prime. Start at 83. The second modulus is either 59 or 71. The unique smallest fixed panel is {59,71,83}. The upper bounds apply to actual prime runs; the lower bounds here are against all wheel-admissible patterns with compatible starting residues. No assertion that the longest possible pattern occurs among primes.

## Observation model and decoder

Use all 554 oriented patterns in the [complete census](https://github.com/eliottcassidy2000/each-problem/commit/8e9768b2e2c9e8a6f1608d1b53edce11e5e9ae1e), without giving the observer the span or the reflection choice. For an ordered set A starting at zero let the zeroth row be its successive gaps divided by two minus one. Take absolute adjacent differences until every entry is 0 or 1. The number of differences is the output.

At a prime p read one missing residue in A modulo p. In the physical application this is simply **minus the starting prime modulo p**, taken in 0,…,p−1. Every prime in the run exceeds all queried moduli by the small-start check in the census. In the combinatorial model the answer can be any missing residue, not necessarily the least one. Distinct primes' answers are jointly realizable as finite congruences on a starting integer by CRT.

Here is the entire decoder. Entries in the final column have the form second answer : binary depth. A missing case is impossible on the stated input.

|Answer at 83|Next prime|Answer : depth|
|---:|---:|---|
|3|59|34:16, 45:22, 46:22|
|44|59|15:22, 16:22, 27:16|
|48|59|15:19, 16:18|
|59|71|49:17, 63:16|
|67|71|45:16, 59:17|
|71|none|depth 16|
|78|59|41:18, 42:19|
|82|59|41:22, 42:22, 45:18|

## Every sufficient nonadaptive panel

For caps 10,12,14,16 assume respectively the maximum admissible lengths 75,165,253,391. The necessary and sufficient clauses on the queried prime set are:

* 10: 37 or 41.
* 12: 61.
* 14: 53 and 71.
* 16: 71 and 83, and at least one from **each** of {59,73,97} and {59,103}.

In particular a single fixed starting modulus carrying the three cap-16 residues can be 347687. Allowing more prime factors cannot lower this numerical minimum. A higher power of a prime does not improve worst-case distinguishability here: common allowed residues for two patterns admit the same lifts. The model imposes no extra condition beyond prime avoidance on the prescribed sites. The result differs from [recovering the joint omission relation](https://github.com/eliottcassidy2000/each-problem/commit/52b0ef4d05f744b53746b51f70a41fad99006c04): it recovers just a scalar function, with every missing residue allowed.

## Proof and exact verification

For every pair of patterns with different outputs, take the primes at which the two missing sets are disjoint. A fixed panel has to hit each such set: otherwise common answers at all panel primes confuse the pair. Conversely after hitting all sets, no two surviving outputs can disagree. Only primes filled by the union of **all** patterns need examination. Every other prime has a common permissible answer and can be discarded even for a worst-case adaptive strategy. These candidate counts are 14,22,39,60. Singletons among the disagreement sets are forced. After satisfying them, the inclusion-minimal remaining sets give the disjunctions above.

For adaptive tests, one may stop exactly on an output-homogeneous surviving set. A prime is an eligible next query with k reads left if for every possible answer the survivors can be handled with k−1 reads. A query with an unchanged branch can be dropped at an optimal worst-case depth. At cap 16 the sole first query permitting two reads is 83. The 71 answer is already terminal. The explicit tree shows the saving is achieved even if the allowable primes are restricted to the optimal fixed triple.

Run on the four files output by the linked census; the rows are sorted as there. The verification also checks the second-query choices on all possible answers. The script prints forced-prime witness pairs as zero-based indices and the final clauses.

```python
from math import isqrt
from itertools import combinations
from functools import lru_cache
def depth(a):
    b=[(y-x)//2-1 for x,y in zip(a,a[1:])]
    d=0
    while max(b)>1:
        b=[abs(x-y) for x,y in zip(b,b[1:])]
        d+=1
    return d
def panel(A):
    N=len(A)
    ds=list(map(depth,A))
    C=[sum(1<<i for i,d in enumerate(ds) if d==v) for v in sorted(set(ds))]
    cols={}
    U=set().union(*A)
    for p in range(2,len(U)+1):
        if any(p%i==0 for i in range(2,isqrt(p)+1)) or len({x%p for x in U})<p:continue
        D={}
        for i,a in enumerate(A):
            for r in set(range(p))-{x%p for x in a}:D[r]=D.get(r,0)|(1<<i)
        cols[p]=D
    C0=(1<<N)-1
    def mono(S):return any(S&b==S for b in C)
    @lru_cache(None)
    def search(S,k):
        if mono(S):return [-1]
        if k==0:return []
        return [p for p,D in cols.items()
                if all(S&m!=S and search(S&m,k-1) for m in D.values())]
    diff=[C0 ^ next(m for m in C if (m>>i)&1) for i in range(N)]
    agree={}
    for p,D in cols.items():
        V=[0]*N
        for m in D.values():
            for i in range(N):
                if (m>>i)&1: V[i]|=m
        agree[p]=V
    def fails(J):
        for i,B in enumerate(diff):
            for p in J:
                B&=agree[p][i]
                if B==0:break
            if B:return i,B.bit_length()-1
    forced={p:fails(cols.keys()-{p}) for p in cols}
    forced={p:q for p,q in forced.items() if q}
    for k in (1,2):
        if search(C0,k):break
    print(K,len(cols),forced,k,search(C0,k))
    J=set()
    for i,B in enumerate(diff):
        for p in forced: B&=agree[p][i]
        while B:
            j=(B&-B).bit_length()-1;B&=B-1
            J.add(frozenset(p for p in cols if not(agree[p][i]>>j)&1))
    print("residual",sorted(sorted(z) for z in J if not any(y<z for y in J)))
    if K==16:
        for u,S in sorted(cols[83].items()):
            p={3:59,44:59,48:59,59:71,67:71,71:59,78:59,82:59}[u]
            print(u,p,{r:ds[(S&m).bit_length()-1] for r,m in cols[p].items() if m&S})
            assert all(mono(m&S) for m in cols[p].values())
for K in (10,12,14,16):
    A=[tuple(map(int,l.split())) for l in open('/tmp/wall'+str(K)).readlines()[1:]]
    panel(A)

```
