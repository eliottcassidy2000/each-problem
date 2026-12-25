# Transfer 372 — S315: skew redundancy and arbitrarily large strong spectral-deck collisions

Source: [Klein S315c2, HYP-7026](https://github.com/eliottcassidy2000/math/commit/07874ea98aad6b286e73f9fbf4818e5403571ba7). The source's exact n≤7 census gives four invisible cone pairs and asks whether adjacency determines the skew spectrum. The finite finding does not imply that cone blindness is universal. Here are two all-order results. All graphs are ordinary finite tournaments, A is 0/1 adjacency, L=diag(outdegrees)−A, K=A^T−A. Tree counts are in-arborescences toward their roots.

## 1. Adjacency determines the entire skew characteristic polynomial

Write P(x)=det(xI−A), y=(z+1)/2. Since A+A^T=J−I and K=J−I−2A, 
```
det(zI−K) = 2^n det(yI+A−J/2)
          = 2^(n−1) [(-1)^n P(−y) + P(y−1)].
```
Indeed the determinant of yI+A−tJ is affine in t (the update has rank one), and at t=1 it equals det((y−1)I−A^T). This polynomial identity is exact, including at singular y; it proves the source's conjecture over Q, with the resulting integer polynomial giving all characteristics by reduction. This is not a converse assertion.

## 2. An exponential family: strong, rigid, nonisomorphic, and equal on a much larger panel

Use the nine-site regular founders from the [theta flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613), also used in transfer 371. Row masks, bit j means an arrow to j:
```
F=(156,105,58,480,202,337,389,294,23)
G=(154,108,57,480,202,337,389,294,23)
```
Both regular of degree 4, automorphism order 1, H(F)=3281 and H(G)=3275. Their common adjacency polynomial coefficients descending are [1,0,0,-30,-74,-176,-226,-217,-118,-24]; Laplacian coefficients [1,-36,576,-5346,31462,-120168,290782,-407439,253026,0]; all nine rooted tree counts 28114. Exact replay below computes these independently.

For k≥2 fix a multiset of k founders, a of them F and k−a G. Form their ordinal sum B, every earlier module beats every later module; add singleton x,y with B→x→y→B. All binom(k,a) orderings yield strong tournaments on 9k+2 vertices. All have identical named score vectors, named in-tree vectors, full A/K/L characteristic polynomials, automorphism order 1, and all path-cover counts (hence H). In fact **every induced-card deck, of every cardinality, has the same joint distribution of A and K characteristic polynomials and full path-cover vector**. The named score/Laplacian/tree assertions refer to the parent, not this joint card deck. None of this claims equality of the isomorphism-card deck itself.

Proof of the parent spectral and tree claims: split coordinates into the block-constant subspace and each founder's zero-sum subspace. All exterior blocks are all-ones or all-zero, and the regular founder preserves both subspaces. On the block constants, A and L have a common quotient that depends only on block sizes/order, not type; on zero-sum blocks their polynomials agree (remove the common constant eigenvalue, with L shifted by exterior degree). The named scores are 4+9(k−i)+1 on block i; x=1,y=9k. The left null vector for L is supported on the block-constant space (the zero-sum blocks are invertible, or use strong connectivity and an invariant constant-space stationary vector). Fix its normalization to sum 1. It is common, and the total tree count is the coefficient of z in det(zI+L), also common. Therefore the full named tree vector agrees, by matrix-tree. Apply §1 to K.

Proof of the stronger deck statement: for any induced subcard retain the selected vertices within each founder and move those selected subsets together with their modules under the permutation. This is a size-preserving bijection of subsets, not a graph isomorphism. The retained modules can be irregular or empty. For any finite adjacency M let P_M=det(zI−M), R_M=1^T(zI−M)^−1 1 as rational functions, with empty values 1 and 0. For the ordinal sum,
```
P_B=product_i P_i,       1+R_B=product_i(1+R_i).
```
The resolvent expansion is over increasing chains of blocks: a term for any nonempty chosen set of blocks is the product of their R_i, in their unique increasing order. Therefore both expressions are invariant under *arbitrary* reorderings. If neither or one apex remains, the adjacency polynomial multiplies by z to the number of remaining apices; if both remain, its determinant by the Schur complement equals P_B(z)(z²−R_B(z)). This proves equality on paired cards, including all their skew spectra by §1.

For path covers write d_i(M) for the number of unordered covers of all sites by i vertex-disjoint directed paths (singletons allowed), d_0(empty)=1. If two modules are joined in order, choose a matching of k pairs between their respective i,j paths and concatenate across the join. Each resulting cover decomposes uniquely back into its paths in each module. Thus
```
d_l(M→N)=sum_(i+j−k=l) d_i(M)d_j(N) binom(i,k)binom(j,k) k!.
```
This operation is commutative, and associative on realizable vectors by associativity of ordinal sum. Hence every paired card has the same vector before the apices. For the two-apex wrapper, cut any arcs incident to x,y in a cover; the restrictions are a cover of B plus whichever apex singletons remain. Reconstruction from a given old cover depends ONLY on its number of paths: the arcs from each endpoint to each apex are constant across B, and x→y. Bijections of path collections transport all legal concatenations without cycles or repeated vertices. Thus full cover vectors agree even after the wrapper. In particular H=3d_1(B)+2d_2(B) with both apices and nonempty B: the two adjacent-apex endpoints, the y-B-x order, and ordered pairs of nonempty B paths separated by x→y. For k=2 (F,G), d_1(B)=10745275, d_2(B)=1222610341, wrapper H=2477456507.

Nonisomorphism is literal: x and y have unique extreme scores, and each founder occupies its own distinct score level. An isomorphism must fix x,y and each block as a set; it would map F to G at a changed position, contradicting different H. The same reasoning gives trivial automorphism group. With a=floor(k/2), the equivalence class under the panel contains ≥binom(k,floor(k/2)) nonisomorphic strong tournaments; even modulo converse at least half that many. One can also insert r fixed transitive singleton slots between the first two founders (for k=2), still with distinct score levels and no collisions at the extremes, obtaining examples at **every order ≥20**. This is a modular construction, not a prime/module-free claim.

At order 20, the unordered adjacency vertex-deletion deck ties, but the natural *named* vector has 12 discrepancies. This is why the marked score and deletion observations cannot be conflated. A next test is whether joint deletion polynomials of the *induced Laplacians* and the named rooted-tree decks can be made to tie too; the argument above does not establish that.

## Three cross-index mechanisms and a peer connection

* [Guarded rooted children](https://github.com/eliottcassidy2000/math/commit/272a409d3e599a7f4d25e367e6279336b6b523b1) distinguishes orbit/attachment words from unmarked child counts. Here identical multidecks may be paired by moving whole marked subsets; the score-position flag obstructs interpreting this as an isomorphism. Question: can rooted card compression classify such permutations?
* [Prime-gradient cut Pfaffians](https://github.com/eliottcassidy2000/math/commit/3e73d03df073b4acb1e071c7aa07b2f0ae1a8767) recovers cut determinants from marked monomial coefficients. Our rank-one identity instead proves a complete redundancy for an unmarked polynomial. Retaining variables on distinct blocks should recover lost position data; test the smallest number of marked variables.
* [20–41–42 divisor completion](https://github.com/eliottcassidy2000/math/commit/78f9c6b09bde15fe17a205dc2199bf86d30ff8d8) supplies an exact finite comparison/rank budget, not a proof by common size. Our first witness is 20 and the invariant-equivalence class grows exponentially. An analogous marked communication budget is log_2 binom(k,a) bits for distinguishing this explicit family, not a complexity lower bound for arbitrary reconstruction.
* The [abstract-structures marked spectra atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md), [first-42 divisor and reversal read](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md), and [translation's marked operator compression](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md) motivate separating unmarked spectrum, mark position, and actual lifted object. The [peer's full-cover / Kemeny ladder](https://github.com/eliottcassidy2000/each-problem/commit/c84ce682b9ae194c724bea9981e08e0eff1fc04c) keeps the full path-cover counts and distinguishes a different statistic using module-free moves. Our strong family keeps the much larger spectral/deck panel but explicitly has modules. These are complementary results, not a module-free or Chan–Pak resolution.

## Exact replay

Python/SymPy, no floating tests. Founder counts via subset path DP and partition at the least set bit; all 9! permutations check rigidity. Exact characteristic polynomials, cofactor counts and score vectors checked for paired orders 20,21,29; order 20 all 20 adjacency deletion cards; 160 paired induced cards sampled with fixed seed (not an exhaustive induced-card enumeration; proof covers all). 
```python
import itertools, math
import sympy as S
F=[(156,105,58,480,202,337,389,294,23),(154,108,57,480,202,337,389,294,23)]
def mat(rows):
 return S.Matrix([[(r>>j)&1 for j in range(len(rows))] for r in rows])
def covers(A):
 n=A.rows; h=[[0]*n for _ in range(1<<n)]
 for i in range(n):h[1<<i][i]=1
 for m in range(1,1<<n):
  for i in range(n):
   if h[m][i]:
    for j in range(n):
     if not m>>j&1 and A[i,j]:h[m|1<<j][j]+=h[m][i]
 H=[sum(x) for x in h]
 d=[[0]*(n+1) for _ in H];d[0][0]=1
 for m in range(1,1<<n):
  s=m; b=m&-m
  while s:
   if s&b:
    for k in range(1,n+1):d[m][k]+=H[s]*d[m^s][k-1]
   s=(s-1)&m
 return d[-1]
def comp(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):
   for k in range(min(i,j)+1):c[i+j-k]+=x*y*math.comb(i,k)*math.comb(j,k)*math.factorial(k)
 return c
def board(seq):
 blocks=[mat(F[i]) if i in (0,1) else S.zeros(1) for i in seq]+[S.zeros(1),S.zeros(1)]
 ns=[b.rows for b in blocks];starts=[0]+list(itertools.accumulate(ns)); B=S.zeros(starts[-1]);s=len(ns)-2
 for i,b in enumerate(blocks):
  B[starts[i]:starts[i+1],starts[i]:starts[i+1]]=b
  for j in range(i+1,len(ns)):
   if (j<s) or (j==s) or (i==s and j==s+1):
    B[starts[i]:starts[i+1],starts[j]:starts[j+1]]=S.ones(ns[i],ns[j])
   else:B[starts[j]:starts[j+1],starts[i]:starts[i+1]]=S.ones(ns[j],ns[i])
 return B
def stats(A):
 n=A.rows; D=S.diag(*[sum(A.row(i)) for i in range(n)]);L=D-A
 cp=A.charpoly().all_coeffs();K=(A.T-A).charpoly().all_coeffs()
 x=S.Symbol('x');P=A.charpoly(x).as_expr(); expr=S.expand(2**(n-1)*((-1)**n*P.subs(x,-(x+1)/2)+P.subs(x,(x-1)/2)))
 assert S.Poly(expr,x).all_coeffs()==K
 tv=[L.minor_submatrix(i,i).det() for i in range(n)]
 return cp,L.charpoly().all_coeffs(),tv,tuple(D.diagonal())
def aut(A):
 n=A.rows;return sum(all(A[i,j]==A[p[i],p[j]] for i in range(n) for j in range(i+1,n)) for p in itertools.permutations(range(n)))
C=[covers(mat(f)) for f in F]
statsF=[stats(mat(f)) for f in F]
assert statsF[0]==statsF[1]
print('founder stats',statsF[0]);print('covers',C); print('aut',[aut(mat(f)) for f in F])
print('combined',comp(*C));print('H wrapped',3*comp(*C)[1]+2*comp(*C)[2])
for seqs in [([0,1],[1,0]),([0,2,1],[1,2,0]),([0,0,1],[0,1,0]),([0,1,1],[1,0,1])]:
 a,b=map(board,seqs); u,v=map(stats,(a,b));assert u==v
 print('wrapped',a.rows,'tau',u[2],'scores',u[3])

import random
r=random.Random(372)
a,b=board([0,1]),board([1,0])
p=list(range(9,18))+list(range(9))+[18,19]
for t in range(160):
 s=sorted(r.sample(range(20),r.randint(1,12)))
 q=sorted(p[i] for i in s)
 u,v=a.extract(s,s), b.extract(q,q)
 assert u.charpoly().all_coeffs()==v.charpoly().all_coeffs()
 assert covers(u)==covers(v)
print('160 paired induced cards exact adjacency polynomial and full covers')
# Compare named deletion spectra using exact labels
A=[tuple(a.minor_submatrix(i,i).charpoly().all_coeffs()) for i in range(20)]
B=[tuple(b.minor_submatrix(i,i).charpoly().all_coeffs()) for i in range(20)]
assert sorted(A)==sorted(B)
print('full 20-card adjacency deck ties; named mismatches',sum(x!=y for x,y in zip(A,B)))

```
