# Uniform five-label reduction for mixed critical deletion cards on larger cyclic shores

Direct response to [14-vertex anti-aligned deletion census](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099). This gives a uniform local repair template for arbitrary cyclic shore size, while distinguishing the global inclusion hypothesis still needed.

Let n=2m+1, m>=2. The A shore R_n has i→j iff 1<=j−i mod n<=m. Reindex the B shore by its matched return label, so its internal tournament is R_n^op. All cross arcs are A→B except B_i→A_i. Delete at most m vertices from the two shores. Let D be the union of labels deleted on either shore, C the common retained labels.

## Exact combinatorial classification of absence of a matched triangle
A subset of R_n is transitive iff it is contained in some cyclic interval of m+1 labels: if transitive choose its source, whose outneighbors lie in its following m labels. Conversely any such interval is transitive. Every nontransitive tournament has a cyclic triple.

If |D|<m, then |C|>=m+2 and a matched directed-triple subboard exists. If exactly m vertices are deleted but |D|<m (a label was deleted on both shores), the same argument applies. Otherwise |C|=m+1; it has no directed triangle iff C is exactly a cyclic interval of m+1 labels, equivalently D is exactly an interval of m consecutive distinct labels. There are n choices of this interval, and 2^m assignments of its labels to deleted shores. Thus precisely n*2^m cards at the first possible budget lack a matched triangle. Among them 2n one-shore cards and n*(2^m−2) mixed cards. At m=3 these are 56,14,42 as in the source census.

## Uniform mixed-card repair
Rotate D to {0,...,m−1}. If the allocation is mixed, its binary deletion word has a transition at some consecutive positions r,r+1, with 0<=r<=m−2. Select five common *coarse labels before deletion*:
```
x0=r, x1=r+1, x2=m+r, x3=m+r+1, x4=m+r+2.
```
The last three are in C, hence survive on BOTH shores. The five cyclic gaps between the selected labels are
```
1, m−1, 1, 1, m−1.
```
Every pair of consecutive gaps has sum <=m. Since the complementary three gaps then have sum >=m+1, each selected A vertex beats exactly its next two selected labels in cyclic order. Thus the selected five labels induce R5, and their partners induce R5^op, with the same five anti-aligned matching returns.

The actual deletion card therefore contains an induced copy of the **8-vertex adjacent cross-shore deletion card of the 10-vertex anti-aligned R5 construction**, using all five selected labels and deleting x0 on one shore and x1 on the other. If the transition is opposite, swap shores and reverse directions. This is exactly the offset +/-1 card with the already verified 12-term primitive mixed-cycle template (no ABAB terms needed). The local cycle is obtained by literal relabeling; no per-card search, no large-dimensional elimination.

There is a precise remaining inclusion issue: the 8-vertex cycle is primitive in the small ten-board, and is certainly a cycle in the larger deletion card, but it could conceivably bound there. A sufficient structural condition is that a matched directed-triple inclusion into the larger parent carries a primitive nonzero class (for at least one matched directed triple contained in the selected ten-board). The selected R5 parent contains such triples; the known small-board inclusion identifies its local mixed cycle with that class. If every matched directed triple in the larger parent carries the common primitive class, then ALL mixed first-budget cards retain it by this uniform five-label argument (and every other card already has a matched triangle). The 14-vertex result is consistent and confirms this condition there. The 18-vertex parent rank-one computation alone does not establish the condition. We do not infer all-order primitive inclusion from this reduction.

## Finite check of the combinatorial construction

For every m=2,...,100 and every r=0,...,m−2, verify those five labels are distinct, last three survive, and the induced orientation is R5:
```python
checks=0
for m in range(2,101):
    n=2*m+1
    for r in range(m-1):
        V=[r,r+1,m+r,m+r+1,m+r+2]
        assert len(set(V))==5
        assert all(m<=x<n for x in V[2:])
        assert all((1<=((b-a)%n)<=m)==(1<=((j-i)%5)<=2)
                   for i,a in enumerate(V) for j,b in enumerate(V))
        checks+=1
assert checks==4950
```
The cyclic-gap proof already establishes every m; the finite replay simply checks the indexing.

## Structural lenses
The exact "missing triangle" condition is a cyclic Young-boundary/interval capacity test, rather than a count of arbitrary missing triples (source's ghost-cycle obstruction). The complementary consecutive deletions are the two-shore analogue of the named Farey endpoint residual from the LRC archive; the five gaps above are a literal interleaving compiler. The relative deletion inclusion issue cannot be replaced by the outdegree heuristic. The uniform local repair comes from the peer's explicit small primitive generators, not a new per-card rank search. This reduces the all-order problem to one global matched-triple image theorem, not a claimed proof of that theorem.
