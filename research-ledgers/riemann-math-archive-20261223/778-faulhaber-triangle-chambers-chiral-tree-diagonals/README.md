# Transfer 778 / 5047 — the power-sum triangle's true chamber count and the chiral-tree diagonal obstruction

Source [Boxeph 2026-07-20 S147](https://github.com/eliottcassidy2000/math/commit/7828c2ecba3963bb63f2fba4e7e1d57e8dc437ed), index 4342, [pinned session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L351-L358). The 28 supplied entries are exactly fit by the archived Faulhaber–Pascal candidate, but they do not determine its extension. This transfer proves the candidate's generating functions and exact chamber interpretation, identifies the first impossible chiral-tree diagonal continuation even for arbitrary nonnegative corrections, and rules out two natural families for the second rational series without silently editing the input.

## 1. Separate the power-sum carrier from the Pascal increment

The supplied rows are
```
1
2 1
3 3 1
4 6 5 1
5 10 14 9 1
6 15 30 37 17 1
7 21 55 101 99 33 1
```
Define B(n,k)=Σ_{i=1}^{n-k+1} i^(k-1) for 1≤k≤n, zero otherwise, and candidate T=B+C where C(n,k)=binom(n-6,k-4) for n≥6 and 0≤k-4≤n-6, zero otherwise. All 28 entries match. The conditional next row is 8,28,91,226,356,277,65,1. Alternative rules fitting the finite data remain admissible.

Formal bivariate OGF with exponent k-1 marked:
```
Σ_{n,k} B(n,k)x^n y^(k-1)
  = (1/(1-x)) Σ_{i≥1} x^i/(1-i x y)
Σ_{n,k} C(n,k)x^n y^(k-1)
  = x^6 y^3/(1-x-xy).
```
To see the first formula fix i and r=k−1. The contribution i^r occurs in every row n≥i+r; geometric summation first in n and then r gives the formula. The second follows by the ordinary binomial theorem. Both series are formal, not claimed analytic at generic nonzero x,y. The exponential-exponent alternative is
```
Σ_{m≥1,r≥0} S_r(m)x^m z^r/r!
  = x e^z/[(1-x)(1-xe^z)].
```
This is obtained by summing the exponential series i^r z^r/r! for each i≤m, and gives a genuine Bernoulli/Faulhaber read. For fixed column r≥1, partition functions from an r-element set by their image size:
```
S_r(m)=Σ_{l=1}^r l! Stirling2(r,l) binom(m+1,l+1).
```
The summation of binomial coefficients is the hockey-stick identity. Thus each column has a finite binomial basis of named surjections; no universal small local stencil is inferred.

### The Moser-style break is literally a central arrangement

For every n≥1, the first three power-sum columns have total
```
B(n,1)+B(n,2)+B(n,3)
 = 2 Σ_{j=0}^3 binom(n-1,j) - 1,
```
where out-of-range binomial coefficients vanish. Algebraic proof: substitute n, binom(n,2), and (n-2)(n-1)(2n-3)/6, valid for n≥2 with the zero convention, then expand in the basis binom(n-1,j); n=1 is immediate. The right side is **one less than the number of chambers cut by n central hyperplanes in general position in R^4**. Indeed adding the nth hyperplane splits exactly the chambers of the induced central arrangement in dimension three; induction from one hyperplane or dimension one gives R(n,d)=2Σ_{j=0}^{d-1}binom(n-1,j). Equivalently the first-three columns count all but one chamber of that arrangement. For n≤4, every sign word is present; at n=5, exactly two of the 32 sign words are impossible, hence total 29 after subtracting one. This is an exact mechanism for 1,3,7,15,29,51,83, not a claim of identity with the circular Moser-region sequence. The Pascal increment never touches these columns.

The boundary 1+2^(n-2) is the two-term power sum B(n,n-1), and is unaltered by the candidate correction. For a prime of the form 2^x+1, x must be a power of two by the odd-factor factorization if x>1. The 2-variable grid n·2^x+1 has the stated Proth shape only when n is positive odd and n<2^x (after normalization of even n), and the Sierpiński question concerns all positive x along a fixed odd row; neither nomenclature implies primality.

## 2. Shallow diagonal GF and the first chiral-tree mismatch

Let D_m=Σ_k T(m-k+1,k) (valid k only, so n+k-1=m). Putting y=x in the bivariate GF gives
```
Σ_m D_m x^m = (1/(1-x)) Σ_{i≥1} x^i/(1-i x²)
             + x^9/(1-x-x²).
```
The correction on each shallow diagonal is EXACTLY F_(m-8) for m≥9 (F_1=F_2=1), zero earlier; this is the genuine Fibonacci part of the Pascal correction, not an unexplained fitted diagonal. In particular the full power-sum part has the exact finite description
```
D_m^base = Σ_(i=1)^m Σ_(r=0)^floor((m-i)/2) i^r.
```
The related S128 archival speculation about A045648 (rooted chiral n-ominoes in dimension n−1) is now finitely and asymptotically testable. Compare the residual after F_(m+1):
| m | base residual | Pascal-candidate residual | A045648 |
|--:|--:|--:|--:|
|7|16|16|16|
|8|34|34|34|
|9|74|75|75|
|10|165|166|166|
|11|376|378|370|
|12|866|869|841|
The first known mismatch is at 11. In fact **every entrywise nonnegative correction of the pure power-sum triangle** fails the diagonal identity at 11, whatever its later rows do: the base alone exceeds the target by six. The particular Pascal completion overshoots by eight. This remains a conditional rejection of the proposed positive-correction rule, not data about the unknown supplied row 8.

There is also a global obstruction. For every fixed i≥2, D_m^base≥i^floor((m-i)/2), so lim_(m→∞)(D_m^base)^(1/m)=∞. More precisely optimize (m-i)log i/2 for real i≥1. The maximum is attained at i=m/W(em), where W is Lambert's inverse of z↦ze^z, and equals (m/2)(W(em)−2+1/W(em)). The floor, rounding the maximizer and summing at most m² terms cost O(log m); hence log D_m^base=(m/2)(W(em)−2+1/W(em))+O(log m). Proof of the rounding error: the second derivative is −(m/i²+1/i)/2=O(log²m/m) near the continuous maximizer, so a nearest integer costs o(1); flooring the exponent costs ≤log m. The Pascal and Fibonacci additions are at most exponential. The chiral-rooted-tree sequence is at most exponential, as established next, so no eventual coincidence is possible.

## 3. A combinatorial derivation of A045648, via parity-marked rooted trees

The independent sequence is [A045648 with product/exponential formula and original Lunnon reference](https://oeis.org/A045648), [Lunnon, Counting Multidimensional Polyominoes](https://doi.org/10.1093/comjnl/18.4.366). Here is a direct parity proof of its known recurrence.

An n-cell connected polycube spanning dimension n−1 has a cell-adjacency spanning tree with n−1 edges. Its edge directions must use all n−1 independent coordinate axes, so each edge uses a distinct axis. There are no extra adjacency edges: a tree path of length>1 sums distinct coordinate-unit vectors and therefore is not itself a unit vector. Choose a root, orient all tree edges away from it and assign one positive basis direction per edge. This realizes any unlabeled rooted tree as a maximal-dimension polycube, uniquely up to signed coordinate permutation. A stabilizer fixing the root permutes the outward tree edges with no sign change in these coordinates. Its determinant is exactly the permutation sign on nonroot vertices. Hence a chiral pair (counted once) corresponds to a rooted tree whose entire root-preserving automorphism group acts by even permutations. This also proves the bound a_n≤Catalan_(n−1)≤4^(n−1), since each rooted unordered tree has a plane representative.

The recursion is literal:
* every child subtree must itself have only even automorphisms;
* interchanging two identical child subtrees of size s has sign (-1)^s (it exchanges s pairs of vertices), so any even-sized child type may repeat, but no odd-sized child type may repeat.
Conversely these internal permutations and swaps of identical children generate the rooted automorphism group, so the two conditions suffice. Therefore if A(x)=Σ a_n x^n, then the rooted multiset product is
```
A(x)=x ∏_(s even)(1-x^s)^(-a_s)
        ∏_(s odd)(1+x^s)^(a_s).
```
Its logarithm gives the published exponential functional equation A(x)=x exp(Σ_(j≥1) A((-1)^(j-1)x^j)/j). This is a different combinatorial carrier from the apparently matching diagonal. Exact replay determines all 25 initial terms with no external sequence data in the recurrence, agreeing with OEIS through a_25=66102921.

This also explains the early powers-of-two behavior without treating it as a Mersenne law: the even-child multiplicities and odd-child exclusivity impose different local partition rules. The root-stabilizer sign is a genuinely analogous parity phenomenon to signed tournament cycle-index averaging; no bijection of their general counts follows.

## 4. The second rational series: a new finite impossibility theorem

Do not replace the supplied 29/3 without confirmation. For the first series, H_n=Σ1/k is exactly S_{-1}(n). For the second sequence 1,5/2,29/3,109/12,1079/60, test both literal data and the hypothesized 29/6 correction.

Suppose R_n=Σ_{k≤n} w_k T(n,k) with fixed column weights w_k≥0. Since T(n,n)=1, the data determine w_1,…,w_5 uniquely regardless of future rows:
```
literal:   1, 1/2, 31/6, -95/4, 747/5
corrected: 1, 1/2, 1/3, 5/12, -13/30.
```
Both violate nonnegativity. Thus the entire class of nonnegative fixed column weights, not only 1/k, is excluded. If instead R_n=Σ_{k≤n} b_k/k for integral b_k, the scaled increments must be integers; both readings give b_5=89/2, and the literal reading already fails at n=3. So even the broad cumulative integral-weight family cannot be the second series. These obstructions do not identify its true rule, and no premise that it is an increasing partial sum was used.

## 5. Three fresh archive lenses and peer

* [Abstract structures: rooted tree cut tilings, shared spine and two seams](https://github.com/eliottcassidy2000/abstract-structures/commit/9f9810a38981d9d8f79ee37fc9e8cf7ddd4d0a84) gives a marked cut inverse and path Fibonacci count. Here the maximal-dimensional chiral tree uses exactly one axis per tree edge and the determinant reads the edge permutation. Can the tree-cut registration inverse retain the same parity mark?
* [Numerology: prime five and Fibonacci Smith floor](https://github.com/eliottcassidy2000/numerology/commit/9a69913538c0aaa5ab96001000773b82af62fe6d) distinguishes a Fibonacci determinant from its actual cokernel. Here the diagonal Fibonacci correction is genuinely a rational generating-function summand, whereas the positive power-sum carrier dominates asymptotically. Is there a natural Smith-type invariant of the rooted parity tree that separates the two?
* [Translations: valuation and power-sum edges](https://github.com/eliottcassidy2000/translations/commit/99955f05613cad3e0156c17f48434216374cd5b4) separates duplicate numerical labels from actual graph assembly. The 2^x+1 column is exactly a two-term power sum, but the same integer in the triangle and in a prime table is not an identification of the graphs.
* [Peer's weighted class-reversal signed cycle-index spectrum](https://github.com/eliottcassidy2000/each-problem/commit/fe73e11ecaa821b92598dcebb6c48fccd5e51d0d) uses a sign on orientation-permuted edges. Here a different edge-permutation sign decides whether a rooted polycube splits into two enantiomers. The shared exact mechanism is parity of a physical permutation, not a coincidence of counts or a reconstruction theorem.

## 6. Replay

The following exact arithmetic checks all 28 supplied entries, 20 diagonal identities, 100 central-chamber identities, 25 independent tree recurrence coefficients, and both forced-weight obstructions. The mathematical proofs above distinguish established identities for the candidate from the unknown continuation of the user's data.

```python
from math import comb
from fractions import Fraction as F
from itertools import product
owner=[[1],[2,1],[3,3,1],[4,6,5,1],[5,10,14,9,1],[6,15,30,37,17,1],[7,21,55,101,99,33,1]]
def base(n,k):return sum(i**(k-1) for i in range(1,n-k+2)) if 1<=k<=n else 0
def corr(n,k):return comb(n-6,k-4) if n>=6 and 0<=k-4<=n-6 else 0
def T(n,k):return base(n,k)+corr(n,k)
for n,row in enumerate(owner,1):assert row==[T(n,k) for k in range(1,n+1)]
fib=[0,1]
for n in range(2,101):fib.append(fib[-1]+fib[-2])
def diag(m,f):return sum(f(m-k+1,k) for k in range(1,(m+1)//2+1))
# Product recurrence for even-automorphism rooted trees, odd child sizes used at most once
N=25;a=[0,1]
for n in range(2,N+1):
 p=[1]+[0]*(n-1)
 for j in range(1,n):
  q=[0]*n
  for r in range((n-1)//j+1):
   mult=(comb(a[j]+r-1,r) if j%2==0 and a[j] else (comb(a[j],r) if r<=a[j] else 0))
   if r==0:mult=1
   for k in range(n-r*j):q[k+r*j]+=p[k]*mult
  p=q
 a.append(p[n-1])
known=[1,1,1,2,4,8,16,34,75,166,370,841,1937,4488,10470,24617,58237,138435,330563,792745,1908379,4609434,11167781,27134824,66102921]
assert a[1:]==known
print('rooted chiral-pair counts through 25:',a[1:])
for m in range(1,21):
 assert diag(m,corr)==(0 if m<9 else fib[m-8])
 # exact diagonal formula by geometric sum
 assert diag(m,base)==sum(sum(i**r for r in range((m-i)//2+1)) for i in range(1,m+1))
 if m>=7:print(m,'base residual',diag(m,base)-fib[m+1],'Pascal residual',diag(m,T)-fib[m+1],'tree',a[m])
print('row8 conditional prediction',[T(8,k) for k in range(1,9)])
for n in range(1,101):
 assert sum(base(n,k) for k in range(1,min(n,3)+1))==2*sum(comb(n-1,j) for j in range(min(3,n-1)+1))-1
for R in ([F(1),F(5,2),F(29,3),F(109,12),F(1079,60)],[F(1),F(5,2),F(29,6),F(109,12),F(1079,60)]):
 w=[]
 for n,v in enumerate(R,1):w.append(v-sum(T(n,k)*w[k-1] for k in range(1,n)))
 print('fixed column weights',w,'scaled increments',[n*(R[n-1]-(R[n-2] if n>1 else 0)) for n in range(1,6)])
 assert min(w)<0
print('28 source entries, 20 diagonal identities, 100 chamber identities and 25 tree counts')

```
