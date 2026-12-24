# Transfer 213/5047 — reflected fixed-cut fibres and the odd/even folded carrier

Source: [S8 / THM-781](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-781-hamiltonian-path-inverse-metagraph-fibre.md). Also read [THM-644](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-644-gridsym-fiber-law-and-anti-redei.md) and [THM-647](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-647-anti-redei-theorem.md). The total anti-path orbit law and parity are already in these sources. This pass gives the **single named anti-involution's centralizer law**, half-order computation and exact odd/even carrier with a symmetry-breaking index.

## 1. The exact denominator for a named reflection

On path-normalized tilings, reflection is converse followed by reversal of the coordinate order. Fixed masks are precisely the grid-symmetric tilings of THM-644. For a self-converse tournament T, A=Aut(T) is odd-order: any even-order automorphism would power to a nonidentity involution, which swaps a pair and reverses its arc. There is an anti-involution a: take any anti-automorphism to the odd power ord(a_original^2). An anti-involution has at most one fixed vertex, exactly n mod 2.

Put h_a=# directed Hamiltonian paths P satisfying a(P)=reverse(P); C_A(a) the centralizer of a in A. All anti-involutions are conjugate by A. For a,b anti-involutions let c=ba in A, of odd order k. Since aca=c^{-1}, c^l a c^{-l}=c^{2l}a=b when 2l≡1 mod k. Therefore there are |A|/|C_A(a)| anti-involutions, and they have the same h_a.

A reflected fixed path orbit identifies exactly one anti-involution for EACH named path: positional reversal on its vertices. By the source's free path action, summing these disjoint anti-involution path sets and dividing by |A| proves the refined formula
    G(T) = h_a / |C_A(a)|,
where G is the number of reflected fixed tiling masks in the class. Equivalently H_anti(T)=h_a |A|/|C_A(a)|, where H_anti is the TOTAL over all anti-involutions in THM-644. One must NOT divide a single h_a by the whole automorphism group unless it centralizes a. This corrects that potential reading of the second proof of THM-647; its primary parity proof is sound and the total fibre formula is unchanged. The cyclic interval heptagon has h_a=9, |A|=7, |C_A(a)|=1, so 9 of its 25 masks are reflection-fixed; the reflection quotient has (25+9)/2=17 masks. For nonsymmetric converse pairs the reflection exchanges the two class fibres and fixes none.

## 2. Folded dynamic programming at half order

Write n=2m or 2m+1. The a-pairs each supply one vertex to the first half of an anti-palindromic path. For even order the chosen half (v1,...,vm) must be a directed path and vm must beat a(vm). For odd order with fixed point f, replace the latter test by vm→f. Mirroring gives exactly one full path and checks every remaining arc automatically. For S a subset of pairs and v a vertex of a pair in S, set
    D[{pair(v)},v]=1,
    D[S,v]=sum_(u in pairs S\pair(v), u→v) D[S\pair(v),u].
The terminal sum over all pairs with the indicated guard gives h_a. Complexity O(m² 2^m) arithmetic and O(m 2^m) memory, no full Hamilton path enumeration. A constructive compatible path is immediate even without parity: choose the winner from every internal pair (even), or the unique vertex of each pair beating f (odd), and find a directed Hamiltonian path on these m vertices using Rédei existence. Appending the mirrored half works.

## 3. Exact odd/even folding carrier and stabilizer index

For an odd self-converse board (T,a), remove f; keep every cross-pair arc. Reorient EACH internal pair arc v↔a(v) so its winner equals the unique v that beat f. Call the resulting even board B. All tests in the folded DP are IDENTICAL, because no internal pair edge is used except the even terminal guard. Thus h_a(T)=h_a(B).

Conversely fix an even board B with named a. Insert a center f beaten by every internal pair winner, with all mirrored losers beaten by f. Independently flip any of the m internal pair arcs in the enlarged board. This gives 2^m distinct named odd boards over B, all with identical h_a. Every odd a-board arises uniquely in this manner. The flip bit vector records whether each actual odd pair direction agrees with the terminal winner read from the center.

Let C=C_Aut(B)(a). Every element of C permutes pair labels and preserves their winners (hence simply permutes the m flip bits). For an odd lift T with bit pattern z, any automorphism commuting with a fixes f, preserves the center's guards, and restricts to an element of C stabilizing z. Conversely every such element extends uniquely by fixing f. Precisely,
    C_Aut(T)(a) ≅ Stab_C(z),
    G(T)=G(B) [C:Stab_C(z)].
This index is an odd orbit size. Hence reflection-fixed masks can gain multiplicity even though the entire folded path count remains unchanged. The unflipped all-zero or all-one pattern has index 1, and a nonconstant pattern can have larger odd index. The formula says nothing about preserving the ordinary H count of T.

Literal example: even order six, two directed triangles of opposite cyclic orientation paired by a, all cross arcs from the first shore to the second. The named centralizer has order 3, h_a=3, G=1. Add the center between the shores, then reverse one matched internal pair arc. At order seven the centralizer is trivial while h_a=3 remains, hence G=3. The same 3-path quantity becomes three rather than one reflection-fixed tilings.

In the uniform ensemble of labeled a-boards, the full raw h_a distribution is identical at n=2m and 2m+1: every B has exactly 2^m odd lifts. Its mean is m!, since each of 2^m m! ordered representative words needs m independent fair arc conditions (m-1 cross-pair choices and one guard). The quotient fixed-mask distribution is NOT identical because of the stabilizer. This is a marked odd/even relation, not an equality of all SC tournament counts.

## Exact replay

All 4,694 named reverse-involution boards at orders 2..7: half-order DP vs direct representative enumeration, centralizer divisibility and parity. Direct full fixed-mask search on 698 boards (all through 6 plus 100 of order 7). The odd/even carrier and centralizer ratio checked on all 4,164 odd boards at orders 3,5,7: at seven the index is 1 on 3904 and 3 on 192. The cyclic interval heptagon has nine fixed masks. The explicit six-to-seven 3/3→3/1 example was checked directly. Replay:

```python
from itertools import combinations,product,permutations
from collections import Counter
def rev(n):return tuple(range(n-1,-1,-1))
def matrix(n,free,mask,a):
 A=[[False]*n for _ in range(n)]
 for z,(i,j) in enumerate(free):
  x=bool(mask>>z&1)
  A[i][j]=x;A[j][i]=not x
  A[a[j]][a[i]]=x;A[a[i]][a[j]]=not x
 return A
def fold(A,a):
 n=len(A);m=n//2;pair={v:min(v,a[v]) for v in range(n) if v!=a[v]}
 labels={k:i for i,k in enumerate(sorted(set(pair.values())))}
 idx={v:labels[k] for v,k in pair.items()}
 if not m:return 1
 D={(1<<idx[v],v):1 for v in pair}
 for S in range(1,1<<m):
  for v in pair:
   if not S>>idx[v]&1 or S==(1<<idx[v]):continue
   D[S,v]=sum(D.get((S^(1<<idx[v]),u),0) for u in pair if idx[u]!=idx[v] and A[u][v])
 f=n//2
 return sum(D.get(((1<<m)-1,v),0) for v in pair if A[v][f if n%2 else a[v]])
def direct_fold(A,a):
 n=len(A);pairs=[(i,a[i]) for i in range(n) if i<a[i]]
 count=0
 for chosen in product(*pairs):
  for P in permutations(chosen):
   full=P+((n//2,) if n%2 else ())+tuple(a[v] for v in reversed(P))
   count+=all(A[x][y] for x,y in zip(full,full[1:]))
 return count
def centralizer(A,a):
 n=len(A);pairs=[(i,a[i]) for i in range(n) if i<a[i]];m=len(pairs);C=0
 for order in permutations(pairs):
  for flip in product((0,1),repeat=m):
   g=list(range(n))
   for (i,j),(v,u),b in zip(pairs,order,flip):g[i],g[j]=(u,v) if b else (v,u)
   if all(A[i][j]==A[g[i]][g[j]] for i,j in combinations(range(n),2)):C+=1
 return C
def mask(A,P):
 return tuple(A[P[i]][P[j]] for i in range(len(A)) for j in range(i+2,len(A)))
def direct_masks(A):
 n=len(A);out=set()
 for P in permutations(range(n)):
  if all(A[i][j] for i,j in zip(P,P[1:])):
   a=mask(A,P);b=tuple(not A[P[n-1-i]][P[n-1-j]] for i in range(n) for j in range(i+2,n))
   if a==b:out.add(a)
 return len(out)
tests=0
for n in range(2,8):
 a=rev(n);free=[(i,j) for i,j in combinations(range(n),2) if (i,j)<=(a[j],a[i])]
 hist=Counter();checks=0
 for k in range(1<<len(free)):
  A=matrix(n,free,k,a);P=fold(A,a);assert P==direct_fold(A,a) and P%2
  C=centralizer(A,a);assert P%C==0
  F=P//C;assert F%2 and F>=1
  if n<=6 or k%41==0:
   assert F==direct_masks(A);checks+=1
  hist[F]+=1;tests+=1
 print(n,'boards',1<<len(free),'mask checks',checks,'hist',sorted(hist.items()))
A=[[0<(j-i)%7<=3 for j in range(7)] for i in range(7)]
# shift the involution to reversal i->6-i (also an anti-automorphism)
print('heptagon',fold(A,rev(7)),centralizer(A,rev(7)),direct_masks(A))
print('total',tests)
# Odd folding carriers: remove the center, orient pair arcs by its terminal guard.
# For every odd n <= 7 board, verify P, subgroup index and orbit-stabilizer.
for n in [3,5,7]:
 a=rev(n);f=n//2;free=[(i,j) for i,j in combinations(range(n),2) if (i,j)<=(a[j],a[i])]
 keep=[i for i in range(n) if i!=f];aa=rev(n-1);rat=Counter()
 for k in range(1<<len(free)):
  A=matrix(n,free,k,a)
  B=[[A[i][j] for j in keep] for i in keep]
  for i in range((n-1)//2):
   j=aa[i];B[i][j]=A[keep[i]][f];B[j][i]=not B[i][j]
  assert fold(A,a)==fold(B,aa)
  CA,CB=centralizer(A,a),centralizer(B,aa)
  assert CB%CA==0
  rat[CB//CA]+=1
 print('odd carrier indices',n,sorted(rat.items()))
```

## Archive lenses and peer

- [Paley dihedral anti-automorphism](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b80c80f4712): the cyclic and Paley cases use different step sets; the conjugacy/centralizer argument applies to either without equating their H or masks.
- [Flip-rank centralizer observer](https://github.com/eliottcassidy2000/math/commit/27b5899cf40e0094a1fb79aad7208fbbdb8043c2): the full commutant is not a spectral invariant; here we need its reflection-fixed subgroup and its physical pair-bit stabilizer.
- [Twisted line Burnside](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16): line-orbits and fixed-cut mask orbits are different; this formula applies only to the latter.
- [Peer Steiner block ensemble](https://github.com/eliottcassidy2000/each-problem/commit/6ea1f7ba1d2781e944ad1794163640a5b40afd95): a grouped random ensemble can preserve an exact count law while changing joint marked information. Here the fold law survives arbitrary internal pair bits but the stabilizer does not.

Next: count color-pattern orbits of the actual centralizer via its cycle index to recover the entire odd-lift G spectrum from one even carrier, and compare this refined spectrum with the metagraph edge action. No A000568 closed form or proof of open runner conjecture is asserted.
