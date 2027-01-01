# The longest gap patterns need three-prime compatibility at cap 16

Input: the [complete enumeration through cap 16](https://github.com/eliottcassidy2000/each-problem/commit/8e9768b2e2c9e8a6f1608d1b53edce11e5e9ae1e). Take one normalized representative per reflection pair by **numerical** lexicographic order, then separate by span. The result below is about reconstructing a finite set of admissible patterns from its projected supports, not about how frequently actual primes realize them.

For a class let U be its union and S its intersection. List the primes p for which U fills every residue. At each such prime label a pattern A by a residue missing from A. If there is more than one, there are three different read conventions:

1. **All choices**: every tuple choosing one missing residue per saturated prime.
2. **First**: the unique tuple choosing the least missing residue at each prime.
3. **Full**: each coordinate is the entire set of missing residues at that prime.

Let T be the true tuple relation for the convention. A proposed tuple passes a projection on a subset of coordinates iff its restriction occurs in T. Write B for all tuples passing all unary and binary projections. No tests of physical cardinality, union size or orientation are allowed after those projections. A three-prime test reads **one entire ternary support table**, not a single yes/no query on the original pattern.

**Every projected pair suffices collectively at caps 10, 12 and 14. At 16 even the complete pair bank admits spurious tuples, but a few selected triples repair it exactly.** The entries in each cell are true count / pair closure count / minimum number of additional triple tables.

|Cap|Span|Intersection / union|All choices|First|Full|
|---:|---:|---:|---:|---:|---:|
|10|450|73 / 76|3 / 3 / 0|3 / 3 / 0|3 / 3 / 0|
|12|1066|157 / 167|16 / 16 / 0|16 / 16 / 0|16 / 16 / 0|
|14|1790|242 / 258|7 / 7 / 0|7 / 7 / 0|7 / 7 / 0|
|14|1800|237 / 263|26 / 26 / 0|26 / 26 / 0|26 / 26 / 0|
|16|2948|340 / 425|241 / 537 / 6|173 / 355 / 4|173 / 365 / 5|
|16|2952|314 / 435|140 / 204 / 3|104 / 142 / 3|104 / 136 / 3|

For **First**, a minimum additional bank at 2948 is (67,79,109), (73,79,83), (73,97,113), (79,83,89). At 2952 use (61,79,97), (67,79,109), (67,79,127).

## Why the pair failures are physical

For each p in the list and each chosen missing residue remove its whole fibre in U. The union of those omissions is exactly U minus A for any true tuple: it is contained in U minus A, and restoring the uncharged sites would still leave a missing residue at each prime, cannot enlarge a gap between the fixed endpoints, and would contradict global maximality if any site were restored. Thus every single choice tuple recovers A, although the converse need not be unique. This also explains why recording only the first missing residue still identifies every pattern.

In the all-choices convention **every** spurious tuple yields a gap-safe support satisfying all prime restrictions. The obstruction is the price in sites. At span 2948 the 296 false tuples lose 1, 2 or 3 extra sites with frequencies 213, 75, 8. At span 2952 the corresponding figures are 49, 11, 4. These count tuples, not distinct supports. A scalar omission budget, if allowed in the decoder, suffices in place of the extra tables in this convention.

## Exhaustive certificate

Run the linked census first to generate the four witness files. For each triple form the subset of B minus T that fails it. Equal subsets are interchangeable, and a proper subset can be discarded in favor of a superset at the same unit cost. After this reduction the three conventions at span 2948 have respectively 17, 10 and 18 sets, and at span 2952 all have 3. Enumerating subfamilies in order of size proves optimality. The Python code numbers the available residue classes in increasing order after excluding any fibre that hits S or would itself break the gap condition. Neither exclusion can remove a true label. The coordinate renumbering is injective and order preserving.

```python
from math import isqrt
from collections import Counter
for K in (10,12,14,16):
    A=[tuple(map(int,l.split())) for l in open('/tmp/wall'+str(K)).readlines()[1:]]
    for span in sorted(set(a[-1] for a in A)):
        R=[set(a) for a in A if a[-1]==span and a<tuple(span-x for x in reversed(a))]
        u=set.union(*R);s=set.intersection(*R)
        P=[p for p in range(2,len(u)+1) if all(p%d for d in range(2,isqrt(p)+1)) and len({x%p for x in u})==p]
        def safe(O):
            if 0 in O or span in O:return False
            a=sorted(u-O)
            return all(y-x<=K for x,y in zip(a,a[1:]))
        print('K',K,span,len(R),'intersection',len(s),'union',len(u),'deficit',len(u)-len(R[0]),'sat',P)
        D={}
        for p in P:
            L=[frozenset(x for x in u if x%p==i) for i in range(p)]
            D[p]=[o for o in L if not(o&s) and safe(o)]
        from itertools import product,combinations
        W=[tuple(tuple(i for i,t in enumerate(D[p]) if t<=u-a) for p in P) for a in R]
        for kind in ('all','first','full'):
            if kind=='all': T={x for w in W for x in product(*w)}
            elif kind=='first': T={tuple(v[0] for v in w) for w in W}
            else: T=set(W)
            if kind!='all': assert len(T)==len(R)
            ok={(j,t[j],i,t[i]) for t in T for i in range(len(P)) for j in range(i)}
            B=[()]
            for i in range(len(P)):
                B=[c+(x,) for c in B for x in {t[i] for t in T} if all((j,k,i,x) in ok for j,k in enumerate(c))]
            bad=set(B)-T
            def proj(t,J):return tuple(t[i] for i in J)
            sets={}
            for J in combinations(range(len(P)),3):
                good={proj(t,J) for t in T}
                v=frozenset(c for c in bad if proj(c,J) not in good)
                if v:sets[v]=tuple(P[i] for i in J)
            core={v for v in sets if not any(v<w for w in sets)}
            assert set().union(*core)==bad
            menus=sorted(core,key=sets.get)
            ans=next(C for j in range(len(menus)+1) for C in combinations(menus,j) if set().union(*C)==bad)
            print(kind,len(T),len(B),len(core),len(ans),[sets[x] for x in ans])
            if kind=='all':
                decode=lambda t:frozenset().union(*(D[p][i] for i,p in zip(t,P)))
                assert {decode(t) for t in T}=={frozenset(u-a) for a in R}
                assert all(safe(decode(t)) and len(u-decode(t))<len(R[0]) for t in bad)
                print('lost',Counter(len(R[0])-len(u-decode(t)) for t in bad))

```

This is not a classification for larger caps and not a lower bound against arbitrary coded aggregate observations. In particular the change from 4 to 5 on replacing the first label by the full set is about the required **relation**, not a claim that having more information hurts a general algorithm.
