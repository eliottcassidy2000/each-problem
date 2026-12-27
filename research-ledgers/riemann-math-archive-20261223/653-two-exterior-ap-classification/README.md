# Transfer 653 — all-height classification with two exterior speeds beyond an AP

Source: [mac-mini S115](https://github.com/eliottcassidy2000/math/commit/a78bb3cfa82cbac7b361eb9ed05d8fd0c9d8c569) pins n=9 and the finite n8–12 rigidity run, conjecturing max <=2n for primitive tight sets. The uniform height conjecture is already false by [651](https://github.com/eliottcassidy2000/each-problem/commit/3ee26b52f8b7f74131a61da0c922f2503978c387). Here we close the entire two-exterior AP stratum at every height and order without assuming that conjecture.

## Theorem

For q>=3 and distinct K,L>=q, let A={1,...,q-1,K,L}, h=1/(q+2), and s be the least prime not dividing q (equivalently the smallest nontrivial unit in [2,q-1]). Then
   M(A)<=h iff {K,L}={q+1,kq}, 1<=k<=floor(s/2).
Every such board has equality, is primitive, and its maximizing times are precisely the reduced unit clock of denominator q+2.

The sufficiency, exact M=max(1/(q+2),k/(qk+s)), and clock statement are Transfer 651's plateau theorem. The new assertion is necessity: NO other two arbitrary exterior speeds work, at any height.

## Proof

Suppose K<L. All speeds <=q-1 are strictly good throughout the origin Farey remnant
   I=(h,(1-h)/(q-1)),
whose length equals 2h/(q-1). Its closure must be covered by the union of the closed bad teeth B_K={t:||Kt||<=h} and B_L. Each K tooth has width 2h/K, and gaps between them have width (1-2h)/K. Because h<1/4 and L>K, such a full gap is strictly longer than a single L tooth (2h/L). Therefore I cannot meet two distinct K teeth: between them a complete connected gap would have to lie inside B_L, impossible. If I meets one K tooth, the remainder has at most two interval components, each fitting inside one L tooth. If it meets none, all of I fits inside one L tooth. In either case
   1/(q-1) <= 1/K+2/L.                         (1)
In particular K<=3(q-1). This bound uses actual interval components, not total bad mass or independence.

At times 1/q and 1/(q+1), all original speeds have distance at least 1/q or 1/(q+1), both strictly above h. Thus one exterior speed is divisible by q and one by q+1. If a single speed is responsible for both and the other is not divisible by either, that responsible speed is at least q(q+1); by (1) it must be L (because q(q+1)>3(q-1)). The other is K>=q+2. But
   1/(q+2)+2/[q(q+1)] < 1/(q-1),
contradicting (1). Thus one can assign the two divisibilities to distinct speeds (including when one is divisible by both).

For q>=6, suppose neither speed is q or q+1. Both are then >=2q and (1) gives
   L <= 4q(q-1)/(q+1) < 4q.
Hence the distinct assignments are kq and l(q+1), where k,l belong to {2,3}. At the left endpoint h=1/(q+2), the two residues are -2k and -l modulo q+2. For q>=6 both have circular residue distance at least 2, since 4<=2k<=6 and q+2>=8, and 2<=l<=3. So neither is bad there, nor in a small open interval immediately to the right. This contradicts coverage. At least one exterior speed equals q or q+1.

If it equals q, the board has full AP core [1,q]. Its origin remnant at h has length h/q, which must be covered by one tooth of the remaining speed V>q. Consequently V<=2q. To cover immediately to the right of h requires V mod(q+2) in {0,-1}; the +1 residue moves into the good region. Only V=q+1 or q+2 can satisfy this in the range. V=q+2 begins at a tooth center, so its right endpoint occurs only h/(q+2)<h/q later and it fails coverage. Thus V=q+1.

Otherwise one speed is q+1, and divisibility at 1/q forces the other to be kq. Transfer 651's exact plateau law gives 2k<=s, and proves sufficiency and the maximum-clock assertion.

For q=3,4,5 the exact finite two-tail recursion below proves the remaining cases (only AP in all three); the same proof is replayed through q=64 as an independent check. Bound (1) gives K<=3(q-1). After fixing K, retain all positive-length strict-good components for [1,q-1] plus K; any surviving component of length W requires L<=2h/W. This gives a complete finite bank even at arbitrary height, with no floating point or assumed height bound. The code uses full-circle clipping and rational endpoints; positive-length strict-good times are equivalent to M>h by continuity.

## Interpretation and next frontier

The theorem proves n=8..12 rigidity in the entire two-exterior AP stratum without a height restriction, and exactly enumerates all tight sets retaining [1,n-2] for every n>=4. The count is floor(s/2). This includes infinitely many non-AP tight boards and unbounded height/n. For n=12 q=11 (s=2), AP is the only board in this stratum. The seven-small-name result of [652](https://github.com/eliottcassidy2000/each-problem/commit/4f8d50adb461db3b137c69e84a264cd058d0b819) is stronger at fixed n12, but not uniform in n. Neither result settles general n12 or unrestricted LRC.

The physical mark is the entire long connected gap between successive K teeth, which no faster L can cover. This sharpens the usual union-length bound and answers the marked-incidence question for the two-owner origin cell: a complete gap is an exact obstruction.

Three archive lenses:
- [KPS S128c40 near-pole congruence](https://github.com/eliottcassidy2000/math/commit/3685489acb1a1d819006acc557618535d5c5bee5) retains exact residue coordinates instead of summing local bounds; here the left endpoint exposes -2k and -l.
- [Session105 compressed deletion atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session105_metagraph_recursion_20261029/README.md) replaces an astronomical matrix by exact weighted Smith runs. Our original unbounded two-speed domain similarly compresses to one marked interval and divisibility slots, not a claim about Smith groups.
- [Oracle S19 adelic endpoint debt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59565-L59577) separates dyadic/odd divisor data from real gap length; here the real component bound and the two divisibility slots are both essential.

Peer [Gauss's Farey-cell depth law](https://github.com/eliottcassidy2000/each-problem/commit/d49c439aae9e47076c2687644970fdf02c027a41) keeps the literal Farey cell; our interval-cover certificate retains the physical gap, rather than just the histogram. Three owners can alternate across an interior gap even though two cannot; characterize when two faster clocks can cover a slower gap (and the resulting three-tail height constraint).

Manifest index 4217; mac-mini:2026-07-18:S115; transfer 653/5047.

## Independent exact replay

8,750 terminal-pair checks through q=64. Small cases q=3,4,5: 3,6,5 checks.

```python
from fractions import Fraction as F
from math import gcd
def clip(G,k,h):
 out=[]
 for l,r in G:
  for j in range(max(0,int(l*k)-1),min(k-1,int(r*k)+1)+1):
   a=max(l,(j+h)/k);b=min(r,(j+1-h)/k)
   if a<b:out.append((a,b))
 return out
def classify(q):
 h=F(1,q+2);G=[(F(0),F(1))]
 for k in range(1,q): G=clip(G,k,h)
 sols=[];tests=0
 for k in range(q,3*(q-1)+1):
  A=clip(G,k,h)
  assert A
  M=max(r-l for l,r in A)
  top=int(2*h/M)
  for v in range(k+1,top+1):
   tests+=1
   if not clip(A,v,h):sols.append((k,v))
 s=next(j for j in range(2,q) if gcd(j,q)==1)
 exp=sorted(tuple(sorted((q+1,k*q))) for k in range(1,s//2+1))
 assert sols==exp,(q,sols,exp)
 return tests,sols
if __name__=='__main__':
 total=0
 for q in range(3,65):
  t,s=classify(q);total+=t
  print(q,t,s,flush=True)
 print('TOTAL',total)
```
