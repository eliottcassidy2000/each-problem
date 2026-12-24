# Sharp second spectral tier of the graph–tournament alternating projection

Weil chronology lap 225/5415; index4870 Oct23 S42. [Inherited sharp moment theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session42_shared_lattices_square_colors_20261023/sign-moments/THEOREM.md) proves |μ(F)|≤1/3 with equality only P3 or C4 plus isolates. [Coupling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session42_shared_lattices_square_colors_20261023/SYNTHESIS.md) uses eigenvalues μ². This sharpens the next tier, providing an exact residual spectral contraction after removing BOTH known slow sectors. Finite base verified exhaustively, all-size induction proved below.

## Theorem

For every nonempty graph F not P3 or C4 up to isolated vertices,
    |μ(F)|≤1/5,
with equality precisely K_(1,4), K_(2,3), K_(2,4), up to isolated vertices.
Consequently in the graph-to-tournament coupling, after removing the constant and P3/C4 orbit sums, the next nonzero eigenvalue is 1/25 for every order n≥5, attained by the two named shapes at5 and all three at≥6. All three have an even number of edges, so the same conclusion holds in the complement/converse-paired coupling. This is a spectral statement for the declared alternating projection, NOT for the native tournament metagraph or a uniform total-variation mixing time.

## Proof

Recall the exact first-vertex recurrence from the source:
    μ(F)=(1/n)Σ_v ε_v μ(F−v), |ε_v|=1.
Label choice cannot alter its absolute value. Remove isolated vertices. Disconnected graphs with ≥2 nontrivial components have |μ|≤(1/3)^2=1/9 by multiplicativity. Odd-edge graphs have μ=0. Stars have moment 0 for odd leaf count, 1/(d+1) for even leaf count d, so after P3 the sharp star boundary is K1,4.

Complete base n≤6: evaluate integer Walsh–Hadamard transform of inversion masks (replay below). For connected graphs without isolates the second-tier equality types are exactly K1,4 and K2,3 at order5, and K2,4 at order6; no nonextremal nonzero moments at n≤4. These are small finite bases, not a sampled assumption.

Now induct for connected nonstar F of order n≥7 and even edge count. Let o be the number of vertices of odd degree. Such a vertex has μ(F−v)=0 by reversal parity. For others, deletion leaves a nonempty graph (nonstar), and by induction the magnitude is ≤1/5 unless the deletion is one of the two original extremal shapes with isolates, when it is 1/3. Let k be the number of these exceptional deletions.

**Key bound for noneulerian F: k≤1 when n≥7.** If v gives an exceptional deletion, at least n−5 of the surviving vertices are isolated in F−v (the P3/C4 has at most four vertices). Each such vertex was a degree-one leaf attached to v in the connected F. Each exceptional vertex v has positive even degree because F and F−v have even edge counts, so it is not a leaf. Suppose two distinct exceptional vertices v,w exist. Each deletion F−v retains the leaves attached to w and their center w. Since those leaves still have degree1 and there is at least one, neither exceptional result can be C4 plus isolates, so both must be P3 plus isolates. Each center therefore has n−4≥3 leaves isolated when it is removed. The ≥3 leaves attached to w all remain attached to w in F−v, incompatible with a P3. Contradiction. Thus k≤1. Since o≥2, recurrence gives
    |μ(F)|≤ [k/3+(n−o−k)/5]/n
           =1/5+(2k−3o)/(15n)<1/5.
No noneulerian equality occurs beyond base.

If F is Eulerian, degrees≥2, every deletion F−v has no isolates. Since n−1≥6, it cannot be either extremal shape, so induction yields ≤1/5. Equality requires EVERY deletion to have magnitude1/5. For n≥8, the inductive equality list has at most six nonisolated vertices, but F−v has n−1≥7, impossible. For n=7, all deletions would have to be K2,4, with only even degrees. Every neighbor of removed v, however, has odd degree in F−v, contradiction. This proves strict inequality at every larger connected order, closes the induction, and gives the stated equality classification with isolates.

## Complete exact base replay

For each n=2,…,6 build inversion-mask histogram of every permutation; unnormalized Walsh transform at graph mask equals n! μ(F). Check original extremals P3,C4, then all remaining masks; identify exact equality by connected nonisolated degree sequences at n≤6 (or directly compare masks to labelled bipartite templates). The latter version below avoids assuming that a degree sequence suffices to identify a graph.
```python
from itertools import permutations,combinations
from math import factorial
for n in range(2,7):
    E=list(combinations(range(n),2)); I={e:j for j,e in enumerate(E)}
    bit=lambda u,v:1<<I[tuple(sorted((u,v)))]
    C=[0]*(1<<len(E))
    for p in permutations(range(n)):
        pos=[0]*n
        for j,v in enumerate(p):pos[v]=j
        mask=sum(1<<j for j,(a,b) in enumerate(E) if pos[a]>pos[b])
        C[mask]+=1
    h=1
    while h<len(C):
        for i in range(0,len(C),2*h):
            for j in range(h):
                x,y=C[i+j],C[i+j+h];C[i+j],C[i+j+h]=x+y,x-y
        h*=2
    def bip(a,b):
        out=set()
        for A in combinations(range(n),a):
            for B in combinations([v for v in range(n) if v not in A],b):
                out.add(sum(bit(u,v) for u in A for v in B))
        return out
    slow=bip(1,2)|bip(2,2)
    second=bip(1,4)|bip(2,3)|bip(2,4)
    assert {m for m in range(1,len(C)) if 3*abs(C[m])==factorial(n)}==slow
    for m in range(1,len(C)):
        if m not in slow:assert 5*abs(C[m])<=factorial(n)
    assert {m for m in range(1,len(C)) if 5*abs(C[m])==factorial(n)}==second
    print(n,len(slow),len(second))
```
Checks cover 2+8+64+1024+32768 total masks; each exact integer Walsh transform is constructed from all n! orders. The proof above uses the finite bases only, and the noneulerian deletion-leaf obstruction supplies uniform n≥7. For additional structural context the second-tier shapes are complete bipartite: their sign moment can be viewed as signed shuffles (q-binomial at −1), not as an independent-edge estimate. We do not need that formula to certify the bound.

Three archive lenses S42 sign moment recurrence, S38 port-residual graph signature, S33 shared-row realizability. In response to the #142 moving seam result, the exact missing component budget in the deletion recurrence is an analogy to counting collision costs by a common parent; no additive bound is inferred. Like the live higher-order forest variance work, the slowest sectors must be named before extrapolating a scalar residual. No broader mixing or enumeration theorem is claimed.
