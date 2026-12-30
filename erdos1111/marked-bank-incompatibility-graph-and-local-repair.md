# Marked four-symbol banks as a literal graph-coloring problem, and exact bounded row repairs

For the seven-copy marked K4 bank the 252 requirements are partial assignments (i=a,j=b), i<j, a≠b, of two column positions. Define the incompatibility graph on requirements: two are adjacent precisely when they share a column and prescribe different symbols there. This gives an exact all-order equivalence:
    minimum number of marked bank rows = chromatic number of the incompatibility graph.
Indeed each row's covered witnesses form an independent set. Conversely every independent set consists of a consistent partial assignment to the columns, extendible to a full row by assigning any unused coordinates. A coloring of the requirements is therefore a valid bank after extending its color classes, and a covering bank colors each requirement by any row witnessing it.

**Exact repair variant.** If a set of rows is fixed, delete every requirement already covered by those rows. The remaining induced incompatibility graph has chromatic number exactly the minimum number of additional replacement rows. This reduces row-subset repair to ordinary graph coloring without any restrictions on the shapes of replacement rows or their column counts. Repeated rows are allowed but unnecessary in a minimum. The method applies to arbitrary missing-pair alphabets and named sparse obligations, not only the full K4 marked bank.

For the current 17-row near-certificate
```
3123200 2031301 0231130 3320121 1230213 1022033
2110332 0322310 2102103 0011223 1203320 2313010
0303231 0132022 3003112 1301002 3212001
```
exact verification leaves only two missing obligations. A deterministic DSATUR branch-and-bound check on every choice of two, three or four rows removed (136+680+2380=3196 subsets) finds no replacement by the same number of rows. 20,000 additional sampled subsets of sizes five, six or seven also all fail exact coloring (no timeout in the coloring tests). This is a bounded repair obstruction for this *one* near-certificate, not a lower bound for the full 17-row problem. The independent [16-row impossibility proof](https://github.com/eliottcassidy2000/each-problem/commit/a9e209204259fb7195c30f2ce38616b827bd9752) is not affected. The exact optimum remains 17 or18 unless a new construction or general lower bound closes it.

Algorithm: for each chosen removed-row subset, build residual obligations by direct pair tests against every retained row, then connect conflicting partial assignments. In DSATUR choose an uncolored vertex of largest number of distinct adjacent colors (break ties by degree), try all existing legal colors and at most one new color (interchangeability of unused labels); backtrack exhaustively. This is an exact decision procedure for the residual k-coloring. A positive result would give rows directly by completing the color classes. The negative finite repair census has no implication about arrays far from this reference.

The literal incompatibility graph is also an alternative to direct row-array simulated annealing: one may optimize a 17-color partition of the obligation graph using conflict count, and reconstruct rows only when that count is zero. The two search spaces need not have the same local minima.

The two missing obligations are exactly (columns 0,3; symbols 3,1) and (columns 2,3; symbols 2,1). Reproducible exhaustive local test:
```python
from itertools import combinations
R=list(map(lambda x:tuple(map(int,x)),'''3123200 2031301 0231130 3320121 1230213 1022033 2110332 0322310 2102103 0011223 1203320 2313010 0303231 0132022 3003112 1301002 3212001'''.split()))
Q=[(i,j,a,b) for i,j in combinations(range(7),2) for a in range(4) for b in range(4) if a!=b]
def missing(fixed):
    return [p for p in Q if not any(row[p[0]]==p[2] and row[p[1]]==p[3] for row in fixed)]
assert missing(R)==[(0,3,3,1),(2,3,2,1)]
def can_repair(remove):
    fixed=[row for i,row in enumerate(R) if i not in remove]
    C=[{i:a,j:b} for i,j,a,b in missing(fixed)]
    G=[{j for j,B in enumerate(C) if j!=i and any(x in B and B[x]!=a for x,a in A.items())} for i,A in enumerate(C)]
    k=len(remove); colors={}
    def dfs(used):
        if len(colors)==len(C): return True
        u=max((i for i in range(len(C)) if i not in colors),key=lambda i:(len({colors[j] for j in G[i] if j in colors}),len(G[i])))
        banned={colors[j] for j in G[u] if j in colors}
        for c in range(min(k,used+1)):
            if c not in banned:
                colors[u]=c
                if dfs(max(used,c+1)):return True
                del colors[u]
        return False
    return dfs(0)
for k in (2,3,4):
    assert not any(can_repair(S) for S in combinations(range(17),k))
```
