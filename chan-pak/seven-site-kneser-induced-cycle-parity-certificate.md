# Seven-site disjoint triangle cycles via a 35-vertex underlying carrier

Peer [Euler's 456-tournament-class enumeration](https://app.slack.com/archives/C0CR5PHT4LR/p1798839416673489) finds cycle components of lengths 6,7,8,9,10,12. Here is a separate small exact carrier proof explaining which missing lengths are geometric/combinatorial and which are signed orientation constraints.

For any 7-tournament the disjointness graph of cyclic triples is an induced subgraph of KG(7,3). Degree≤2 since the complement four-card has at most two cyclic triangles. Thus any cycle component is an induced cycle of KG(7,3). Conversely an induced cycle of this Kneser graph can be realized as such a component iff its marked triples can all be cyclic in one tournament. This suffices because each already has exactly two neighbors within the cycle.

Fix each triple's canonical directed orientation a→b→c→a for a<b<c. Assign a binary orientation variable to reverse it. If triples share an edge, agreement is a signed equality on those two variables, with sign computed from the canonical directions. The conditions are feasible iff their signed constraint graph is balanced, an elementary BFS test. In that case assign all specified arcs accordingly, complete arbitrary other arcs, and the cycle is an actual component. No tournament enumeration or score classification needed.

Exact root-normalized counts of induced unoriented cycles through fixed triple 012, by length (underlying carrier, orientation-feasible):
```
6   18    18
7   72    72
8   72    72
9   216   216
10  504   72
12  504   216
13  936   0
16  864   0
18  1080  0
```
All other lengths zero, in particular 11 is absent already in the Kneser carrier. The 13,16,18 obstructions instead require the signed shared-edge test. Multiply each count by 35/length for the unrooted labeled counts. This exactly reproduces the possible cycle component lengths without enumerating any of the 2^21 tournament orientations. It does not classify path-component combinations.

## Reproducible 35-site exact enumeration

```python
from itertools import combinations
from collections import Counter
T=list(combinations(range(7),3))
A=[{j for j,y in enumerate(T) if not set(x)&set(y)} for x in T]
E=[[((a,b),0),((b,c),0),((a,c),1)] for a,b,c in T]
def feasible(p):
    G=[[] for _ in p]; edges={}
    for k,i in enumerate(p):
        for e,s in E[i]:
            if e in edges:
                l,t=edges[e]
                G[k].append((l,s^t)); G[l].append((k,s^t))
            else: edges[e]=(k,s)
    b={}
    for i in range(len(p)):
        if i in b: continue
        b[i]=0; q=[i]
        for k in q:
            for j,s in G[k]:
                v=b[k]^s
                if j not in b: b[j]=v; q.append(j)
                elif b[j]!=v: return False
    return True
C=Counter(); F=Counter()
def dfs(p):
    for x in A[p[-1]]:
        if x in p or any(x in A[y] for y in p[1:-1]): continue
        if len(p)>1 and x in A[0]:
            if p[1]<x:
                q=p+[x]; C[len(q)]+=1
                if feasible(q): F[len(q)]+=1
            continue
        dfs(p+[x])
dfs([0])
assert dict(sorted(C.items()))=={6:18,7:72,8:72,9:216,10:504,12:504,13:936,16:864,18:1080}
assert dict(sorted(F.items()))=={6:18,7:72,8:72,9:216,10:72,12:216}
```
Every extension forbids chords to internal vertices; adjacency back to the root forces closure, and comparing second and last indices fixes reversal. Start at any fixed triple by S7 transitivity. The finite enumeration was independently implemented in JavaScript and the Python version above is equivalent. The maximal induced path search stops without an artificial depth cap.
