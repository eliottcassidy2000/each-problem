# The full flag complexes through seven are wedges of circles and spheres

Source: [S241b](https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b), actual `04-computation/essential_cycles_s241b.py` and printed output. The floating least-square test correctly identifies two n=5 essential cycles in its particular spanning tree, but nonzero cycles in an arbitrary basis need not be independent, and the SVD does not establish the integral presentation or homotopy type. The transitive vertex on both displayed cycles is an artifact of the selected tree.

## Theorem (exact finite, actual topology)
For the converse-merged simple tournament metagraph G_n, X_n=flag(G_n), 
```
X_5 ≃ wedge(2 S^1)
X_6 ≃ wedge(15 S^1, 7 S^2)
X_7 ≃ wedge(815 S^1, 39 S^2).
```
In particular the fundamental groups are free, and the n=6,7 two-homology classes can be carried by actual spherical maps. This is stronger than the integral H_1/H_2 computation in [S240 transfer](https://github.com/eliottcassidy2000/each-problem/commit/8ef02ec4b24a78020ed554a404e11382e2cbb8c0). No assertion for n≥8.

Proof certificate: enumerate actual quotient graphs by adjacent transpositions and converse. Enumerate all cliques. Repeatedly choose a nonempty face sigma with exactly one immediate coface tau, where tau is maximal and dim tau=dim sigma+1, and remove the pair (sigma,tau). This is an elementary simplicial collapse. Choose largest dimension first, then lexicographic face order. This eliminates all cells in dimension ≥3.

Contract any spanning tree in the remaining one-skeleton, a contractible CW subcomplex, which preserves homotopy type. Orient each residual edge by increasing class index; the non-tree edges give free generators. Each residual triangle is an attaching word of length at most 3. Apply the following elementary presentation move until no nonempty word remains: choose a generator x occurring exactly once (either sign) in some attaching word. Rotate that word cyclically to x^epsilon w with w not using x. The disk gives x=w^-epsilon; homotope every other attaching map through this disk using that substitution. The original x edge is then used just once by one disk and is removable along with that disk (equivalently an elementary relative CW expansion/collapse). Freely or cyclically reducing a word merely homotopes its attaching map. This operation is a homotopy equivalence of presentation complexes, not merely an abstract group isomorphism. When all residual words are empty, the resulting graph of loops with trivially attached 2-cells is precisely a wedge of circles and 2-spheres.

Exact outcomes:
```text
n residual f-vector after simplicial collapse   pairs removed
5 7,8,0,0    15
6 32,109,70,0,0    72
7 270,1525,480,0    681
n initial generators relators   eliminated pairs final generators empty relators nonempty relators max word length
5 2 0 0 2 0 0 0
6 78 70 63 15 7 0 3
7 1256 480 441 815 39 0 10
```
At n=5 the nine-site spanning tree of the original graph is unnecessary. The explicit collapsed core is a theta graph with three paths between masks 40 and 41: [40,41], [40,5,4,41], [40,8,12,76,41]. Thus generators (40,5,4,41,40) and (40,8,12,76,41,40) avoid the transitive class 0 completely; their actual H lists are [15,3,5,13] and [15,9,11,15,13]. Each loop has a distinct outer edge, so the pair is primitive over Z without numerical tests.

At n=6,7 the residual simplicial complexes have no elementary free edges left inside their 2-dimensional cores (all triangle incidences there are ≥2), yet the later generator-relator moves succeed. This distinguishes simplicial collapse from general homotopy equivalence. The preexisting 7 or 39 2-spheres survive any square-disk completion by the pair exact sequence; adding disks kills loops but cannot erase these classes. For a full flag complex with s distinct projected square disks, the completed H_2 rank is beta2(X)+s-beta1(X), since the relative group is Z^s in degree 2 and zero elsewhere. In the previously computed cases n=5,6,7 this yields ranks 4,183,7448 respectively (s=6,191,8224). If instead only triangles are kept before adding the disks, add the rank of the omitted d3 boundaries (2,37,83), obtaining 6,220,7531. This rank identity needs the previously proved simple connectivity and does not assert that a general higher-dimensional completion is contractible.

## Exact executable certificate

Python 3, no external libraries. Bit convention: lexicographic unordered pair, 1 means i→j for i<j. The graph construction and choice order are fully specified. Independent JS execution produced the table above; the following is a direct replay of those steps.

```python
from itertools import combinations
from collections import deque, Counter
def graph(n):
    P=list(combinations(range(n),2)); I={e:i for i,e in enumerate(P)}
    m=len(P); N=1<<m; maps=[]
    for k in range(n-1):
        p=list(range(n)); p[k],p[k+1]=p[k+1],p[k]
        J=[I[tuple(sorted((p[i],p[j])))] for i,j in P]
        tabs=[[sum(((z>>t)&1)<<J[7*c+t] for t in range(min(7,m-7*c)))
               for z in range(128)] for c in range((m+6)//7)]
        maps.append((1<<I[k,k+1],tabs))
    def move(b):
        for t,ts in maps:
            yield t^sum(T[(b>>(7*c))&127] for c,T in enumerate(ts))
        yield b^(N-1)
    lab=[-1]*N; R=[]
    for b in range(N):
        if lab[b]>=0: continue
        i=len(R); lab[b]=i; R.append(b); Q=deque([b])
        while Q:
            for z in move(Q.popleft()):
                if lab[z]<0: lab[z]=i; Q.append(z)
    A=[set() for _ in R]
    for i,b in enumerate(R):
        for t in range(m):
            j=lab[b^(1<<t)]
            if i!=j: A[i].add(j); A[j].add(i)
    return R,A

def cliques(A):
    F=[]
    def rec(p,b):
        if p:
            if len(F)<len(p): F.append([])
            F[len(p)-1].append(p)
        for i,v in enumerate(b):
            rec(p+(v,),[w for w in b[i+1:] if w in A[v]])
    rec((),list(range(len(A))))
    return F

def facets(f):
    return [f[:j]+f[j+1:] for j in range(len(f))]
def collapse(F):
    U={f:set() for bank in F for f in bank}
    for f in U:
        if len(f)>1:
            for a in facets(f): U[a].add(f)
    pairs=0
    while True:
        found=None
        for d in range(len(F)-1,0,-1):
            for f in F[d-1]:
                if f in U and len(U[f])==1:
                    g=next(iter(U[f]))
                    if not U[g]: found=(f,g); break
            if found: break
        if not found: break
        f,g=found
        for a in facets(g): U[a].remove(g)
        if len(f)>1:
            for a in facets(f): U[a].remove(f)
        del U[f]; del U[g]; pairs+=1
    return list(U),pairs

def red(w):
    t=[]
    for a in w:
        if not a: continue
        if t and t[-1]==-a: t.pop()
        else: t.append(a)
    while len(t)>1 and t[0]==-t[-1]: t=t[1:-1]
    return t

def presentation(f):
    vs=[a[0] for a in f if len(a)==1]
    E=[a for a in f if len(a)==2]; T=[a for a in f if len(a)==3]
    assert all(len(a)<=3 for a in f)
    A={v:[] for v in vs}
    for a,b in E: A[a].append(b); A[b].append(a)
    def key(a,b): return tuple(sorted((a,b)))
    Q=[vs[0]]; seen=set(Q); tree=set()
    for a in Q:
        for b in A[a]:
            if b not in seen:
                seen.add(b); Q.append(b); tree.add(key(a,b))
    assert len(seen)==len(vs)
    ix={e:i+1 for i,e in enumerate(e for e in E if e not in tree)}
    def edge(a,b): return (1 if a<b else -1)*ix.get(key(a,b),0)
    rel=[red([edge(a,b),edge(b,c),edge(c,a)]) for a,b,c in T]
    return len(ix),rel

def simplify(g,rs):
    steps=0; mx=max(map(len,rs),default=0)
    while True:
        freq=Counter(abs(a) for w in rs for a in w)
        best=None
        for i,w in enumerate(rs):
            cnt=Counter(map(abs,w))
            for j,a in enumerate(w):
                x=abs(a)
                if cnt[x]!=1: continue
                score=(len(w)-1)*(freq[x]-1)
                candidate=(score,len(w),i,j,x)
                if best is None or candidate<best: best=candidate
        if best is None: break
        _,_,i,j,x=best
        w=rs.pop(i)
        other=w[j+1:]+w[:j]
        sub=[-a for a in other[::-1]] if w[j]>0 else other
        inv=[-a for a in sub[::-1]]
        rs=[red([z for a in w for z in (sub if a==x else inv if a==-x else [a])])
            for w in rs]
        steps+=1; mx=max(mx,max(map(len,rs),default=0))
    return g-steps,sum(not w for w in rs),sum(bool(w) for w in rs),steps,mx

for n,expected in [(5,(2,0,0)),(6,(15,7,0)),(7,(815,39,0))]:
    R,A=graph(n); F=cliques(A); f,pairs=collapse(F)
    g,rs=presentation(f)
    out=simplify(g,rs)
    assert out[:3]==expected
    print(n,[sum(len(a)==i+1 for a in f) for i in range(len(F))],pairs,g,len(rs),out)
```

## Links
The [square-completion theorem](https://github.com/eliottcassidy2000/each-problem/commit/8ef02ec4b24a78020ed554a404e11382e2cbb8c0) supplies the missing paths; [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) and [deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) retain the actual cancellation witness. Here the noncommutative relator is a stricter mark than its abelian boundary vector. The result is not directed path homology of individual tournaments, nor an all-order wedge theorem.
