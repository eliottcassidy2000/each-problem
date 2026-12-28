# Conversation passage 76 — root identification turns a missing-perspective defect into a small integral cycle register

Corpus 38/87, frozen passage 76, lines 41262–42056. The passage considers the two 15-site square-sum forests with component sizes 4,5,6, identical bulk edge-lattice discriminant 120 and different root placement. It connects the successful three-root gluing to a 13-vertex tree. The question we resolve is what the other 335 markings do to the *integral* lattice, including the distinction between unit cycle factors and genuine torsion.

## 1. Every marked forest has a small critical-group presentation

Let F be any finite undirected forest, with components T_i, and let R be a nonempty subset of named vertices. Form Q_R by identifying **all** vertices of R to a single vertex, retaining every edge, including newly created parallel edges and loops. Rootless components are unchanged. Write R_i=R intersect T_i, r_i=|R_i|, h=#{i:r_i>0}, c=#components of F. Then

    |V(Q_R)|=|V(F)|-|R|+1,
    |E(Q_R)|=|E(F)|,
    #components(Q_R)=c-h+1,
    beta_1(Q_R)=|R|-h=sum_{i:r_i>0}(r_i-1).

Those last cycles are literal graph cycles, including possible loops. If |R|=c as in the passage, the cycle rank equals the number of rootless components. In particular a cohomology defect in the root-pinned difference matrix and a cycle-rank defect in the quotient are numerically matched but not the same map.

For a connected graph with loops/multiedges define its critical group as the cokernel of a reduced graph Laplacian, ignoring loops in the Laplacian (a loop's incidence column is zero). For a disconnected graph use the direct sum of component critical groups. A tree has trivial critical group. Define the following matrix for each nonempty R_i: choose one named reference root a_0; for the other roots a_1,...,a_{r_i-1} form

    G_i[j,k]=(dist_T(a_0,a_j)+dist_T(a_0,a_k)-dist_T(a_j,a_k))/2.

Then
    K(Q_R) is isomorphic to direct sum_i coker_Z(G_i).
The empty matrix contributes the zero group. This integral description requires only the marked tree metric, not a large Laplacian or a field-by-field rank test. Its rank is the cycle defect.

Proof. Orient the original edges arbitrarily. On the tree T_i let z_j be the signed edge chain along the path from a_0 to a_j. After identification of all roots to one vertex each path closes and is an integral circulation. The boundary of any circulation of the quotient, considered before root identification, is supported on R_i and has sum zero. Hence it is an integer linear combination of the boundaries of the z_j. Subtract that combination. A tree cannot support a nonzero circulation (eliminate leaves), so the z_j form an integral basis of the quotient cycle lattice. The boundary-cancellation statement holds separately in each original tree even though the selected roots across all components are glued: a potential imbalance at their single common vertex must be zero in each such tree since its other vertices have zero divergence. Different original trees have disjoint edge supports. Their cycle blocks are therefore orthogonal. Rootless components have no cycles.

The inner product of two basis paths is the length of their common initial path (their orientations there agree), giving exactly the distance formula for G_i. Changing reference root replaces the basis by integral differences of paths, hence by a unimodular matrix. In particular Smith and determinant are independent of the anchor.

For completeness the cycle Gram matrix of any graph gives its critical group. Choose a spanning forest of the quotient, remove one vertex row per component from its incidence matrix, and order the forest columns first. The forest incidence block is unimodular by leaf elimination. Multiplying on the left by its inverse gives [I A]. The reduced Laplacian is integrally congruent to I+A A^T, and the fundamental cycle Gram is I+A^T A, since the cycle basis is the columns of [-A; I]. The two cokernels are isomorphic: the maps induced by A and -A^T are mutually inverse modulo the respective relations. This also handles zero columns for loops. Changing cyclic bases acts by congruence. Thus coker(G_i) is the full finite critical group, not just its order or rational rank.

The graph tree count of the component containing all glued roots is the product_i det G_i, also the number of choices of a spanning subforest of every hit tree with exactly one root per new tree (choose r_i−1 cuts). This follows either from the matrix-tree theorem with all glued root rows deleted, or by the direct bijection: a quotient spanning tree must lift to a forest in which no two roots are connected, and every remaining vertex connects to a root. The union across original components is independent because their quotient pieces meet at one vertex. Rootless components stay trees.

## 2. Sharp two- and three-root laws

Two roots in a tree at distance d give K=Z/d. Distance one gives a loop and a trivial critical group, although the Betti rank is one.

Three roots have a unique median (possibly one of the roots). Let a,b,c be the three arm lengths from the median, permitting one zero. Then the cycle Gram in a suitable root order is

    G = [[a+b,a], [a,a+c]]
    det G = ab+ac+bc,   d_1=gcd(a,b,c),   d_2=(ab+ac+bc)/d_1.

These are the full Smith factors d1,d2 (drop unit factors). Proof: remove a from the diagonal entries to get the gcd, and use the determinant; distinct roots give positive determinant. Thus equal three-root Betti defect can hide different group structure, even for identical group order. All other tree edges outside the three-arm subtree contribute no additional cycles or torsion.

For a tree of order n>=3 with any three distinct roots, a+b+c<=n-1. The order of the critical group after gluing the roots is at most floor((n-1)^2/3), exactly attained by a tripod with its arms as balanced as possible and taking roots at their ends (when n=3 allow a zero arm). To prove it, set L=a+b+c and write ab+ac+bc=(L²−(a²+b²+c²))/2. At fixed L, moving one edge from any arm at least two longer than another increases the expression; balance maximizes it and gives floor(L²/3). The expression grows with L>=2, so all edges are used at the maximum. This is a shape-sensitive actual extremal theorem, not a numerical coincidence. The ordinary path with three roots has one zero arm and maximum floor((n-1)^2/4), strictly below the tripod bound for n>=5. A four-vertex star gives a tied small case and order three rather than the split order four; in general equal positive arms t,t,t give Z/t x Z/(3t).

## 3. The two 15-site forests

Use vertex set {1,...,12,16,17,18}, original edges
(8,1),(1,3),(3,6),(6,10),(12,4),(4,5),(5,11),(2,7),(7,9),(8,17),(9,16),(7,18).
The formal repair replaces (9,16) by (5,16). Both are forests with orders 6,5,4, hence the 455 three-root choices have defect counts 120,301,34 exactly as in the passage.

But their integral quotient-group distributions differ. For each defect, entries below are number of marked choices; 1 denotes the trivial group, and 2x2 denotes Z/2 x Z/2 (other integers denote cyclic order).

| Defect | Group | Original | Repaired |
|---:|---|---:|---:|
|0|1|120|120|
|1|1|118|118|
|1|2|98|109|
|1|3|58|47|
|1|4|18|18|
|1|5|9|9|
|2|1|10|11|
|2|2|12|10|
|2|3|5|6|
|2|4 cyclic|2|2|
|2|2x2|2|2|
|2|5|1|1|
|2|6|2|2|

In particular the marked root set {16,17,18} in the original forest creates exactly a cyclic three-group: 16-9-7-18 is a length-three path whose endpoints are identified, and the rootless P4 stays separate. After repair it creates a connected 13-site tree and trivial critical group. For fixed defect 1 the repaired histogram converts eleven distance-three groups to distance-two groups; defect 2 changes two cyclic-order-two choices to one trivial and one cyclic-order-three. This is statistical comparison of the two complete *named* banks, not a claim of a specific bijection between their changed choices. Both have maximum group order six with the same choice (3,10,17) as one maximizing triple. In particular neither the bulk 120 discriminant nor defect polynomial distinguishes these group histograms, nor does either histogram identify A000568.

The formal replacement is not itself a square-sum edge, as the passage observes. Subdividing the new edge by the physical mediator 20 creates a longer actual graph path. If any root-to-root path crosses that new subdivision in the physical graph, its length increases and the marked Gram changes. Therefore the physical realization and abstract repair agree on connectivity and rank, not automatically on *every* integral metric or critical group. For the designated repaired marks with one mark per component, both quotients are trees, so the group remains trivial. This separates the sheaf-like rank correction from its metric transport.

## 4. Exact census

The following integer replay checks every one of the 455 choices per forest by two independent constructions: a full reduced Laplacian Smith form on the actual quotient multigraph, and the small distance Gram form. Loops are retained as graph edges but ignored in incidence. Both agree on all 910 choices.

```python
from itertools import combinations
from collections import Counter
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
from math import prod
V=sorted(set(range(1,13))|{16,17,18})
E=[(8,1),(1,3),(3,6),(6,10),(12,4),(4,5),(5,11),(2,7),(7,9),(8,17),(9,16),(7,18)]
def adj(V,E):
    a={x:[] for x in V}
    for x,y in E:a[x].append(y);a[y].append(x)
    return a
def dist(a,x):
    d={x:0};Q=[x]
    for y in Q:
        for z in a[y]:
            if z not in d:d[z]=d[y]+1;Q.append(z)
    return d
def comps(V,E):
    a=adj(V,E);seen=set()
    for x in V:
        if x not in seen:
            S=set(dist(a,x));seen|=S;yield S
def smith(M):
    if not M.rows:return ()
    D=smith_normal_form(M,domain=ZZ)
    return tuple(abs(int(D[i,i])) for i in range(min(D.shape)) if abs(int(D[i,i]))>1)
def grp(V,E,R):
    m={v:0 if v in R else v for v in V};W=sorted(set(m.values()))
    F=[(m[x],m[y]) for x,y in E];a=[]
    for S in comps(W,F):
        w=sorted(S)[1:]
        L=s.zeros(len(w),len(w));idx={x:i for i,x in enumerate(w)}
        for u,v in F:
            if u not in S or u==v:continue
            if u in idx:L[idx[u],idx[u]]+=1
            if v in idx:L[idx[v],idx[v]]+=1
            if u in idx and v in idx:
                L[idx[u],idx[v]]-=1;L[idx[v],idx[u]]-=1
        a+=list(smith(L))
    return smith(s.diag(*a)) if a else ()
def gram(V,E,R):
    mats=[];a=adj(V,E)
    for S in comps(V,E):
        roots=sorted(set(R)&S)
        if len(roots)<2:continue
        d={x:dist(a,x) for x in roots};r0=roots[0];w=roots[1:]
        mats.append(s.Matrix([[(d[r0][x]+d[r0][y]-d[x][y])//2 for y in w] for x in w]))
    return smith(s.diag(*mats)) if mats else ()
for label,e in [('original',E),('repaired',[x for x in E if x!=(9,16)]+[(5,16)])]:
    hist=Counter();maxim=[]
    for R in combinations(V,3):
        deficit=sum(not (S&set(R)) for S in comps(V,e))
        g=gram(V,e,R);assert g==grp(V,e,R)
        hist[(deficit,g)]+=1
        maxim.append((prod(g),R,g))
    assert sum(hist.values())==455
    assert max(maxim)[0]==6
    print(label,sorted(hist.items()),'marked',gram(V,e,(16,17,18)))
```

## 5. Archive and peer bridges

* [Multipartite Cayley tree / exact root seam law](https://github.com/eliottcassidy2000/math/commit/e2894d6fc93854dca740bbccc475b5dca748b3fd): a rooted forest with marked colors is not determined by a single count. The critical-group formula keeps root-to-root paths before collapse, not the tree species count.
* [Ternary chart chordless-cycle sign reads](https://github.com/eliottcassidy2000/math/commit/c8d306884503539266e75dd9167f1b5087996888): a spanning tree gives unit pivots, and extra cycles carry exact independent reads. Here those marks arise from root identification itself; their metric overlaps determine the integral Smith factors.
* [Stable root-shore gluing/nullity](https://github.com/eliottcassidy2000/abstract-structures/commit/7b0053cd502f17f1e9cea48efadf13c61efc3391): both constructions show a marked gluing operation can create extra directions. Here the dimension is known exactly and the residual finite group separates equal-dimensional defects.
* Peer's [signed Bass–Hashimoto integral seam](https://github.com/eliottcassidy2000/each-problem/commit/e6e7d96dfad122e0596015cc80d3e58fead9f83e) gives a different integral cokernel whose sign holonomy is invisible to a determinant. The root-distance Gram similarly sees more than rank, but involves the ordinary cycle lattice, not nonbacktracking flow.

Next: extend the sharp tripod bound to four or more marks, where distance between two branch nodes becomes a new variable; examine whether the optimal group order is achieved by a single hub or a multi-hub tree. Nothing here proves a square-sum Hamilton conjecture, a Moore57 graph theorem, or Collatz.
