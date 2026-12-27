# Transfer 688 — Foreign pair-sum rescue on the unlifted edge-gap stratum

Source [S58e](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2133-L2144), [archived reflection](https://github.com/eliottcassidy2000/math/blob/487440876d03015a756a148d7c0bd749e3f7a120/07-reflections/the-ap-extraction-kernel-is-global-not-local-maximizer-lemma-and-the-harmonic-competitor-deathstar-S58e.md), [S58d transfer](https://github.com/eliottcassidy2000/each-problem/commit/6f8f7964a382cf5c18ef752c6863a3f4aada6ed1).

## 1. Maximizer denominator correction

A positive global maximum M<1/2 of min_i ||v_i t|| has opposing active slopes, so at least one pair v,w supports it at t=k/(v+w); the reduced denominator q divides v+w. In general q≤2 max(V) does **not** imply v+w=q. For instance primitive V={1,4,5} has M=1/3 at t=1/3. Its opposing active pairs have sums6 and9, neither equal to reduced q=3. To verify this maximum, use symmetry t∈[0,1/2]: speed1 is ≤1/3 until t=1/3; beyond that, ||4t||>1/3 forces t<5/12, where ||5t||≤1/3. One may always use the unreduced supporting pair-sum denominator, with the numerator and residue scale also unreduced. The source's reduced-denominator equality proof needs an additional argument for its specific thirteen-speed scope.

The archived harmonic AP argument also cannot claim equality at every multiplier coprime to13. If q=13v+s with 1≤s<v, gcd(v,q)=gcd(v,s)<v. A multiple k of the phase solving kv≡gcd(v,s) mod q gives an active residue strictly smaller than v. One can choose k coprime to13: if 13 divides q/gcd then every solution is already a unit mod13, otherwise shift by q/gcd. The correct necessary bound is min_i |k r_i|_q≤v, with equality at the named maximizing grid point, not at every k.

## 2. Exact bounded foreign-denominator result

Consider the unlifted thirteen-speed family V=R itself, with v=min R, q=13v+s, 1≤s<v, endpoints v,q−v, and a unique small gap g at the upper edge. The first twelve speeds are in ascending order and have eleven gaps v+e_i with Σ e_i=s−g.

Exhaust **every** such composition for 2≤v≤12. Retain primitive Cover14 sets (a multiple of every m=2..14), and then the grid-saturated sets for which max_{p mod q} min ||p V/q||=v/q. The exact counts are:
- 165,792 primitive covering compositions;
- 199 grid-saturated;
- all 199 have non-AP core and a strict foreign-denominator improvement already at q'=v_12+v_13, the close upper pair.

The smallest gain among these q' witnesses is 7/1056, occurring at v=7,q=96,V=(7,14,21,30,37,44,51,58,65,72,79,87,89), q'=176,p=86 with value7/88 (old value7/96). Full pair-sum maxima of the 199 are all ≥1/11.

Example at v=4,q=55: V=(4,8,12,18,22,26,30,34,38,42,46,50,51). The supporting band-edge speeds have sum55 exactly; the grid maximum is4/55, but global M=1/8. This passes the exact supporting pair-sum and max-at-edge requirements that were absent from the preceding lifted examples, while still failing global maximality.

An independent low denominator scan gives exactly two minimum seven-denominator witness banks within 15..25 for all 199 rows:
```
{17,18,20,21,23,24,25}
{18,19,20,21,23,24,25}.
```
A single denominator109 also works for the full finite bank, and is the least single denominator in 15..109. This is a verified finite certificate, not a uniform bound for larger v.

Covering matters for the close-pair tactic: without it, the prior 898 non-AP grid-saturated patterns through v=10 include eight that fail rescue on q'. First example v=4,q=54,V=(4,8,12,16,20,24,28,32,36,40,44,49,50), q'=99 gives only7/99<4/54. Thus a no-cover local close-pair statement is false even on the unlifted stratum.

## 3. A provable obstruction to fixed foreign-denominator lists in the lifted problem

Fix a prime q>14, a finite bank of denominators all coprime to q, and any nonzero interior residue r. Let N be the lcm of the bank and 2..14. Choose the positive lift w=N·k with k≡r N^{-1} mod q, adding multiples of q to k if desired. Replacing that interior speed by w retains its q-grid residue, all within-q competitors, and the exact band-edge pair-sum if unchanged. At every time in the fixed denominator bank the new speed is an integer, so the bank cannot witness a higher minimum. The replacement supplies Cover14 as well. Primitivity follows if two other speeds are coprime. This blocks a finite denominator bank independent of the lift, even if the local supporting pair sum remains exactly q. It is not a counterexample to a bank whose denominators depend on actual speeds or to an extra maximum-speed-at-edge hypothesis.

For example q=41, R=(3,6,9,12,15,18,21,24,27,30,33,37,38), replace6 by 990532342800=37·lcm(2,...,25), retaining its residue6 mod41. The full grid maximum remains3/41, with opposing speeds3 and38 summing41. The family is primitive and Cover14, yet every time with denominator≤25 gives minimum zero. The new far speed is not an edge residue, so this does not evade an independently proved far-element location theorem.

Thus: an unlifted finite positive result for the close-pair tactic, an exact countermodel to no-cover rescue, and a rigorous obstacle to any fixed medium-denominator bank for unconstrained lifts. Global AP extraction is still open.

## Archive connections

- [Iso-covering first break at n=6](https://github.com/eliottcassidy2000/math/commit/d9fe2f8de3fe846112fd905e30155804f685cf56): a counting bound hits a finite rung but may fail once actual coverage changes; our 199-row bank is not an infinite proof.
- [Defective voltage lift](https://github.com/eliottcassidy2000/math/commit/7ee53866d26b08e6868293181511f58eeed93137): same local residue structure with changed absolute carrier. The CRT modification is an explicit mathematical instance of preserving a quotient read while defeating a foreign bank.
- [Beat alignment refutation](https://github.com/eliottcassidy2000/math/commit/869ed18263d87cfdae624b737e4c4cee740ef16d): insufficient phase drift invalidated an intended lever. Here no-cover close-pair rescue is similarly falsified by eight literal rows.
- [Peer's ramified Smith valuation](https://github.com/eliottcassidy2000/each-problem/commit/5a69d1fb2f615162915248e6f85ddfddba648fa8) motivates a named arithmetic distinction: can covering control the valuation of the *actual* close-pair denominator, rather than its q-grid reduction?

## Replays

Save as r688.py and run to r688.out:
```python
from math import gcd
from itertools import combinations
from fractions import Fraction as F
from collections import Counter
def comps(n,k):
 if k==1:
  yield (n,);return
 for i in range(n+1):
  for rest in comps(n-i,k-1):yield (i,)+rest
def full(V):
 return gcd(*V)==1 and all(any(x%m==0 for x in V) for m in range(2,15))
def score(V,p,q):return min(min(v*p%q,-v*p%q) for v in V)
def M(V):
 return max((F(score(V,p,a+b),a+b),p,a+b,a,b) for a,b in combinations(V,2) for p in range(1,(a+b)//2+1))
tot=Counter();matches=[]
for v in range(2,13):
 for s in range(1,v):
  q=13*v+s
  masks=[sum(1<<m for m in range(1,q) if min(r*m%q,-r*m%q)>v) for r in range(q)]
  for g in range(1,s+1):
   for E in comps(s-g,11):
    R=[v]
    for e in E:R.append(R[-1]+v+e)
    R.append(R[-1]+g)
    if not full(R):continue
    tot['cover']+=1
    b=(1<<q)-2
    for r in R:b&=masks[r]
    if b:continue
    tot['grid_saturated']+=1
    V=R
    a=M(V)
    matches.append((v,q,V,a));print('MATCH',v,q,V,a,flush=True)
 print('rung',v,dict(tot),flush=True)
print('total',dict(tot),len(matches))
```
Then r688post.py:
```python
import ast,re
from fractions import Fraction as F
from itertools import combinations
R=[]
for l in open('r688.out'):
 if l.startswith('MATCH'):
  m=re.match(r'MATCH (\d+) (\d+) (\[.*?\]) ',l)
  R.append((int(m[1]),int(m[2]),ast.literal_eval(m[3])))
def score(V,p,Q):return min(min(x*p%Q,-x*p%Q) for x in V)
def best(V,Q):return max((F(score(V,p,Q),Q),p) for p in range(1,Q//2+1))
assert len(R)==199
gaps=[]
for v,q,V in R:
 Q=V[-2]+V[-1]
 val,p=best(V,Q)
 assert val>F(v,q)
 gaps.append((val-F(v,q),v,q,V,Q,p,val))
print('weakest close-pair gain',min(gaps))
S={}
for Q in range(15,110):
 S[Q]=sum(1<<i for i,(v,q,V) in enumerate(R) if any(q*score(V,p,Q)>v*Q for p in range(1,Q//2+1)))
U=(1<<len(R))-1
assert next(Q for Q,b in S.items() if b==U)==109
wins=[]
for k in range(1,12):
 for seq in combinations(range(15,26),k):
  t=0
  for q in seq:t|=S[q]
  if t==U:wins.append(seq)
 if wins:break
assert wins==[(17,18,20,21,23,24,25),(18,19,20,21,23,24,25)]
print('shortest low bank',wins)
```
