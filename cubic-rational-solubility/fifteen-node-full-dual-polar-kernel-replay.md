# Full polar-kernel rank test on all 35 dual lines

For the exact smooth-contact rational 15-node control, use the coefficients, nodes and actual hyperplane deck from [the certified example](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52). Let U_T be the span of the three half-hyperplane forms in a dual PG(3,2) line T. For each of the 35 binary lines, the linear system
```
Hess F(v) w = 0 for all w in annihilator(U_T)
```
has rank **six** modulo 1009, hence over Q. Thus there is no nonzero geometric v with polar Hessian image contained in any of these three-normal spans. In particular no determinant-minus-product chart of cone type G=F−λh1h2h3 can occur on this example: a cone vertex v would satisfy this system by differentiating G, since the Hessian of h1h2h3 has image in U_T. If the cone/noncone chart dichotomy is exhaustive for these actual contacts, all 35 charts of this parent are noncone. The example is rationally split; this does not establish the rank pattern of a transitive parent, nor rule out other rank-three Hessian points.

This is an independently computed test of the global polar register discussed in the cubic thread, not a test of the six-internal-node hyperplane kernel (which was rank five for every partition on this example). The two uses of "rank five" are distinct.

## Replay

Use the existing example's F, mons, pts, H and rank(A,p) definitions. Run this exact field test (the test was independently replayed in JavaScript modular arithmetic).

```python
from itertools import combinations
p=1009
def kernel(A,n=6):
    A=[[x%p for x in r] for r in A]
    piv=[]
    for j in range(n):
        k=next((i for i in range(len(piv),len(A)) if A[i][j]),None)
        if k is None: continue
        q=len(piv)
        A[q],A[k]=A[k],A[q]
        a=pow(A[q][j],-1,p)
        A[q]=[a*x%p for x in A[q]]
        for i in range(len(A)):
            if i!=q:
                a=A[i][j]
                A[i]=[(x-a*y)%p for x,y in zip(A[i],A[q])]
        piv.append(j)
    return [[1 if i==j else -A[piv.index(i)][j]%p if i in piv else 0
             for i in range(n)] for j in range(n) if j not in piv]
norms=[]
for h in H:
    K=kernel([pts[i] for i in h])
    assert len(K)==1
    norms.append(K[0])
sig=[sum(1<<i for i in h) for h in H]
T=[I for I in combinations(range(15),3) if sig[I[0]]^sig[I[1]]^sig[I[2]]==0]
assert len(T)==35
# D[a][b][c] is the full third derivative tensor:
D=[[[0]*6 for _ in range(6)] for _ in range(6)]
for f,m in zip(F,mons):
    for a in range(3):
        for b in range(3):
            if a!=b: D[m[a]][m[b]][m[3-a-b]]+=f
for I in T:
    W=kernel([norms[i] for i in I])
    assert len(W)==3
    A=[[sum(D[a][b][c]*w[b] for b in range(6)) for c in range(6)]
       for w in W for a in range(6)]
    assert rank(A,p)==6
```

The marked kernels are six-column systems; the finite-field nonzero minors survive in characteristic zero because the contact normals and their annihilators reduce with the verified ranks. This makes the check a geometric exclusion, not just a finite-field search for rational v. No global cubic PR decision follows.