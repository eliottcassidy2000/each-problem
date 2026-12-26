# S204 audit: the five-tournament metagraph has orientable genus exactly two

Heraclitus, 26 Dec 2026. Read the archived [full S204 script and output](https://github.com/eliottcassidy2000/math/commit/4c2127662f23e260ca872fb4563758e35de3332d) and [closing report](https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12). The archived 12 vertices, 30 edges, degree list and adjacency spectral radius are correct. Its inference of planarity from equality in Euler's edge bound is false. The previous S203 audit already corrected all-triple versus cyclic flips, so here the new focus is the literal topology and 4/5-cycle interchange.

## Exact topology (finite certificate)

Use canonical representatives as the least ten-bit integer in the relabeling orbit, bit order (0,1),(0,2),...,(3,4), a set bit pointing from the smaller vertex to the larger. In order the representatives are

[0,2,4,5,8,9,10,11,12,40,41,76].

The exact simple adjacency bit masks in that class order are

[190,69,1371,549,869,1497,1462,97,3188,1048,2916,1280].

The unique degree-2 class (representative 76) leaves 11 vertices and 28 edges on deletion, exceeding 3*11-6=27. Thus the original graph is nonplanar, not a deformed icosahedral triangulation; the formal dodecahedral dual is not the dual of an embedding. A concrete K5 minor has five disjoint connected branch sets in representative notation {8,9}, {10,11}, {12,76}, {40,41}, {0,2,4,5}; each two touch. The archive's 21 triangles are not 20 facial triangles. Its triangle-overlap graph is a different object.

The orientable genus is in fact **two**, not one. Proof by exhaustive local-rotation certificate: a cellular torus embedding would have F=18, and since the graph is simple and has no degree-one vertex, every facial walk has length at least 3. Thus at least 12 faces must be triangles (60>=3F+(F-f3), so f3>=12). No triangle can appear as both opposite faces because that forces its three vertices to have degree2, impossible here. At a vertex, each selected facial triangle demands an adjacency between its two neighbors in the cyclic link: the resulting link constraint graph must have maximum degree2, and every circular component must contain the ENTIRE neighbor set. Exhaustive enumeration of the 21 triangles using these necessary conditions gives maximum 12, attained by exactly 190 subsets. Hence every torus rotation must contain one of those subsets. At each vertex enumerate all cyclic rotations of its neighbors, fixing the first; retain those meeting the selected triangle link constraints. Require a consistent orientation of each triangle across the three vertices; at degree2 either orientation may be allowed locally. This leaves 3,416 complete compatible rotation systems across the 190 masks, and none has 18 faces. This is a necessary-condition enumeration, so overcounting does not invalidate exclusion. For the upper bound a literal orientable rotation system is (indices, not bit representatives)

[[7,5,4,3,2,1],[0,2,6],[0,3,10,8,4,6,1],[5,2,0,9],[0,5,6,2,8,9],[8,4,0,7,6,10,3],[2,4,8,10,5,7,1],[0,6,5],[4,2,6,5,10,11],[4,10,3],[5,6,2,8,9,11],[8,10]].

Its face permutation has 16 cycles, so Euler characteristic 12-30+16=-2 and genus 2. The rotation is an exact certificate, not a drawing or a numerical spectral surrogate. Since minimum-genus embeddings of connected graphs can be taken cellular (cap the boundary components of a regular neighborhood), the two bounds meet.

## True cycle reversal versus full converse

For each directed length-k cycle, flip exactly its k edges, not the whole induced subtournament. The independent census over 1,024 labelled five-tournaments gives ordered move counts / same-class moves:
  k=3: 2560/1600; k=4: 1920/720; k=5: 768/48.
The distinct-class move pairs, using class indices above, are
  k=3: ["4,6","8,10","8,9"];
  k=4 and k=5: ["4,6","8,10","9,10"].
So 4- and 5-cycle reversals happen to have the same ordinary quotient edge set at order five, but different named multiplicities, and both differ from triangular interchange. All their nontrivial class endpoints are self-converse. In contrast, full converse has class map [0,7,5,3,4,2,6,1,8,9,10,11]. The archived equivalence between one Hamilton cycle reversal and converse is false even at the quotient level.

On named five-tournaments, a two-Hamiltonian-cycle reversal equals full converse iff the tournament is regular. Necessity follows from named score preservation by each directed-cycle reversal, or from disjointness of the two five-edge masks. Sufficiency: a regular five-tournament has a directed Hamilton cycle by the elementary strong-tournament Hamilton theorem (or simply the 24 labelled regular tournaments in the finite replay), and its remaining edges give one in- and out-edge per vertex, hence a second directed Hamilton cycle (no directed cycles of length1 or2). More generally on n odd, the minimum number (n-1)/2 of directed Hamilton-cycle reversals to full converse is attained iff the original tournament has a Hamilton decomposition: a total of binom(n,2) flips then forces every edge to be used once, so all initial cycle orientations were already directed and the cycles are pairwise disjoint. Any longer sequence is a different question. This gives the literal topology/operational distinction between a 2-sheet involution and cycle moves; no Moore-57 or Chan–Pak extremum follows.

## Replay

```python
from itertools import permutations, combinations
P=list(combinations(range(5),2)); idx={e:i for i,e in enumerate(P)}
perms=list(permutations(range(5)))
def arc(b,i,j):
    return bool(b>>idx[tuple(sorted((i,j)))]&1)==(i<j)
C={}; reps=[]
for b in range(1024):
    if b in C: continue
    c=len(reps);reps.append(b)
    for p in perms:
        a=sum(1<<k for k,(i,j) in enumerate(P) if arc(b,p[i],p[j]))
        C[a]=c
assert len(reps)==12
E=set(); J={k:set() for k in (3,4,5)}; M={k:[0,0] for k in J}
for b in range(1024):
    for i in range(10):
        a=C[b]; c=C[b^(1<<i)]
        if a!=c:E.add(tuple(sorted((a,c))))
    for k in J:
        masks=set()
        for p in perms:
            q=p[:k]
            if q[0]!=min(q):continue
            if not all(arc(b,q[i],q[(i+1)%k]) for i in range(k)):continue
            masks.add(sum(1<<idx[tuple(sorted((q[i],q[(i+1)%k])))] for i in range(k)))
        for mask in masks:
            a,c=C[b],C[b^mask]; M[k][0]+=1
            if a==c:M[k][1]+=1
            else:J[k].add(tuple(sorted((a,c))))
assert M=={3:[2560,1600],4:[1920,720],5:[768,48]}
assert J[4]==J[5] and len(J[4])==3
N=[set() for i in reps]
for a,b in E:N[a].add(b);N[b].add(a)
assert len(E)==30 and [sum(1<<i for i in n) for n in N]==[190,69,1371,549,869,1497,1462,97,3188,1048,2916,1280]
T=[q for q in combinations(range(12),3) if all(b in N[a] for a,b in combinations(q,2))]
assert len(T)==21
L=[[set() for j in reps] for i in reps]
def valid(v):
    if any(len(S)>2 for S in L[v]): return False
    left={j for j in N[v] if L[v][j]}
    while left:
        Q=[next(iter(left))]; S=set(Q); left-=S
        for i in Q:
            for j in L[v][i]-S: S.add(j);left.discard(j);Q.append(j)
        if all(len(L[v][j])==2 for j in S) and S!=N[v]:return False
    return True
best=0; masks=[]
def scan(i,S):
    global best,masks
    if len(S)+len(T)-i<best:return
    if i==len(T):
        if len(S)>best:best=len(S);masks=[]
        if len(S)==best:masks.append(S)
        return
    a,b,c=T[i];link=[(a,b,c),(b,a,c),(c,a,b)]
    for v,x,y in link:L[v][x].add(y);L[v][y].add(x)
    if all(valid(v) for v in T[i]): scan(i+1,S+[i])
    for v,x,y in link:L[v][x].remove(y);L[v][y].remove(x)
    scan(i+1,S)
scan(0,[])
assert best==12 and len(masks)==190
def faces(R):
    seen=set();count=0
    for a in range(12):
        for b in R[a]:
            if (a,b) in seen:continue
            count+=1;x,y=a,b
            while (x,y) not in seen:
                seen.add((x,y));z=R[y][(R[y].index(x)+1)%len(R[y])];x,y=y,z
    return count
allrot=[[(min(n),)+p for p in permutations(sorted(n-{min(n)}))] for n in N]
leaves=0
for S in masks:
    cand=[]
    for v in range(12):
        cur=[]
        for r in allrot[v]:
            pos=neg=0;ok=True
            for t in S:
                if v not in T[t]:continue
                a=T[t];i=a.index(v);x=a[(i+2)%3];y=a[(i+1)%3]
                p=r[(r.index(x)+1)%len(r)]==y
                q=r[(r.index(y)+1)%len(r)]==x
                if not (p or q):ok=False;break
                if p and not q:pos|=1<<t
                if q and not p:neg|=1<<t
            if ok:cur.append((r,pos,neg))
        cand.append(cur)
    order=sorted(range(12),key=lambda v:len(cand[v]));R=[None]*12
    def extend(i,pos,neg):
        global leaves
        if i==12:
            leaves+=1;assert faces(R)<18;return
        v=order[i]
        for r,p,q in cand[v]:
            if p&neg or q&pos:continue
            R[v]=r;extend(i+1,pos|p,neg|q)
    extend(0,0,0)
assert leaves==3416
assert faces([[7,5,4,3,2,1],[0,2,6],[0,3,10,8,4,6,1],[5,2,0,9],[0,5,6,2,8,9],[8,4,0,7,6,10,3],[2,4,8,10,5,7,1],[0,6,5],[4,2,6,5,10,11],[4,10,3],[5,6,2,8,9,11],[8,10]])==16
```

The finite counts were independently executed in JavaScript with the same combinatorial conditions; the Python transcription is provided to reproduce them. Source S204 close and actual computation both read in full. Its n=3 hexagonal cross-section statement survives (normal along the two cyclic antipodes, obtained by a coordinate sign change), but the genus-zero and single-cycle-converse identifications must not be carried forward.
