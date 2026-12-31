# The Pythagorean graph triple has a literal integral lattice transport

The prior [Petersen/K5/K3,3 3–4–5 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/graph_pythagorean_20261018_synthesis.md) gives the three Seidel radii and a switch with one isolated mark. The [square-sum node-to-edge repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/henriksson-square-sum-345-node-to-edge-transport.md) gives a quite different rooted forest bijection. Here is an exact integral, not merely spectral, map linking the two graph receivers, with a marked Hamilton-count loss test. The finite 15-vertex odd inverse tree in the new geometric source was independently checked at all fourteen edges. The original private source text and image are not reproduced here.

## 1. The K5 edge incidence projection is Petersen's Seidel involution

Index the ten coordinates by unordered edges of K5, and write B for its unsigned 5-by-10 incidence matrix. Let S be the Seidel matrix of Petersen (adjacent = disjoint edge pairs). Since B^T B reads literal intersection cardinality,

    S = 2B^T B - J - 3I,    BB^T=3I+J_5.

On row(B) the eigenvalue of S is 3, including its constant direction: B^TB has eigenvalues 8,3, while J has eigenvalue 10 on the constant direction. On ker(B), S=-3. In particular S=3(2Pi_row(B)-I) and S^2=9I. This supplies the odd leg of the archived radii (3,4,5), not a numerical coincidence.

The integral plus lattice L+ = row_Q(B) intersect Z^10 consists of edge potentials x_ij=a_i+a_j, where either all five a_i are integers or all are half-integers. Indeed subtracting two edges sharing a vertex shows all differences a_i-a_j are integers; one edge sum then gives 2a_i integral. The saturation index over B^T Z^5 is exactly two. A basis is B^T e_i for i=0,1,2,3, together with the all-ones edge vector. Its Gram block is

    [[3I_4+J_4, 4*1_4], [4*1_4^T,10]].

The determinant is (8*3^4)/4=162=2*3^4. The following integer Smith certificate gives invariant factors 1,3,3,3,6. Its orthogonal complement L-=ker_Z B has the same discriminant group (with opposite bilinear pairing), by primitive complementary lattices in the unimodular standard lattice: the restriction of integral homomorphisms Z^10 -> L+* is onto by primitivity; its kernel is L-. Hence [Z^10:L+⊕L-]=162. The two rational eigenspaces do NOT give an integral direct-sum decomposition without paying this index.

## 2. Switching turns the plus lattice into a bordered 3-by-3 magic square

Keep edge {0,1} as a root with coordinate r=a_0+a_1. Write the other three vertices as i in F3 with potentials b_i. Before relabeling, the nine off-root coordinates split into three rows: edges {0,i}, {1,i}, and the edge of the other two non-root vertices complementary to i. Switch the last three coordinates by negation (the neighbours of the root). The new triples are

    a_0+b_i, a_1+b_i, b_i-(b_0+b_1+b_2).

The nine graph locations now have disjointness adjacency between distinct rows and distinct columns. The F3 map (row,i)->(row+i,row-i) converts this to row/column adjacency of L(K3,3). Crucially, each new row and column has one of each old row and old column. Therefore the sum in every new row and column is **r**. Conversely the space of bordered magic squares (r,X) with all row and column sums equal to r is five-dimensional over Q, exactly the image of row_Q(B). The coordinate switch and permutation are integral unimodular, so they identify the entire saturated integer lattices and preserve r and Euclidean norm.

For an independent spectral check, on the nine positions the signed matrix after switching is J+3I-2C^TC for unsigned K3,3 incidence C; this annihilates its constant vector, has eigenvalue -3 on the row/column contrasts and +3 on the zero row/column-sum space of dimension four. The isolated root couples to the constant vector with block [[0,3],[3,0]] in orthonormal coordinates. Thus the 3+1 mark is a real matrix port, not an assertion that the original three graphs are isomorphic.

## 3. A literal 12-versus-12 edge-word bank and the missing Chan–Pak value

Restrict x to sign vectors in {±1}^10 with the fixed reference orientation i<j on K5. In L+, a magic square has entries ±1 and r=±1. At r=-1 its + entries form a permutation matrix; at r=+1 its - entries do. Thus exactly 2*3!=12 sign vectors. In L-, Bx=0 means every vertex has two positive and two negative incident edges. The positive edges form a spanning 2-regular simple graph on five vertices, necessarily a 5-cycle. There are (5-1)!/2=12 such sign vectors too. The two banks are orthogonal and distinct. This gives an exact square-sum/magic-square versus odd-cycle structure on the same ten physical K5 edge slots.

However these are sign words in fixed marked eigenspaces, not the twelve tournament isomorphism classes. Direct Hamilton-path enumeration of the 24 boards gives
- plus bank: H=1,9,11 with multiplicities 6,4,2;
- minus bank: H=5,11,13,15 with multiplicities 4,2,4,2.

Their union does not even see H=3, despite a directed-triangle-plus-singletons tournament realizing 3. The reference orientation matters; this is a specific exact negative test for replacing physical Hamilton counts by the Seidel eigenspace or Gram identity. No proof of Chan–Pak follows.

## 4. The rooted node-to-edge correspondence preserves a different integral lattice

For any finite rooted forest with one root in each component, remove the root rows from its oriented vertex-edge incidence D. Associate each non-root vertex with its parent edge, order by increasing depth, take column sign positive at the child and negative at its parent. D is square unit triangular, so it is unimodular. The canonical root-marked node and edge Laplacians DD^T and D^TD are integrally similar by D. D inverse has entries 1 exactly when a parent edge lies on a root path (up to the transpose convention), so the inverse grounded node Laplacian reads shared root-path length (depth of the last common ancestor). There are no nontrivial Smith factors and no 162-index defect. A rooted spanning tree preserves its *incidence/Green* form, not the Seidel form; the [peer's explicit sibling correction](https://github.com/eliottcassidy2000/each-problem/commit/daa403f05c04e299e47c85acc5b2e8ae01a6b26d) explains their different adjacency geometry.

This applies to the repaired square-sum 12-node/12-owned-edge chart with roots 17,16,18, and to the 15-node finite odd inverse tree with root 1 and fourteen edges. For the latter the actual arithmetic edge test is 3x+1=2^e y. Labels 3e mod7 on the six root edges give 5,3,2,0,6,4, leaving side 1 empty. Thus the rooted graph has no graph-cycle obstruction, and an intrinsic Banach contraction can be imposed using depth, but neither unlabeled contractibility nor unimodular incidence shows that every positive integer lies in that finite or infinite basin. The difference from the conference lattice is an exact integral warning, not an equivalence of open problems.

## Replay

```python
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
from itertools import combinations, permutations, product
from collections import Counter
E=list(combinations(range(5),2))
B=s.Matrix([[int(v in e) for e in E] for v in range(5)])
S=2*B.T*B-s.ones(10)-3*s.eye(10)
assert S*S==9*s.eye(10)
L=B.T[:,:4].row_join(s.ones(10,1))
G=L.T*L
assert G.det()==162
assert [abs(smith_normal_form(G,domain=ZZ)[i,i]) for i in range(5)]==[1,3,3,3,6]
# The exact marked magic-square transform, tested on an integral basis.
for j in range(5):
 x=L[:,j];r=x[E.index((0,1))];a=s.zeros(3,3)
 for i in range(3):
  a[0,i]=x[E.index((0,i+2))]
  a[1,i]=x[E.index((1,i+2))]
  a[2,i]=-x[E.index(tuple(v for v in [2,3,4] if v!=i+2))]
 m=s.zeros(3,3)
 for p,i in product(range(3),repeat=2):m[(p+i)%3,(p-i)%3]=a[p,i]
 assert all(sum(m[k,i] for i in range(3))==r and sum(m[i,k] for i in range(3))==r for k in range(3))
def H(x):
 A=dict(zip(E,x))
 return sum(all(A[min(a,b),max(a,b)]==(1 if a<b else -1)
                for a,b in zip(p,p[1:])) for p in permutations(range(5)))
out={1:Counter(),-1:Counter()}
for x in product([-1,1],repeat=10):
 for sign in out:
  if S*s.Matrix(x)==3*sign*s.Matrix(x):out[sign][H(x)]+=1
assert out[1]=={1:6,9:4,11:2} and out[-1]=={5:4,11:2,13:4,15:2}
arcs=[(1,5,4),(1,85,8),(1,341,10),(1,5461,14),(1,21845,16),(1,349525,20),
      (5,13,3),(5,53,5),(13,17,2),(53,2261,7),(85,113,2),(85,1813,6),
      (341,3637,5),(5461,29125,4)]
assert all(3*x+1==2**e*y for y,x,e in arcs)
assert sorted(3*e%7 for y,x,e in arcs if y==1)==[0,2,3,4,5,6]
def ground(edges,roots):
 child=[x for y,x in edges];D=s.zeros(len(child))
 for j,(y,x) in enumerate(edges):
  D[child.index(x),j]=1
  if y not in roots:D[child.index(y),j]=-1
 assert abs(D.det())==1
 assert D.inv()*(D*D.T)*D==D.T*D
ground([(y,x) for y,x,e in arcs],{1})
ground([(17,8),(8,1),(1,3),(3,6),(6,10),(16,5),(5,4),(4,12),(5,11),
        (18,7),(7,2),(7,9)],{16,17,18})
```

Archive lenses: [THM-261 root orthogonality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-261-petersen-root-orthogonality.md), [THM-3334 parabolic arithmetic spine](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3334-berggren-parabolic-spine-gaussian-collision-torsor.md), [THM-4116 ordered boundary gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4116-boundary-state-gluing-and-ap-odd-shell-tree-synchronizers.md), and [peer's central binary bank](https://github.com/eliottcassidy2000/each-problem/commit/026278fb0cdc52c781055b9353000399a5c61bd2). The magic-square constraints are an alternative named integral register, while the binary bank prices restricted coloring words. Neither alone transfers Hamilton counts or proves Collatz.
