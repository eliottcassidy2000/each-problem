# Transfer 1054 — small orientation-sensitive read
Source: [S92h](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138).
For a vertex v write d(v) for out-degree and t(v) for number of directed triangles through v. Let M be the histogram of ordered label pairs ((d(u),t(u)),(d(v),t(v))) over arcs u→v. It is a relabeling invariant, explicitly orientation-sensitive. At order six it distinguishes every non-self-converse class from its converse. The coarser histogram with d only distinguishes 20 of the 22 converse pairs, so triangle labels repair exactly two residual pairs.

Proof by complete finite replay (no floating eigenspectrum or support deduplication):
```python
from itertools import combinations, permutations
from collections import Counter
n=6; E=list(combinations(range(n),2)); full=(1<<len(E))-1
P=list(permutations(range(n)))
def adj(m):
    A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(E):
        A[i][j]=(m>>k)&1; A[j][i]=1-A[i][j]
    return A
def encode(A,p):
    return sum(A[p[i]][p[j]]<<k for k,(i,j) in enumerate(E))
def signature(A,refine):
    d=list(map(sum,A)); t=[0]*n
    for i,j,k in combinations(range(n),3):
        if A[i][j]*A[j][k]*A[k][i] or A[j][i]*A[k][j]*A[i][k]:
            for v in (i,j,k): t[v]+=1
    f=list(zip(d,t)) if refine else d
    return Counter((f[i],f[j]) for i in range(n) for j in range(n) if A[i][j])
owner={}; founders=[]
for m in range(full+1):
    if m in owner: continue
    A=adj(m); idx=len(founders); founders.append(m)
    for p in P: owner[encode(A,p)]=idx
pairs=[(m,founders[owner[full^m]]) for i,m in enumerate(founders) if owner[full^m]>i]
assert len(founders)==56 and len(pairs)==22
assert sum(signature(adj(a),False)==signature(adj(b),False) for a,b in pairs)==2
assert all(signature(adj(a),True)!=signature(adj(b),True) for a,b in pairs)
```
An independent exact JavaScript orbit census reproduced 56,22,2,0. The algorithm for M is O(n³) and never chooses a canonical vertex order. Under converse the label changes by (d,t)→(n−1−d,t) and arc endpoints exchange; this gives a direct algebraic test without needing the converse adjacency matrix. Not claimed complete for all tournaments, nor even for all chiral pairs at larger n.
