# Eight-million row 174: overlapping witness banks sharpen the guard floor to 10,484

A refinement of [Cauchy's twelve disjoint guard banks](https://github.com/eliottcassidy2000/each-problem/commit/2412342cbb413d5cd5dcb1189ba023bfefd0f82d). The original twelve independent banks gave count >=12 and weight >=9946. One must retain the actual displaced prime marks: a guard can never disallow an actual prime. The following four literal modifications of already certified prime cones yield a stronger universal finite lower bound.

All indices are ZERO-based relative to the indicated starting prime; all values are half-gaps. Each replacement preserves the total, coordinate parity, dyadic bucket, and baseline guards 3,5,7. Each has max >1 in row 174. 

| Start | local index | old | new | displaced positions | eligible prime set | max row174 |
|---|---:|---|---|---|---|---:|
|122161057|194|111,6,23,16|117,8,21,10|122164981 (prime),122164997,122165039|157,2683,45533,778121|6|
|138110513|162|67,29,15,6,10,3,60|105,19,11,6,10,3,36|138113879,138113917,138113939,138113951,138113971,138113977|569,659,911,5039,5857,6871,20101,23581,27409,151607,209581,242731|6|
|89462179|176|65,12,63|87,12,41|89465713,89465737|17,19,89,191,277,5262689|3|
|89462179|176|65,12,63|95,10,35|89465729,89465749|53,193,313,337,1481,5009|11|

The second modification was already observed in [the four-edit witness](https://github.com/eliottcassidy2000/each-problem/commit/9bf8d24e4e4cb99dcad4ae6d0243ada534dcdd87); use its smaller literal support instead of the older six-edit witness.

Replace old bank 3 by the first new set and old bank 8 by the second, and append both remaining sets. The resulting fourteen sets are pairwise disjoint EXCEPT the sixth and fourteenth, with intersection exactly {337}. Consequently:
* count >=13, since thirteen mutually disjoint rows remain after deleting either collision row;
* weight >=10,484: all disjoint rows charge their individual minima, while the colliding pair charges min(337,107+53)=160. No prime 337 can pay less than the two separate minima combined.

The minima are 11,131,157,37,43,107,7757,569,199,1319,71,13,17,53. Their sum is 10484. The first new set deliberately excludes the composite associated with old bank 3, avoiding its overlap at 277. The second removes the 101 option. This method strengthens the floor by 538 without spending another full eight-million frontier run.

## Local completeness and exact optimization

Enumerate all modified contiguous windows of length 2..8 on six true cones, requiring both outermost gaps in the window to change (unique span), endpoint restoration, baseline parity and dyadic bin, all changed cumulative sites coprime to 3,5,7. Test literal row174; if a smaller row is already binary, no later row can fail. Counts:

|start|gap count|baseline-admissible variants|nonbinary|
|---|---:|---:|---:|
110214917|181|302|8\n122161057|198|225|4\n138110513|184|290|3\n134063533|182|1001|2\n89462179|201|512|74\n123342299|199|443|1

All six true tapes independently checked by trial division including every interior odd candidate (11,640 tests). Total 2,773 admissible variants, 92 fail. Together with the twelve archived banks, the exact minimum guard count is 13 and exact minimum total weight is 10,484, independently supported by explicit feasible banks:
* count: 11,13,17,37,43,71,131,157,199,337,569,1319,7757;
* weight: 11,13,17,37,43,53,71,107,131,157,199,569,1319,7757.

These are optima **only for the listed finite witness family**. The whole 8M guard problem may need more. Neither this nor the prior weighted floor proves Gilbreath.

## Replay data and procedure

Actual original arrays, starting at the six indicated primes (sources linked above, [201-gap cone](https://github.com/eliottcassidy2000/each-problem/commit/93792d89791ff242e297b6840c2902d274fb3b4e), [199-gap cone](https://github.com/eliottcassidy2000/each-problem/commit/d80ec83f9885ae4bcd1fd7a02d417fd41b0511a1)):

```python
bank = [[110214917,[21,22,20,15,4,3,12,5,16,5,22,2,9,21,4,15,5,57,10,23,15,1,9,5,12,4,3,12,20,1,9,8,21,15,24,12,1,29,19,11,3,1,21,8,3,3,12,19,3,2,18,10,3,3,15,6,6,9,3,27,23,7,6,2,7,6,2,1,5,6,6,3,1,35,25,5,3,6,10,26,1,8,12,15,4,6,14,1,2,43,12,12,3,8,24,3,16,2,15,15,27,10,3,15,2,1,6,9,17,15,3,7,89,6,3,6,4,6,3,6,2,3,4,6,11,4,11,3,3,7,3,2,3,15,9,13,30,3,3,5,19,8,27,1,35,6,1,9,5,4,9,36,11,21,7,2,18,1,5,7,32,3,9,10,3,15,18,2,1,12,9,11,12,10,2,3,6,4,15,17,10]],[122161057,[6,39,3,3,2,10,18,21,5,6,3,9,3,4,3,15,3,2,3,3,1,3,23,9,6,7,8,13,9,6,12,2,21,15,4,33,2,15,13,8,21,10,14,7,14,6,13,6,3,5,31,11,9,15,6,3,30,3,3,36,10,11,15,4,3,11,1,24,6,8,31,5,7,17,10,8,3,21,6,4,3,3,12,3,5,3,4,3,12,2,28,2,15,3,12,10,23,18,25,3,5,6,15,3,12,13,12,9,14,3,4,8,18,3,15,1,3,15,2,25,18,5,18,3,6,1,12,3,18,14,6,1,23,1,6,9,9,2,16,15,2,12,16,3,12,2,37,11,3,4,3,17,3,3,7,5,4,8,21,25,2,9,13,2,16,2,12,9,1,15,3,11,1,14,6,28,3,9,5,18,1,5,21,6,3,4,5,3,7,11,4,11,1,3,111,6,23,16]],[138110513,[19,9,2,3,9,10,5,1,6,11,13,20,6,16,3,11,1,2,1,9,15,15,2,9,7,2,13,12,15,8,7,6,5,15,1,26,4,3,2,3,12,15,1,17,10,3,3,5,4,6,6,11,3,6,3,16,32,12,1,5,15,19,2,16,8,4,8,7,8,12,12,9,31,6,12,17,3,1,6,3,15,5,6,12,3,19,2,6,19,30,6,17,3,4,18,35,6,39,1,17,27,12,6,13,2,30,15,4,9,12,12,20,1,12,2,1,12,2,33,3,6,1,9,8,3,15,3,16,14,19,11,6,15,19,5,7,9,11,3,4,12,6,5,13,9,20,16,14,1,17,7,18,2,1,9,11,1,20,4,12,3,5,67,29,15,6,10,3,60,14,1,5,6,3,18,13,6,26,10,2,1,6,6,5]],[134063533,[30,2,12,3,7,3,2,1,14,3,7,3,6,5,1,3,6,14,12,3,10,5,12,1,8,7,3,2,4,8,1,9,27,5,3,12,1,5,22,15,2,30,3,1,6,11,28,5,7,2,1,6,11,10,9,8,1,12,3,5,1,8,7,3,21,15,29,13,9,26,9,6,7,8,4,11,3,10,15,5,6,15,1,15,14,4,6,15,5,1,17,1,5,19,3,20,12,1,2,7,15,2,18,12,19,15,14,3,3,1,15,3,20,1,5,6,1,23,6,6,22,18,9,6,3,9,26,7,12,6,2,3,94,2,3,10,11,7,3,11,6,24,9,4,12,14,21,3,12,4,9,5,7,5,18,3,9,6,3,10,11,24,4,5,10,23,13,12,2,1,11,15,21,3,1,9,21,21,5,7,3,2]],[89462179,[2,13,14,15,13,8,7,8,16,3,3,12,15,27,5,4,11,3,10,11,6,16,12,5,7,15,24,11,16,12,2,3,7,11,4,8,1,2,12,12,1,2,10,2,1,2,21,21,13,6,2,3,21,30,6,9,4,9,23,4,14,19,12,11,9,10,3,5,6,1,8,15,16,2,19,11,7,8,7,8,3,7,3,5,4,6,14,21,31,8,1,5,1,6,3,2,9,3,21,6,10,5,6,10,2,1,24,8,3,42,15,9,19,6,11,10,3,17,19,20,1,12,2,13,6,5,6,1,2,25,3,8,12,7,2,10,9,27,3,6,39,5,21,3,7,20,25,5,1,8,4,32,3,10,8,4,14,1,6,2,12,6,28,20,10,9,6,5,10,2,3,7,2,3,7,6,65,12,63,31,5,10,6,5,3,22,3,11,9,16,33,3,9,6,14,3,3,15,4,11,7]],[123342299,[1,39,2,13,5,15,9,18,7,18,17,31,14,3,22,3,5,3,12,13,12,2,40,12,14,21,10,36,17,3,7,2,1,8,7,32,15,28,5,18,4,6,9,15,15,2,3,6,15,1,11,18,6,1,3,11,4,2,24,10,6,8,1,3,26,6,1,2,1,11,4,5,1,14,16,26,13,2,30,3,4,3,2,3,3,21,16,5,3,7,12,3,2,15,1,6,20,24,12,3,4,21,6,3,6,2,18,4,2,4,20,4,8,3,19,6,9,2,19,5,4,5,13,12,5,12,16,14,18,12,1,2,1,24,8,3,7,8,6,3,3,18,4,5,3,58,15,21,9,6,20,9,7,8,1,33,6,21,20,10,6,2,3,22,17,3,13,2,1,14,1,5,16,5,16,15,5,15,19,8,15,1,9,2,21,3,6,6,4,3,15,5,6,4,3,15,8,9,102]]]
old_groups = [[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227],[122164993],[138113561,138113879,138113917,138113939,138113951,138113971,138113977],[134065697,134065703,134065733],[110216959],[110216921],[122164627]]
from math import isqrt
from itertools import combinations
def factors(n):
    a=[]
    for p in range(2,isqrt(n)+1):
        if n%p==0:
            a.append(p)
            while n%p==0:n//=p
        if p*p>n:break
    if n>1:a.append(n)
    return a
def prime(n):return n>1 and factors(n)==[n]
def eligible(n):return set(factors(n))-{n}
def rowmax(xs):
    for _ in range(174):
        xs=[abs(a-b) for a,b in zip(xs,xs[1:])]
        if max(xs)<=1:return 1
    return max(xs)
def rows(start,x):
    pref=[start]
    for a in x:pref.append(pref[-1]+2*a)
    assert all(prime(p) for p in pref)
    assert all(not prime(q) for a,b in zip(pref,pref[1:]) for q in range(a+2,b,2))
    # For half-gap h, preserve (h-1).bit_length() and parity.
    d=[ [j for j in range(1,2**((h-1).bit_length())+1)
         if j%2==h%2 and (j-1).bit_length()==(h-1).bit_length()] for h in x]
    for w in range(2,9):
        for i in range(len(x)-w+1):
            target=sum(x[i:i+w])
            def dfs(vals,total,changed):
                j=len(vals)
                if j==w:
                    if total==target and vals[0]!=x[i] and vals[-1]!=x[i+w-1]:
                        yield (x[:i]+vals+x[i+w:],changed)
                    return
                ds=d[i+j+1:i+w]
                for v in d[i+j]:
                    s=total+v
                    if not s+sum(min(z) for z in ds)<=target<=s+sum(max(z) for z in ds):continue
                    p=pref[i]+2*s
                    moving=p!=pref[i+j+1]
                    if moving and any(p%g==0 for g in (3,5,7)):continue
                    yield from dfs(vals+[v],s,changed+([p] if moving else []))
            yield from dfs([],0,[])
clauses=[set().union(*(eligible(n) for n in g)) for g in old_groups]
counts=[]
for start,x in bank:
    n=h=0
    for y,changed in rows(start,x):
        n+=1
        if rowmax(y)>1:
            h+=1
            clauses.append(set().union(*(eligible(p) for p in changed)))
    counts.append((n,h))
assert counts==[(302,8),(225,4),(290,3),(1001,2),(512,74),(443,1)]
from functools import lru_cache
def solve(weights):
    cs=tuple(frozenset(c) for c in clauses)
    cs=tuple(c for c in dict.fromkeys(cs) if not any(d<c for d in cs))
    ps=set().union(*cs)
    cov={p:frozenset(i for i,c in enumerate(cs) if p in c) for p in ps}
    ps={p for p in ps if not any(weights(q)<=weights(p) and q<p and cov[p]<=cov[q] for q in ps)}
    @lru_cache(None)
    def best(rem):
        if not rem:return 0
        i=min(rem,key=lambda j:len(cs[j]&ps))
        return min(weights(p)+best(rem-cov[p]) for p in cs[i]&ps)
    return best(frozenset(range(len(cs))))
assert solve(lambda p:1)==13
assert solve(lambda p:p)==10484
```

The relation bank is a weighted set cover on the literal physical guard positions, not on parity-only gaps. A smaller support can force a more expensive prime even when the original guard set covered the larger support.