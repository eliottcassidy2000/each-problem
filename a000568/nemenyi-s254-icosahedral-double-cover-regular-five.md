# S254: the 24 regular five-tournaments form the bipartite double cover of the icosahedron

The [actual S254](https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52) notes 24 labelled regular tournaments of order five and a degree-five directed-triangle reversal graph, but identifies the number 24 with the 24-cell. There is a different LITERAL Platonic construction: the graph is the bipartite double cover of the icosahedral graph (24 vertices, 60 edges). Its intrinsic antipodal quotient is the crown graph K_(6,6) minus a matching. This is not the unlabelled tournament metagraph G_5.

## Exact finite chart

Use lexicographic unordered pairs 0<=i<j<5, least significant bit first, with bit1 meaning i->j. Of all 1024 masks, exactly 24 have every outdegree two:
```
76,105,202,217,284,298,313,326,341,355,410,467,
556,613,668,682,697,710,725,739,806,821,918,947.
```
Direct subset DP gives H=15 on every one. Each directed triangle may be reversed, preserving degrees; two regular masks at Hamming distance three necessarily differ by a triangle reversal because the three sign changes have zero degree imbalance, so they form a directed triangle. Each regular five-tournament has exactly five directed triangles by its score formula. Therefore the graph is 5-regular. Parity of the sum of the arc bits changes at each edge, giving a bipartition.

Complement (xor 1023) stays in the same parity class and pairs the 12 masks on either side into six antipodal pairs. Choose smaller representatives on the even side
```
e=[105,202,284,298,326,467],
```
and order the odd representatives by their unique missing pair,
```
o=[341,355,217,76,410,313].
```
No vertex can be adjacent to both representatives of a given antipodal pair (distance 10 exceeds twice 3). Thus the quotient has five distinct neighbors out of six, with exactly the displayed matching absent. Define C_ij=+1 if e_i is adjacent to o_j, -1 if adjacent to complement o_j, 0 otherwise. Direct Hamming tests give
```
C = [[0,1,1,1,-1,1],[-1,0,1,1,1,-1],[1,-1,0,1,1,1],
     [-1,1,-1,0,1,1],[1,1,-1,1,0,-1],[1,1,1,-1,1,0]]
```
Multiplying the rows by r=[1,-1,1,-1,-1,1] simply switches the chosen even representatives. The resulting symmetric signed matrix D satisfies D²=5I and has zero diagonal:
```
D=[[0,1,1,1,-1,1],[1,0,-1,-1,-1,1],[1,-1,0,1,1,1],
   [1,-1,1,0,-1,-1],[-1,-1,1,-1,0,1],[1,1,1,-1,1,0]].
```

## Literal golden-ratio geometry

Put phi=(1+sqrt5)/2, take six vectors
```
(0,1,phi),(0,1,-phi),(1,phi,0),(1,-phi,0),(phi,0,1),(phi,0,-1).
```
Together with their negatives they are the standard icosahedral vertices. The sign of the dot product between distinct selected vectors gives a symmetric conference matrix K with zero diagonal; all absolute dot products are phi. Reorder by indices (0,1,2,3,5,4) and negate entries at positions 1 and 3 (indices zero-based). This exactly gives D as the sign matrix of the six resulting vector representatives. In the ordinary icosahedron, two vertices are neighbors precisely when their normalized dot product is +1/sqrt5. Hence the 12 signed representatives form the graph with edge condition epsilon*eta*D_ij=+1. Our original 24-vertex graph has two copies of this 12-vertex set (the even and odd parity shores), with every edge joining a vertex on one shore to an icosahedral neighbor on the other. This is precisely the bipartite double cover of the icosahedron, not just a matching vertex count. The icosahedron itself reappears by identifying the two parity copies in this specified gauge.

The spectrum follows without numerical diagonalization. On the complement-even subspace the bipartite adjacency blocks are J_6-I_6, with eigenvalues 5,-1 (multiplicities 1,5). On complement-odd functions the blocks are D and D^T, with singular values sqrt5 repeated six. Thus the full spectrum is +5,-5 (one each), +1,-1 (five each), +sqrt5,-sqrt5 (six each). The graph is connected (5 is simple), with distance distribution (1,5,10,7,1) from every vertex: same-parity nonantipodal vertices have two common neighbors by row orthogonality, and their antipode has none. The antipode is the unique same-parity other vertex not reached in two steps and is reached in four (via any other row); all remaining opposite-parity vertices are at distance three (a neighbor at distance two exists since there are five neighbors and only one same-parity antipode). Diameter four.

## Extra graph symmetries

The full reversal graph has 480 automorphisms, larger than the natural relabelling/converse group S5 x C2 of order 240. Proof: every bipartition-preserving automorphism preserves the intrinsic antipodal pairs (the unique same-parity nonadjacent pair with no common neighbor). Missing matching in the crown quotient forces one common permutation p of the six pair labels on both shores. In the symmetric D gauge, independent sign switches a_i,b_j must satisfy D_(p_i,p_j)=a_i b_j D_ij. Symmetry implies b_i=epsilon*a_i for one common epsilon in {+1,-1}. Enumerate all 6! permutations and 2^6 choices of a, separately for epsilon +1 and -1: exactly 120 each. Each produces one automorphism of the bipartite graph. The two shore types can also be exchanged since D is symmetric, doubling 240 to 480. The extra epsilon=-1 sign-bank transport is not a one-to-one geometric rotation of the icosahedron; it reverses the conference signing while switching the two shores asymmetrically. The theorem does not identify the complete automorphism group with the 24-cell's group.

The physical tournament sign vectors themselves span a six-dimensional subspace, NOT the four-dimensional D4 root space. Their zero-score condition puts them in the circulation cycle space of K5 (dimension 10-5+1=6). Conversely the differences along a triangle reversal are nonzero multiples of the circulation on that named triangle. Every triangle can occur as a directed triangle in a regular five-tournament by relabeling; triangle circulations span the full cycle space (e.g. the triangles through one vertex form a basis). So the literal vector realization cannot be an isometric rank-four 24-cell. The Platonic connection here is an exact icosahedral graph double cover, while the physical embedding and its spectral coordinates have separate ranks.

## Replay

```python
from itertools import permutations,combinations
P=list(combinations(range(5),2));F=(1<<10)-1
def regular(x):
    d=[0]*5
    for k,(i,j) in enumerate(P):d[i if x>>k&1 else j]+=1
    return d==[2]*5
V=[x for x in range(1<<10) if regular(x)]
e=[x for x in V if x<(x^F) and x.bit_count()%2==0]
o0=[x for x in V if x<(x^F) and x.bit_count()%2==1]
def adj(x,y):return (x^y).bit_count()==3
o=[next(y for y in o0 if not adj(x,y) and not adj(x,y^F)) for x in e]
C=[[1 if adj(x,y) else -1 if adj(x,y^F) else 0 for y in o] for x in e]
r=[1,-1,1,-1,-1,1];D=[[r[i]*C[i][j] for j in range(6)] for i in range(6)]
assert all(D[i][j]==D[j][i] for i in range(6) for j in range(6))
assert all(sum(D[i][k]*D[k][j] for k in range(6))==5*(i==j) for i in range(6) for j in range(6))
N=[0,0]
for p in permutations(range(6)):
 for mask in range(1<<6):
  a=[-1 if mask>>i&1 else 1 for i in range(6)]
  for t,eps in enumerate((1,-1)):
   if all(D[p[i]][p[j]]==eps*a[i]*a[j]*D[i][j] for i in range(6) for j in range(i+1,6)):N[t]+=1
assert N==[120,120]
print(len(V),C,N)
```
Exact 1,024 mask scan, 92,160 signed quotient symmetry checks, and literal Hamming edge replay. The unrelated dimensional Cayley-Dickson ladder and unmarked expander claims in S254 are not proved by this finite construction; the 4-simplex is also self-dual, so 24-cell self-duality alone cannot distinguish its geometry.

Archive lenses: [the 24-cell proposal](https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52), [dual root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). The precise conference-matrix lift also connects the [literal tetrahedral modular action](https://github.com/eliottcassidy2000/each-problem/commit/ce32980a6175cb411ffdd9f462be001268218fca) to a distinct order-five geometry. No general Platonic hierarchy, Chan–Pak, or spectral-gap theorem for all metagraphs is asserted.