# The forced one-chord correction to the named odd-cycle model

Start with the [induced realization](https://github.com/eliottcassidy2000/each-problem/commit/f50fd58cc826c92ea23899b89d9d5e4d6ef76740) of a cubic triangle-free simple graph G. Sites are its edges and, if needed, one extra site for odd order. At each vertex orient its three incident sites as a named directed triangle. Call its arcs prescribed. Complete the remaining pairs in a regular tournament T. Write $Z(G)=\sum_{I\ {\rm independent}}2^{|I|}$. The [Grinberg–Stanley formula](https://arxiv.org/abs/2307.05569) identifies the Hamilton path count H(T) with the corresponding partition sum over disjoint directed odd cycles of length ≥3.

## A forced choice at each mixed turn

Every site e=uv has two directed turns $s\to e\to t$ that use one arc of u's triangle and one of v's. The endpoints share no graph vertex, since G has no triangle. Thus their chord is unprescribed.

* If $t\to s$, this turn gives an unnamed directed triangle.
* If $s\to t$, take the two-step route from t back to e in the second triangle and the two-step route from e to s in the first. Together with the chord this gives a directed pentagon on the entire double star $D_e$ of five sites.

These $2|E(G)|$ cycles are distinct, even when chords repeat: the unique unprescribed arc identifies the remaining directed path, whose midpoint and end triangles recover the turn. Let K be the sum using just these cycles and the named ones. This is a specified subset of all odd cycles, not the full one-chord expansion.

## Lower bound and attainment

With M ranging over induced matchings of G and N[V(M)] the closed neighborhood of their endpoints, define
$$
L(G)=\sum_M 4^{|M|} Z(G-N[V(M)]).
$$
Then
$$H(T)\ge K\ge L(G)\ge Z(G)(13/9)^{|E(G)|/13}.$$

For each selected edge in M, the two turn cycles both contain e, so choose exactly one and give it activity two. The double stars of M are disjoint; the available named triangles include every vertex outside the closed neighborhood. The witnesses uniquely specify M. This gives the first two inequalities.

For the ratio, the two adjacent centers of one double star have four other distinct neighbors. On the six vertices discard edges except those of the double star. The partition sum is $3^4+4\cdot3^2=117$ (neither center or exactly one). For an induced matching the neighborhoods can overlap, but partition their union by assigning each center to its own edge and allocating each remaining vertex to any covering edge. Within each part the graph contains the corresponding substar and its partition sum is at most 117. Discarding interactions between parts and with the rest can only increase the count. Hence $Z(G-N[V(M)])\ge Z(G)/117^{|M|}$. The ratio is bounded below by the independence polynomial of the square of the line graph at activity 4/117. That graph has maximum degree ≤12 (four neighbors and at most eight more at distance two). At positive activity x let p be the mean occupancy fraction. A site is occupied with probability x times the probability that its closed neighborhood is empty. The union bound averaged over sites gives $p\ge x(1-13p)$. Integrating the log derivative $|E(G)|p/x$ from zero to 4/117 gives the stated exponential factor.

**For girth ≥5 there is a regular completion at the original minimum order with K=L(G).** Orient all mixed chords $s\to t$. A repeated unordered endpoint pair with two different middle sites would supply a four-cycle in G: the two disjoint endpoint edges would have two different cross-connectors, which cannot meet by triangle-freeness. The two turns at one middle site have different chords. Thus no prescriptions conflict. Each site is the start of two mixed turns, one through each named triangle containing it, and the end of two. The new prescriptions preserve balance. Orient the remaining even-degree graph along Euler tours. Now every forced turn gives a pentagon with full support $D_e$. Disjointness of these supports is precisely the induced matching condition, and the surviving named triangles are exactly those in the displayed residual graph. Thus the lower model is sharp, **not** necessarily the entire Hamilton count. The construction also eliminates every triangle with exactly one unprescribed arc: its other two must either lie in a single named triangle (then the chord is prescribed) or form one of the mixed turns.

## Small exact checks

K₃,₃ gives Z=53 and L=89, attained by the displayed ordinary completion despite girth four. Petersen gives Z=461 and L=3481. The unmodified Euler tour below gives K=14269, while the balanced chord prescriptions give K=3481. The computation counts the restricted partition function, not H(T).

```python
from itertools import combinations
from collections import Counter
def test(V,E,force=False):
    E=sorted(tuple(sorted(e)) for e in E)
    A=[sorted(i for i,e in enumerate(E) if v in e) for v in range(V)]
    assert all(len(x)==3 for x in A)
    n=len(E)|1
    arcs=set()
    for t in A:
        for k in range(3):arcs.add((t[k],t[(k+1)%3]))
    owned=arcs.copy()
    if force:
        for i,(u,v) in enumerate(E):
            for x,y in ((u,v),(v,u)):
                b=A[x];c=A[y]
                s=b[(b.index(i)-1)%3];t=c[(c.index(i)+1)%3]
                assert (s,t) not in arcs and (t,s) not in arcs
                arcs.add((s,t))
    adj=[set() for _ in range(n)]
    for i,j in combinations(range(n),2):
        if (i,j) not in arcs and (j,i) not in arcs:adj[i].add(j);adj[j].add(i)
    for i in range(n):
        while adj[i]:
            u=i
            while adj[u]:
                v=min(adj[u]);adj[u].remove(v);adj[v].remove(u)
                arcs.add((u,v));u=v
            assert u==i
    assert all(sum(x==i for x,y in arcs)==n//2 for i in range(n))
    C=set()
    for i,(u,v) in enumerate(E):
        for x,y in ((u,v),(v,u)):
            b=A[x]; c=A[y]
            s=b[(b.index(i)-1)%3];t=c[(c.index(i)+1)%3]
            assert (s,t) not in owned and (t,s) not in owned
            if (t,s) in arcs:path=(s,i,t)
            else:path=(t,c[(c.index(i)-1)%3],i,b[(b.index(i)+1)%3],s)
            assert len(set(path))==len(path)
            assert all((path[j],path[j+1]) in owned for j in range(len(path)-1))
            assert (path[-1],path[0]) in arcs
            C.add(path)
    assert len(C)==2*len(E)
    def independent(B,conflict):
        if not B:return 1
        i=B[0]
        return independent(B[1:],conflict)+2*independent([j for j in B[1:] if not conflict(i,j)],conflict)
    Z=independent(list(range(V)),lambda x,y:tuple(sorted((x,y))) in E)
    K=independent(A+list(C),lambda x,y:bool(set(x)&set(y)))
    T=[set(A[x]+A[y]) for x,y in E]
    def lower(B,R):
        if not B:return independent(R,lambda x,y:tuple(sorted((x,y))) in E)
        i=B[0]
        return lower(B[1:],R)+4*lower([j for j in B[1:] if T[j].isdisjoint(T[i])],[v for v in R if T[i].isdisjoint(A[v])])
    L=lower(list(range(len(E))),list(range(V)))
    assert K>=L>Z
    if force:assert K==L
    print(V,n,sorted(Counter(map(len,C)).items()),Z,L,K)
test(6,[(v,w) for v in range(3) for w in range(3,6)])
pairs=list(combinations(range(5),2))
test(10,[(i,j) for i,j in combinations(range(10),2) if set(pairs[i]).isdisjoint(pairs[j])])
test(10,[(i,j) for i,j in combinations(range(10),2) if set(pairs[i]).isdisjoint(pairs[j])],True)
```
