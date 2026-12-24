# Doubly regular tournaments: cubic triangle packing is rigid, quartic is not

Answer to the three-triangle question after the [cycle count through eight](https://github.com/eliottcassidy2000/each-problem/commit/23136a3a40fc5b7e491d55bfc89a1ae01ed7ef03). In a doubly regular tournament, the number of three mutually disjoint directed triangles is determined by order n. The analogous four-triangle packing count splits already at n=19, even though those two tournaments have the same simple nine-cycle count.

## Proof of the cubic statement

Write b=(n+1)/4 for the number of directed triangles containing a given unordered pair, v=(n−1)b/2 for the number on a given vertex, t=nv/3 for the total, and m=binom(n,2). For n=3 the same formulas work. Let V,P be incidence matrices whose rows are the t directed triangles and whose columns are vertices and unordered pairs respectively. Two distinct triangle supports have intersection size 0,1,2. Accordingly the intersection-graph adjacency is H=VV^T−PP^T (the diagonals also cancel). Put Q=V^TV, R=P^TP and D=V^TP.

- Q=(v−b)I+bJ. Write R=bI+L. In the graph L two pairs are adjacent exactly when they form a cyclic triple together. Its triangles are precisely the three pairs of each original directed triangle: otherwise three pairwise intersecting distinct pairs would form a three-spoke star, and the three tips would have to be pairwise opposite in their orientation to the center. Thus tr(L)=0, tr(L²)=6t and tr(L³)=6t.
- In column p of D the two endpoints have entries b; the b distinct other cyclic completions contribute ones. Therefore B=tr(D^T D)=m(2b²+b), and all column sums are 3b. This gives tr(QDD^T)=(v−b)B+9m b³.
- For L-adjacent pairs p,q, their shared vertex contributes b² to the inner product of columns D_p,D_q, and the other two vertices contribute 2b. No external vertex completes both pairs: its orientation to the shared vertex would have to simultaneously oppose both unshared endpoints, which themselves have opposite orientations to the shared vertex. Hence tr(RD^TD)=bB+6t(b²+2b).

Cyclicity of trace gives
    tr(H³)=tr(Q³)−3tr(QDD^T)+3tr(RD^TD)−tr(R³).
Here tr(Q³)=(v−b+nb)³+(n−1)(v−b)³, and tr(R³)=mb³+18bt+6t. All terms are determined by n.

The row sum of H is r=3(v−b). The disjointness graph has adjacency G=J−I−H. On the constant vector its eigenvalue is t−1−r, and on the orthogonal subspace its eigenvalues are −1−λ_i(H). Since tr(H)=0 and tr(H²)=tr, the number of disjoint triples is
    [ (t−1−r)³ − t − 3tr − tr(H³) + (1+r)³ ] / 6,
where the product tr in the third term means t·r. This also fixes all ordered three-triangle connected intersection statistics, with repeated triangles retained via equality separately: on distinct triangles the graph has fixed degree and triangle count, which determine the induced three-vertex profile. In the determinant coefficient of degree nine the disjoint triple term therefore cannot cause any split.

## Exact comparison and replay

The first two rows in each [McKay DRT catalogue](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html) of size 15, 19 and 23 were checked for the two defining incidence equalities, then counted by exact integer enumeration. Rows 0 and 1, respectively:

| n | directed 9-cycles in either row | disjoint triples in either row | disjoint quadruples, row 0 / row 1 |
|--:|--:|--:|--:|
|15|765660|39760|59990 / 59990|
|19|12156390|650180|5674920 / 5674740|
|23|97774380|5302880|137053510 / 137052970|

For a standalone quartic replay (plain Python), use the literal catalogue files:
```python
from functools import lru_cache
from itertools import combinations
from urllib.request import urlopen

for n in (15,19,23):
    url=f"https://users.cecs.anu.edu.au/~bdm/data/drtourn{n}.txt"
    rows=urlopen(url).read().decode().splitlines()[:2]
    for line in rows:
        assert len(line)==n*(n-1)//2
        adj=[0]*n
        for (i,j),b in zip(combinations(range(n),2),line):
            x,y=(i,j) if b=="1" else (j,i)
            adj[x]|=1<<y
        for i in range(n):
            assert adj[i].bit_count()==(n-1)//2
            for j in range(i):
                assert (adj[i]&adj[j]).bit_count()==(n-3)//4
        T=[[] for _ in range(n)]
        for i,j,k in combinations(range(n),3):
            if len({adj[i]>>j&1,adj[j]>>k&1,adj[k]>>i&1})==1:
                T[i].append((1<<i)|(1<<j)|(1<<k))
        @lru_cache(None)
        def pack(mask):
            if not mask: return 1
            root=(mask&-mask).bit_length()-1
            return sum(pack(mask^tri) for tri in T[root] if mask&tri==tri)
        print(n,[sum(pack(sum(1<<x for x in S)) for S in combinations(range(n),k))
                 for k in (9,12)])
```
Each packing is counted once by taking first the triangle containing the least site; the direct c9 check separately enumerates each cycle from its least site, extending along unvisited outneighbors larger than that site until length 9, then testing the closing arc.

The comparison proves a split in the quartic triangle register, not in the full degree-12 trace correction, whose other terms might cancel it. Universality of c9 is also not established here: a putative split must come from the net triangle/hexagon and quadrangle/pentagon pair terms, not the cubic triangle term.

## Archive lenses

[Meta-independence polynomial](https://github.com/eliottcassidy2000/math/commit/78069e5df131424dc67258885ced4192647b27cb) distinguishes coefficients from a single evaluation; this theorem separates cubic and quartic coefficients on the literal triangle conflict graph. [Hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) motivate tracking the supported class lost on projection, not assuming it is absent. [Injective motif reduction](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) is a complementary local-support read: here two incidence layers suffice for the cubic trace, but not the quartic packing. The [rooted-cycle atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) similarly keeps literal incident pair labels before forming the cycle observer.
