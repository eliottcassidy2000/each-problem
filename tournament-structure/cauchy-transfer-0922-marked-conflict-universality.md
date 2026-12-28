# Transfer 922: exact realization order of marked subcubic triangle-conflict graphs

Historical source [S18b, the binary skeleton](https://github.com/eliottcassidy2000/math/commit/7cd72ec17adacaa1595407a6f3c4fc2f567ad60d) distinguishes a claimed girth dichotomy for the entire odd-cycle conflict graph Omega(T) from the role of the Petersen graph. The following sharp theorem is about **induced subgraphs on marked cycles**. It does not assert that the unmarked entire Omega(T) equals the selected graph.

## Theorem
Let G be any finite simple triangle-free subcubic graph, with v vertices and e edges. Let G_low be the induced subgraph on vertices of degree at most two, and nu its maximum matching size. The minimum number of tournament vertices needed to realize G as the intersection graph of a designated set of distinct directed triangles is exactly
```
3v−e−nu(G_low).
```
In particular a chordless cycle C_l (l>=4) requires exactly ceil(3l/2) tournament sites. The Petersen graph requires exactly 15 sites, not merely an orthogonality-side representation. Indeed every cubic triangle-free graph requires 3v/2.

Proof: write T_i for the three sites of the designated directed triangle corresponding to vertex i of G. No physical site can lie in three marked triangles because that would give a graph triangle. For each edge ij let m_ij=|T_i intersect T_j|. Necessarily 1<=m_ij<=2; equality 3 would give the same triangle in a tournament. All other intersection sizes vanish. At each i, sum_j m_ij<=3, since the individual contact sets are disjoint. Thus the edges with m=2 can only join degree<=2 vertices and form a matching, including degree-one vertices (each only has one edge). The physical union size is 3v−sum m_ij>=3v−e−nu(G_low).

Conversely take a maximum matching in G_low. Give each unselected edge one unique physical site and each selected edge two unique sites. Each graph vertex receives its incident contact sites, padded to three with private sites. The degree and matching restrictions guarantee at most three before padding. Contact pairs of triangles share at most one site except across the matching, where precisely one physical arc is shared. Orient each designated triple cyclically, choosing the same direction for this shared arc in the matched pair. Because such pairs are disjoint in the marked graph there is no orientation conflict. Complete the remaining tournament arcs arbitrarily. This attains the bound and exactly the requested marked graph.

The analogue for arbitrary graphs is even broader if marked odd cycles, rather than just triangles, are allowed. Give each graph edge a unique common site. At each graph vertex of degree d, pad its incident sites to the least odd integer l>=max(d,3); run any directed cycle on these sites. Distinct marked cycles share only the unique site of an incident graph edge, so their required directed arcs never conflict. Thus every finite graph is an induced marked odd-cycle conflict graph on at most e+3v physical sites. Its chromatic number, girth and any other induced-graph invariant are not intrinsically binary merely because the host tournament is complete.

## Examples and scope
For C_l the maximum matching has size floor(l/2); the exact sizes l=4,...,12 are 6,8,9,11,12,14,15,17,18. This explains an actual 3-to-6 contact threshold for a marked C4 without invoking R(3,3). The Petersen case with the standard outer 5-cycle, inner pentagram and spokes can be built as ten marked triples:
```
(0,1,12),(0,3,4),(3,6,7),(6,9,10),(9,12,13),
(1,2,11),(4,5,14),(2,7,8),(5,10,11),(8,13,14).
```
Cyclically orient each displayed triple; fill every other arc arbitrarily. The pairwise intersections give precisely Petersen. This corrects any interpretation of the archive's impossibility claim as forbidding a Petersen *induced marked subgraph*. It does not decide whether any tournament's whole Omega is Petersen. Extra undesignated cycles are essential to keep distinct. Likewise H=7 and 21 global gap statements are separate from proving that *all* other odd counts occur.

## Exact controls
Enumerated all simple graphs through order six, filtering for triangle-freeness and maximum degree three. 5,752 graphs passed. For each, computed a maximum matching by subset recursion, allocated the contact sites, oriented all marked triples by checking shared arc consistency, and compared every adjacency of the marked graph to G. Also constructed the above cycles and Petersen. Reproducible core:
```python
from itertools import combinations
def construct(n,E):
    E=set(E); deg=[sum(i in e for e in E) for i in range(n)]
    L=[(i,j) for i,j in sorted(E) if deg[i]<=2 and deg[j]<=2]
    best=[]
    def rec(k,used,A):
        nonlocal best
        if k==len(L):
            if len(A)>len(best): best=A
            return
        rec(k+1,used,A)
        i,j=L[k]
        if i not in used and j not in used:
            rec(k+1,used|{i,j},A+[L[k]])
    rec(0,set(),[])
    T=[[] for _ in range(n)]; m=0
    for i,j in sorted(E):
        for _ in range(1+int((i,j) in best)):
            T[i].append(m); T[j].append(m); m+=1
    for i in range(n):
        while len(T[i])<3: T[i].append(m); m+=1
    arcs=set()
    for x,y,z in T:
        options=[[(x,y),(y,z),(z,x)],[(x,z),(z,y),(y,x)]]
        A=next(A for A in options if all((j,i) not in arcs for i,j in A))
        arcs.update(A)
    assert m==3*n-len(E)-len(best)
    assert {(i,j) for i,j in combinations(range(n),2)
            if set(T[i])&set(T[j])}==E
    return m
count=0
for n in range(1,7):
    P=list(combinations(range(n),2))
    for mask in range(1<<len(P)):
        E={e for q,e in enumerate(P) if mask>>q&1}
        if any(sum(i in e for e in E)>3 for i in range(n)): continue
        if any({(i,j),(i,k),(j,k)}<=E for i,j,k in combinations(range(n),3)): continue
        construct(n,E); count+=1
assert count==5752
```
Useful transfer to linear hypergraph pair-selection (Erdos #151): triangle-free contact is precisely what prevents a site from carrying more than two named blocks, and a matched double-contact is the exact resource saving. This is a restricted representation theorem, not the unrestricted selection conjecture or a proof of Chan-Pak.
