# The seven-site self-converse nonneutral backbone disconnects

Named transfer 362, source index 2644, mac-mini:2026-06-30:S39, [pinned receipt](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46). That session connected the forbidden Hamilton counts 7,21 with the seven-residue odd-cycle floor. The equality of numerical labels is not a proof transfer. The source's six-site census alone cannot exclude larger witnesses. Here is a finite-to-all-orders exclusion and a new exact obstruction for the self-converse nonneutral graph raised by [the corrected backbone theorem](https://github.com/eliottcassidy2000/each-problem/commit/6df312af52913c59f4e8cf1204c0de321f230bc9).

## Exact first odd disconnection

Use one bit per lexicographic pair i<j, 1 meaning i beats j. The vertices are isomorphism classes T equal to their converse. A nonloop single-arc flip is nonneutral iff its cyclic triangle count changes. At n=3,5 the nonneutral graph is connected, with respectively 2,8 vertices and 1,9 edges. At n=7 it has **three connected components of orders 8,16,64**, with 144 edges total. The smallest component is exactly the cube:
```
38: 42 310 613
42: 38 617 700
310: 38 700 5237
613: 38 617 5237
617: 42 613 9258
700: 42 310 9258
5237: 310 613 9258
9258: 617 700 5237
```
In particular this refutes universal odd-order nonneutral connectivity. The full graph's 30 neutral edges split into 6 internal to the 16-component, 20 internal to the 64-component, 2 between 16 and 64, 2 between 8 and 64, and none elsewhere. Neutral bridges are indispensable, not merely parity violations. Restrict further to edges with a literal common reversing involution: 126 of the 144 nonneutral class edges admit one in some labeling; the corresponding components have sizes ten 8s and two 4s. The remaining 18 nonneutral class edges are genuine frame changes, so even the nonneutral graph is larger than the common-frame graph. The smallest component's eight Hamilton counts (in the mask order displayed) are 25,31,49,69,79,67,117,143. Thus its isolation is not explained by the scalar forbidden values.

## The independent all-size exclusion

Every strong tournament on at least k>=3 vertices contains a directed cycle of length k. Elementary extension: if a k-cycle is not spanning, any outside vertex with mixed directions to the cycle inserts in a consecutive arc. Otherwise all outside vertices are of two uniform types A→C→B, and strong connectivity requires a B→A arc (both types nonempty). Take k−1 consecutive cycle vertices, append b,a, and close to the start. In either case get length k+1. Every induced directed cycle support is strong. Also H(T) is nondecreasing under induced extension: insert each new vertex into each old Hamilton path at its first legal location (before first, after last, or between adjacent vertices), and recover the old path by deletion. Consequently strong order >=7 implies H>=25, by the exact 7-site strong census below. The strong minima at orders 3,4,5,6,7 are 3,5,9,15,25, respectively. No strong board of order <=6 realizes 7 or 21 (the counts below 25 are respectively 3;5;9,11,13,15;15,17,19,23). A general tournament has an acyclic ordered SCC condensation, and H multiplies over these components. A product equal to 7 or 21 necessarily contains a nonunit factor 7 or 21, both excluded. This recovers only the established negative half of Chan–Pak; the existence half remains open. It replaces the source's unsupported jump from a finite census by an explicit cutoff proof.

## Reproducible certificate (Python 3, exhaustive labeled-orbit quotient; no external libraries)

```python
from itertools import permutations, combinations
from collections import defaultdict
for n in range(3,8):
    E=list(combinations(range(n),2)); idx={e:i for i,e in enumerate(E)}
    N=1<<len(E); FULL=N-1
    perms=list(permutations(range(n)))
    maps=[]
    for p in perms:
        b=[1<<idx[tuple(sorted((p[i],p[j])))] for i,j in E]
        z=sum(b[k] for k,(i,j) in enumerate(E) if p[i]>p[j])
        maps.append((b,z))
    def rel(x,t):
        b,z=t
        while x:
            l=x&-x; z^=b[l.bit_length()-1]; x^=l
        return z
    cls=[-1]*N; R=[]
    for x in range(N):
        if cls[x]<0:
            i=len(R); R.append(x)
            for t in maps: cls[rel(x,t)]=i
    def adj(x,i,j):
        return bool(x>>idx[i,j]&1) if i<j else not bool(x>>idx[j,i]&1)
    def tri(x):
        d=[sum(adj(x,i,j) for j in range(n) if i!=j) for i in range(n)]
        return n*(n-1)*(n-2)//6-sum(a*(a-1)//2 for a in d)
    def reach(x,reverse=False):
        S={0}
        for _ in range(n):
            S|={j for i in S for j in range(n) if i!=j and
                (adj(x,j,i) if reverse else adj(x,i,j))}
        return len(S)==n
    def H(x):
        D=[[0]*n for _ in range(1<<n)]
        for i in range(n): D[1<<i][i]=1
        for s in range(1,1<<n):
            for i in range(n):
                if D[s][i]:
                    for j in range(n):
                        if not (s>>j&1) and adj(x,i,j):
                            D[s|1<<j][j]+=D[s][i]
        return sum(D[-1])
    SC={i for i,x in enumerate(R) if cls[x^FULL]==i}
    strongH=[H(x) for x in R if reach(x) and reach(x,True)]
    allE=set(); non=set(); shared=set()
    inv=[(p,t) for p,t in zip(perms,maps) if all(p[p[i]]==i for i in range(n))]
    for i in SC:
        x=R[i]; rev=[p for p,t in inv if rel(x,t)==x^FULL]
        for k,(u,v) in enumerate(E):
            y=x^(1<<k); j=cls[y]
            if j==i or j not in SC: continue
            key=tuple(sorted((i,j))); allE.add(key)
            if tri(x)==tri(y): continue
            non.add(key)
            if any(p[u]==v and p[v]==u for p in rev): shared.add(key)
    def components(edges):
        seen=set(); parts=[]
        for i in sorted(SC):
            if i in seen: continue
            C={i}
            while True:
                B=C|{v for u,v in edges if u in C}|{u for u,v in edges if v in C}
                if B==C: break
                C=B
            seen|=C;parts.append(C)
        return parts
    print(n,len(R), min(strongH),sorted(set(h for h in strongH if h<25)),
          len(SC),len(non),sorted(map(len,components(non))),
          len(shared),sorted(map(len,components(shared))))
    if n==7:
        P=components(non)
        g={i:k for k,C in enumerate(P) for i in C}
        print(sorted((len(C),min(R[i] for i in C)) for C in P))
        cnt=defaultdict(int)
        for i,j in allE-non: cnt[tuple(sorted((len(P[g[i]]),len(P[g[j]]))))]+=1
        print(dict(cnt))
        C=min(P,key=len)
        for i in sorted(C,key=lambda i:R[i]):
            print(R[i],sorted(R[v if u==i else u] for u,v in non if i in (u,v)))
```

Orbit census (labeled masks all covered): n=3..7 classes 2,4,12,56,456. The computation is exact integer enumeration. The shared-edge test checks all flips from each canonical source, and all reversing involutions of that source, so any differently labeled common-frame edge is included by conjugating back.

## Three underused structural lenses
- [Flag DRT spectral construction](https://github.com/eliottcassidy2000/math/commit/710c5322775b163a16f73cfde7efb3e7b863be97): adding two marked apexes is a spectral construction, but a nonneutral component cannot be assumed invariant under such an enlargement. The eight-class cube is the sharp test.
- [Global-witness density versus Vmax criterion](https://github.com/eliottcassidy2000/math/commit/04489ebd006259948f960010e50cd035289b51f7): the smaller sufficient predicate can discard genuine witnesses; the shared-frame subgraph loses precisely 18 nonneutral edges.
- [Integer CRT automaton rewrite](https://github.com/eliottcassidy2000/math/commit/7a13c858519e01f86d8c40268d30fede0226765d): retain exact integer state before quotienting. Here signed permutation bits make the isomorphism and neutral/seam tests exact.

The seven-residue doublet floor is a positivity theorem, whereas the seven-site tournament graph has disconnected nonneutral sectors. Positivity of a local odd cycle does not imply any corresponding global graph connectivity. The eight-site crossing-independence question is separate from this census.
