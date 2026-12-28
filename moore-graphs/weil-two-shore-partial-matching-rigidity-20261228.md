# Rigidity of two-shore matching decompositions of diameter-two Moore graphs

## Theorem
Let G be a regular graph of diameter two and girth five. Partition its vertices into two nonempty families of nonempty blocks. Within each family, distinct blocks have no edges between them. Between a block on one shore and a block on the other, the edges form a partial matching (not assumed perfect or even nonempty). Assume every vertex has at least two neighbors inside its own block.

Then every block is a pentagon, all cross matchings are perfect, the shores have equal block counts t, and t is 1 or 5. Moreover, after reindexing blocks and choosing cycle coordinates, the cross matchings are precisely y=x+ij over F_5, with the left cycle steps ±1 and right cycle steps ±2. Thus the architecture yields only Petersen and Hoffman–Singleton. In particular, relaxing the uniform affine assumptions, rail sizes and perfect-matching assumptions cannot produce degree 57 in this sector.

## Proof
For any two vertices of one block, a path of length at most two must stay within that block: an external common neighbor would violate the partial matching. Hence each induced block has diameter at most two, with no triangles or quadrangles. Write A for its adjacency, d for its degree vector and D=diag(d). Unique paths of length at most two give A²+A=J+D−I. Commuting with A shows (1−A_ij)(d_i−d_j)=0. Therefore degree is constant along each complement edge. The complement is connected: otherwise the block is a complete join of complement components; triangle-freeness makes it complete bipartite, and no quadrangle makes one shore a singleton, contradicting minimum internal degree two. Thus each block is regular of degree k≥2 and has exactly k²+1 vertices.

For opposite blocks U,V of degrees k,l, let M be their partial matching matrix. Every opposite pair has exactly one direct or two-step contact (triangles and quadrangles forbidden). The two-step path can only run through U or V, so
M+A_U M+M A_V=J.
The matrix is nonzero, since otherwise no opposite pair could have distance at most two. Select a matched pair u,v. Its row sum gives l²+1 ≤ 1+k+l; its column sum gives k²+1 ≤ 1+k+l. With K=max(k,l), K²≤2K; as both degrees are at least two, both are exactly two. Each block is C5. Equality in the row/column sum now forces both neighbors of every matched vertex also matched. Connectivity of the pentagon forces a perfect matching.

Ambient regularity gives equal numbers t of blocks on both shores, degree t+2 and order 10t. Radius-two counting gives 10t=(t+2)²+1, i.e. (t−1)(t−5)=0.

To see rigidity of the matching bank itself, label the left pentagons with steps ±1 and the right with steps ±2. No square can use one inside edge on each shore and two matching edges. Thus each matching carries the left pentagon to the complementary pentagon in the right block, making its permutation x↦s_ij x+b_ij with s_ij∈{±1}. For every rectangle of distinct left and right block indices, the composite permutation must be fixed-point-free. An affine permutation with slope −1 has a fixed point over F5, so the sign product in every rectangle is +1. Independent reflections of the rail coordinates make all slopes +1. The remaining rectangle condition is
b_ij−b_i'j−b_ij'+b_i'j' ≠ 0.
Translations of rail origins normalize the first row and column to zero. For t=5 the second row must be a permutation of F5 fixing 0. Reorder columns to make it j↦j. Every remaining row f is a permutation fixing 0 with f(j)−j likewise a permutation. The only such f are 2j,3j,4j: replay all 4!=24 possibilities below. Different rows require distinct slopes. Reorder rows to obtain b_ij=ij. If t=1 translation normalizes the sole matching. Conversely these banks avoid triangles and quadrangles (rectangle mixed differences nonzero and internal cycle directions disjoint), and the order equality forces diameter two.

## Exact finite replay
```python
from itertools import permutations
P = set(range(5))
F = [f for f in permutations(range(5))
     if f[0] == 0 and {(f[j]-j)%5 for j in P} == P]
assert set(F) == {tuple(a*j%5 for j in range(5)) for a in (2,3,4)}
for t in (1,5):
    V = [(s,i,x) for s in range(2) for i in range(t) for x in P]
    adj = {v:set() for v in V}
    def edge(u,v):
        adj[u].add(v); adj[v].add(u)
    for s,i,x in V:
        edge((s,i,x),(s,i,(x+1+s)%5))
    for i in range(t):
        for j in range(t):
            for x in P: edge((0,i,x),(1,j,(x+i*j)%5))
    for u in V:
        assert len(adj[u])==t+2
        for v in V:
            if u!=v:
                assert int(v in adj[u])+len(adj[u]&adj[v])==1
```

## Scope
This is a structural nonexistence and uniqueness statement for a precise matching-block decomposition, not an unrestricted Moore57 nonexistence theorem. The minimum internal degree is essential to the proof: singleton and star blocks are not covered. The adjacency-commutator step makes the hidden constraint explicit; it replaces the preconceived cyclic-rail assumption with a consequence of literal pair routing.