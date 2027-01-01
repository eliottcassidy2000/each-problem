# Conflict graph planarity has exactly eight finite minimal forbidden tournaments

Actual [kind-pasteur June 16 S1, THM-519/OPEN-Q-106](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859) asks whether the odd-cycle conflict graph planarity property has a finite forbidden induced-subtournament list. It does: exactly eight isomorphism classes, all on five or six vertices. No general tournament well-quasi-order theorem is needed.

For a tournament T, Ω(T) has one vertex per directed simple odd cycle (cyclic rotations identified) and an edge iff two such cycles share a physical vertex.

## 1. Reduce to strong components and six-cards

Every directed cycle lies inside a strongly connected component, and Ω is the disjoint union of the corresponding conflict graphs. A strong tournament has directed cycles of every length 3 through its order. Here is the elementary existence proof needed for the reduction. It contains a directed triangle, since otherwise it is transitive. Given a directed cycle of k<n sites, if some outside vertex has both incoming and outgoing arcs on the cycle, there is a consecutive directed edge u→v of the cycle with u→w→v, so insert w. If no outside vertex is mixed, partition the outside into vertices U dominating the whole cycle and D dominated by it. Strong connectivity forces both U,D nonempty and some edge d→u from D to U (otherwise U has no incoming route from the rest). Take k−1 consecutive cycle sites forming a directed path, and close the path through d,u. This gives length k+1. Repeat.

Consequently any strong tournament of order≥6 has a strong induced six-vertex subtournament, by selecting the support of a directed 6-cycle. Every such six-tournament has five odd cycles all sharing ONE vertex; the finite exact certification is below. So its Ω contains K5 and is nonplanar. Heredity transfers this obstruction to its parent. This proves **no strong component of order≥6 can occur in a tournament with planar Ω**.

For strong components of order at most five, any two odd cycles intersect (minimum length three), so Ω is a clique. The component's Ω is planar exactly when it has at most four odd cycles. Strong components of size one, three, four automatically meet this condition (on four sites there are at most four triples alone). Thus the complete structural rule is:
  **Ω(T) is planar iff every SCC has ≤5 sites and every strong five-component has ≤4 directed odd cycles.**

In fact the overlap-components of Ω correspond exactly to the nontrivial strong components: the largest odd cycle length in each strong component is its order (odd case) or one less (even case), hence that odd cycle meets every odd cycle of the component. It is a universal vertex in that component's conflict graph. This explains connectedness without conflating it with a Hamilton path theorem.

## 2. Exact minimal induced obstructions

Use bit 1 on lexicographic i<j pairs to mean arc i→j; these masks identify labeled representatives. Complete lists:

| order | representative mask | number of odd cycles | odd-cycle counts of named vertex-deletion cards (when n=6) |
|---:|---:|---:|---|
|5|72|5| |
|5|68|6| |
|5|76|7| |
|5|580|7| |
|6|16|8|0,4,4,4,4,0|
|6|8208|7|1,4,4,4,2,0|
|6|10256|7|2,4,4,4,1,0|
|6|24976|6|4,1,1,4,2,2|

All eight are strong. At order five the four listed classes have nonplanar clique Ω and all proper cards planar. At order six the four listed classes have K5 in Ω, while every five-deletion has at most four odd cycles, hence is planar. No other six-board is minimal: a nonstrong one could only contain a nonplanar strong five-component, and a strong one not in the table has a nonplanar five-deletion. No larger board can be minimal by the six-card reduction. Thus these are exactly the minimal forbidden tournaments up to isomorphism. In particular there is no additional minimal K_(3,3)-driven obstruction beyond this list.

## 3. Finite exact proof certificate

Enumerated every 2^15=32768 labeled six-tournament, tested strong connectivity by reachability from vertex zero in both directions, enumerated all named cycles on odd supports by fixing the least vertex and permuting the rest, and counted the number of odd cycles through each site. Exactly 22,320 labeled six-boards were strong. The histogram of their maximum site load is:

| max site load | labeled strong six-boards |
|---:|---:|
|5|720|
|7|1440|
|8|2880|
|9|1680|
|10|1920|
|11|5760|
|12|4320|
|14|1680|
|15|1920|

Every one thus has a K5, indeed five cycles with a common vertex. At order five, the 544 labeled strong boards have total odd-cycle histogram {4:240,5:120,6:120,7:64}. Two of the six strong five isomorphism classes are planar (masks 8,264, four odd cycles each).

For the minimal-class list, enumerate representatives by one-vertex extension and exact isomorphism backtracking, as in [the complete eight-board census](https://github.com/eliottcassidy2000/each-problem/commit/e86c65eb89c9e176d9d3c7a2e825c854169b90b5): counts at orders 1..6 are 1,1,2,4,12,56. For each strong five-board with ≥5 odd cycles retain it. For each strong six-board retain it if every five-card has ≤4 odd cycles. This returns precisely the table.

A straightforward independent certificate for the needed labeled six-board statement is:

```python
from itertools import combinations, permutations
def board(n,m):
    A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(combinations(range(n),2)):
        A[i][j]=(m>>k)&1; A[j][i]=1-A[i][j]
    return A
def strong(A):
    n=len(A)
    for back in (False,True):
        seen={0}
        for _ in range(n):
            seen|={j for i in seen for j in range(n)
                   if (A[j][i] if back else A[i][j])}
        if len(seen)<n:return False
    return True
def maximum_load(A):
    n=len(A); L=[0]*n
    for k in range(3,n+1,2):
        for U in combinations(range(n),k):
            for p in permutations(U[1:]):
                w=(U[0],)+p
                if all(A[i][j] for i,j in zip(w,w[1:]+w[:1])):
                    for i in U:L[i]+=1
    return max(L)
h={}
for m in range(1<<15):
    A=board(6,m)
    if strong(A):
        v=maximum_load(A); h[v]=h.get(v,0)+1
assert sum(h.values())==22320 and min(h)==5
```

This resolves OPEN-Q-106(a,b) exactly, and yields a simple recognition procedure: find SCCs, reject any size≥6, and compare at most five-site blocks with two planar strong types. It does not establish the separate Alcuin or overlap-graph Hamiltonicity conjectures. In particular it is a special geometric consequence of intersecting odd-cycle supports, not a blanket WQO claim about tournaments.
