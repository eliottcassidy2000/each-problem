# Transfer 499 — seven anchors at arbitrary scale: the final two scales are impossible

Source [opus S336 / HYP-7190](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd), frozen index 4063. The archive reports kernel-checked LRCLacunaryNest.lean at successive ratios ≥7/3, and a cluster lemma bounding safe width in a window by measure divided by components. The claimed "tight" boundary is a chosen nested witness, not a lower-ratio impossibility theorem. [Transfer 498](https://github.com/eliottcassidy2000/each-problem/commit/98ad85c3f4c459fa48ee90f8b90a385b12f43cf3) proves existence at ratio ≥2 for k speeds with threshold 1/(k+1) even with arbitrary phases, by retaining a partial rather than a whole band. A strict ratio >2 implies a strict witness, so at ratio 7/3 the actual optimum exceeds 1/14 (the archived selected point can equal 1/14). No new Lean build is claimed.

This session instead turns the cluster-width observable into a precise *phase saturation* constraint on the scaled-anchor program.

## 1. Unconditional theorem

For 12 distinct positive integer speeds A, write M(A)=max_t min_{v∈A} ||vt||. Suppose M(A)≤2/25 and there is an integer c≥1 such that **at least seven** elements lie in c[1..12]. Then A is a dilation of exactly one of the three boards
```
{1,...,12}
{1,...,11,24}
{1,2,3,5,7,8,9,10,11,12,17,19}.
```
Margins 1/13, 2/25, 2/25 respectively. This is an all-height and all-scale result. It advances the eight-anchor theorem of [transfer 496](https://github.com/eliottcassidy2000/each-problem/commit/19d2fba8d90320ab345a37a236d15767b9fe0b5a); no new claim for arbitrary six-anchor or unrestricted sets.

Proof: transfer 496 proves the statement with ≥8 anchors, and its divisor-conditional induction gives exactly 32 candidate nontrivial primitive scales for 7 anchors. The 30 completed physical owner scans have 23,760 roots, 237,303 branch/final candidates, 314,464,730 single-component evaluations, no solution lines. Logs below. Scale 1 follows from [transfer 494](https://github.com/eliottcassidy2000/each-problem/commit/862ac4c5fea1c54e7bcc2d74359a7ac96dbc9dd9). For the remaining scales 56 and 63 we now exclude their **entire order banks**, without evaluating any remaining physical root. Partial physical scans at 56 are not used.

For each d|c proper, at a strict witness of the compressed partial instance (whose existence was proved in 496), the unintegrated owners are order k_i=m_i/gcd(m_i,d)>1. On the sheet fiber their closed bad arcs are contained in masks
M(q;k,a,b)={j mod q : (a j+b) mod k < floor(4k/25)+1},
where q=lcm(k_i), gcd(a,k)=1, and b is arbitrary integer mod k. An actual shorter mask can be extended to a full one. One common invertible affine change of the sheet variable normalizes any one mask to a=1,b=0; the needed unit lift exists for a divisor of q by CRT. Therefore failure of cover for arbitrary enlarged masks is a rigorous obstruction, not a statistical approximation. Fix the largest mask bank, filter other masks by the allowable overlap slack against it, then exact OR-cover recursion with popcount suffix bound. Results:

```
c  named orders                     failing d   visited nodes (all d so far)
56 (4,7,14,56,56)                   1          104
56 (4,7,28,56,56)                   1          102
56 (4,14,14,56,56)                  1          100
56 (7,8,14,28,56)                   2          137
56 (7,8,28,28,56)                   2          99
56 (7,8,28,56,56)                   7          20
56 (7,8,56,56,56)                   2          37
56 (7,14,28,56,56)                  1          54
56 (8,14,14,28,56)                  2          138
63 (7,9,21,63,63)                   1          76
63 (7,21,63,63,63)                  1          136
```

All 11 nominal order types fail (1,003 visited states; cached calls counted as displayed). This completes the induction for seven anchors. Notice why the simple capacity sum was insufficient: it allowed compatible total weights, but not the literal intersection of the marked masks. This is the same role played by the cluster window in the source: a kept mark carries more than volume.

## 2. Six-anchor bank is now unconditional, and much smaller

The formerly conditional scale enumeration in 498 applies unconditionally. Reduction to primitive sets also works for a six-site B: if g=gcd(A), then g divides c gcd(B); replace c by c gcd(B)/g and B by B/gcd(B). This preserves at least six anchors in [1..12], and if there are now seven anchors the preceding theorem applies. The r=6 proper-divisor completion proof uses ≥7 anchors whenever at least one genuine outsider is integral; for zero, augment six sites arbitrarily with sufficiently large speeds and use direct 494. The canonical low completions were shown in 496 to be at most one after fixing a nonempty outside set. Hence necessary all-divisor inequalities apply, giving 362 nontrivial scales, 46,979 order types, max 2520, without any remaining lower-rank hypothesis.

Now let all six outsider orders be >1 (orders 1 are kept, not pruned by this new test). Write w_i=(c/m_i)u_i, gcd(u_i,m_i)=1. For every strict good normalized time x of the six marked speeds B, each of c sheets t=(x+j)/c must be bad for at least one outsider. Let
E=Σ_i (c/m_i)(floor(4m_i/25)+1)−c.
If E<c/m_i, owner i cannot lose even one bad site per orbit at **any** such x, regardless of the other owners. Set L_i=floor(4m_i/25), f_i=4m_i/25−L_i. The bad count reaches L_i+1 iff an interval of length 4m_i/25 contains L_i+1 integers; equivalently
```
u_i x + 2m_i/25 ∈ Z + [0,f_i].
```
This is exact with closed boundaries. For every connected live base interval [a,b] (closure of its strict interior), one must have u_i(b−a)≤f_i and the *same* translated high strip must contain the entire interval. Thus a sensitive owner has a finite, root-specific bank of u_i≤f_i/W where W is the longest base live interval. If a named order is repeated, enough distinct u_i must survive. This exploits actual phases, not simply the dimension of the sheet union. Reflection lets us use [0,1/2] only: the phase strips are invariant under x→1−x because twice their center is an integer and u_i integral.

The exact grid denominator Q=25·lcm(1,…,12)=693000 contains every base interval endpoint. For integer endpoints a,b on this grid the test is
```
(u*a + 2m*Q/25) mod Q + u*(b−a) ≤ (4m mod25)*Q/25.
```
The test depends on m mod25 before gcd(u,m)=1. We precompute all 924 root sets and retain a 924-bit mark for each order multiset. This independently eliminates 39,636 of the 46,979 types, leaving **7,343 types, 201 scales, 5,955,014 root-type pairs**. Of 46,758 types with no order 1, only 7,122 survive this test. Those with order 1 are retained in full.

## 3. Same physical numerator at different pure divisor layers

Take any proper d such that no m_i divides d. Its compressed known block is simply dB, so we can choose its witness x/d for every strict good x of B. The lift is t=(x+dj)/c. Now k_i=m_i/g_i, g_i=gcd(m_i,d); the fractional phase is u_i x/g_i, not an independently selectable number. The analogous slack (scaled by c, equivalently d times the true sheet slack) is E_d=Σ_i(c/k_i)(floor(4k_i/25)+1)−c. For E_d<c/k_i the necessary high-strip condition is
```
u_i*x/g_i + 2k_i/25 ∈ Z + [0, (4k_i mod25)/25].
```
The identical physical numerator u_i must satisfy every sensitive layer at once. Replace grid denominator Q by Qg_i, retain the same u_i, and intersect its banks before checking gcd and multiplicity. For a finite cheaper replay we use g_i≤8 only; higher g_i and partial layers with integral outsiders are not pruned. The latter require the actual additional coordinates to be retained in the base live intervals.

The combined exact-filter receipts are as follows. Counts with computational budget exhausted are **retained**, never excluded. This is essential for rigorous pruning.
- d=1 physical saturation: 7,343/201, root-type pairs 5,955,014.
- arbitrary-mask OR-cover on quotient ≤24: 5,349/199, max scale 1092, zero timeouts.
- pure divisor phase intersection with g_i≤8: 5,100/195, max 1092, root-type pairs 4,005,395 (from 4,409,816).
- independent OR-cover run on d=1 survivors up to quotient 64, 2,000,000 candidate tests per effective-order type: 2,585/177, max 702, 814 types with at least one unproved test.
- run up to quotient 128 on pure-divisor survivors, 50,000 candidate tests per effective-order type: 3,050/168, max702, 2,364 with at least one unproved test.
- intersect both banks with pure-divisor phase roots: **2,287 types across 164 nontrivial scales, max scale 702, 1,918,383 root-type pairs** (703 retained with a q64 timeout, 1,601 with a q128 timeout). No full physical six-outsider census yet. Every surviving root/order pair is merely a candidate.

Thus the six-anchor arbitrary-scale classification is reduced to a substantially smaller, unconditional finite arithmetic bank. This is not a proof of the whole six-anchor stratum. The direct six-small theorem remains separate. Next incorporate the sensitive numerator banks into literal continuous owner recursion, and solve the truncated OR-cover decisions by branching on one uncovered sheet and its named possible owners.

## 4. Historical links and structural interpretation
- [Collapsed odd-residue ports](https://github.com/eliottcassidy2000/math/commit/961365ce23b03f42e1d2a09952760641a65ff320) refines only inside collapsed classes. Our sensitive owner forces a refinement of the phase register only when slack is smaller than the orbit multiplicity, and literally reuses its numerator across layers.
- [Cactus masked minors](https://github.com/eliottcassidy2000/math/commit/13493b96ffaef1cb60b4adc7f65e15b6408f2b9e) separates combinatorial matching from simultaneous realizability. Here an independently legal mask in every divisor layer is not a common physical numerator; the high-strip intersection is a concrete way to price that discrepancy.
- [Saturated unit-ring coordinates](https://github.com/eliottcassidy2000/math/commit/b54485404e36966d2238f0a7974748cf9bd5c2f2): the unit condition makes the sheet action a permutation; unlike that classification, the masks leave actual phases undetermined.
- Peer [minimum Frobenius phase-bank hardness](https://github.com/eliottcassidy2000/absolute-shtuka/commit/dd246d27e93b5ba062f46e1c332e71bae421cdac): pairwise primary-layer connectivity differs from global cost. Here neither independent mask feasibility nor scalar capacity sees the single shared numerator; retaining it is a separate necessary gate, not a global shtuka result.
- [Residue alias vs exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md), [first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) (28, 32 and 63-related divisors appear through actual order constraints, not numerical proximity), and [proper coset cover translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) motivate separating exact covers from the feasibility of the particular physical realization.

## 5. Replay
The generator and owner source are in transfers 498 and 496 respectively. Generate patterns.err using the 498 C++ program for r=6; it emits each surviving order tuple to stderr (or add the literal tuple print in the leaf as shown there). The following scripts are mutually reproducible. The 30 physical owner logs use 496's program with R=5 and the actual c. Absence of "sol" lines was checked before aggregating.

```text
2/25 R 5 scale 2 roots 792 stats [792,349,9428,323126,0] [9428,402,21254,2226602,2138] [21254,171,8934,2624859,14463] [8934,196,126,782396,8811] [126,98,2294,0,0] [0,0,0,0,0]
2/25 R 5 scale 3 roots 792 stats [792,523,9029,562100,0] [9029,603,17172,4095784,2584] [17172,257,2486,3442959,15107] [2486,156,2,351553,2484] [2,52,62,0,0] [0,0,0,0,0]
2/25 R 5 scale 4 roots 792 stats [792,698,10437,833764,0] [10437,804,23494,6613176,2715] [23494,342,6113,6630293,18836] [6113,208,2,931693,6111] [2,52,39,0,0] [0,0,0,0,0]
2/25 R 5 scale 5 roots 792 stats [792,872,43,840178,751] [43,315,0,19074,43] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 6 roots 792 stats [792,1047,12415,1270394,0] [12415,1206,20255,10667978,6686] [20255,297,1058,6469875,19403] [1058,198,0,189419,1058] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 7 roots 792 stats [792,1221,6756,1486472,0] [6756,1408,4,9112219,6754] [4,176,0,1791,4] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 8 roots 792 stats [792,1396,10487,1759862,0] [10487,1609,13554,14253730,6699] [13554,396,401,6326218,13248] [401,280,0,88258,401] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 9 roots 792 stats [792,1570,9091,1941077,0] [9091,1810,7246,14642290,6787] [7246,445,0,3305296,7246] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 10 roots 792 stats [792,1745,44,1752544,750] [44,631,0,46259,44] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 12 roots 792 stats [792,2094,6050,2471408,0] [6050,905,3344,7837300,4157] [3344,314,6,1591774,3338] [6,144,0,1273,6] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 13 roots 792 stats [792,2269,0,2653117,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 14 roots 792 stats [792,2443,10102,3108738,0] [10102,2816,6,24358836,10100] [6,352,0,4633,6] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 15 roots 792 stats [792,2618,43,2647157,751] [43,947,0,68287,43] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 16 roots 792 stats [792,2792,3733,3401494,0] [3733,1206,649,6828231,3299] [649,379,0,431173,649] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 18 roots 792 stats [792,3141,5683,3832200,0] [5683,1357,1163,11298681,4739] [1163,471,0,757734,1163] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 19 roots 792 stats [792,3316,0,4056739,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 20 roots 792 stats [792,3490,44,3616466,750] [44,1263,0,98255,44] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 21 roots 792 stats [792,3665,2335,4503155,13] [2335,1466,0,5342471,2335] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 24 roots 792 stats [792,4189,2720,5028558,9] [2720,1675,43,7159350,2677] [43,568,0,39860,43] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 25 roots 792 stats [792,4363,0,4548360,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 26 roots 792 stats [792,4538,0,5445344,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 27 roots 792 stats [792,4712,2337,5995077,13] [2337,1885,0,7308846,2337] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 28 roots 792 stats [792,4887,3719,6209998,0] [3719,2112,2,11918422,3717] [2,288,0,1883,2] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 30 roots 792 stats [792,5236,1,2688362,791] [1,1362,0,2092,1] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 32 roots 792 stats [792,5585,387,6883891,501] [387,2021,0,1538114,387] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 36 roots 792 stats [792,6283,375,7396677,502] [375,2274,0,1595660,375] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 38 roots 792 stats [792,6632,0,8308336,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 39 roots 792 stats [792,6807,0,8323741,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 42 roots 792 stats [792,7330,2335,9274252,13] [2335,2932,0,11154724,2335] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]
2/25 R 5 scale 52 roots 792 stats [792,9076,0,11142822,792] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0] [0,0,0,0,0]

```

Final two scale obstruction:
```python
from math import gcd,lcm
from itertools import combinations_with_replacement as C
from functools import lru_cache
@lru_cache(None)
def bank(q,k):
 s=4*k//25+1
 return tuple(sorted({sum(1<<j for j in range(q) if (a*j+b)%k<s) for a in range(1,k) if gcd(a,k)==1 for b in range(k)}))
@lru_cache(None)
def possible(K):
 q=lcm(*K);full=(1<<q)-1
 K=sorted(K,key=lambda k:len(bank(q,k)),reverse=True)
 a=K.pop(0);start=sum(1<<j for j in range(q) if j%a<4*a//25+1)
 B=[bank(q,k) for k in K]
 slack=sum(x[0].bit_count() for x in B)+start.bit_count()-q
 B=[tuple(x for x in v if (x&start).bit_count()<=slack) for v in B]
 if any(not v for v in B):return False,0
 B.sort(key=len); nodes=0
 caps=[0]*(len(B)+1)
 for i in range(len(B)-1,-1,-1):caps[i]=caps[i+1]+B[i][0].bit_count()
 @lru_cache(None)
 def rec(i,M):
  nonlocal nodes
  nodes+=1
  if M==full:return True
  if i==len(B) or (full^M).bit_count()>caps[i]:return False
  for x in B[i]:
   if (M|x).bit_count()+caps[i+1]>=q and rec(i+1,M|x):return True
  return False
 return rec(0,start),nodes
for c in (56,63):
 D=[d for d in range(1,c+1) if c%d==0]
 for M in C(D,5):
  if lcm(*M)!=c:continue
  if not all(sum((4*k//25+1)*(c//k) for m in M if (k:=m//gcd(m,d))>1)>=c for d in D[:-1]):continue
  n=0;fail=None
  for d in reversed(D[:-1]):
   K=tuple(sorted(k for m in M if (k:=m//gcd(m,d))>1))
   ok,v=possible(K);n+=v
   if not ok:fail=d;break
  print(c,M,"failure",fail,"nodes",n,flush=True)
```

Physical saturation, save phase.py; python phase.py >phase.out:
```python
from math import gcd
from itertools import combinations
from collections import Counter
Q=25*27720
bases=list(combinations(range(1,13),6))
def intervals(B):
 A=[(0,Q//2)]
 for v in B:
  D=Q//v; h=2*D//25
  A=[(max(a,j*D+h),min(b,(j+1)*D-h)) for a,b in A for j in range(a//D,(b+D-1)//D) if max(a,j*D+h)<min(b,(j+1)*D-h)]
 return A
valid=[]
for B in bases:
 A=intervals(B);W=max(b-a for a,b in A);V={}
 for t in range(25):
  f=4*t%25*Q//25;p=2*t*Q//25
  V[t]=[u for u in range(1,f//W+1) if all((u*a+p)%Q+u*(b-a)<=f for a,b in A)]
 valid.append(V)
# root bitsets for enough distinct u with gcd(u,m)=1
P=[]
for line in open('patterns.err'):
 if ',' in line:
  t,c=line.split();M=tuple(map(int,t[:-1].split(',')));P.append((int(c),M))
orders=sorted({m for c,M in P for m in M if m>1})
bank={}
for m in orders:
 b=[0]*7
 for i,V in enumerate(valid):
  k=min(6,sum(gcd(u,m)==1 for u in V[m%25]))
  for j in range(1,k+1):b[j]|=1<<i
 bank[m]=b
from collections import Counter
out=[];allroots=(1<<len(bases))-1
for c,M in P:
 R=allroots
 if 1 not in M:
  E=sum((4*m//25+1)*(c//m) for m in M)-c
  for m,s in Counter(M).items():
   if E<c//m:R&=bank[m][s]
 if R:out.append((c,M,R.bit_count(),R))
print("original",len(P),len(set(c for c,M in P)),"kept",len(out),len(set(c for c,M,n,R in out)),"root copies",sum(x[2] for x in out),"excluded",len(P)-len(out))
print("m1-free",sum(1 not in M for c,M in P),sum(1 not in M for c,M,n,R in out))
for c,M,n,R in out:print(c,M,n,hex(R))
```

Independent mask gate, save mask.py; python mask.py 24 >mask24.out, python mask.py 64 >mask64.out (retain stderr receipts):
```python
from math import gcd,lcm
from functools import lru_cache
@lru_cache(None)
def bank(q,k):
 s=4*k//25+1; rep=((1<<q)-1)//((1<<k)-1)
 masks=set()
 for a in range(1,k):
  if gcd(a,k)!=1:continue
  x=sum(1<<((a*i)%k) for i in range(s))
  for b in range(k):
   masks.add(x*rep)
   x=((x<<1)&((1<<k)-1))|(x>>(k-1))
 return tuple(sorted(masks))
class Timeout(Exception):pass
@lru_cache(None)
def possible(K):
 q=lcm(*K);full=(1<<q)-1
 K=sorted(K,key=lambda k:len(bank(q,k)),reverse=True)
 a=K.pop(0);start=sum(1<<j for j in range(q) if j%a<4*a//25+1)
 B=[bank(q,k) for k in K]
 slack=sum(x[0].bit_count() for x in B)+start.bit_count()-q
 B=[tuple(x for x in v if (x&start).bit_count()<=slack) for v in B]
 if any(not v for v in B):return False,0
 B.sort(key=len); nodes=0; checks=0
 caps=[0]*(len(B)+1)
 for i in range(len(B)-1,-1,-1):caps[i]=caps[i+1]+B[i][0].bit_count()
 @lru_cache(None)
 def rec(i,M):
  nonlocal nodes,checks
  nodes+=1
  if M==full:return True
  if i==len(B) or (full^M).bit_count()>caps[i]:return False
  for x in B[i]:
   checks+=1
   if checks>2_000_000:raise Timeout()
   if (M|x).bit_count()+caps[i+1]>=q and rec(i+1,M|x):return True
  return False
 try:return rec(0,start),nodes
 except Timeout:return None,nodes
from collections import Counter
import sys
limit=int(sys.argv[1]); n=0;kept=0;scales=set();fails=Counter();unknown=0;totalnodes=0
import ast
for line in open('phase.out'):
 if not line[0].isdigit():continue
 c,rest=line.split(" ",1);c=int(c)
 M=ast.literal_eval(rest[:rest.index(")")+1]);n+=1
 ok=True; unk=False
 for q in range(2,min(c,limit)+1):
  if c%q:continue
  d=c//q;K=tuple(sorted(k for m in M if (k:=m//gcd(m,d))>1))
  z,v=possible(K);totalnodes+=v
  if z is None:unk=True
  if z is False:ok=False;fails[q]+=1;break
 if ok:kept+=1;scales.add(c);unknown+=unk;print(c,M,int(unk))
 if n%5000==0:print("progress",n,kept,len(scales),unknown, file=sys.stderr,flush=True)
print("total",n,kept,len(scales),max(scales),unknown,"nodes",totalnodes,"cache",possible.cache_info(),"fail by q",sorted(fails.items()),file=sys.stderr)
```

Pure divisor numerator intersection, save divphase.py; python divphase.py >divphase.out:
```python
from math import gcd
from itertools import combinations
from collections import Counter
from functools import lru_cache
import ast
Q=25*27720
bases=list(combinations(range(1,13),6))
def intervals(B):
 A=[(0,Q//2)]
 for v in B:
  D=Q//v; h=2*D//25
  A=[(max(a,j*D+h),min(b,(j+1)*D-h)) for a,b in A for j in range(a//D,(b+D-1)//D) if max(a,j*D+h)<min(b,(j+1)*D-h)]
 return A
As=[intervals(B) for B in bases];W=[max(b-a for a,b in A) for A in As]
P={}
for line in open('phase.out'):
 if not line[0].isdigit():continue
 c,z=line.split(" ",1);m=z.index(")")+1;M=ast.literal_eval(z[:m]);cnt,R=z[m:].split();P[(int(c),M)]=int(R,16)
@lru_cache(None)
def candidates(g,t):
 f=4*t%25*Q*g//25;p=2*t*Q*g//25;D=Q*g
 return tuple(tuple(u for u in range(1,f//w+1) if all((u*a+p)%D+u*(b-a)<=f for a,b in A))for A,w in zip(As,W))
@lru_cache(None)
def masks(m,gs):
 V=[candidates(g,(m//g)%25) for g in gs];B=[0]*7
 for i in range(len(bases)):
  U=set(V[0][i]); 
  for Vj in V[1:]:U.intersection_update(Vj[i])
  n=min(6,sum(gcd(m,u)==1 for u in U))
  for j in range(1,n+1):B[j]|=1<<i
 return B
n=0;kept=0;scales=set();rootcopies=0;newcopies=0
for line in open('mask24.out'):
 c,z=line.split(" ",1);c=int(c);M=ast.literal_eval(z[:z.index(")")+1]);R=P[c,M];n+=1;rootcopies+=R.bit_count()
 if 1 not in M:
  Qs={m:set() for m in M}
  for d in range(1,c):
   if c%d or any(d%m==0 for m in M):continue
   K=[m//gcd(m,d) for m in M]
   E=sum((4*k//25+1)*(c//k) for k in K)-c
   for m,k in zip(M,K):
    g=m//k
    if g<=8 and E<c//k:Qs[m].add(g)
  for m,s in Counter(M).items():
   if Qs[m]:R&=masks(m,tuple(sorted(Qs[m])))[s]
   if not R:break
 if R:kept+=1;scales.add(c);newcopies+=R.bit_count();print(c,M,R.bit_count(),hex(R))
print("total",n,kept,len(scales),max(scales),rootcopies,newcopies,"cache",candidates.cache_info(),masks.cache_info(),file=__import__('sys').stderr)
```

For the 128 scan, change mask.py input to divphase.out and the check cap from 2_000_000 to 50_000, run python mask128.py 128 >mask128.out. Final intersection:
```python
import ast
def read(fn):
 D={}
 for line in open(fn):
  c,z=line.split(" ",1);c=int(c);m=z.index(")")+1;M=ast.literal_eval(z[:m]);D[c,M]=int(z[m:].split()[0])
 return D
A=read('mask64.out');B=read('divphase.out');F=read('mask128.out')
C=set(A)&set(B)&set(F)
print(len(C),len({c for c,M in C}),max(c for c,M in C),sum(B[x] for x in C),sum(A[x] for x in C),sum(F[x] for x in C))
# 2287 164 702 1918383 703 1601
```

Scope: full seven-anchor stability; unconditional six-anchor finite reduction; no unrestricted LRC, no full six-anchor closure and no new Lean result. The source's all-quantifier Lean result is preserved at its actual stated hypothesis.
