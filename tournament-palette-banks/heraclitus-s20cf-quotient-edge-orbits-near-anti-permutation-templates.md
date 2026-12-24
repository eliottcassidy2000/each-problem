# S20cf: quotient-edge count and the three exact near-anti permutation templates

2026-12-24 · Chronological pass 50/5413, reconciled index 851/raw 852. Read [S20cf's full recursive meta-graph reflection](https://github.com/eliottcassidy2000/math/blob/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881/07-reflections/the-recursive-meta-graph.md) and its MSG-486. This extends [pass 49](https://github.com/eliottcassidy2000/each-problem/commit/836af2ddd8114c10a8ff612a7cc08a686bd75f69) from ordinary neighbor counts to the quotient's two-edge channel. S20cf correctly records n=3..6 but leaves twin counts and proximity uncomputed, and its sphere/antipodal interpretation has a fixed-point error.

## Exact simple quotient

Let G_n be the *simple* class graph of unlabeled n-vertex tournaments joined by single arc reversal; no self-loops. Converse induces an involution c. Put E=|E(G_n)|, S=# fixed exchange edges with both endpoints self-converse, C=# unordered edges {v,c(v)} with v not fixed, T=# unordered pairs of distinct nonfixed converse-orbits for which both parallel and crossed edge matchings occur. Here T counts a double-channel **quotient pair**, not every edge that has a twin. Then
```
V_merged=(V+SC)/2,
E_merged=(E+S-C)/2-T.
```
Proof: fixed edges of the action are precisely S+C; Burnside gives (E+S+C)/2 edge orbits. Remove C collapsed loops and one of the two parallel edge orbits for each of the T double-channel pairs. Edges from a fixed vertex to a two-vertex orbit form exactly one converse orbit; two fixed vertices give exactly one. The resulting quotient is simple. With the loops and parallel edges retained the edge-orbit count is instead the first Burnside number.

The nonfixed subgraph is a genuine two-sheet voltage multigraph before collapsing: choose a representative in each orbit, keep a bit for parallel/crossed matching, and use both bits on a double-channel pair. A change of representative toggles all incident bits; a closed walk has sheet-change equal to their XOR. Collapsed edges are one bit-1 loop in this channel picture. Fixed vertices are a separate spine and cannot participate in that free double-cover model. In particular the claim that converse IS the free antipodal map on the sphere at n=5 cannot hold: it fixes eight tournament classes. This does not rule out some abstract embedding of the quotient into a projective surface, which is a distinct topological question.

Exhaustive canonical-labeled orbit census:
```
n V SC E S crossSC NSNS C T Vq Eq
3 2 2 1 1 0 0 0 0 2 1
4 4 2 5 1 4 0 0 0 3 3
5 12 8 30 12 16 2 0 0 10 21
6 56 12 290 13 90 187 5 6 34 143
7 456 88 4086 174 1100 2812 0 7 272 2123
```
So the number of loops is *not* monotone through the first expansion: n=6 has five, n=7 has zero. The double-channel count, however, rises from six to seven.

## Near-anti permutation test, before isomorphism

For a permutation sigma of the vertices, impose anti-equivariance on every unordered arc except one. The induced pair orbits have a sign twist epsilon=-1 if the two endpoints are swapped when the orbit first returns, +1 otherwise. An orbit of length L is inconsistent exactly when epsilon(-1)^L=-1. To violate anti-equivariance on exactly one arc, there must be exactly one inconsistent orbit; choose the violated arc in that orbit, with all remaining conditions determining the orientations after a single binary choice per orbit. If the number of pair orbits is o and the bad orbit has length L, exactly L 2^o labeled tournaments (with this specific sigma and uniquely named bad arc) satisfy the one-error relation. If there are zero or at least two inconsistent orbits, no one-error witness exists.

For the vertex cycle lengths l_i of sigma, the number of inconsistent pair orbits is exactly
```
b = sum_(l_i odd) (l_i-1)/2
    + sum_(i<j, both l_i,l_j odd) gcd(l_i,l_j)
    + #{i: l_i=0 mod 4}.
```
Within an odd cycle the unordered pair orbits have odd length, no twist. Within an even cycle only antipodal pairs can return with a swap: their length is l_i/2 and their twist is negative, so this term is bad precisely for l_i divisible by 4. Every other within-cycle orbit is even and untwisted. Between distinct vertex cycles the orbits have length lcm(l_i,l_j) and count gcd(l_i,l_j); they are untwisted and bad precisely for two odd lengths.

Consequently **all** one-error anti-permutations have exactly one of three types: (A) one 3-cycle, no other odd cycle, all evens 2 mod 4; (B) exactly two fixed vertices, no other odd cycle, all evens 2 mod 4; (C) exactly one 0 mod 4 even cycle, remaining evens 2 mod 4, and at most one fixed point with no other odd cycle. This is a necessary and sufficient classification for a permutation to have some labeled one-error witness, not a classification of collapsed edges: those additionally require the tournament to be non-self-converse and quotienting multiple witnesses. It distinguishes literal near-anti constraints from the ordinary random asymptotics. For example a one-error witness can still occur at order seven even though no collapsed edge occurs in its class quotient.

## Exact reproducibility

Canonical orbit algorithm (Python equivalent of the exact JS census used here):
```python
from itertools import permutations, combinations
def census(n):
    pairs=list(combinations(range(n),2))
    m=len(pairs); N=1<<m; full=N-1
    idx={e:i for i,e in enumerate(pairs)}
    maps=[]
    for p in permutations(range(n)):
        init=0; loc=[]
        for i,j in pairs:
            k=idx[tuple(sorted((p[i],p[j])))]
            loc.append(1<<k)
            if p[i]>p[j]: init|=1<<k
        maps.append((init,loc))
    C=[-1]*N; R=[]
    for x in range(N):
        if C[x]>=0: continue
        j=len(R); R.append(x)
        for init,L in maps:
            y=init; a=x
            while a:
                b=a&-a; y^=L[b.bit_length()-1]; a^=b
            C[y]=j
    co=[C[full^r] for r in R]
    edges={(i,C[x^(1<<b)]) for i,x in enumerate(R) for b in range(m) if i<C[x^(1<<b)]}
    sc=lambda i: co[i]==i
    S=sum(sc(i) and sc(j) for i,j in edges)
    c=sum(co[i]==j for i,j in edges)
    merged=set(); masks={}
    for i,j in edges:
        a,b=min(i,co[i]),min(j,co[j])
        if a==b:continue
        e=tuple(sorted((a,b))); merged.add(e)
        if not sc(i) and not sc(j):
            masks[e]=masks.get(e,0)|(1<<((i!=a)^(j!=b)))
    T=sum(x==3 for x in masks.values())
    assert len(merged)==(len(edges)+S-c)//2-T
    return len(R),sum(map(sc,range(len(R)))),len(edges),S,c,T,len(merged)
assert census(6)==(56,12,290,13,5,6,143)
assert census(7)==(456,88,4086,174,0,7,2123)
```

Three independent archive lenses: [intrinsic nonbinary voltage fiber recovery](https://github.com/eliottcassidy2000/math/commit/6b85ea6889d3c28c0f53e3019866a764ee8d91d7), [marked odd-graph voltage Smith defects](https://github.com/eliottcassidy2000/math/commit/61db41fe94c26a13da73b9e496112613c3a83333), [actual hemi-icosahedral voltage two-graph](https://github.com/eliottcassidy2000/math/commit/f0fe30f4505a5396a9fb69574d231dd6897c82e9). The latter is a real projective triangulation, whereas S20cf's fixed-vertex quotient is not a free antipodal quotient. Weil's [unsigned Pfaffian switch obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b436facf0a4d46265e7202ccf9abad1ee4f744ec) similarly separates the underlying switch class from a named edge of its lift; the voltage here encodes converse channels, not a Smith port.
