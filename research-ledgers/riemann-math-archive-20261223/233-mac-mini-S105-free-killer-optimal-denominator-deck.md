# Transfer 233 — complete coprime free-killer fiber over the dilated twelve-block

Source [mac-mini S105](https://github.com/eliottcassidy2000/math/commit/f25f614200e4f76911c9124841e73d60455faff5), [current THM-757](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-757-near-dilate-exact-multi-killer-floor.md). The historical log incorrectly required 32760|L and placed every near-dilate beyond the band. The current theorem already corrects this to the first covering L=26, and already retracts uniqueness of the near-dilate. We extend the current corrected result: the extra runner need not be safe at the *one* marked lift 1/(13L). Every coprime extra runner works, and its complete optimal denominator deck is exact.

## 1. Full optimal fiber

Let V(L,n)={L,2L,...,12L,n}, with L,n positive, n not one of the twelve block speeds. The base block has maximum 1/13 and the only maximizing base phases are a/13 for 1≤a≤12: among 0,u,...,12u the thirteen circular gaps must all be ≥1/13 and hence equal it. Conversely those twelve phases give the maximum. Multiplication by L is onto the circle, not one-to-one; the fiber consists of the 12L times t=j/(13L), 1≤j<13L, 13∤j.

Suppose gcd(L,n)=1. At each base phase a/13 the L physical lifts have extra-runner phases equally spaced by 1/L, because multiplication by n permutes residues modulo L. For L≥2 the closed safe arc [1/13,12/13] has length 11/13>1/L, so at least one of the lifts is safe. Thus
\[
M(V(L,n))=1/13\qquad(L\ge2,\ (L,n)=1).
\]
For L=1, equality holds iff 13∤n; otherwise the AP+tail formula of transfer 228 gives n/[13(n+1)] (n≥13). More generally, divide all speeds by gcd(L,n); the same result applies with the reduced pair. In particular the original near-dilate n=13L+1 works at every L≥1, not only the multiples of 13. This is a complete result for this fixed-block family, not a converse classifying all tight 12-speed sets.

The source's corrected equality formulation includes the condition "safe at t=1/(13c)". That is only sufficient, not necessary. E.g. L=26, n=1 is primitive, covering, and M=1/13, but at 1/338 the added speed has clearance 1/338. The source's example n=15 also is not safe at 1/338 (15/338<1/13), yet is safe at another lift.

## 2. Covering criterion, precise onset and multiple rays

For any L,n in this family, every q≤12 is already blocked by qL. Modulo 13, the block blocks iff 13|L; modulo 14, it blocks iff gcd(L,14)>1. Therefore the exact covering criterion (for the seven moduli 8,...,14) is
\[
(13|L\ \text{or}\ 13|n)\quad\text{and}\quad
(\gcd(L,14)>1\ \text{or}\ 14|n).
\]
For the near-dilate n=13L+1 this becomes 13|L together with gcd(L,14)>1 or L≡1 mod14. Writing L=13m, the admissible m are the seven even residues mod14 plus 7 and 13. Thus near-dilate covering scales have natural density 9/182 among positive L, first L=26, height 339, diameter 313, directly inside the S105 band. The current theorem already notes this first value. The full class also includes L=2, n=39 and L=26, n=1, not just either antipodal near-dilate or any speed safe at the particular marked t.

For L=26, the residue bank of n modulo 338 has 156 coprime classes; all 156 give exact equality (for positive representatives not equal to a block member). Only 132 of these are safe at t=1/338. The other 24 require a different lift, so a one-lift certificate throws away 2/13 of this legitimate family. This count concerns a single physical period, not the archive's unspecified finite killer count.

## 3. Every optimal denominator and its multiplicity

Write e=v_13(L), and L=13^e c with gcd(13,c)=1. At a reduced time t=A/q, the order of Lt mod1 must be exactly 13. Equivalently q/gcd(q,L)=13, hence q has the form 13g with g|L and gcd(13,L/g)=1 (g=13^e h with h|c).

For integer k≥1 define the symmetric unit-band count
\[
J(k)=\#\{1\le a<k:(a,k)=1,\quad k/13\le a\le12k/13\}.
\]
It can be computed by Möbius inversion of the integer interval, and J(1)=0. Assume gcd(L,n)=1.

* If 13∤n, n is a unit at every eligible q=13g. Multiplication by n permutes its units, so the number of maximizing times with reduced denominator q is exactly J(q), independent of n.
* If 13|n, then e=0 and q=13g with g|L, gcd(13,g)=1. The extra phase is (n/13)A/g. Modulo g the factor n/13 is a unit, and each unit modulo g lifts to 12 units modulo 13g. Thus the number is exactly 12J(g), again independent of n in this class.

In particular the least denominator of a time achieving the **maximum** 1/13 is
\[
Q_*(L,n)=
\begin{cases}
13^{e+1},&13\nmid n,\\
13\,p_{\min}(L),&13|n,\ L\ge2,
\end{cases}
\]
where p_min is the least prime divisor. In the first case q=13^(e+1) is the smallest allowed denominator and has a unit near 1/2, namely (q−1)/2. In the second q=13 is impossible, so the least nontrivial divisor of L is necessary; at the prime p_min the middle unit is safe and lifts modulo 13p_min. This is a denominator statement at the optimal clearance, not at the weaker 1/14 threshold.

Summing all denominators, the exact number of maximizing physical times modulo 1 is

    11L + ceil(L/13) − floor(12L/13)                if 13 does not divide n,
    12[floor(12L/13) − ceil(L/13) + 1]              if 13 divides n.

First case: multiplication by n permutes the admissible j mod13L, so count the integers in [L,12L] not divisible by 13. Second case: count the admissible image residues 13s with ceil(L/13)≤s≤floor(12L/13) and their 12 marked lifts per residue. This is a full literal observer profile, not just assurance of positive mass. The maximizing set is finite and generally has nontrivial denominator multiplicity.

## Cross-archive lenses

* [Cyclotomic helix / primitive-root worry set](https://github.com/eliottcassidy2000/math/commit/a0be48ceb6e986e0a61ce9a1a1d124bb544908d6) is the base phase orbit. We now keep all physical preimages under multiplication by L.
* [Twisted Burnside metagraph self-lines](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16) distinguishes endpoint presentations from orbit counts. Here reducing a fraction is another quotient that hides multiplicities; the denominator deck restores them.
* [Cubic resolvent deck obstruction](https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c) distinguishes a global lift from a lift after changing charts. Our circle lift is entirely elementary and literal; no Jacobian or Galois-closure conclusion follows.
* [Peer projective Burnside state](https://github.com/eliottcassidy2000/each-problem/commit/4e03aaf034e851246b98d53f311e1538317f77f9) compresses the full tail response relative to a reference tail. Here a coprime extra runner's optimal denominator response depends only on whether 13 divides it, though the actual times still depend on n. The [peer minimum shared CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/79eff6f502260523df5d722df310966c63bbd848) similarly separates quotient and named physical phase.

Abstract-structures: exact covering-map fiber with a coarse response deck and physical lifts; numerology: 13, 14, 26, 338 and 9/182 have explicit and distinct arithmetic roles; translations: primitive-root orbit to marked denominator distribution. These results do not establish that every multi-killer row has M≥1/13 or that every tight twelve-block is a consecutive dilate. Those are still separate rigidity questions. Next: classify the optimal denominator deck for a general tight core, using its actual marked maximum-time denominators rather than assuming a single primitive-root orbit.

## Replay

4383 primitive parameter pairs and 1,616,230 literal maximizing time receipts; complete denominator profile and minimal denominator formula checked at every pair. First covering near-dilate and exact divisibility criterion checked through L=999.

```python
from math import gcd
from collections import Counter
def cover(L,n):
 return all(q==13 and (L%13==0 or n%13==0) or q==14 and (gcd(L,14)>1 or n%14==0) or 8<=q<=12 for q in range(8,15))
def C(q):
 return sum(gcd(a,q)==1 and 13*min(a,q-a)>=q for a in range(1,q))
def profile(L,n):
 assert gcd(L,n)==1
 out={}
 for g in range(1,L+1):
  if L%g or L//g%13==0:continue
  q=13*g
  k=C(q) if n%13 else 12*C(g)
  if k:out[q]=k
 return out
def spf(L):return next(p for p in range(2,L+1) if L%p==0)
def smooth13(L):
 s=1
 while L%13==0:L//=13;s*=13
 return s
cases=pts=0
for L in range(1,73):
 for n in range(1,101):
  if gcd(L,n)!=1 or n in range(L,13*L,L):continue
  M=13*L;d={}
  for j in range(1,M):
   if j%13==0:continue
   z=n*j%M
   if 13*min(z,M-z)>=M:
    q=M//gcd(j,M);d[q]=d.get(q,0)+1;pts+=1
  assert d==profile(L,n)
  if not d:assert L==1 and n%13==0
  else:
   assert min(d)==(13*smooth13(L) if n%13 else 13*spf(L))
   count=(11*L+(L+12)//13-(12*L)//13) if n%13 else 12*((12*L)//13-(L+12)//13+1)
   assert sum(d.values())==count
  V=[i*L for i in range(1,13)]+[n]
  assert cover(L,n)==all(any(v%q==0 for v in V) for q in range(8,15))
  cases+=1
print('primitive profiles',cases,'optimal times',pts)
first=None
for L in range(1,1000):
 n=13*L+1
 pred=(L%13==0 and (gcd(L,14)>1 or L%14==1))
 assert cover(L,n)==pred
 if pred and first is None:first=L
print('first covering near dilate',first,'height',13*first+1,'diam',12*first+1)
assert first==26

```
