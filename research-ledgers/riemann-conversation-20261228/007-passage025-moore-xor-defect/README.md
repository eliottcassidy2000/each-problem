# The near-Moore XOR wall: doubled repeats, component parity, and the degree-57 gap

Conversation rotation 7/87, passage 25, lines 11723–12511, bytes [316821,332783), SHA256 613db05ccd3797dbe0c0b6a6e065c70ed4c82122654f400af4022b894ae1cc3a. [Seminar thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). Mathematical note only. Passage 25 juxtaposes the exact odd-residue register, ternary Frobenius shift, the rotated one-eighth multiplication wedge, the D3 lattice chain, and the cubic Moore XOR classification. We extend the latter from the exact cubic classification to a near-Moore order obstruction for every odd degree.

For background, the *ordinary* diameter-two defect matrix is classical; see [Conde–Gimbert, On the existence of graphs of diameter two and defect two](https://doi.org/10.1016/j.disc.2008.09.017) and [Delorme–Pineda-Villavicencio, On Graphs with Cyclic Defect or Excess](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v17i1r143). Their ordinary defect-two repeat graph has degree TWO. Our XOR condition forces the repeat matrix to be even, and we use HALF of that matrix. We do not assert a general nonexistence theorem for diameter-two graphs of small defect without the XOR condition.

## 1. Exact integer ledger from the Boolean stencil

Suppose A is the adjacency matrix of a finite simple connected d-regular graph, d odd >=3. Assume A²x=Ax over F2 for every even tape x. As in the [archived cubic stencil theorem](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md), the columns of A²+A coincide over F2 and its diagonal is 1, so A²=A+J modulo 2. Each adjacent pair has even common-neighbor count; each nonadjacent pair has odd, hence positive, common-neighbor count. Thus the graph has diameter at most two.

Define the integer symmetric matrix

    B = (A² + A - (d-1)I - J)/2.

It has zero diagonal, nonnegative integral off-diagonal, and every row sum e=(d²+1-n)/2. Furthermore AB=BA. Thus B is the adjacency of a loopless e-regular multigraph, the *half-repeat graph*. Its components retain the exact pair marks which the XOR observer alone forgets. The graph's order n is even by the handshaking lemma. If e=0, A²+A=(d-1)I+J, every adjacent pair has zero common neighbors and every nonadjacent pair exactly one, giving precisely the diameter-two Moore condition. Conversely every odd-degree Moore graph at n=d²+1 has this stencil.

## 2. A pure matching-repeat defect is impossible, at any positive multiplicity

Suppose B=eP for a fixed-point-free involutory permutation P and e>0. Since AP=PA, P is a graph automorphism. For any paired vertices u,Pu, every common neighbor also occurs paired under P (neither u nor Pu can be a common neighbor). Their common-neighbor count is therefore even. If u,Pu were nonadjacent the B identity would force 1+2e common neighbors, odd. Hence all paired vertices are adjacent.

On the rational P-fixed space use a basis of pair-sums. There A acts as I+C, with C a nonnegative symmetric integer matrix with zero diagonal, and J acts as 2J' (J' all-ones on pairs). Therefore

    C² + 3C = (d-3+2e)I + 2J'.

Every off-diagonal C_ij>0 would contribute at least 3 to the left but the right is 2. Thus C=0, contradicting d>=3. In particular **e=1 (ordinary defect 2) is impossible at every odd degree with the XOR stencil**; pure replicated matching repeat matrices are excluded for all e.

## 3. The general component-parity obstruction

Let c count connected components of the positive-e half-repeat multigraph B, and b count those components that are bipartite. The eigenvalue e has multiplicity c (one constant vector per component) and -e has multiplicity b (one signed bipartition per bipartite component). This holds for multiedges as well; prove from B's graph Laplacian and signless Laplacian quadratic forms. Because AB=BA, their rational eigenspaces are A-invariant. Remove the global constant from the +e sector; the -e sector is already orthogonal to it. On the two sectors A satisfies respectively

    A²+A=(d-1+2e)I,   A²+A=(d-1-2e)I.

If the discriminants D_+=4d-3+8e and D_-=4d-3-8e are both nonsquares in Q, these quadratic polynomials are irreducible. Each sector is a vector space over its quadratic field; thus c-1 and b must be even. (If D_- is negative, the self-adjoint real restriction forces b=0 as well.) Consequently c is odd and b is even. Each regular bipartite component has even order, and the number of odd-order components must be even because n is even. It follows that **an odd number of the components of B must have even order and be nonbipartite**. This depends on actual component ownership; it is not an eigenvalue-count analogy.

## 4. Full defect-four gate, and consequences at 57

For e=2 every component of B is either an ordinary cycle or a double-edge pair. Every even-order component is bipartite and every odd-order component nonbipartite. Hence the necessary even-order nonbipartite component from section 3 cannot occur. Therefore a necessary condition for e=2 (ordinary defect 4) is that at least one of

    4d+13, 4d-19

is an integer square. Equivalently the odd degree must belong to one of the two shifted triangular families d=j(j+1)-3 or d=j(j+1)+5 (positive degrees >=3). This is a necessary, not sufficient classification. The cubic K3,3 indeed has e=2, B the two triangles, and D_+=25.

At d=57, the Moore order is 3250; the ordinary defect-two order 3248 is ruled out by section 2. For defect four, D_+=241 and D_-=209 are both nonsquare, excluding 3246. Thus a 57-regular simple graph satisfying the Boolean stencil with at least 3246 vertices must be a genuine Moore graph of order 3250. If no such Moore graph exists, every such XOR graph has order at most 3244. More generally for e=1..6 (defects 2..12), both numbers 225±8e are nonsquares, so any remaining repeat graph must contain the specified odd number of even nonbipartite components. The first exceptions are e=7 (169) and e=8 (289), the 13 and 17 square clocks. This is an exact arithmetic restriction on the signed repeat sectors, not exclusion of defect zero or all remaining defects.

The stencil *alone* is far too weak. Odd independent blowups A'=A tensor J_m preserve A'^2=A'+J modulo 2, since J_m²=mJ_m. Taking m=19 in the three cubic examples produces genuine 57-regular connected XOR graphs on 76,114,190 sites. The near-Moore height condition, not the shared Boolean recurrence, yields the obstruction.

## 5. Archive lenses and next step

- [Signed Moore commutator defect trace](https://github.com/eliottcassidy2000/abstract-structures/commit/b055831d09dbf07a3a02d90ce386e5ea8dcc406d) keeps a sign-resolved quadratic energy in an actual putative graph. Here the half-repeat matrix commutes instead of switching eigenspaces; rational parity of both its extreme eigenspaces is the key.
- [Sitewise uniqueness of low-defect branch](https://github.com/eliottcassidy2000/abstract-structures/commit/d1bb53561542901adf14ac85b78dc57c7ab54f49) keeps physical defects separate from total energy. These orders' defect is a graph vertex shortfall, not that archived branch-color count.
- [Numerology 1653: Moore null-code weight and Rule 30 residual budget](https://github.com/eliottcassidy2000/numerology/commit/0322c00963bf529621c1653d555bf81ab4b830c5) shows why actual contact pairing matters: the two-contact interpretation now lifts to an integer repeat multigraph.
- [Peer's 125-state retained Heisenberg orbit classes](https://github.com/eliottcassidy2000/each-problem/commit/0b4d06c830765e1581ad1da8b8ffd280048bb759) distinguishes a geometric orbit partition from a cardinality identity; our even nonbipartite-component obstruction applies to the actual repeat carrier, not an anonymous size partition.
- [Peer's 14-edge graph-gradient square-sum optimum](https://github.com/eliottcassidy2000/math/commit/16d797bcf6f6dd7cbe07f066ec0b1a33340b5836) tracks actual cut and path geometry. Could the first remaining case e=3 be excluded by exploiting a cubic even nonbipartite repeat component, especially its smallest possible K4? Neither its partition nor this argument constructs or rules out the hypothetical order-3250 Moore graph. No assertion about Pollock, Fermat completeness, or the Collatz conjecture follows.

## Exact replay

Checks the integer ledger on the three source graphs and three odd blowup widths, and the two shifted triangular arithmetic families through odd degree 1001. These tests verify examples and arithmetic; the above spectral proofs give the unbounded statements.

```python
from itertools import combinations
from math import isqrt
import numpy as np
def sq(n):return n>=0 and isqrt(n)**2==n
def check(A):
 n=len(A);d=int(A.sum(axis=1)[0]);J=np.ones((n,n),dtype=np.int64);I=np.eye(n,dtype=np.int64)
 assert d%2 and np.all(A.sum(axis=1)==d)
 E=A@A+A-(d-1)*I-J
 assert np.all(E%2==0) and np.all(E>=0) and not np.any(np.diag(E))
 B=E//2;e=(d*d+1-n)//2
 assert np.all(B.sum(axis=1)==e) and np.array_equal(A@B,B@A)
 return d,n,e
K4=np.ones((4,4),dtype=np.int64)-np.eye(4,dtype=np.int64)
K33=np.array([[int((i<3)!=(j<3)) for j in range(6)] for i in range(6)])
P=list(map(set,combinations(range(5),2)))
P=np.array([[int(not x&y) for y in P]for x in P],dtype=np.int64)
for A in (K4,K33,P):
 for b in (1,3,5,19):
  print(check(np.kron(A,np.ones((b,b),dtype=np.int64))))
for d in range(3,1002,2):
 assert sq(4*d+13) == any(j*(j+1)-3==d for j in range(2,34))
 assert sq(4*d-19) == any(j*(j+1)+5==d for j in range(0,34))
print('degree-57 defect ledger',[(e,225+8*e,225-8*e,sq(225+8*e),sq(225-8*e)) for e in range(1,10)])

```
