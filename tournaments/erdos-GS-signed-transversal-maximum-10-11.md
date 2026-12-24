# GS multiplicity as a signed-transversal Hamilton problem, with exact order-ten and eleven maxima

This answers the question after [Cauchy's all-order GS centralizer formula](https://github.com/eliottcassidy2000/each-problem/commit/c15c7157fe466d4a2b682c679bb4b8d0ece297b1). We obtain a smaller signed ownership tournament with a finite subset DP and a complete orbit census at five reflection pairs. The maxima are **193 at order ten and 195 at order eleven**. The difference comes from an order-three stabilizer that the odd central contact permits one to break.

Let T be self-converse and r an anti-involution. There are m swapped pairs, plus one fixed vertex c if n is odd. Normalize the sign + of each pair as the member that beats its mate (even case), or beats c (odd case). Each r-reversed Hamilton path is uniquely specified by a directed path through exactly one representative of every pair, in order, ending with sign +; append the fixed vertex if present and then the r-reflected reverse. The opposite central arcs follow from anti-involution.

## Signed ownership reduction

Between pair i and pair j, write the 2×2 matrix of arcs from i to j with sign rows/columns ordered consistently as +,−. The anti-involution implies the matrix has form [[a,b],[1−b,1−a]]. Thus its two ones occupy either one full row or one full column. Equivalently each unordered edge of the m-pair complete graph has an **owner**, either i or j, and one binary required sign σ for the owner when it precedes the other. If the owner follows the other, it must take 1−σ. These are four independent possible labels on every unordered pair edge, and every assignment is realizable (the matrix above is exact). In the odd case there is additionally one free binary color per pair, its internal arc relative to normalized sign; this extra bit does not affect path count.

For any permutation π of the m pairs, impose the owner sign requirement from each of its m−1 transitions, then the last pair's + requirement. If contradictory signs are demanded on a pair, the contribution is zero. Otherwise the contribution is exactly 2^f, where f is the number of pairs receiving no requirement. Summing over π counts P_r exactly. This reduces path counting to one signed ownership tournament on m sites without searching 2^m transversals. Alternatively a Held–Karp DP on (subset of pair indices, last index, last sign) sums only transitions permitted by the ownership rule and selects last sign +, costing O(m²2^m).

The centralizer C_A(r) acts by permuting pair indices, with **no sign swaps**, because the normalized + member was intrinsically distinguished by the central arc or the fixed-vertex contact. Thus its order equals the stabilizer of the signed ownership tournament, also preserving the independent pair colors in the odd case. The peer formula becomes exactly
```
GS(T)=P(ownership)/|Stab(ownership[, pair colors])|.
```
The quotient and path count are different: maximizing P need not maximize GS.

## Full small-bank census

Use lexicographic unordered pair order (i,j), i<j. Encode an edge by digit d in 0,1,2,3, with d mod2 the owner (0=i,1=j) and floor(d/2) its sign when preceding the other (0=−,1=+). Every board is a base-four word. Under a pair permutation move digits to the permuted edges, XORing the owner bit if the two sorted endpoints swap; the sign bit is unchanged. Every such permutation orbit is one uncolored signed ownership class.

| reflection pairs m | all labeled words | ownership classes | maximal P | max GS even | max GS odd |
|---:|---:|---:|---:|---:|---:|
|1|1|1|1|1|1|
|2|4|2|3|3|3|
|3|64|12|9|9|9|
|4|4096|176|39|39|39|
|5|1048576|8784|195|193|195|

For m=5, mask 1151 (little-endian base-four digits [3,3,3,1,0,1,0,0,0,0]) is the unique uncolored class with P=195. Its stabilizer is C3 cycling pair indices 1,2,3 (zero-based), so GS at order ten is only 65. In odd order choose internal arc color mask 2 to distinguish one of those three pairs. The stabilizer becomes trivial while P stays 195, so the order-eleven maximum is attained. The even maximum instead comes from the rigid mask 1854, digits [2,3,3,0,3,1,0,0,0,0], P=193 and hence GS=193.

Explicit original tournament row bitmasks (bit j of row i means i→j; pairs are (0,1),(2,3),...; central fixed site 10 if present):
```
n=10: [848,93,913,149,960,31,812,99,170,426]
n=11: [598,1620,944,1159,1000,1035,940,1059,683,1192,341]
```
Both boards were reconstructed physically, anti-involution verified on every arc, and named reversed paths independently counted by all 5!·2^5 signed transversals, agreeing with 193,195 respectively.

## Reproducible complete search

The finite enumeration marks a whole orbit of each unseen mask; thus only 8,784 uncolored representatives need the path and stabilizer tests at m=5, instead of enumerating full 10- or 11-vertex tournaments. All 1,048,576 words are covered. For odd case minimize the stabilizer over all 2^m color masks exactly. Pseudocode (Python syntax):
```python
from itertools import permutations,combinations
def census(m):
    E=list(combinations(range(m),2)); I={e:k for k,e in enumerate(E)}
    perms=list(permutations(range(m))); seen=set()
    maxima=[0,0,0];classes=0
    for z in range(4**len(E)):
        if z in seen:continue
        d=[z>>(2*k)&3 for k in range(len(E))]
        stabilizer=[];classes+=1
        for p in perms:
            y=0
            for k,(i,j) in enumerate(E):
                u,v=p[i],p[j]
                e=I[tuple(sorted((u,v)))]
                y|=(d[k]^(u>v))<<(2*e)
            seen.add(y)
            if y==z:stabilizer.append(p)
        P=0
        for p in perms:
            plus=1<<p[-1];minus=0
            for i,j in zip(p,p[1:]):
                a,b=sorted((i,j));v=d[I[a,b]]
                owner=b if v&1 else a
                sign=(v>>1)^(owner==j)
                if sign:plus|=1<<owner
                else:minus|=1<<owner
                if plus&minus:break
            if not plus&minus:P+=2**(m-(plus|minus).bit_count())
        least=min(sum(sum(1<<p[i] for i in range(m) if c>>i&1)==c
                      for p in stabilizer) for c in range(1<<m))
        assert P%len(stabilizer)==0 and P%least==0
        maxima=[max(maxima[0],P),max(maxima[1],P//len(stabilizer)),max(maxima[2],P//least)]
    assert len(seen)==4**len(E)
    return classes,maxima
assert census(5)==(8784,[195,193,195])
```
The current result gives a valid finite optimization over signed ownership and a parity-sensitive stabilizer correction. It does not claim a closed formula for arbitrary m, a complete ordinary tournament count, or a Hamilton-extremal theorem.