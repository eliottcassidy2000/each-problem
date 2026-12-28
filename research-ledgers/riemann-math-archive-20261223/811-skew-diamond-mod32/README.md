# Transfer 811 — one diamond count controls the entire skew spectrum modulo 32

Source [S128c115/THM-1455](https://github.com/eliottcassidy2000/math/commit/db01969c8ef7eda376f1e765aeb98c9dcd244c65). The archive proves the odd-order four-minor coefficient congruence mod16 and asks for higher minors. [Gauss's mod8 Pfaffian score-parity sieve](https://github.com/eliottcassidy2000/each-problem/commit/fdabb6008ee010ba8d78f857b43cabae66c03455) gives the full even determinant mod16. Here we obtain a single congruence for **every even principal-minor size modulo 32**, in every order. No spectrum reconstruction or Hamilton extremality is asserted.

Let S be sign-skew adjacency of a tournament on n vertices. Put C_m=Σ_{|U|=m} det S_U for m even; these are the coefficients of x^(n−m) in det(xI−S). Write K for the number of four-subsets of Pfaffian magnitude 3 (the diamond count). Then for n≥4 and any even m with 4≤m≤n,

**C_m ≡ binom(n,m) + 8(m−3) binom(n−4,m−4) K (mod 32).**

In particular, K mod4 determines *all* coefficients modulo32. The m=2 coefficient is binom(n,2). In odd order K is even (our formula also reproves the mod16 congruence by the argument below), and the whole mod32 vector is determined by the single bit K/2 mod2. In even order the mod16 vector depends solely on the odd-score count via K mod2=(o−n/2)/2 mod2. This is a much stronger coarseness statement than the observed sample at seven vertices.

## Proof by Boolean expansion on one principal card

Label vertices in order; let x_e∈{0,1} indicate a flip from the forward/transitive orientation, so S_ij=1−2x_(ij) for i<j. On any even-size ordered card U the baseline Pfaffian is 1 (alternating cofactor recursion). The coefficient of a monomial in its Boolean expansion vanishes unless the selected edges form a matching, in which case it is (−2)^k times the matching cofactor sign, since the untouched complement has baseline Pfaffian 1.

Write ε_e=(−1)^(i+j+1) for the **within-card** positions of the two endpoints (1-based). In the matching-cofactor expansion two disjoint edges have sign ε_e ε_f times −1 if their endpoint order crosses, and +1 otherwise. This follows by comparing the ordered perfect-matching signs, or deleting the first pair before assigning the second pair's cofactor sign; the crossing is precisely when one of the deleted endpoints lies between the latter two.

Square the expansion and reduce x_e²=x_e. Modulo32 it becomes

`Pf_U² ≡ 1 + 8 Σ_{ε_e=−1} x_e + 8 Σ_{adjacent e,f} ε_eε_f x_ex_f + 16 Σ_{crossing disjoint e,f} x_ex_f +16 Σ_{3-edge simple paths e,f,g} x_ex_fx_g.`

The sums run over unordered edge sets. Details: the single-edge coefficient is (1−2ε)²−1, hence either 0 or 8. For adjacent edges there is no matching coefficient for the pair, so the product of the two linear terms gives 8ε_eε_f. For disjoint edges with cofactor sign c, the coefficient is 8(ε_eε_f+c)−16c(ε_e+ε_f)+16 ≡16 iff c=−ε_eε_f; otherwise zero. For a triple, terms of total matching size 3 contribute ±16 per unordered way to partition it into two matching sets; terms of total size ≥4 are divisible by32 because the two sets differ (same sets would need size≥3 and contribute a multiple of64). Two-colorability requires a disjoint union of paths or even cycles. Three edges give an odd number of unordered compatible partitions exactly for one connected three-edge path: disconnected colorable sets have an even number, and triangles or stars are not colorable. Higher support size≥4 contributes zero modulo32 (distinct factors appear in pairs and same-set square terms have matching size≥4). This establishes the local formula.

## Summation over cards: two intermediate marks collapse to one

For original full labels and edge e=(i,j), let d_e=j−i−1. For adjacent e,f with outer endpoints a<b and common vertex v, put h=[a<v<b], d=b−a−1−h. Among selected cards containing e, the sign ε_e is negative exactly when the number of intermediate selected vertices is odd. Its count modulo4 is
`d_e binom(n−3,m−3)−2 binom(d_e,2) binom(n−4,m−4)`;
to obtain it expand ((1+z)^d−(1−z)^d)/2. For adjacent pairs the sign product is (−1)^(h+1) times the parity of the selected unmarked intervening vertices, so its sum equals modulo4
`(−1)^(h+1)[binom(n−3,m−3)−2d binom(n−4,m−4)]`.
Crossing disjoint pairs and length-three paths each use exactly four sites, so their multiplicity is binom(n−4,m−4).

Consequently there exist two explicit registers A mod4, B mod2 independent of m, with
`(C_m−binom(n,m))/8 ≡ binom(n−3,m−3) A + 2 binom(n−4,m−4) B (mod 4).`
Specifically A sums d_e over flipped edges and (−1)^(h+1) over adjacent flipped pairs; B sums −binom(d_e,2), −(−1)^(h+1)d, and counts crossing disjoint flipped pairs and three-edge flipped paths. These are label-order registers but the final coefficient is invariant.

Now set m=4: directly C_4=binom(n,4)+8K, hence K≡(n−3)A+2B mod4. Since m−3 is odd, the binomial identity
`(m−3) binom(n−3,m−3)=(n−3) binom(n−4,m−4)`
allows multiplication by m−3 (its own mod4 inverse). Substituting K gives the boxed law, with no assumption on n's parity. In particular all of the order-seven archive coefficients are constrained by their common K.

## Odd-order parity and sharp next modulus obstruction

Reducing the local four-card formula modulo16 and summing gives K≡(n−3)A mod2, hence K even for odd n; indeed the same argument proves every C_m universal mod16 because binom(n−3,m−3) is even when n odd and m even. For even n, the quadratic mod2 register A is Σ_{flipped e}d_e+Σ_{adjacent flipped pairs}1. If b_i is the flip-degree parity, it equals |b|/2+Σ_{i odd}b_i mod2 (indexing from 1; use binom(d_i,2)≡floor(d_i/2), and the parity of crossing the index-parity cut). The original forward board has odd outdegree at the odd indices. Thus A≡(o−n/2)/2 mod2, recovering Gauss's score-parity read on all coefficients, not only the top one.

Mod64 cannot be determined even by the *exact* K in general. On six sites use lexicographic undirected-edge order and flip masks 22624 and 12182 relative to the forward board. Both have K=6, but their determinants are 49 and 81 (differ by 32). This is the first possible order of a counterexample since all characteristic coefficients through order five are exactly determined by K. No claim about the optimal modulus restricted to odd orders.

## Three niche archive lenses and peer comparison

- [Pfaffian Gram switching inverse dictionary](https://github.com/eliottcassidy2000/abstract-structures/commit/d1fe9f7fb380f3471c59b72922c2b79586b9ef07): the adjugate at n5 retains a signed Pfaffian row; our all-order mod32 read discards most of that row.
- [Three-deletion Pfaffian phases](https://github.com/eliottcassidy2000/numerology/commit/f287e42cf3a5eab75eeba62f0693efacb90c9a3d): magnitude 3 detects cyclic triples in a DRT deletion card, while here |Pf|=3 detects the four-card diamond. Can their named overlap refine mod64?
- [Marked chord split Pfaffian test](https://github.com/eliottcassidy2000/translations/commit/5772e68742289216345b6bfa5ccbcd9c87114289): actual chord crossing, not row rank, matters to the two-matching coefficient. Our formula uses the same literal crossing sign but sums it out after the card count.
- [Gauss mod8 score-parity sieve](https://github.com/eliottcassidy2000/each-problem/commit/fdabb6008ee010ba8d78f857b43cabae66c03455) already supplies the even determinant read; the new binomial identity simultaneously handles all sizes and an extra binary digit. [Fermat bordered Pfaffian result](https://github.com/eliottcassidy2000/each-problem/commit/7700ead49e8244997892bffe21e115b056930111) independently separates ordinal parity from reconstruction.

## Replay

1,936 boards n=3…11, 5,544 literal principal-minor coefficient checks, including full labelled n≤5 and both concrete mod64 hostile masks. All formulas are exact and proved independently of the finite replay.

```python
from math import comb
from itertools import combinations,permutations
from functools import lru_cache
import random
def C(n,r):
 return comb(n,r) if 0<=r<=n else 0
def invariants(n,E):
 A=sum(j-i-1 for i,j in E)
 B=-sum(C(j-i-1,2) for i,j in E)
 for e,f in combinations(sorted(E),2):
  common=set(e)&set(f)
  if common:
   v=next(iter(common));a,b=sorted((set(e)|set(f))-{v})
   h=int(a<v<b);d=b-a-1-h
   A+=(-1)**(h+1);B-=(-1)**(h+1)*d
  else:
   a,b=e;c,d=f
   if a<c<b<d or c<a<d<b:B+=1
 for W in combinations(range(n),4):
  for p in permutations(W):
   if p[0]>p[-1]:continue
   if all(tuple(sorted((a,b))) in E for a,b in zip(p,p[1:])):B+=1
 return A%4,B%2
random.seed(811)
checks=0;boardcount=0
for n in range(3,12):
 pairs=list(combinations(range(n),2))
 masks=range(1<<len(pairs)) if n<=5 else [random.getrandbits(len(pairs)) for _ in range(140)]
 for bits in masks:
  E={e for j,e in enumerate(pairs) if bits>>j&1}
  A,B=invariants(n,E)
  o=sum((n-i-1+sum(i in e for e in E))%2 for i in range(n))
  if n%2==0:assert A%2==((o-n//2)//2)%2
  @lru_cache(None)
  def pf(U):
   if not U:return 1
   i,*tail=U
   return sum((-1)**j*(-1 if (i,a) in E else 1)*pf(tuple(tail[:j]+tail[j+1:])) for j,a in enumerate(tail))
  for m in range(2,n+1,2):
   val=sum(pf(U)**2 for U in combinations(range(n),m))
   pred=C(n,m)+8*C(n-3,m-3)*A+16*C(n-4,m-4)*B
   assert (val-pred)%32==0,(n,bits,m,val,pred,A,B)
   if n%2:assert (val-C(n,m))%16==0
   if m>=4:
    K=sum(pf(U)**2==9 for U in combinations(range(n),4))
    assert (val-C(n,m)-8*(m-3)*C(n-4,m-4)*K)%32==0
   checks+=1
  boardcount+=1
print("boards",boardcount,"coefficient checks",checks)
# Sharp witness for failure modulo 64 even at the smallest possible m=6.
for bits,expected in [(22624,49),(12182,81)]:
 n=6
 E={e for j,e in enumerate(combinations(range(n),2)) if bits>>j&1}
 @lru_cache(None)
 def pf(U):
  if not U:return 1
  i,*tail=U
  return sum((-1)**j*(-1 if (i,a) in E else 1)*pf(tuple(tail[:j]+tail[j+1:])) for j,a in enumerate(tail))
 assert sum(pf(U)**2==9 for U in combinations(range(n),4))==6
 assert pf(tuple(range(n)))**2==expected
print("mod64 failure",49,81)

```
