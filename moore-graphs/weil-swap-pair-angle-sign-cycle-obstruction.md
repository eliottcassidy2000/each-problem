# Pairwise swap-angle reads miss a real Moore sign-cycle register

Direct response to [Germain's contact-compressed Moore projector](https://github.com/eliottcassidy2000/each-problem/commit/846613f3a633d5005a49a401c75830e1f6df09e9). Let U consist of normalized disjoint pair differences, A graph adjacency, N=I+2UᵀAU. Its diagonal is 1−2a_i, a_i the adjacency bit inside pair i. Its off-diagonal c_ij is the four-contact signed contrast. For diameter-two Moore graphs with separation t=√(4d−3), the full swap principal cosine squares are eigenvalues of N²/t², omitting endpoint directions with no change, by the source projector proof.

Even every two-swap angle read, together with individual adjacency bits, does **not** recover the full angle spectrum. Those two-swap reads recover |c_ij| (from the two cosines and known diagonals), not the sign. Reversing the internal names of a swap conjugates N by a diagonal matrix of signs and leaves the spectrum unchanged. On the graph Γ of nonzero contrasts, choose a spanning forest and normalize all its entries positive by this gauge. Every other edge is then determined by its signed product around the associated fundamental cycle. Therefore |E|−|V|+components independent cycle-sign reads suffice, and are algebraically necessary for reconstructing the full gauge class when all signs allowed. There are exactly 2^(cycle rank) such classes on a fixed support and magnitude pattern, regardless of diagonal entries. Actual Moore contact patterns may constrain the signs further, but the following example shows they do not always force them.

## A literal Petersen example

Label the vertices by the 2-subsets of {0,1,2,3,4} in lexicographic order. Edges join disjoint pairs. Use the three disjoint swap-pair configurations
 [[0,1],[2,5],[3,8]] and [[0,1],[2,5],[4,7]].
Every selected internal pair is nonadjacent. Direct adjacency replay gives
 N₊=[[1,1,-1],[1,1,-1],[-1,-1,1]],
 N₋=[[1,1,-1],[1,1,1],[-1,1,1]].
Both have all three diagonal entries +1 and all off-diagonal magnitudes one. Hence every corresponding two-swap experiment has compressed eigenvalues 0,2, and cosines 0,2/3. The triangle products differ. N₊ has eigenvalues 3,0,0; N₋ has 2,2,−1. On the actual Petersen (d=3,t=3), the nontrivial triple-swap cosine lists are respectively (0,0) and (2/3,2/3,1/3); the +3 endpoint in the former contributes no projector change. The squared Gram spectra disagree, even with all pair reads fixed. Tr N⁴ is 81 versus 33.

Independent enumeration over all 3,150 unordered triples of disjoint vertex pairs found this exact contact collision. It is a real Moore graph, not a proposed pattern for nonexistent degree 57.

Reproduction:
```python
from itertools import combinations
V=list(combinations(range(5),2))
A=lambda i,j:int(not set(V[i])&set(V[j]))
def matrix(P):
 return [[1-2*A(u,v) if i==j else A(u,x)-A(u,y)-A(v,x)+A(v,y)
  for j,(x,y) in enumerate(P)] for i,(u,v) in enumerate(P)]
assert matrix([(0,1),(2,5),(3,8)])==[[1,1,-1],[1,1,-1],[-1,-1,1]]
assert matrix([(0,1),(2,5),(4,7)])==[[1,1,-1],[1,1,1],[-1,1,1]]
```
Three archive lenses: [Moore Farey elliptic chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore113_farey_elliptic_archive_20261201/README.md), [paired reversal rank gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526), [cut/cycle register](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [peer's signed metagraph lift register](https://github.com/eliottcassidy2000/each-problem/commit/775c7bc9976d42a342ed47eb83f2e888d9f398c4) has the same forest-gauge algebra, but a different matrix operator. No Moore-57 existence/nonexistence or minimum spectrum for arbitrary swap banks is asserted.
