# Transfer 687 — Exact residue-gap slack and the foreign-denominator obstruction

Source [S58d log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2210-L2220), [S58d reflection](https://github.com/eliottcassidy2000/math/blob/487440876d03015a756a148d7c0bd749e3f7a120/07-reflections/the-ap-extraction-crux-is-a-residue-gap-rigidity-3-4-and-one-twelfth-deathstar-S58d.md). The archived argument identifies a missing no-second-small-gap lemma and suggests that integrality then forces an AP. This transfer computes the precise slack and locates another proof obligation. It does not refute the conjecture with its global maximum hypothesis.

## 1. Exact slack ledger

Let v≥2, q=13v+s, 1≤s<v. At a candidate t=a/q with min distance v/q all thirteen residues lie in [v,q−v]. Suppose they are distinct and both endpoints v,q−v occur (as they must at a positive local maximum with two opposite slopes). Suppose exactly one short gap g<v occurs, with the other eleven gaps v+e_i, e_i≥0. Then exactly
```
g + Σ e_i = s.
```
If the two endpoints are not both active, add their nonnegative margins to the left side. For a fixed short gap position and both endpoints active, g runs from 1 to s. The number of patterns is
```
Σ_{g=1}^s binom(s−g+10,10) = binom(s+10,11).
```
If the short gap is at the end, the sorted core is AP exactly when all e_i are equal. Equal positive e_i are possible when s−g is a positive multiple of 11. For the small rungs 2≤v≤10 used below equality forces all e_i=0. At s=1 it is forced, with the core residue AP and an edge gap1. At higher s a nonzero gap excess is permitted. Also, a residue AP does not by itself make the lifted integer core AP.

For an exact example q=41,v=3,s=2 take g=1, e_11=1, others0. The residues are
```
3,6,9,12,15,18,21,24,27,30,33,37,38.
```
There is precisely one short gap at the edge and the core is not an AP.

## 2. Entire-grid optimality and covering still do not suffice

For the last pattern, the exact maximum of min_r |pr|_41 over **all** p mod41 is 3. Thus merely checking all unit multiples of the maximizing phase cannot resolve it. A primitive Cover14 lift (a multiple of each m=2..14) with this residue pattern, preserving the far element at the final edge, is
```
V=(3,6,9,12,18,21,24,27,30,33,56,78,79).
```
Its minimum at t=1/41 is 3/41, strictly between 1/14 and 1/13; the two active speeds 3 and79 have opposite slopes, so it is a strict local maximum. All numerator values at modulus41 have minimum at most 3/41. Nevertheless at t=8/17 its minimum is 2/17, strictly higher. The global maximum is 2/17 by exact pair-sum enumeration. Thus this is not a counterexample to AP extraction from a **global** maximizing time.

Even the proposed no-second-gap kernel fails if only q-grid maximality is available. The q=41,v=3 pattern
```
3,4,7,10,13,16,19,22,25,29,32,37,38
```
has a short interior gap and a short final gap. Its full grid maximum is again 3, and a primitive Cover14 lift with far residue38 is
```
V=(3,4,10,13,16,32,37,48,60,63,66,70,79).
```
It too has a strict local peak at 1/41 but has higher global value 4/19 at 8/19. This identifies the missing foreign-denominator step precisely: even covering, pole residue endpoints, interior short-gap count, and full within-denominator grid maximality together do not supply it.

More generally if q is prime >14, any thirteen nonzero named residues with both endpoints can be lifted to a primitive covering integer family: choose the first two representatives coprime by CRT, choose one other representative divisible by lcm(2,...,14) (coprime to q), and use unrestricted positive lifts of q for the remaining sites. The designated far residue may be made largest. Grid maximum and local slope signs are preserved, while the global maximum need not be. This explains why a proof relying only on CRT-local residue requirements cannot force the claimed global order.

## 3. Exact census

For v=2,...,10 and all 1≤s<v, exhaust all compositions of s−g among eleven long gaps, with sole short gap at the end and both endpoints active.

| pattern | q-grid sharper value exists | count |
|---|---|---:|
| AP core | no |45|
| non-AP core | yes |202547|
| non-AP core | no |898|

Total 203490 patterns; formula binom(s+10,11) verified in each of 45 rows. At (v,s)=(3,2) precisely five of the eleven non-AP surplus patterns already survive the full q-grid test. A complementary two-short-gap search at q41, with one short last and another in the core, gives 955 grid-saturated patterns among 3740. These are residue patterns, not 955 covering sets with global maximum below1/13.

## 4. Archive connections

- [Seesaw deletion/LES proof structure](https://github.com/eliottcassidy2000/math/commit/af0ddc66c6dfd239fa605d289f9c30ff73c5ba73): an induction depends on the actual inclusion map, not matching Betti dimensions. Here a grid maximum is weaker than the global map of all rational times.
- [Trivariate GF and palindromic reduction](https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7): different evaluations retain different information; the exact composition generating function for excess gaps is (1−z)^{-11}, but loses lifted speed magnitudes.
- [Eisenstein and 5-cycle correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): a small correction first appears precisely when more room is allowed. The s=2 rung is the first nonzero excess and its grid-saturated countermodel is literal.
- [Peer's half-beat lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798377256986109) closes the old full-clock obstruction by retaining one more denominator bit. Here a genuinely foreign pair-sum gives the new witness; can one prove such a witness at controlled denominator for every non-AP core under the global hypothesis?

The global Cover14 AP-extraction conjecture and LRC(14) remain unresolved by this note.

## Exact replay

```python
from math import comb
from collections import Counter
def comps(n,k):
 if k==1:
  yield (n,);return
 for i in range(n+1):
  for rest in comps(n-i,k-1):yield (i,)+rest
def run(v,s):
 q=13*v+s
 masks=[sum(1<<m for m in range(1,q) if min(r*m%q,-r*m%q)>v) for r in range(q)]
 full=(1<<q)-2
 C=Counter();examples={}
 # short at last, with other eleven gaps the core
 for g in range(1,s+1):
  for E in comps(s-g,11):
   R=[v]
   for e in E:R.append(R[-1]+v+e)
   R.append(R[-1]+g)
   assert R[-1]==q-v
   ap=len(set(E))==1
   b=full
   for r in R:b&=masks[r]
   better=b!=0
   key=(ap,better);C[key]+=1
   examples.setdefault(key,(g,E,R, (b&-b).bit_length()-1 if b else None))
 assert sum(C.values())==comb(s+10,11)
 return C,examples
for v in range(2,11):
 for s in range(1,v):
  C,E=run(v,s)
  print(v,s,dict(C),[(k,e[:3]) for k,e in E.items() if not k[0] and not k[1]],flush=True)
```
Additional literal witness check:
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
for V, expected in [
 ([3,6,9,12,18,21,24,27,30,33,56,78,79],F(2,17)),
 ([3,4,10,13,16,32,37,48,60,63,66,70,79],F(4,19))
]:
 assert gcd(*V)==1 and all(any(x%m==0 for x in V) for m in range(2,15))
 def score(p,q):return F(min(min(x*p%q,-x*p%q) for x in V),q)
 assert score(1,41)==max(score(p,41) for p in range(41))==F(3,41)
 assert max(score(p,a+b) for a,b in combinations(V,2) for p in range(1,(a+b)//2+1))==expected
 print(V,expected)
```

Complementary two-short-gap census (using comps from the main code):
```python
count=total=0
v=3;q=41
for j in range(11):
 for g1 in (1,2):
  for g2 in (1,2):
   slack=q-2*v-10*v-g1-g2
   for e in comps(slack,10):
    it=iter(e);R=[v]
    for i in range(12):R.append(R[-1]+(g1 if i==j else g2 if i==11 else v+next(it)))
    total+=1
    count+=max(min(min(r*p%q,-r*p%q) for r in R) for p in range(q))==v
assert (total,count)==(3740,955)
```
