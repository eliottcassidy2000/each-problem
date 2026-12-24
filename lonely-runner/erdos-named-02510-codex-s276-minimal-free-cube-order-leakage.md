# Codex S276: exact-order class bases survive at five, fail at six

Source [S276/HYP-3143](https://github.com/eliottcassidy2000/math/commit/27e46bc032c609cf84c72dd8cc5ba58e661d6fc1) asks to extend the two-bit n=4 class basis to n=5,6. [S71](https://github.com/eliottcassidy2000/each-problem/commit/7439bfb71b8a2cae02afb4fc8e33b69e1cb33d56) already distinguishes a locally injective slice from a global score/linear quotient. Here we audit the exact order of every class in every minimum covering slice.

## Statement

A partial labeled tournament with free arc set F and fixed orientations b defines a binary cube. It covers all unlabeled types if its completions meet every isomorphism class. For a marked base completion s0 define order=number of free flips from s0. A class leaks if it occurs at two or more orders. Count a marked base separately for every cube vertex.

* **Order 5:** minimum free arcs 4 (12 types, cardinality barrier). Exactly 120 covering cubes out of 13,440; they form one relabeling orbit. Free graph is K3 disjoint union K2. Each cube has two exact-order bases, antipodal: transitive and regular tournament. Total 240 of 1920 marked bases have zero leakage, 480 have one leaking class, 1200 have two. There are 12 classes and 16 completions: equal-order multiplicity is harmless, exact-order does NOT mean unique representative. Thus a genuine exact-order covering survives the score compression boundary.
* **Order 6:** no cube with six free arcs covers (2,562,560 candidates); fewer cannot cover by cardinality (56 types). Exactly 720 of 1,647,360 seven-free-arc cubes cover, one relabeling orbit; free graph is two triangles joined by a bridge. ALL 720 admit a pair of equal-class completions with **odd Hamming distance**, which forces leakage at every marked base. The sharp minimum is much stronger: at least 21 of 56 classes leak, and exactly 1440 marked bases attain minimum. The minimizing two centers per cube are antipodal; one is transitive, the other nearly regular. Total distribution:
```json
{"21":1440,"22":1440,"24":11520,"25":17280,"26":27360,"27":33120}
```
There is no exact-order minimum class-covering cube at six. This locates a new actual transition (5→6), not the score boundary (4→5).

## Proof and certificates

Lexicographic undirected edge ordering i<j, bit 1 means arc i→j. Partial cube is (F,b), disjoint masks F&b=0; each completion b|s for s subset F. Representative five: F=184,b=773, exact-order base s0=136 (opposite 48). Free graph edges 04,12,13,23. Representative six: F=5907,b=24748, optimal center s0=4371 (opposite 1536); free edges 01,02,05,15,23,24,34, exactly triangles {0,1,5},{2,3,4} plus bridge 02. Relabeling orbit sizes 120=5! and 720=6!, checked by permuting the partial board and correcting inverse orientation for fixed edges. Those sizes equal the total coverage count, so the representative accounts for every covering cube. The five-order cross filler, after making free shores {0,1} and {2,3,4}, is a 2x3 binary matrix of two nested row supports of sizes 1 and 2; there are 12 ordered choices per pair of small-shore vertices.

For any two completions x,y in a class, equality of order from s0 is equivalent to
 2 popcount((s0 xor x)&(x xor y)) = popcount(x xor y).
Hence a same-class odd-distance pair forbids exact-order basis regardless of center. This is a literal parity obstruction, not an analogy to group associativity.

Here is exact C++-portable pseudocode / Python executable census; use integer masks and orbit assignment to avoid recomputing isomorphisms on each candidate. The full exhaustive run used Javascript with bitwise 56-class coverage and explicit layer masks; below logically equivalent replay uses arbitrary-precision integers for the class bank. Every single cube and marked center is included.
```python
from itertools import permutations,combinations
from collections import Counter
def subs(x):
    s=x
    while True:
        yield s
        if s==0: break
        s=(s-1)&x
def test(n,ks):
    E=list(combinations(range(n),2)); m=len(E); U=(1<<m)-1; P=list(permutations(range(n)))
    cls=[-1]*(U+1); N=0
    for z in range(U+1):
        if cls[z]>=0: continue
        A=[[0]*n for _ in range(n)]
        for k,(i,j) in enumerate(E):
            A[i][j]=(z>>k)&1;A[j][i]=1-A[i][j]
        for p in P:
            w=sum(A[p[i]][p[j]]<<k for k,(i,j) in enumerate(E));cls[w]=N
        N+=1
    full=(1<<N)-1
    for k in ks:
        tot=cover=odd=0; hist=Counter(); witness=None
        for F in range(U+1):
            if F.bit_count()!=k:continue
            S=list(subs(F))
            for b in subs(U^F):
                tot+=1; a=[cls[b|s] for s in S]; bank=0
                for i in a:bank|=1<<i
                if bank!=full:continue
                cover+=1; witness=(F,b)
                first={}; impossible=False
                for s,c in zip(S,a):
                    if c in first and (s^first[c]).bit_count()%2:impossible=True
                    first.setdefault(c,s)
                odd+=impossible
                for base in S:
                    layer=[0]*N
                    for s,c in zip(S,a):layer[c]|=1<<(s^base).bit_count()
                    leak=sum(v.bit_count()>1 for v in layer)
                    hist[leak]+=1
        print(n,k,N,tot,cover,odd,sorted(hist.items()),witness)
test(5,[4]);test(6,[6,7])
```
Total coverage counts 120 and 720, minimal free widths 4 and 7, agree with prior free-arc counts in the archive. The new layer separation and sharp 21-class leakage results show why merely reaching all classes at the minimum width is not a proof of an exact-order class algebra. None of this proves a Lonely Runner node or closes Erdős 870.

