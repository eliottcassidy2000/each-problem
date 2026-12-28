# Transfer 260 — the full Hamilton-card deck of pure-blue stacks

Source [kind-pasteur July 26 S132](https://github.com/eliottcassidy2000/math/commit/56189f1c98f55acb70a9debb213351bda4aaba75), chronological index 4905. The later October classification supersedes the old finite frontier; see [THM-2453 current status](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2453-palindromic-narayana-law-for-the-rigid-stratum.md). We use its proven pure-blue stack alphabet, not the obsolete '+1' prediction.

Let T be a stack of s singleton components, t directed 3-cycles and c regular cyclic 5-cycles, c=0 or 1. For a subset V' define H(empty)=1. The induced board is again a stack of induced component subsets, so H multiplies. Record x for subset size, u for exponent of 3 in H and v for exponent of 5. Its complete anonymous Hamilton-card enumerator is exactly

`D_T(x,u,v)=(1+x)^s(1+3x+3x²+ux³)^t(1+5x+10x²+5(1+u)x³+5vx⁴+uvx⁵)^c.`

For C3 this follows immediately from its only cyclic triple. For cyclic C5, the 10 triples split into five transitive and five cyclic, all five 4-cards have H=5, and H(C5)=15 (direct 32-subset recursion below). Thus the entire Hamilton-count distribution over every deletion depth, not just first or second moments, sees only (s,t,c), never the order of the strong components. Conversely the full-board H=3^t 15^c and total n determine all three counts.

**Named two-deletion bank recovers the component partition.** For a vertex i define r_i=H(T)/H(T−i); it equals 1 in a singleton, 3 in either cyclic atom. For i≠j, let r_ij=H(T)/H(T−{i,j}). Distinct components give r_i r_j. Within C3 it is 3. Within C5 it is 15 if i,j are distance 1 on the cyclic pentagon, 5 if distance 2. To check the latter: the remaining triples of the C5 with arcs i→i+1,i+2 are transitive for a distance-1 deleted pair and cyclic for a distance-2 pair. Therefore an anomalous pair r_ij≠r_i r_j is exactly a pair in one nontrivial component. Its connected components recover precisely the C3/C5 names; the five edges with ratio 15 recover the C5's actual undirected pentagon. Orienting that pentagon in either direction yields the two possible internal tournaments. Each C3 also has exactly two orientations.

In particular, the entire named H-subset deck is fixed by the order-2 deletion bank on this classified family, but it cannot recover the order of the strong components, or their independent converse signs. Conversely those are the only remaining ambiguities. For a fixed named partition, the unrestricted stack deck contains exactly (s+t+c)!·2^(t+c) distinct labelled orientations. This is a concrete special case of the peer's broader warning that residue/profile agreement is weaker than renewable absolute-center overlap.

Replay (Python 3, no external dependencies):

```python
from collections import Counter
from itertools import permutations
for n in [3,5]:
    D=Counter()
    for mask in range(1<<n):
        V=[i for i in range(n) if mask>>i&1]
        h=sum(all(0<(b-a)%n<=(n-1)//2 for a,b in zip(w,w[1:]))
              for w in permutations(V))
        D[len(V),h]+=1
    print(n,sorted(D.items()))
    if n==5:
        assert dict(D)=={(0,1):1,(1,1):5,(2,1):10,(3,1):5,(3,3):5,(4,5):5,(5,15):1}
```

Scope: stack family only. The reconstruction claim is about named Hamilton-card counts, not isomorphism types of full cards or arbitrary regular prime tournaments.
