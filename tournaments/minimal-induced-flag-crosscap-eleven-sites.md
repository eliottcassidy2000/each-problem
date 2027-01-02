# A doubly minimal induced flag crosscap in an eleven-site tournament

Credit: Euler's initial 15-vertex/28-face RP2 carrier, board and parity certificate at https://app.slack.com/archives/C0CR5PHT4LR/p1798857255080159 . In that original board the entire 15-dimensional binary top-cycle kernel has 32768 elements. The half-boundary pairing with Euler's 26-edge cocycle is a linear functional on this kernel: adding two lifted binary face chains changes the lift by twice a face chain, so halving the boundary changes the result by a boundary. Exactly 16384 cycles have nonzero pairing. Enumeration by a binary Gaussian basis and Gray order yields minimum support 28 faces, attained exactly twice, both RP2 carriers. They meet in six triangle-vertices and three edges (25,39),(21,39),(21,33), with no common faces. Thus the original carrier was optimal for its own board among mod2 top cycles detected by that cocycle.

Two arc flips, (0,8) and (1,2), produce a smaller, induced carrier. New outmasks:
[732,1253,88,1010,930,1221,272,836,551,102,989]

Lexicographic numbering of the 40 cyclic triangles, zero-based. The following twenty faces describe the new carrier:
[[3,14,28],[3,14,39],[3,19,25],[3,19,28],[3,25,39],[5,12,28],[5,12,39],[5,19,21],[5,19,28],[5,21,39],[8,12,25],[8,12,36],[8,14,21],[8,14,36],[8,19,21],[8,19,25],[12,25,39],[12,28,36],[14,21,39],[14,28,36]]

Its 11 vertices are {3,5,8,12,14,19,21,25,28,36,39}, and it has 30 edges,20 facets. Every edge has exactly two cofacets, every link is a single circle, degrees 4^1 5^4 6^6. It is connected with χ=1, hence a triangulated real projective plane. Moreover the full induced subcomplex on these 11 cyclic-triangle vertices has precisely these 30 disjointness edges and 20 faces, so this carrier is FLAG. Bibby et al., [Minimal flag triangulations of lower-dimensional manifolds](https://arxiv.org/abs/1909.03303), establish that flag RP2 requires 11 vertices; equivalently the 20 faces follow by Euler and 3F=2E. Adamaszek's [Small flag complexes with torsion](https://arxiv.org/abs/1208.3892) also excludes H1 torsion in all flag complexes on <=10 vertices. This realizes the absolute flag-vertex minimum on the minimum physical tournament order (n=11 by earlier integral incidence theorem). It is not a lower bound on arbitrary NONflag subcomplex carriers.

Here is an explicit cocycle on the whole triangle-only complex (40,281,230). Mark the following 64 edges:
[[1,39],[2,28],[2,29],[2,31],[3,28],[4,14],[4,31],[5,28],[5,39],[6,12],[6,29],[7,12],[7,14],[8,12],[8,14],[8,29],[8,31],[9,12],[9,14],[9,29],[9,31],[10,31],[10,39],[11,29],[12,24],[12,25],[12,26],[12,27],[12,28],[12,30],[12,32],[12,33],[12,34],[12,35],[12,36],[12,39],[13,29],[14,20],[14,21],[14,22],[14,23],[14,28],[14,34],[14,35],[14,36],[15,29],[15,31],[16,29],[16,31],[17,28],[17,29],[17,31],[19,28],[20,39],[21,31],[21,39],[22,31],[23,31],[25,29],[26,29],[27,29],[29,32],[29,33],[29,39]]

Every triangle face of the full complex has zero mod2 edge sum. For the carrier's 20 faces in ascending orientation, z=∂(sum faces)/2 is an integral cycle, and pairing the marked cocycle with z gives 1 mod2. Thus z is nonzero of order exactly two in the whole triangular complex. The mixed-face free collapse at 3r+2 gives persistence in the full odd-cycle support complex, and the support section lifts to actual named cycles. This is not merely a projective plane sitting in a larger contractible complex.

## Reproduction

```python
from itertools import combinations
M=[732,1253,88,1010,930,1221,272,836,551,102,989]
P=[[3,14,28],[3,14,39],[3,19,25],[3,19,28],[3,25,39],[5,12,28],[5,12,39],[5,19,21],[5,19,28],[5,21,39],[8,12,25],[8,12,36],[8,14,21],[8,14,36],[8,19,21],[8,19,25],[12,25,39],[12,28,36],[14,21,39],[14,28,36]]
C={tuple(x) for x in [[1,39],[2,28],[2,29],[2,31],[3,28],[4,14],[4,31],[5,28],[5,39],[6,12],[6,29],[7,12],[7,14],[8,12],[8,14],[8,29],[8,31],[9,12],[9,14],[9,29],[9,31],[10,31],[10,39],[11,29],[12,24],[12,25],[12,26],[12,27],[12,28],[12,30],[12,32],[12,33],[12,34],[12,35],[12,36],[12,39],[13,29],[14,20],[14,21],[14,22],[14,23],[14,28],[14,34],[14,35],[14,36],[15,29],[15,31],[16,29],[16,31],[17,28],[17,29],[17,31],[19,28],[20,39],[21,31],[21,39],[22,31],[23,31],[25,29],[26,29],[27,29],[29,32],[29,33],[29,39]]}
T=[]
for i,j,k in combinations(range(11),3):
    a,b,c=M[i]>>j&1,M[j]>>k&1,M[k]>>i&1
    if a==b==c: T.append((1<<i)|(1<<j)|(1<<k))
E={(a,b) for a,b in combinations(range(len(T)),2) if not T[a]&T[b]}
F={f for f in combinations(range(len(T)),3) if all(e in E for e in combinations(f,2))}
V=set(sum(P,[]))
Q={tuple(f) for f in P}
assert (len(T),len(E),len(F))==(40,281,230)
assert Q=={f for f in F if set(f)<=V}
R={e for e in E if set(e)<=V}
assert len(V)==11 and len(R)==30 and len(Q)==20
assert all(sum(set(e)<=set(f) for f in Q)==2 for e in R)
for v in V:
    L={tuple(x for x in f if x!=v) for f in Q if v in f}
    W=set(sum((list(e) for e in L),[]))
    assert all(sum(w in e for e in L)==2 for w in W)
    U={next(iter(W))}
    while True:
        A=U|{w for e in L if U.intersection(e) for w in e}
        if A==U:break
        U=A
    assert U==W
U={next(iter(V))}
while True:
    A=U|{w for e in R if U.intersection(e) for w in e}
    if A==U:break
    U=A
assert U==V
assert C<=E and all(sum(e in C for e in combinations(f,2))%2==0 for f in F)
Z={e:0 for e in E}
for a,b,c in P:
    Z[a,b]+=1;Z[a,c]-=1;Z[b,c]+=1
assert all(z%2==0 for z in Z.values())
assert sum(Z[e]//2 for e in C)%2==1
```

Search scope: all 55 single-arc neighbors of the original witness were screened for nonzero mod2 Bockstein (13 detected); ten of these had kernel dimension <=20 and complete kernel traversal, none below 28. Three larger kernels were not exhaustively searched. Two sampled double-arc neighbors sufficed to reach the displayed 20-face carrier. No exhaustive classification of all eleven-site tournaments or nonflag carriers is claimed.
