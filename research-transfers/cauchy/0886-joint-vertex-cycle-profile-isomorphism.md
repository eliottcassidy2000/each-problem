# Transfer 886 — join the per-vertex marks before taking a quotient

Historical source [S92h](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) separately sorts scores, triangle incidence, pentagon incidence, overlap weights and numerical eigenvalue arrays. The previous transfer repaired its support deduplication. This transfer uses directed-cycle multiplicities and exact traces.

For each vertex v retain J(v)=(outdegree(v), number of directed triangles containing v, number of directed pentagons containing v). Keep the multiset of these JOINT triples, not the three separately sorted lists.

**Census theorem.** At n=6 the full joint profile is a complete isomorphism invariant, distinguishing all 56 classes. Score plus triangle incidence jointly gives 52; score plus pentagon incidence jointly gives 54; triangle plus pentagon incidence jointly gives 31. Thus none of those two-coordinate restrictions suffices. Separately, the archived combined invariant does still give exactly 50 classes when corrected: six unresolved converse pairs, mask representatives (18,22), (24,28), (89,150), (146,149), (177,181), (344,345), with lexicographic unordered-pair bit coordinates. Indeed (sorted outdegrees, sorted positive overlap intersection sizes with multiplicity) alone distinguishes the same 50. The joined vertex mark distinguishes all six pairs without spectra.

At n=7 the joint triple multiset gives 455 distinct values on 456 classes. Including the seven-cycle incidence (constant across the vertices) does not repair its only collision:
```
A row masks: 112,73,35,5,14,26,60
B row masks: 98,84,33,7,13,26,60
shared profiles: (2,5,22), (3,5,21), (3,5,22), (3,6,26) twice, (3,7,26), (4,5,22)
```
These are distinct converse classes. Both have 14 directed seven-cycles, I=1+60z+8z², H=153, and even the same joint distribution of the triple plus H(T−v). But there is a one-bit exact repair: let u be the unique vertex with (3,7,26) and w the unique vertex with (3,5,21). Read the arc u→w; it is true in A and false in B. On every other profile this extra read can be set to 0. The mark is invariant under relabeling because the anchor types occur uniquely. Thus one conditional arc read is necessary and sufficient to complete this observer at order seven.

## Reproduction

The following orbit census uses all labeled masks, marks their entire permutation orbit, then reads exact directed cycles on one representative. It is sufficient to reproduce the 56 and 456 claims, the three two-coordinate counts, and the only order-seven collision. No eigenvalue rounding or support folding is used.

```python
from itertools import permutations,combinations
from collections import defaultdict
def census(n):
    edges=list(combinations(range(n),2))
    perms=list(permutations(range(n)))
    seen=bytearray(1<<len(edges))
    bank=defaultdict(list)
    for m in range(len(seen)):
        if seen[m]: continue
        A=[0]*n
        for k,(i,j) in enumerate(edges):
            if m>>k&1:A[i]|=1<<j
            else:A[j]|=1<<i
        for p in perms:
            t=sum(((A[p[i]]>>p[j])&1)<<k for k,(i,j) in enumerate(edges))
            seen[t]=1
        count3=[0]*n;count5=[0]*n;c7=0
        for k in (3,5,7):
            if k>n:continue
            for S in combinations(range(n),k):
                for tail in permutations(S[1:]):
                    c=(S[0],)+tail
                    if all(A[c[i]]>>c[(i+1)%k]&1 for i in range(k)):
                        if k==7:c7+=1
                        else:
                            for v in S:(count3 if k==3 else count5)[v]+=1
        J=tuple(sorted((A[v].bit_count(),count3[v],count5[v]) for v in range(n)))
        bank[J].append((m,A,c7))
    return bank
b6=census(6)
assert len(b6)==56
assert [len({tuple(sorted(tuple(t[i] for i in ix) for t in J)) for J in b6})
        for ix in ((0,1),(0,2),(1,2))]==[52,54,31]
b7=census(7)
assert (sum(map(len,b7.values())),len(b7))==(456,455)
bad=[v for v in b7.values() if len(v)>1]
assert len(bad)==1
assert {x[0] for x in bad[0]}=={9400,9585}
```

For the archived combined-bank check add the exact traces tr(A^k), tr((A−A^T)^k), k=1,...,6, and the true positive overlap multiset of directed-cycle occurrences. The traces determine the characteristic polynomials by Newton identities. For each of the six displayed pairs reversing all lexicographic bits of one representative belongs to the other's relabeling orbit. This verifies the old coarse count without interpreting real parts of eigenvalues as a full spectrum.

Three mechanism lenses: [named star/arc support via metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [marked cycle-preserving path skeletons](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [zero-loss named flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). The peer's [unitary proper-divisor joint-angle reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/2500edce2f0f70363156f9dab85b76fa99c61f4b) likewise preserves which readings belong to the same named factor, not their unordered margins. This is a small-order exact invariant with a single contact repair, not a reconstruction theorem at arbitrary order, nor a general Chan–Pak proof.
