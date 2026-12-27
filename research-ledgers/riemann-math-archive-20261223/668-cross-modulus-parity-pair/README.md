# Transfer 668 — a cross-modulus parity obstruction to determinant-three boards

Source [boxeph S128](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1945) formalizes the ZMod19 antipodal-cover corollary. We transfer the unit-shell argument to composite 25 and prime23, then use their doubled clocks 50 and46 to constrain physical parity, not merely occupied folded classes. The result is a hard finite-clock exclusion on a new stratum of the 12-speed gap. This is a mathematical proof and exact integer replay, not an additional Lean kernel check.

## 1. General doubled-clock parity identity

Let A have twelve distinct positive speeds and M(A)<2/25. For Q=23 or25, this entails M<2/Q. Suppose no speed divisible by Q. For any unit clock j/Q, some runner must have residue ±1 modulo Q (zero impossible), hence every unit antipodal shell in G_Q=(Z/Q)^*/{±1} is occupied by a UNIT speed. Nonunits cannot be counted as unit shell owners. There are m=11 shells for Q23, m=10 for Q25. Index the inverse of each occupied shell by powers of [2], which generate G_Q in both cases. We have [3]=[2]^{-3}, since 3*8 is +1 mod23 and −1 mod25.

Consider now unit clocks j/(2Q) with j odd. Our strict upper bound gives a residue of absolute magnitude <=3, because (2Q)(2/25)<=4 and M<2/25. Under the no-Q-multiple hypothesis the possible low residues are ±1,±2,±3. For Q25 even a nonunit divisible by5 but not25 cannot hit any of these; for Q23 there are no such nonunits. Odd unit speeds can cover the clock shells c and 3c, even unit speeds cover 2c, where c is their inverse folded residue in G_Q. This is an exact necessary-and-sufficient condition for these unit clocks to have clearance <=3/(2Q) (which is within the strict-gap interval's threshold). We do not conflate it with continuous covering. For Q25 the 2,5,10,25 nonunit-denominator strata must additionally be covered; 25 is accounted for, and 2,5,10 all covered if there is a multiple10.

For a single owner of each unit shell, use cyclic bits e_i=1 for even, 0 for odd. The clock condition is precisely
     (e_i=0) OR (e_(i+3)=0) OR (e_(i−1)=1).
Thus forbidden words are 01**1 (the stars are arbitrary). This is a local finite-state rule even though the residue map arose by multiplication, and it applies to both moduli. With double owners, the same formula uses presence of O at i or i+3, or E at i−1.

A weighted 16-state de Bruijn transfer (last four bits, append bit b with weight x^b, reject 01**1) gives the exact labeled cyclic parity polynomial trace(T(x)^m). At Q25 there are 229 binary profiles; at Q23 there are 332. More explicitly the one-owner counts by #even unit speeds are:
 Q25: 0:1, 1:10, 2:35, 3:60, 4:65, 5:42, 6:15, 10:1.
 Q23: 0:1, 1:11, 2:44, 3:88, 4:99, 5:66, 6:22, 11:1.
With one marked double shell, the counts are:
 Q25: OO 1460, OE 1840, EE 830.
 Q23: OO 2420, OE 3300, EE 1232.
These are labeled shell parity profiles, not speed sets or counts modulo rotation. (OO and EE count a double of the same parity, OE a mixed double.) 52,224 direct normalized unit-grid comparisons independently match the test. Code below gives full even-count histograms.

## 2. A simple cycle obstruction for sparse odd owners: 4 -> 5

When no shell mixes parity, let O be the set of inverse unit classes occupied by odd speed(s); E is its complement. A clock 2c with c in O has no even owner, so to be blocked it must lie in O or3O. Thus every c in O points to c'=2c or (2/3)c in O. Any nonempty such directed graph has a cycle of length L<=|O|, forcing
     [2]^L=[3]^j for some 0<=j<=L.
Modulo Q25, no such cycle exists at L<=3, and at L4 we have 2^4≡−3^2. Modulo Q23 none exists at L<=4, and at L5 we have 2^5≡3^2. So every nontrivial no-mixed profile needs >=4 distinct odd shells at Q25, >=5 at Q23. This proves the missing high-even bins without reliance on the census. The first cycle lengths really change from four to five; this is a multiplicative residue-cycle fact, not a proof about Moore graphs.

With a mixed double at inverse class d, two odd speed labels total (necessarily exactly one odd in that mixed class and one odd singleton c) leave only clock 2c not covered by even owners. It must be d or3d (cannot be c or3c). Thus c=d/2 or3d/2. Translating back to speed classes, the unordered two odd speeds u,v must satisfy
     [v/u] in { [2], [1/2], [2/3], [3/2] }.           (1)

## 3. The physical D=3 contact plus ten even speeds forces a 23- or 25-multiple

Here is the all-height exclusion in a sharply stated stratum:

**Theorem.** If twelve distinct positive speeds contain exactly ten even speeds and the two odd speeds sum to38, and no speed is divisible by23 or25, then M>=2/25. In fact a witness lies among denominators {10,23,25,46,50}. In particular a primitive strict-gap board M=3/38 with a literal determinant-three pair at reduced time a/38, and exactly ten even speeds, MUST contain a multiple of23 or25.

Proof. Suppose instead all those clocks have max clearance <2/25.

At Q23 all speeds are units, and all eleven shells must occur. There is exactly one double shell. The two odd speeds cannot be all in a single OO shell or in separate unpaired odd shells with an EE double: section2 would force >=5 distinct odd shells. Thus the repeat is mixed and the two odd speeds satisfy (1) modulo23.

At Q25 at least ten unit shells occur, and some runner is divisible by10 (the clock 1/10 requires a zero). Thus there are either ten or eleven unit speeds. If there are exactly ten, every unit shell is singleton and at most two odd units; the odd class set would require >=4 shells unless empty. It cannot be empty, because only two nonunits remain and at least one is even (multiple10), so both odd speeds cannot be nonunits. Hence eleven units; the one nonunit is even divisible10. Both odd speeds are units mod25, and the one double must be mixed by the same cycle condition. The odd pair satisfies (1) modulo25.

Write u<v with u+v=38, u odd, so u in {1,3,...,17}. The allowed folded ratios in (1) are {2,7,10,11} mod23 and {2,9,11,12} mod25. The direct nine-case arithmetic is:
 u | v | mod23 folded v/u (passes?) | mod25 folded v/u (passes?)
---|---|---|---
1|37|9 no|12 yes
3|35|4 no|nonunit
5|33|2 yes|nonunit
7|31|11 yes|8 no
9|29|7 yes|6 no
11|27|8 no|7 no
13|25|9 no|nonunit
15|23|nonunit|nonunit
17|21|8 no|12 yes

No pair survives both. This is a contradiction. No statistical or all-height uniqueness assertion went into it. In fact no-25 alone forces u=1 or17; no-23 alone forces u=5,7,9. These are incompatible. Any failed grid yields an actual rational time with clearance >=2/25 (integral residues at the stated denominators). 1,400 independent random physical boards with the fixed pair and ten even speeds satisfying the bands and divisibility hypotheses were checked directly, all return a witness in this five-modulus bank.

A literal determinant-three contact at a/38 really does have pair sum38 (since D=M(v+w) and M=3/38); its two binders are odd because the binding residues ±3 are odd and a is a unit. A reduced-38 contact with RAW determinant 3g instead has sum38g and is not covered by the finite nine-case conclusion.

## 4. Three odd speeds: exact CRT sieve rather than complete exclusion

For exactly nine even speeds, no multiples23 or25, and M<2/25, Q23 again forces the double shell mixed: three odd labels are too few for a no-mixed profile. At Q25, ten units with two nonunit slots implies at least one and at most three odd units (there is an even multiple10), so the singleton bank is impossible; eleven units remain, all three odd speeds units and the double is mixed.

Use the inverse index of the mixed double as 0. The two other odd inverse indices, written negatively mod m, must form one of the same FIVE shapes in both Q23 and Q25:
    (-8,-4), (-5,-4), (-5,-1), (-4,-1), (-2,-1).
Indeed their missing even clocks must each be covered by an odd inverse class or by its shift −3; checking the binom(m−1,2) profiles gives exactly the list (independently verified by direct unit-clock arithmetic). This is a sharper labeled constraint than parity counts.

Apply it to a literal determinant-three pair (u,38−u) at a=3/u mod38 and a third odd speed w. Both binders must be units mod23 and25, leaving u=1,7,9,11,17. The possible folded residue sets for w are:
 u | mod23 | mod25 | signed CRT classes mod575
---|---|---|---:
1 | {2,7} | {2,6,7,8,9} |40
7 | {3,4,9,10,11} | {9} |20
9 | {2,4,5,7,11} | {6,8} |40
11 | {5,6} | {1,3,4,7} |32
17 | {3,9} | {2,3,6,9,11} |40

For each row CRT combines the two independent signed residues, then impose w odd and a*w mod38 in the safe band [3,35]. There are 17 available odd residues in that band, so counts of allowed classes mod21850=2*19*23*25 are 680,340,680,544,680. The smallest positive possible third odd names distinct from the binders are 7,9,19,51,3 respectively; if also no19 multiple, the u=9 row's minimum becomes67. These are necessary names, not sufficient for a physical low-maximin set. The even physical speeds and all intermediate chambers still need closure.

## 5. Roots and peer connection
- [Klein S306 coverage one-step peel](https://github.com/eliottcassidy2000/math/commit/4e498660392669b25ecbd5f3c6b5f917df0e4efd) retains the actual residue condition before the remaining analytic discrepancy; the new 23/25 sieve supplies a finite stratum theorem without making that discrepancy assumption.
- [Opus S226 tiling/flip bank](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0) distinguishes adjacent orientations from Hamilton scalar counts; the forbidden binary word is a literal local adjacency constraint on the inverse-shell cycle.
- [KPS S47 relative-rank map audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66973-L66982) separates profiles from actual maps. Here single-prime profiles alone survive, but the two different modulus maps impose incompatible literal odd pairs.
- [Gauss 2050 signed doubling orbit law](https://github.com/eliottcassidy2000/each-problem/commit/1d8d827bb09cdc82ba297b2d51c9b8085084ceff) proves the exact unit orbit/CRT decomposition. This note keeps the extra multiplication-by-three contact and actual pair sum38, converting two abstract transitive orbit banks into a physical cross-modulus obstruction.

H96 at threshold3/38 is still pending a complete footer; the partial AP row is not reported as a completed census. No unrestricted M>=2/25 or M=3/38 impossibility claim. No new Lean kernel check.

Manifest index4232; source boxeph:2026-07-19:S128; transfer668/5047.

## Exact replay
```python
from itertools import product,combinations
from collections import Counter
from math import gcd
from fractions import Fraction as F
import random

def group(Q):
 rep=lambda u:min(u%Q,-u%Q)
 m=next(i for i in range(1,Q) if rep(pow(2,i,Q))==1)
 G=[rep(pow(2,i,Q)) for i in range(m)]
 assert len(G)==sum(gcd(u,Q)==1 for u in range(1,Q))//2 and G[(m-3)%m]==rep(3)
 return m,G,rep

def good(V):
 m=len(V)
 return all('O'in V[i] or 'O'in V[(i+3)%m] or 'E'in V[(i-1)%m] for i in range(m))

def check_direct(Q,G,V):
 # V labels inverse residue classes. Pick one actual residue of matching parity.
 names=[]
 for c,tag in zip(G,V):
  v=pow(c,-1,Q)
  for bit in tag:
   names.append(v if (v%2==0)==(bit=='E') else v+Q)
 return all(any(min(j*v%(2*Q),-j*v%(2*Q))<=3 for v in names) for j in range(1,Q+1) if gcd(j,2*Q)==1)
checks=0
for Q in (23,25):
 m,G,rep=group(Q)
 C=Counter()
 for x in product(('O','E'),repeat=m):
  z=good(x);assert z==check_direct(Q,G,x);checks+=1
  if z:C[x.count('E')]+=1
 print(Q,'one per shell',sorted(C.items()),sum(C.values()))
 for typ in ('OO','OE','EE'):
  C=Counter()
  for i in range(m):
   for x in product(('O','E'),repeat=m-1):
    V=x[:i]+(typ,)+x[i:];z=good(V);assert z==check_direct(Q,G,V);checks+=1
    if z:C[sum(t.count('E') for t in V)]+=1
  print(typ,sorted(C.items()),sum(C.values()))
 # three-odd configurations in mixed case
 D=[]
 for C in combinations(range(1,m),2):
  V=['E']*m;V[0]='OE'
  for i in C:V[i]='O'
  if good(V):D.append(tuple(i-m for i in C))
 print('three odd patterns',D)
print('direct grid comparisons',checks)
for u in range(1,19,2):
 v=38-u;row=[]
 for q in (23,25):
  m,G,rep=group(q)
  if gcd(u*v,q)!=1:row.append(('nonunit',gcd(u*v,q)));continue
  opts={rep(2),rep(pow(2,-1,q)),rep(2*pow(3,-1,q)),rep(3*pow(2,-1,q))}
  r=rep(v*pow(u,-1,q));row.append((r,r in opts))
 print('binders',u,v,row)
# three odd classes, third odd CRT possibilities
P=[(-8,-4),(-5,-4),(-5,-1),(-4,-1),(-2,-1)]
for u in (1,7,9,11,17):
 v=38-u;res=[]
 for q in (23,25):
  m,G,rep=group(q);ix=lambda w:G.index(rep(pow(w,-1,q)))
  X,Y=ix(u),ix(v);allowed=set()
  for w in range(1,q):
   if gcd(w,q)!=1:continue
   S={X,Y,ix(w)}
   if len(S)==3 and any(S=={d,(d+a)%m,(d+b)%m} for d in range(m) for a,b in P):
    allowed.add(rep(w))
  res.append(allowed)
 a=3*pow(u,-1,38)%38
 C=[w for w in range(1,21850,2) if w not in [u,v] and min(w%23,-w%23) in res[0] and min(w%25,-w%25) in res[1] and 3<=a*w%38<=35]
 print('third',u,[sorted(x) for x in res],len(C),min(C),next(w for w in C if w%19))
# direct finite-bank witness for ten-even boards, independent of shell count formula
rng=random.Random(668);N=0
for u in range(1,19,2):
 v=38-u
 if any(w%q==0 for w in (u,v) for q in (23,25)):continue
 a=3*pow(u,-1,38)%38
 pool=[w for w in range(2,4000,2) if w%23 and w%25 and 3<=a*w%38<=35]
 for i in range(200):
  A=[u,v]+rng.sample(pool,10)
  assert any(F(min(min(t*w%d,-t*w%d) for w in A),d)>=F(2,25) for d in (10,23,25,46,50) for t in range(1,d//2+1) if gcd(t,d)==1)
  N+=1
print('direct witness samples',N)
```
