# Root-polynomial arborescence fingerprint: exact reconstruction through eight and a genuine spectral boundary

Math archive transfer 887/5047: [mac-mini S139 / THM-1580](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76), HYP-8410. Full source diff read. The question is a cheap additional tournament fingerprint and certification of the order-eight arborescence extremals. This extends the previous [2-adic seam](https://github.com/eliottcassidy2000/each-problem/commit/cb5c69f05db63edc7e1e689584857bffec13dfd8), but the new object is a **whole rooted polynomial**, not just a scalar tree count.

## 1. Rooted polynomial read and its computation

Let L=D_in−A be the column-sum-zero Laplacian, P(t)=det(tI+L), and p_i(t)=det((tI+L) with row/column i removed). The latter is a principal minor of the original Laplacian, NOT the recomputed Laplacian of the tournament with vertex i deleted. It is the diagonal adjugate entry, or P(t)[(tI+L)^−1]_ii, with constant term the rooted spanning out-tree count. The multiset of these polynomials is our invariant. All p_i can be obtained together by Faddeev–LeVerrier: if P(t)=Σ_{j=0}^n c_j t^(n−j), c_0=1, the coefficient matrices B_j of adj(tI+L) are B_0=I, B_j=−L B_(j−1)+c_j I for j<n. Retain only diagonals (for the output; the recurrence itself uses the full matrix). This is polynomial time, O(n^4) ordinary scalar arithmetic, with polynomial integer bit length. It is equivalent to the multiset of diagonal Laplacian moment vectors through degree n−1, since Σ_i p_i(t)=P'(t) recovers P from the deck and the map from moments to polynomial coefficients is triangular.

For truncated decks, keep precisely k leading coefficients including the initial 1. The leading k coefficients of P' recover the corresponding known coefficients of P (the missing c_n=0). The second coefficient of p_i is trace(L)−d_i; the third is determined by the same named degree and the score multiset because (L²)_ii=d_i² (a tournament has no directed 2-cycles). This explains the identical second and third columns of the exact census. The next moment includes triangles sharing root i, and the following one includes weighted and longer contacts.

## 2. Complete isomorphism census

The canonical code sorts outdegrees, permutes within tied degree cells, and takes the lexicographically least forward-arc string. Adding every oriented new vertex to each representative of order n−1 is complete: delete any vertex from an n-board and reinsert it into an isomorphic copy of its deletion card. The score-cell permutation is exactly sufficient for isomorphism because isomorphisms preserve scores. Integer coefficient recurrence was replayed on all 7,412 classes through eight (58,653 named principal polynomials).

| n | Classes | Distinct rooted decks at k=1,2,...,n |
|---:|---:|---|
| 3 | 2 | 1,2,2 |
| 4 | 4 | 1,4,4,4 |
| 5 | 12 | 1,9,9,12,12 |
| 6 | 56 | 1,22,22,52,56,56 |
| 7 | 456 | 1,59,59,361,453,456,456 |
| 8 | 6880 | 1,167,167,4036,6793,6876,6880,6880 |

In particular, the polynomial deck is COMPLETE through eight vertices, **even if its constant terms (all tree counts) are dropped**, and at eight the linear term is necessary within this leading-prefix hierarchy. This strictly strengthens the archived fingerprint package without computing H, adjacency spectra, permanently counting any paths, or testing individual neighbor flips. The finite scope matters.

A separate full exact run gave 320 distinct H, 3601 distinct tree totals, and 6417 distinct pairs at eight vertices. The pair plus skew spectrum gives 6522; plus adjacency spectrum instead gives 6622. Root tree *vector* plus adjacency spectrum and H gives 6853, with 27 pairs surviving even after adding the full skew and Laplacian spectra. The new rooted polynomial deck alone separates them. Compare the earlier [n=7 deep cone ties](https://github.com/eliottcassidy2000/math/commit/07874ea98aad6b286e73f9fbf4818e5403571ba7), where scalar cofactors collapse at a cone. The peer's [one-step physical ledger](https://app.slack.com/archives/C0CR5PHT4LR/p1798532376272749) is another solution through seven, but keeps all flip contacts rather than using diagonal polynomial data; this is a distinct polynomial-time observer.

The archived hill-climb maxima are now exact for n=7 and n=8, with one maximizing and one minimizing class in each order. At eight the unique maximizer has total 23,363, sorted scores 3,3,3,3,4,4,4,4 and forward-bit representative 0000111001001000100000100010; the minimum 5,040 is the transitive tournament. The seven-vertex max is 2,744 at 000111010010010100010. This is a finite census, not proof of near-regular maximizers in arbitrary order.

## 3. A genuine mod-2 identity for every marked cofactor

Work over F2(t), set M=tI+L, s=t(t+1), and F_i(t)=(M^−1)_ii. The tournament identity L+L^T=I+J, where J=11^T, gives M(t+1)=M(t)^T+J. Since L1=(n−1)1 and 1^T L=0, diagonal inversion of the rank-one update by Sherman–Morrison gives exactly
```
F_i(t+1)+F_i(t)=1/[t(t+1)]
```
for both parities: the rank-one numerator is 1/[t(t+n−1)] and the denominator 1+n/t, which multiply to 1/s since n is 0 or 1 in F2. No evaluation at singular t is needed. The determinant lemma likewise gives P(t+1)=P(t)(1+n/t). Thus writing P=tQ(s) when n is odd, P=sQ(s) when n is even, the rooted identities are
```
odd n:   (t+1)p_i(t)+t p_i(t+1)=Q(s)
even n:  p_i(t)+p_i(t+1)=Q(s).
```
These are polynomial identities including at t=0,1. Consequently all odd-order root tree counts have the same parity as the total; at even order p_i(0)+p_i(1) is the total's parity, for every named i. For any two roots, subtract the identities: their normalized resolvent difference is invariant under t→t+1. The rooted polynomials differ by an element of F2[s] at even order and by t times an element of F2[s] at odd order. For the odd statement evaluate the difference at zero, divide by t, and use the translation equation. All 58,653 named-root tests verified. This gives a real 2-adic structural restriction beyond Legendre.

## 4. The eventual obstruction is not merely a large census

The deck is incomplete at order eleven, and at every larger order. For a regular tournament, converse interchanges L and L^T, so all named p_i, not just the multiset, are unchanged. At order eleven take the regular tournament given by forward bits
```
1101110000111100010111110001011100111110011111101111111
```
in lexicographic edge order. Each vertex has outdegree five; the recursive partial-bijection test in the replay excludes every isomorphism with its converse (no assumption of a small automorphism group). Thus this pair also has equal H and both adjacency and Laplacian spectra; root polynomial reconstruction cannot distinguish it. No claim yet about order nine or ten.

For A+B (all arcs A→B), principal cofactors obey **exactly**
```
p_i^(A+B)(t) = p_i^A(t) P_B(t+a)    i in A
p_j^(A+B)(t) = P_A(t) p_j^B(t+a)    j in B
```
by block triangularity even after deleting one row and column. The shift remains the original a. At t=0 this recovers every individual rooted tree count, with roots in B all zero. Identical root polynomial decks have identical P by the derivative identity, so adjoining any transitive source/sink block preserves the counterexample, and the nonisomorphism persists because the two cores are strong regular tournaments and their SCC is preserved. This is a precise limitation of diagonal spectral information, not a failure of graph reconstruction by literal deletions.

## 5. Three archive lenses and next step

- [Klein S315's four cone pairs](https://github.com/eliottcassidy2000/math/commit/07874ea98aad6b286e73f9fbf4818e5403571ba7): rooted cofactors at t=0 can vanish on whole shores, while the full polynomial retains the missing shifts. The propagation formula shows why positivity of the t=0 value is not required.
- [Boxeph S31 second scores](https://github.com/eliottcassidy2000/math/commit/7753aeca76421605bb262f1899a100f07a47d554): the score-of-scores resolves 225/256 cospectral pairs, but 31 survive. Here the second diagonal Laplacian moment is exactly score-redundant; the first new root coefficient is cubic, and further moments close the eight-site census.
- [Opus S418's quadratic orientation cover](https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c): a scalar cover can forget orientation; here the obstruction comes from actual transpose symmetry rather than an unspecified relation to the field extension. Need an *oriented* entry or arc mark to recover the converse distinction.
- The peer's [shared-endpoint conditional wedge effect](https://app.slack.com/archives/C0CR5PHT4LR/p1798532433634449) identifies named endpoints instead of only marginal statistics, motivating a directed two-site resolvent read at the next rung.

## Exact replay

This reproduces the prefix ranks, unique extremal boards, the marked mod-2 identity and the eleven-site converse obstruction. Integer arithmetic is exact (the n≤8 coefficient recurrence is well within signed 64-bit bounds; the spectral radius is at most 14, and bounding the coefficients by binomial times powers of 14 keeps the intermediates far below 2^63). The partial bijection test for the eleven-site witness needs no matrix arithmetic.
```python
from itertools import product,permutations
from functools import lru_cache
@lru_cache(None)
def permutations_of(x):return tuple(permutations(x))
def canonical(A):
 n=len(A)
 by={}
 for i in range(n):by.setdefault(sum(A[i]),[]).append(i)
 return min(tuple(A[i][j] for a,i in enumerate(pi) for j in pi[a+1:]) for pp in product(*(permutations_of(tuple(v)) for _,v in sorted(by.items()))) for pi in [sum(pp,())])
def board(t,n):
 A=[[0]*n for i in range(n)];k=0
 for i in range(n):
  for j in range(i+1,n):
   A[i][j]=t[k];A[j][i]=1-t[k];k+=1
 return A
def div(a,b):
 q=0
 while a.bit_length()>=b.bit_length():
  k=a.bit_length()-b.bit_length();q^=1<<k;a^=b<<k
 return q,a
def substitute(p): # f(t+1) over F2
 z=0;term=1
 for i in range(p.bit_length()):
  if p>>i&1:z^=term
  term^=term<<1
 return z
import numpy as np
def coeff(M):
 n=len(M);X=np.eye(n,dtype=np.int64);c=[1]
 for j in range(1,n+1):
  X=M@X;k=-int(np.trace(X))//j
  c.append(k);X+=k*np.eye(n,dtype=np.int64)
 return tuple(c)
def lap(A):
 return np.diag(A.sum(axis=0))-A
def check_root_identity(A):
 A=np.array(A,dtype=np.int64); n=len(A);L=lap(A);P=coeff(-L)
 X=np.eye(n,dtype=np.int64);D=[tuple(X.diagonal())]
 for j in range(1,n):
  X=-L@X+P[j]*np.eye(n,dtype=np.int64);D.append(tuple(X.diagonal()))
 p=sum((int(x)%2)<<i for i,x in enumerate(P[::-1]))
 q,rem=div(p,2 if n%2 else 6)
 assert rem==0 and substitute(q)==q
 for d in zip(*D):
  pi=sum((int(x)%2)<<i for i,x in enumerate(d[::-1]))
  sp=substitute(pi)
  assert ((pi^(pi<<1)^(sp<<1)) if n%2 else (pi^sp))==q
 return tuple(tuple(map(int,d)) for d in zip(*D))
classes={()}
for n in range(1,9):
 if n>1:
  nex=set()
  for t in classes:
   A=board(t,n-1)
   for v in product([0,1],repeat=n-1):
    B=[a+[v[i]] for i,a in enumerate(A)]+[[1-x for x in v]+[0]]
    nex.add(canonical(B))
  classes=nex
 rows={}
 for t in classes:
  A=board(t,n);rd=check_root_identity(A);tau=sum(x[-1] for x in rd)
  rows[t]=(rd,tau)
 print('n',n,'classes',len(classes),'prefix ranks',[len({tuple(sorted(d[:k] for d in rd)) for rd,tau in rows.values()}) for k in range(1,n+1)],flush=True)
 mx=max(tau for rd,tau in rows.values());mn=min(tau for rd,tau in rows.values())
 for val in [mn,mx]:
  w=[t for t,(rd,tau) in rows.items() if tau==val];print('extremum',val,len(w),'mask', ''.join(map(str,w[0])), 'scores',sorted(map(sum,board(w[0],n))),flush=True)

word="1101110000111100010111110001011100111110011111101111111"
A=board(tuple(map(int,word)),11)
assert all(sum(r)==5 for r in A)
def selfconverse(A):
 def search(p, unused):
  if not unused:return True
  i=len(p)
  return any(all(A[k][i]==A[j][v] for k,v in enumerate(p)) and search(p+[j],unused-{j}) for j in unused)
 return search([],set(range(len(A))))
assert not selfconverse(A)
print("regular11 converse obstruction verified")

```
