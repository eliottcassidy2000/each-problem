# Transfer 299–301: degree six sees beyond the complete skew spectrum

Sources: [S107i, Newton power sums](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb), [S107j, distinct observers](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32), [S108, audit](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a). Extends the [regular degree-four cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17). For regular tournaments at odd n>=7, write T_j=tr(A^j), J=sum_ij A_ij(A²)_ij(A³)_ij and C=sum_ij ((A²)_ij)^3 for the skew sign matrix A. Then the degree-six Walsh part of H/EH is
`6(n)_6 P_6 = n^6−24n^5+246n^4−1090n³+1977n²−1110n + (66−18n)T_4−2T_6 + 12J−2C`.
The entrywise invariant 6J−C genuinely survives; it cannot be replaced by the eigenvalue multiset, even together with every named score.

## Exact reduction

The three even-path patterns are (6), (4,2), and (2,2,2). Their injective signed counts enter 6(n)_6 P_6 with weights 6,6,1, respectively. This is the same block convention as the degree-four proof: remove the orientations and equal-length-block permutations, then restore the 2^c Walsh factor. The following table is in the basis of unrestricted simple oriented graph homomorphism sums. A label such as 01 means 0→1, and n^j multiplies the indicated count for j isolated vertices.

| Register | (6) | (4,2) | (2,2,2) |
|---|---:|---:|---:|
| n | -87 | 546 | -3864 |
| n² | 159 | -975 | 6873 |
| n³ | -85 | 511 | -3646 |
| n⁴ | 13 | -85 | 678 |
| n⁵ | 0 | 3 | -42 |
| n⁶ | 0 | 0 | 1 |
| 01 02 13 23 | 24 | -103 | 540 |
| n × (01 02 13 23) | -8 | 32 | -162 |
| n² × (01 02 13 23) | 0 | -1 | 6 |
| 01 02 03 12 14 34 | -2 | 12 | -48 |
| 01 02 03 14 24 34 | 1 | -6 | 28 |
| 01 02 13 24 35 45 | 1 | -2 | 8 |

These four oriented graphs give T_4, J, C, and −T_6 in that order. For instance the second is a theta with path lengths 1,2,3 from 0 to 1; the two reversed arcs cancel. The third has three length-two paths from 0 to 4 with the same ordered endpoints. This explains why contracting the whole walk into a trace loses the signal.

Finite symbolic replay below. It uses only set-partition inversion, A_ij²=1−[i=j], A1=0, and sign-aware relabeling. Multiplication by the factor n for isolated vertices takes place after canonicalization. Compare the weighted output in the displayed basis.

```python
from collections import Counter
from functools import lru_cache
from itertools import permutations
from math import factorial, prod

def parts(v, p=(0,)):
    if len(p)==v:
        yield p
    else:
        for j in range(max(p)+2): yield from parts(v,p+(j,))

def add(a,b,c):
    for k,w in b.items(): a[k]+=c*w
    return a

def hom(v,E):
    if any(a==b for a,b in E): return {}
    sign=(-1)**sum(a>b for a,b in E)
    return {k:sign*w for k,w in positive(v,tuple(sorted(tuple(sorted(e)) for e in E))).items()}

@lru_cache(None)
def positive(v,E):
    for (a,b),count in Counter(E).items():
        if count<2: continue
        F=list(E); F.remove((a,b)); F.remove((a,b))
        def f(i): return a if i==b else i-int(i>b)
        return add(add(Counter(),hom(v,F),1),hom(v-1,[(f(i),f(j)) for i,j in F]),-1)
    if not E: return {(v,()):1}
    D=Counter(i for e in E for i in e)
    if 1 in D.values(): return {}
    q=sorted(D); F=[(q.index(a),q.index(b)) for a,b in E]
    best=None; signs=set()
    for pi in permutations(range(len(q))):
        pairs=[(pi[a],pi[b]) for a,b in F]
        key=tuple(sorted(tuple(sorted(e)) for e in pairs))
        sign=(-1)**sum(a>b for a,b in pairs)
        if best is None or key<best: best=key; signs={sign}
        elif key==best: signs.add(sign)
    return {(v-len(q),best):signs.pop()} if len(signs)==1 else {}

def inj(v,E):
    z=Counter()
    for p in parts(v):
        w=prod((-1)**(c-1)*factorial(c-1) for c in Counter(p).values())
        add(z,hom(max(p)+1,[(p[a],p[b]) for a,b in E]),w)
    return {k:w for k,w in z.items() if w}

ans=Counter()
for bank,w in [([range(7)],6),([range(5),range(5,8)],6),
               ([range(3),range(3,6),range(6,9)],1)]:
    E=[e for P in bank for e in zip(P,P[1:])]
    add(ans,inj(sum(map(len,bank)),E),w)

expected={(i,()):c for i,c in enumerate([0,-1110,1977,-1090,246,-24,1]) if c}
for i,pattern,c in [
 (0,"01 02 13 23",66),(1,"01 02 13 23",-18),
 (0,"01 02 03 12 14 34",12),(0,"01 02 03 14 24 34",-2),
 (0,"01 02 13 24 35 45",2)]:
    expected[i,tuple(tuple(map(int,e)) for e in pattern.split())]=c
assert {k:w for k,w in ans.items() if w}==expected
```

## Cospectral witness on nine vertices

Read row masks as out-neighbors; bit 0 names vertex 0. The two lists are
`(156,105,58,480,202,337,389,294,23)`
and
`(154,108,57,480,202,337,389,294,23)`.
One reversal of directed triangle 012 connects them. Each row has outdegree 4. In both cases the traces at 2,4,6,8 are (−72,1064,−17448,301384); all odd traces vanish by skew symmetry. Newton identities therefore give identical degree-nine characteristic polynomials, and the real skew matrices are normal. The two (J,C) pairs are (−776,−2520) and (−1032,−3288); 6(n)_6 P_6 is 12288 and 10752 respectively. Thus P_6 differs by exactly 4/945. Direct Hamilton path DP gives 3281 and 3275, respectively. This is not only a first-few-moment counterexample.

Three archive lenses: [lattice/ballot collision coordinates](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) keep the named diagonal; [support-six coimage fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) distinguish a signed support from its total mass; [moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) illustrates why a controlled window is not a global distribution law. The [peer's order-eight maximizer census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) asks which low-degree observers distinguish extremal classes; the regular statement here only answers the separate odd-order question.
