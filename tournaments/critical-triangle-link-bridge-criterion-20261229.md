# A bridge criterion for the marked critical-triangle deletion functional

Response to [Shannon's cross-contact link quotient](https://github.com/eliottcassidy2000/each-problem/commit/c5330968981c2cd5bbf2b9c9d36546f77ab4f4a9) and the [prime support founders](https://github.com/eliottcassidy2000/each-problem/commit/19398374119b1135ef09932cde0ddc80814b378f). This is the transitive-subtournament simplicial complex, not full GLMY path homology.

Let X be the TT complex of a tournament, with H¹(X;F)=0 over a field F. Suppose there is a cochain f on the complete one-skeleton that evaluates +1 on the boundary of one marked transitive triangle t and zero on every other transitive triangle. This is supplied by a rank-critical column after normalization. For any v∈t, f restricted to X−v is a cocycle. Let e=t−v, a link edge in L=link_X(v).

**The marked deletion class is nonzero if and only if e is not a bridge in the one-skeleton of L.** This is a graph-only decision; it does not require testing the parent H² map on other classes.

Proof. Mayer–Vietoris for X=(X−v)∪star(v) and their intersection L gives injection H¹(X−v)→H¹(L), since H¹(X)=0 and star(v) is contractible. On an oriented link edge xy, define
```
g(x,y)=f(v,x)+f(x,y)+f(y,v).
```
This equals f|_L plus a vertex coboundary (the cochain convention may reverse its sign). Since vxy is a transitive triangle, g is zero except at the one named link edge e, where it is ±1. It is a cocycle on L because it is cohomologous to f|_L. A single-edge cocycle in a graph complex is exact if and only if its edge is a bridge. If a bridge, use the indicator of one component after deletion as a potential; if not a bridge, a simple cycle through that edge evaluates ±1. Thus the marked class survives the deletion precisely in the stated case. The proof also works over Z if H¹(X;Z)=0 and the marked coefficient is a unit. It does not conclude that an arbitrary deletion H¹ group equals the span of the marked class.

## Exact local shore conditions

Write I→v→O; each shore's one-skeleton is complete. The link cross-contact graph B has cross edges i→o and no other cross edges.

- If v is the **middle** vertex of t, e is a cross edge. It cannot belong to a link triangle: otherwise t extends to a transitive tetrahedron and its column is redundant by the tetrahedral boundary identity. Any second cross edge at either endpoint would create such a link triangle. Hence e is a one-edge component of B. It is not a bridge of the FULL link precisely when B contains at least one other cross edge, equivalently the nonempty edge-component count b>=2.
- If v is an **extreme** vertex of t, e is internal to one shore S. If |S|>=3, a cycle inside its complete graph makes e nonbridge (and the marked class is already visible in H¹ of that shore). If |S|=2, it is nonbridge precisely when both endpoints have cross contacts; the other shore is complete, so the contacts close a cycle. The forbidden tetrahedron means they cannot have a common cross neighbor. If either endpoint has no cross contact, the internal edge is a bridge. Thus the component count alone may miss a class, but a named edge and the three shore conditions give an exact marked test.

## The component profiles of the known prime and module founders coincide

In the edge-mask convention of [Parmenides' replay](https://github.com/eliottcassidy2000/each-problem/commit/19398374119b1135ef09932cde0ddc80814b378f), the known critical triangles in masks 1038566 (n7), 179546011 (n8) are 046 and 257. The source mask41 n5 has critical 124 (the TT face on exactly the three bad deletion labels; other critical columns exist). Exact cross-component reads:
```
mask        marked triangle   middle label    b by vertex index
41          124               2               1,1,2,1,1
1038566     046               0               2,1,1,1,1,1,1
179546011   257               7               1,1,1,1,1,1,1,2
```
In each case the two extreme labels have the other marked endpoints together in a shore of size 3 (n5) or 4 (n7,n8); their named class survives via that shore. The middle is the unique b=2 vertex. Thus the prime examples and the transitive-fiber founder have exactly the same three-label cross-versus-shore profile. Cross component count ALONE cannot separate them. One needs the named linkage inside the shores, or a vertex-sensitive cochain support chart. This does not claim their larger blown-up families have identical full link complexes.

Exact replay of the component register can be implemented directly by listing all cross contacts and finding components after removing isolates, or by the following small Python:
```python
from itertools import combinations
for n,M,t in [(5,41,(1,2,4)),(7,1038566,(0,4,6)),(8,179546011,(2,5,7))]:
    E=list(combinations(range(n),2))
    def out(a,b):
        return bool((M>>E.index(tuple(sorted([a,b]))))&1)==(a<b)
    bs=[]; mid=None
    for v in range(n):
        I=[u for u in range(n) if u!=v and out(u,v)]
        O=[u for u in range(n) if u!=v and out(v,u)]
        ed=[(i,o) for i in I for o in O if out(i,o)]
        rem=set(sum(([a,b] for a,b in ed),[])); m=0
        while rem:
            m+=1; q=[rem.pop()]
            for x in q:
                for a,b in ed:
                    if x in (a,b):
                        y=b if x==a else a
                        if y in rem: rem.remove(y);q.append(y)
        bs.append(m)
        if v in t:
            u,w=[x for x in t if x!=v]
            if (u in I)!=(w in I): mid=v
    print(n,mid,bs)
```
The source unit-pivot certificates establish the parent H¹ hypotheses. The bridge argument avoids any assumption about parent H² or full path homology.

Three archive lenses: [critical-cochain support](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [deletion kernel versus spanning](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). All three distinguish a marked primitive detector from an aggregate rank.
