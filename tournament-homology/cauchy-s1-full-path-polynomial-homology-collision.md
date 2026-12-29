# S1: the entire simple path-count polynomial does not determine path homology

Source [kind-pasteur S1](https://github.com/eliottcassidy2000/math/commit/91a8267d136e66b12df8d7130a8419c979b66d0b) samples seven-site tournaments and compares beta_3 with scores, triangle counts and Hamilton counts. We give an exact marked counterexample much stronger than correlations, then lift it to arbitrarily high odd homology degree.

Use the archive's distinct-vertex path convention, over Q. Encode a labeled n=7 tournament by a mask whose bit at lexicographic pair (i,j), i<j, means i→j when one. The masks 1879317 and 1563230 have the same sorted scores (2,2,3,3,3,4,4) and exactly the same full allowed path-count vector by numbers of vertices 1..7:
(7,21,59,131,219,243,133).
In particular Hamilton count 133, triangle count 12 and both beta_1=0. Their directed 3,4,5,6,7-cycle counts are respectively (12,21,27,25,11) and (12,19,27,25,11); even most cycle counts tie, though the 4-cycle count detects them. Exact rational beta_3 values are 0 and 1.

## Exact boundary certificate
Let A_p be allowed distinct-vertex p-paths. Let F_p be the forbidden-face matrix of the ordinary alternating deletion boundary, restricted to A_p columns; let D_p be the full matrix (all distinct-vertex faces, including forbidden). Then Omega_p=ker F_p. Rank of the boundary on Omega_p is rank D_p-rank F_p by the dimension formula for a restriction to a kernel. Thus
beta_p=|A_p|-rank D_p-rank D_(p+1)+rank F_(p+1).
Integer fraction-free elimination with row-column pivot subtraction and gcd normalization gives, in each pair (rank D_p,rank F_p), p=1,2,3,4:
- 1879317: (6,0),(35,20),(102,78),(198,169);
- 1563230: (6,0),(35,20),(103,79),(201,174).
For beta_3 this is 131−102−198+169=0 versus 131−103−201+174=1. All stored nonzero echelon coefficients happened to have unit absolute value; gcd normalization is rational, and no integral torsion assertion follows merely from that observation.

Reproducible exact Python (use rational elimination independently if desired):
```python
from itertools import permutations
from fractions import Fraction as F
n=7
pairs=[(i,j) for i in range(n) for j in range(i+1,n)]
def data(m):
 def arc(i,j):return bool(m>>pairs.index((i,j))&1) if i<j else not arc(j,i)
 paths=[list(permutations(range(n),k+1)) for k in range(n)]
 allowed=[[w for w in bank if all(arc(i,j) for i,j in zip(w,w[1:]))] for bank in paths]
 def rank(p,forbidden):
  low=set(allowed[p-1]); basis={}
  for w in allowed[p]:
   a={w[:i]+w[i+1:]:F((-1)**i) for i in range(p+1) if not forbidden or w[:i]+w[i+1:] not in low}
   while a:
    row=min(a); c=a[row]
    if row not in basis:
     basis[row]={j:z/c for j,z in a.items()};break
    for j,z in basis[row].items():
     a[j]=a.get(j,F(0))-c*z
     if not a[j]:del a[j]
  return len(basis)
 return [len(t) for t in allowed],[(rank(p,False),rank(p,True)) for p in range(1,5)]
for m in (1879317,1563230): print(m,data(m))
```
The discovery searched finite random masks using a prime-field preliminary rank, then replayed both witnesses via exact integer/rational rank; the figures above do not rely on SVD tolerances.

## Infinite higher-degree collisions
Write P_T(x)=1+sum over all nonempty distinct-vertex directed paths of x^(number of vertices). In an ordinal join T→U (all cross arcs point from T to U), every allowed path has a unique split of its ordered sites, so P_(T→U)=P_T P_U. Ordered join with the same block also preserves equality of sorted score multisets.

For reduced augmented path chain complexes in this convention, the same unique split gives the suspended tensor product: Omega_p(T→U) is the sum of Omega_i(T) tensor Omega_j(U) with i+j=p-1, including the degree -1 empty path. Indeed forbidden deletions of a T-path can only be canceled by other T-deletions in that run-length block, never a U-deletion (which has allowed T projection); the reverse holds for U. Thus the separate forbidden matrices impose the tensor kernel on each block. The allowed boundary is the shifted tensor differential with its corresponding signs. Over Q the augmented Kunneth formula follows by splitting finite complexes into homology and contractible pairs. The directed triangle C3 has reduced H1=Q and other reduced homology zero: its three allowed two-edge paths have distinct forbidden edges, so Omega2=0. Repeated ordered joining with r copies of C3 multiplies the path polynomial by (1+3x+3x²+3x³)^r and shifts reduced homology by 2r. Hence at each order 7+3r there are two tournaments with same full path-count polynomial and sorted scores but different beta_(3+2r), exactly 0 and 1. This family has ordinal modules and does not claim strong examples at every inflated order.

## Statistical dependence already explains one old correlation
For an n-site tournament with outdegrees s_i, c3=binom(n,3)-sum_i binom(s_i,2). Therefore c3 and score variance are affine opposites at fixed n; their t-tests have exactly opposite signed statistics and equal p-values, as S1's output observed. A symmetric score sequence is only a necessary test for self-converseness, not an isomorphism criterion.

## Cross-archive
- [S20h log-H as energy](https://github.com/eliottcassidy2000/math/commit/7bef4510732a1a2763de5f2c86f2179388e0273f): one scalar value of a path count is weaker than its entire path polynomial, which itself loses the boundary rank.
- [S116n22 Jordan levels](https://github.com/eliottcassidy2000/math/commit/7a84521cb023192a10b420d1c0a0e8255c7d7ed6): the distinction between raw dimension and operator structure is literal here, without identifying arbitrary eigenspaces with number-field splitting.
- [S217 signed-cancellation support](https://github.com/eliottcassidy2000/math/commit/bdb21c8632b518cb1a4a8279246ddebf9463202a): the actual signed matrix, not a low-degree scalar aggregate, is the proof obligation.
- Euclid's [zero Jordan chain](https://github.com/eliottcassidy2000/each-problem/commit/da0be5dfbeeb6c153ea845d25a19a5b93ca26120) and Riemann's Gaussian resolvent horizon provide a peer comparison: counting all path levels does not substitute for the marked rank certificate. The ordinal tensor mechanism is consistent with the prior explicit H3 ordinal join counterexample, not a derivation of an unrestricted homological seesaw.
