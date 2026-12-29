# Corpus pass 45 (passage 26) — exact hidden cross-bank fibers after fixing all plaquettes and scores

Source: convo.md passage 26, lines 12512–12645, SHA256 5d32af5555e52eb781478bf77660bc6f03050f2bcb489d43e42eb4ec4c0f71c5. This passage identifies the square interaction tensor in micro/macro staircase doubling and asks which local corner rewrites survive arbitrary interactions. We make a sharp statement for the cross bank itself, keeping the two within-shore tournaments fixed. A score-neutral gauge rewrite does NOT imply a tournament isomorphism or preservation of Hamilton height.

## 1. Exact gauge and balanced-rectangle rule

Let a binary r by s matrix X describe the orientations between two labeled shores, with X_ij=1 meaning shore A vertex i beats B vertex j. The full outdegree vector, with both internal tournaments fixed, is equivalent to the named row and column sums of X. Define the mixed binary plaquette register
  P_ij = X_ij XOR X_i0 XOR X_0j XOR X_00, i,j>=1.
These (r-1)(s-1) independent bits plus r+s-1 boundary bits recover X. Two matrices have identical plaquettes iff X'_ij=X_ij XOR a_i XOR b_j for some row mask a and column mask b, unique up to complementing both masks. (All 2x2 XOR plaquettes are determined by the anchored register.)

Let R={i:a_i=1}, C={j:b_j=1}. The changed entries are exactly the two disjoint rectangles R×(B minus C) and (A minus R)×C. Their gauge change preserves ALL named margins iff each nonempty changed rectangle contains exactly half ones in EVERY one of its rows and columns. Row and column differences give this directly. In particular every nonempty changed rectangle has even dimensions.

Consequences: if r,s are both odd, no nontrivial change is possible. If r is odd and s even, then any margin-preserving gauge change is a row-only flip: if both rectangles are nonempty, both |R| and r-|R| must be even, impossible. If one rectangle is empty, any remaining nonempty column-only flip would have odd height r. The transpose holds for even-by-odd. For both even, actual joint row/column masks may survive. The local XOR gauge is therefore sharply constrained by literal margin parity, not merely a single global parity bit.

## 2. All-size sharp maximal ambiguity

Let F(r,s) be the maximum, over all fixed plaquettes and named row/column margins, of the number of binary cross matrices in that fiber. Then
  F(r,s) =
   1                                           r,s odd;
   binom(r,(r-1)/2)                             r odd, s even;
   binom(s,(s-1)/2)                             r even, s odd;
   (1/2)binom(r,r/2)binom(s,s/2)                r,s even.
Here r,s positive. Each case is attained by actual cross matrices. The mixed parity value is independent of the size of the even shore.

Mixed case proof: take r odd and s even; by section 1 only row subsets can be flipped. Every row selected must itself be balanced. Put Y=2X-1, a sign matrix, and restrict to the b balanced rows. Their selected sign vectors must sum to zero, coordinatewise. Looking at only the first column, if p of these rows have sign +1, the number of ways to select equal numbers of positive and negative rows is
  sum_j binom(p,j)binom(b-p,j)=binom(b,p)<=binom(r,floor(r/2)).
The simultaneous other columns can only reduce it. Attainment: choose a balanced sign vector v of length s and rows +/-v, with (r-1)/2 positive and (r+1)/2 negative. The zero-sum constraint is then exactly the first-column count. When r>=3 equality forces every row balanced and all rows equal up to sign to one balanced vector, with the two multiplicities differing by one: otherwise a first-column admissible pair of opposite signs fails one of the other column constraints. (For r=1 every fiber is a singleton.) The even-by-odd case is symmetric.

Even-by-even proof: write Y' = diag(u) Y diag(v), u and v sign vectors, with one normalization u_i0=1 to remove the twofold simultaneous sign. Let R_i and C_j denote sign row/column sums. The chosen row requires (Yv)_i0=R_i0, allowing at most binom(s,s/2) choices of v. For each v, any one fixed column requires (Y^t u)_j0=v_j0 C_j0; with u_i0 fixed this gives at most binom(r-1,r/2-1)=binom(r,r/2)/2 possibilities for u. The two bounds multiply. To attain them take Y=w z^t with w,z balanced sign vectors. Then all margins zero, and equality of margins of Y' simply requires u*w and v*z balanced, independent choices, modulo the simultaneous sign. This gives exactly the stated product. Furthermore attainment forces every original row sum to vanish (choose i0 arbitrarily; central binomial is strictly largest), and likewise every column sum by transposition. For a zero-margin matrix the gauge equations split into Yv=0 and Y^t u=0, so equality requires all sign vectors orthogonal to a chosen row to be orthogonal to every row. Those cube vectors span that row's orthogonal hyperplane: multiply coordinates by its signs, then differences of balanced sign vectors are 2(e_i-e_j). Thus all rows proportional, i.e. Y rank one, and both factors balanced. This completely characterizes the extremal even/even fiber.

For square d even the maximum is asymptotic to 4^d/(pi d). At interaction sizes 2×2, 4×4, 8×8 it is exactly 2,18,2450 rather than a universal one-bit, four-bit or six-bit collapse. At odd square sizes the plaquettes plus exact scores reconstruct the entire cross-bank uniquely. The general hidden margin-preserving gauge for a zero-margin Y is literally
  |ker(Y) intersect {+/-1}^s| * |ker(Y^t) intersect {+/-1}^r| / 2.
This uses the named zero-margin cube, not the numerical real rank alone.

## 3. The first tetrahedral case hides the macrocosm change

Fix both internal boards transitive. For balanced rank-one interaction banks, all plaquette bits vanish and all named cross margins are equal. At 2×2 the two matrices both give Hamilton height 5. This local microcosm could incorrectly suggest that deleting the boundary bits is safe for Hamilton height more generally. At 2×4 the six matrices give heights {23:2,29:3,33:1} (height:multiplicity). At 4×4 the 18 matrices give {393:2,401:2,415:4,445:2,453:4,477:4}. Thus even exact full named scores PLUS the entire mixed plaquette register PLUS both fixed internal tournaments do not determine H, beginning already with actual six-vertex boards. The missing boundary carries genuine physical information. These are exact finite examples, not an assertion that every such nontrivial fiber must contain a Hamilton collision.

## 4. Replay

First enumerate all binary banks for 1<=r<=4, r<=s<=5, rs<=16. The maximum formula is verified at all thirteen tested rectangular sizes (including 65,536 banks at 4×4). The all-order proof is above.

```python
from collections import Counter
from math import comb
for r in range(1,5):
 for s in range(r,6):
  if r*s>16:continue
  D=Counter()
  for m in range(1<<(r*s)):
   X=[[m>>(i*s+j)&1 for j in range(s)] for i in range(r)]
   a=tuple(map(sum,X));b=tuple(sum(X[i][j] for i in range(r)) for j in range(s))
   p=tuple(X[i][j]^X[i][0]^X[0][j]^X[0][0] for i in range(1,r) for j in range(1,s))
   D[a,b,p]+=1
  expected=1 if r%2 and s%2 else comb(r,r//2) if r%2 else comb(s,s//2) if s%2 else comb(r,r//2)*comb(s,s//2)//2
  assert max(D.values())==expected
  print(r,s,expected,len(D))

```

The named Hamilton residual uses subset DP:
```python
from itertools import combinations,product
from collections import defaultdict,Counter
def H(A):
 n=len(A)
 d=[[0]*n for _ in range(1<<n)]
 for i in range(n):d[1<<i][i]=1
 for m in range(1,1<<n):
  for i in range(n):
   if d[m][i]:
    for j in range(n):
     if not(m>>j&1) and A[i][j]:d[m|1<<j][j]+=d[m][i]
 return sum(d[-1])
for r,s in [(2,2),(2,4),(3,2),(3,4),(4,4),(4,6),(5,4)]:
 n=r+s; heights=Counter();matrices=[]
 U=[u for u in product([1,-1],repeat=r) if sum(u)==r%2]
 V=[v for v in product([1,-1],repeat=s) if sum(v)==0]
 for u in U:
  for v in V:
   if r%2==0 and u[0]!=1:continue
   # mixed: columns margins depend on v if sum(u)!=0 => fix v only
   if r%2 and v != V[0]:continue
   A=[[0]*n for _ in range(n)]
   for i in range(n):
    for j in range(i+1,n):
     x=(u[i]*v[j-r]==1) if i<r<=j else True
     A[i][j]=int(x);A[j][i]=int(not x)
   heights[H(A)]+=1
 print(r,s,len(U),len(V),dict(heights))

```
The mixed parity examples keep one column vector fixed so that its column margins remain fixed across all row choices. Both-even examples count sign pairs modulo overall simultaneous sign.

## Three recovered archive connections
- [Nov 6 microcosm gate/doubling resolvent](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/microcosm_gate_doubling_resolvent_20261106.md): order and height recursions are different operations; our interaction gauge explicitly fixes scores but not H.
- [Session222 L shell and two diagonal layers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session222_tiling_recursions_20261107/README.md): an incidence-blind cell permutation preserves cube size but need not preserve physical height. Here even all mixed cell relations can leave an independent boundary register.
- [First 32 odd counts / 7 and 21](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116/MICROCOSM.md): small exact local height classes should not be extrapolated to macrocosmic coverage; the 2×2/2×4 contrast gives a concrete obstruction.
- Peer's [Wallis joint contrast on the shared 2×2 cross-board](https://github.com/eliottcassidy2000/each-problem/commit/d1ce4e2bbd63747067a8f39b0f304c986d44629b) and our [Royle universal cube census](https://github.com/eliottcassidy2000/each-problem/commit/985f2ac7bc9645d2e4108264e6a3132596355d95) likewise distinguish true interaction and class coverage from marginal or scalar reads.

This is an exact all-size parity/ambiguity theorem for physical cross matrices with named margins, plus finite Hamilton counterexamples. It does not establish a corner surgery invariant for arbitrary H, a global encoding, Pollock, Collatz, Fermat finiteness or Chan-Pak.
