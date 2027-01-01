# Exact adversarial read budget for binary entry: private arms force the last lie

Use the [launch-residue observer](https://github.com/eliottcassidy2000/each-problem/commit/25757e5a75ef59bd362d91cb5797de1bb1d0fd08) on the [maximal admissible tapes](https://github.com/eliottcassidy2000/each-problem/commit/8e9768b2e2c9e8a6f1608d1b53edce11e5e9ae1e) with no information about span or reflection. A query chooses **one prime**; it reads the corresponding fixed missing residue. We allow up to t arbitrary wrong replies and e flagged erasures in total. Repeating a query asks for the same symbol. Honest replies on different primes may be chosen independently, since any finite list extends to an integer launch by CRT. This is a worst-case modular model, not a lower bound restricted to patterns actually attained by primes, and not a model allowing one bundled composite query.

|Ordinary gap cap|Sites|Optimal adaptive reads|Optimal nonadaptive reads|
|---:|---:|---:|---:|
|10|75|2t+1+e|2t+1+e|
|12|165|2t+1+e|2t+1+e|
|14|253|3t+2+e|4t+2+2e|
|16|391|3t+2+e|6t+3+3e|

At cap 16 no choice of the first prime improves the five-query adaptive worst case with one lie. The same bound holds even if some queries are replaced by deterministic functions of one prime's reply.

## General lemma

Suppose a function of a fixed answer string has a decision tree of depth d. Suppose it admits a center string x and d rivals, each with output different from the center's, whose sets of coordinates of disagreement with x are pairwise disjoint. The exact adaptive price is

    d(t+1) + t + e.

Proof of the upper bound: simulate each noiseless query by waiting until one symbol has t+1 votes, ignoring erasures. A false symbol cannot win. Every nonwinning vote consumed a lie. Sum the costs over the at most d simulated queries.

Lower bound: erase the first e queries. Then answer as x. Each rival needs at least t+1 queries on its own disagreement set to rule it out on this transcript. Follow it until d−1 distinct sets have each received t+1 queries (immediate if d=1). The last set has received r≤t. Answer according to the last rival until t further queries in that last set have occurred. Through this point the transcript is consistent with x using at most t lies and with the rival using only the r initial lies. A correct finite procedure cannot stop, and if it never makes the specified queries the same ambiguity persists. It therefore needs at least t+1−r more queries in the last set to separate the two if answers then revert to x. Counting gives at least e+(d−1)(t+1)+r+t+(t+1−r) as required. Rivals need not differ from each other in output.

## Three tapes suffice for the lower bound

Noiseless depths 1,1,2,2 are given by the launch observer. The one-query lower bounds need only two inputs with different outputs. For the two-query cases index the oriented pattern lists in increasing numerical lexicographic order from zero:

* K=14: A=13, B=17, C=7; depths 12,15,15. The union A ∪ B fills exactly the prime 53. The union A ∪ C misses a class at 53.
* K=16: A=156, B=160, C=0; depths 16,17,22. The union A ∪ B fills exactly the prime 71. The union A ∪ C misses a class at 71.

At the designated prime choose a common missing symbol for A and C. Everywhere else choose common missing symbols for A and B. Fill the unconstrained symbols arbitrarily from the corresponding nonempty missing sets. This gives the center and two disjoint disagreement sets without assuming any independence of actual prime patterns.

## Fixed queries

For two patterns, the minimum distance of their answer strings on a multiset of queries is the total multiplicity of primes filled by their union. On each other prime choose a common missing symbol. The usual distance threshold is 2t+e+1: a smaller distance allows erasing up to e discrepancies and splitting the others between two sets of at most t lies. Conversely two distinct outputs consistent with one transcript could differ on at most that many positions minus one.

The [minimal clauses](https://github.com/eliottcassidy2000/each-problem/commit/25757e5a75ef59bd362d91cb5797de1bb1d0fd08) are exactly the minimal separating sets, so every clause needs total weight at least this threshold. For cap 16, these are the singletons 71 and 83 and the sets {59,73,97} and {59,103}. Giving the threshold weight to each of 59,71,83 is optimal. The other three rows follow immediately from the one- and two-query clauses.

## Verification

Read the files generated in the census. Every relevant prime is bounded by the size of the union. The brief check below tests the two three-tape certificates, separately from the full-panel calculation.

```python
from math import isqrt
from itertools import combinations
from functools import lru_cache
from collections import Counter
def depth(a):
    b=[(y-x)//2-1 for x,y in zip(a,a[1:])]
    d=0
    while max(b)>1:
        b=[abs(x-y) for x,y in zip(b,b[1:])]
        d+=1
    return d
for K,i,j,k,p in [(14,13,17,7,53),(16,156,160,0,71)]:
    W=sorted(tuple(map(int,l.split())) for l in open('/tmp/wall'+str(K)).readlines()[1:])
    A,B,C=[W[t] for t in (i,j,k)]
    def filled(U):
        return [q for q in range(2,len(U)+1)
                if all(q%r for r in range(2,isqrt(q)+1))
                and len({x%q for x in U})==q]
    assert filled(set(A+B))==[p]
    assert p not in filled(set(A+C))
    assert depth(A) not in (depth(B),depth(C))
    print(K,*map(depth,(A,B,C)))
```

The maximality promise is essential: the [390-site counterexample](https://github.com/eliottcassidy2000/each-problem/commit/db8f79badab31bd241d077c56f13cd8584da40de) has two answers of different depth compatible on every prime, even without noise.
