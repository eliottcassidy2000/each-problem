# Pentagon content, ten-site interface, and the exact double-cover spectrum

Transfer 674, [S116n24](https://github.com/eliottcassidy2000/math/commit/b6aee2459baac1a1ca539360c87fb9e8f9740035). Here is a literal 5→10→20 structure instead of the archival numerological conflation: a 5-cycle in the 10-vertex Petersen graph either lifts as two 5-cycles or one 10-cycle in a signed double cover. The dodecahedron has pentagonal faces; its dual icosahedron has triangular faces and valence five, not pentagonal faces.

## Complete voltage classification

Take the Petersen graph P=Kneser(5,2), indexed by the lexicographic two-subsets of {0,...,4}; edges join disjoint subsets. Each edge e has a voltage σ_e∈F2, and the physical lift joins (u,s) to (v,s+σ_e). Switching vertex sheet names adds a coboundary. A spanning tree gauges nine voltages to zero, leaving six arbitrary chord bits. This gives precisely 64 switched charts, including the disconnected trivial chart. All nontrivial ones are connected since a nonzero cycle voltage swaps sheets.

List the 12 undirected pentagons by their least vertex, taking the orientation with second vertex smaller than last. The vector of pentagon voltage sums is a **binary [12,6,4] linear code** (rank six, minimum distance four), with exact weight enumerator
```
1 + 15 z^4 + 32 z^6 + 15 z^8 + z^12.
```
Hence one wrong named pentagon parity can be corrected uniquely, up to sheet switches, and three errors can be detected. This is a complete named cycle register on this specific graph. Counting only the number of odd pentagons loses information: weight six splits into two S5 orbits of size 30 and 2.

The lift adjacency splits on sheet-even and sheet-odd subspaces into P and the signed adjacency S_σ. Here are all six switching/relabeling orbits, with lexicographic zero-based edge list
```
[[0,7],[0,8],[0,9],[1,5],[1,6],[1,9],[2,4],[2,6],[2,8],[3,4],[3,5],[3,7],[4,9],[5,8],[6,7]]
```
and tree edge indices [0,1,2,5,3,4,7,6,9], sorted free chord indices [8,10,11,12,13,14]. The integer mask uses those chords from least significant bit. The signed characteristic polynomial is given by descending coefficients, including zeros.

|representative mask|orbit size|odd pentagons|5-cycles in lift|number nonzero polynomial coefficients|signed charpoly coefficients|
|---:|---:|---:|---:|---:|---|
|0|1|0|24|9|1,0,-15,0,75,-24,-165,120,120,-160,48|
|1|15|4|16|9|1,0,-15,0,75,-8,-149,40,104,-32,-16|
|3|30|6|12|5|1,0,-15,0,75,0,-141,0,80,0,0|
|5|15|8|8|9|1,0,-15,0,75,8,-149,-40,104,32,-16|
|27|2|6|12|4|1,0,-15,0,75,0,-125,0,0,0,0|
|56|1|12|0|9|1,0,-15,0,75,24,-165,-120,120,160,48|

Every 5-cycle in the lift projects to a 5-cycle in P: a nonbacktracking closed length-five walk in a girth-five graph cannot repeat a vertex. Each even-voltage pentagon gives two cycles of length five, each odd-voltage one length ten. Thus 12 lift pentagons occur in **both** six-weight orbits, but the signed spectrum separates them. In fact their t=0 multiplicities are 2 and 4. The all-positive chart has two disconnected components; the all-negative chart is the connected bipartite canonical double cover. A cover is bipartite iff its signed voltages agree mod switching with the all-negative chart (every closed odd walk must have odd total voltage and every even closed walk even). This is also the unique weight-twelve chart, up to switching.

The mask-27 orbit is the **dodecahedral cover**: use generalized Petersen graph GP(10,2), with outer edges u_i u_(i+1), spokes u_i v_i, inner edges v_i v_(i+2). Quotienting by i↦i+5 gives GP(5,2), isomorphic to the lexicographic Kneser P via (u0,...,u4,v0,...,v4)↦(0,7,3,4,9,8,6,5,2,1). In the natural sheet labeling the voltage bitmask on the 15 edges is 276; tree gauge gives chord mask27. Thus its signed charpoly is t^4(t²−5)^3. The equally pentagon-rich mask3 cover is not isomorphic to the dodecahedral one, since their adjacency spectra differ. This distinguishes two 20-site meetings with exactly twelve 5-cycles. The statement classifies lifts with their cover structure and, by the six distinct spectra, also gives six distinct underlying graph isomorphism types.

## Exact replay

The following is a reference for the code and orbit classification. The actual JS replay enumerated all 64 charts, all 120 S5 permutations, and Newton identities on six signed adjacency matrices with exact BigInt. Independent GP quotient mapping checked all 15 signed edges and produced mask27. The polynomial coefficients are computed from traces by Newton's identity; no approximate eigensolver is used.

```python
from itertools import combinations,permutations
from collections import Counter
V=list(combinations(range(5),2))
E=[(i,j) for i,j in combinations(range(10),2) if not set(V[i])&set(V[j])]
tree=[0,1,2,5,3,4,7,6,9]
C=[i for i in range(15) if i not in tree]
P=[[0,7,3,4,9],[0,7,3,5,8],[0,7,6,1,9],[0,7,6,2,8],[0,8,2,4,9],[0,8,5,1,9],[1,5,3,4,9],[1,5,3,7,6],[1,5,8,2,6],[1,6,2,4,9],[2,4,3,5,8],[2,4,3,7,6]]
def eid(i,j):return E.index(tuple(sorted((i,j))))
assert all(all(tuple(sorted((p[i],p[(i+1)%5]))) in E for i in range(5)) for p in P)
# Independently generate all least-root, reversal-normalized pentagons.
assert set(map(tuple,P))=={p for p in permutations(range(10),5) if p[0]==min(p) and p[1]<p[-1] and all(tuple(sorted((p[i],p[(i+1)%5]))) in E for i in range(5))}
def sign(m):return sum(1<<e for i,e in enumerate(C) if m>>i&1)
def code(m):return tuple(sum((sign(m)>>eid(p[i],p[(i+1)%5]))&1 for i in range(5))%2 for p in P)
words={code(m) for m in range(64)}
assert len(words)==64
assert Counter(map(sum,words))=={0:1,4:15,6:32,8:15,12:1}
def normalize(z):
    s={0:0}
    while len(s)<10:
        for e in tree:
            a,b=E[e]
            if (a in s)!=(b in s):
                if b in s:a,b=b,a
                s[b]=s[a]^((z>>e)&1)
    return sum(1<<i for i,e in enumerate(C) if ((z>>e)&1)^s[E[e][0]]^s[E[e][1]])
acts=[]
for p in permutations(range(5)):
    a=[V.index(tuple(sorted(p[j] for j in v))) for v in V]
    acts.append([eid(a[i],a[j]) for i,j in E])
left=set(range(64));out=[]
while left:
    m=min(left);z=sign(m)
    orbit={normalize(sum(1<<a[i] for i in range(15) if z>>i&1)) for a in acts}
    out.append((m,len(orbit),sum(code(m))));left-=orbit
assert out==[(0,1,0),(1,15,4),(3,30,6),(5,15,8),(27,2,6),(56,1,12)]
```

Archive roots: [S116n18 signed Petersen four-pole](https://github.com/eliottcassidy2000/each-problem/commit/e9922eaf740503f3e2c2c3cc7ce75bd52846f796), [heptagon triangulation quotient](https://github.com/eliottcassidy2000/each-problem/commit/f3acf195684ddecfe51d5372cdff18e29d4a3e00), [marked spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). This gives an exact cover and code at 5/10/20, not an explanation of all Platonic solids or the count of Fermat primes. Further test: how many actual voltage marks (pentagon or other short cycles) are needed to distinguish all 64 physical switching classes under erasures, and which are recoverable from unmarked spectrum only?
