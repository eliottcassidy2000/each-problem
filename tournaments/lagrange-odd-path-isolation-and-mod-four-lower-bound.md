# Isolated-star test and a universal lower bound for mod-four Hamilton crossings

Use the [conditional two-port law](https://github.com/eliottcassidy2000/each-problem/commit/74e3ad333ae6624f9bf4c298aeab9420f0fe6059) on the middle tournament B of order m=n−2. Write E and O for the F₂ matrices of simple directed paths of even and odd **edge length**, respectively, E including singleton paths. Use M_P=P+Pᵀ, r_P=P1, l_P=Pᵀ1. The peer's conditional bias 1−2 Pr(ΔH=2 mod 4 | B) is Pr_x(M_E x=r_E) with a fresh independent fair x (r_E=l_E+M_E1).

**Single added vertex.** Add v with incidence x_j=1[v→j]. The row of M_O at v off the diagonal, as a column, is exactly

    Eᵀx + E(1+x) = M_E x + r_E.

Indeed remove the first or last arc. Thus the bias is exactly the probability that v is isolated in the odd path-parity graph. The analogous identity with E and O swapped gives the even row. In particular averaging B, asymptotic balance is equivalent to an expected o(n) isolated vertices in the odd path-parity graph on n−1 sites.

**An isolated even row forces inconsistency.** Now remove any vertex i of B, writing P for O on the remaining board, y for the removed vertex's outgoing vector. If the i row of M_E(B) is zero, the identity with parities swapped gives M_P y=r_P. Alternation implies yᵀr_P=0. But the row sum of E(B) at i equals

    1 + yᵀP1 = 1.

The 1 is the singleton path. Thus M_E(B)x=r_E(B) cannot be solved. In fact the single isolated coordinate already witnesses inconsistency. This applies even when B consists of one vertex. Similarly an isolated odd row has odd-path row sum zero, not one.

Consequently for EVERY nonempty middle board, the bias either vanishes or has rank cost at least two, since a nonzero alternating matrix has rank at least two. Hence

    3/8 ≤ Pr(ΔH=2 mod 4 | B) ≤ 1/2,     n≥3.

Both endpoints occur: a cyclic triple B has rank two and even-path row sums zero, while a one-site B forces zero bias. This removes the low-rank-zero obstruction, not all fixed positive ranks. The proportion of isolated vertices in a random odd path-parity graph tending to zero remains to be proved.

## Exact checks

For orders 2 through 6 the numbers of labelled tournaments with the first vertex isolated in M_O are 0,0,4,64,928. For M_E they are 2,2,0,24,480. The following parallel truth tables check the forced row sums in both parities (vertex relabelling covers each mark).

```python
from itertools import permutations,combinations
from collections import Counter
def stats(n):
 keys=list(combinations(range(n),2)); N=1<<len(keys);one=(1<<N)-1
 A=[[0]*n for _ in range(n)]
 for k,(x,y) in enumerate(keys):
  m=1<<k
  A[x][y]=one//((1<<m)+1);A[y][x]=one^A[x][y]
 P=[[[0]*n for i in A] for j in range(2)]
 for l in range(2,n+1):
  for t in permutations(range(n),l):
   v=one
   for x,y in zip(t,t[1:]):v&=A[x][y]
   P[(l-1)%2][t[0]][t[-1]]^=v
 for d in [1,0]:
  Q=P[d]
  M=[[Q[i][j]^Q[j][i] for j in range(n)]for i in range(n)]
  def z(row):
   r=0
   for v in row:r|=v
   return one^r
  R=[z(row) for row in M]; c=one
  out=[]
  for v in R:
   c&=v;out.append(c.bit_count())
  c=0
  for j in range(1,n):c^=Q[0][j]
  assert not(c & R[0])
  print(n,d,out[0],M[0][1].bit_count())
for n in range(2,7):stats(n)
```
