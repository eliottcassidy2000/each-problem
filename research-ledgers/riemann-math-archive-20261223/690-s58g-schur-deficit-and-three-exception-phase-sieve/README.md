# Transfer 690 — a Schur-deficit counterexample and a three-exception phase sieve

Source: [death-star S58g](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1952-L1961), [full handoff](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/agents/broadcast/MSG-2512-from-death-star-2026-07-19-death-star-s58g-pair-sum-comp.md). The archive explicitly leaves the uniform inverse open; its inference that every non-AP bottom core has positive margin is not valid as stated. We distinguish the bottom 12 from the existence of some 12-term origin AP inside the full 13-set.

Let M(V)=max_t min_{v∈V} ||vt||, h=1/13, Cover14 mean every integer 2,...,14 divides at least one speed, and T(C)=#{(a,b)∈C²:a+b∈C} (ordered). For C={1,...,12}, T=66. Deficit = 66−T.

## 1. A finite and unbounded counterexample to the positive-margin inference

Take V={2,4,...,24}∪{13}. Its bottom core C={2,4,...,22}∪{13} has gcd 1, T(C)=55, deficit 11. It is not an AP. It is Cover14. Nevertheless M(V)=1/13: for any t the 13 points 0,2t,...,24t have a circular gap ≤1/13, giving the upper bound; t=1/26 attains equality, with the extra speed 13 at distance 1/2.

More generally set V=g{1,...,12}∪{w}, gcd(g,w)=1, g≥2, 0<w<12g. At s=1/13, take t=(s+j)/g, j=0,...,g−1. The outsider phases are an evenly spaced g-grid, so at least one has distance ≥(g−1)/(2g)≥1/4. Thus M=1/13 exactly. For g≥3 the bottom core has T=55 (the g-multiples have 55 ordered sums, and no outsider sums are present). In particular g=182k,w=1 gives primitive Cover14 examples at unbounded height with deficit 11 and zero margin. This does not refute the weaker strict-interior claim or a formulation excluding *any* 12-term origin AP. It refutes the bottom-core positive-margin interpretation and shows the Schur deficit must be supplemented by a named AP deletion.

## 2. All-height phase reduction with one, two, or three exceptional speeds

For primitive V=gA ∪ W with gcd(A)=1 and g>1, no w∈W a multiple of g, let d_w=g/gcd(w,g)>1. The least common multiple of the d_w is g, by primitivity. Fix a normalized time s with min_{a∈A}||as||>h, and vary t=(s+j)/g over all j mod g. Each outsider has exactly d_w distinct phases uniformly repeated. A closed danger arc of length 2h contains at most floor(2h d_w)+1 such points; thus its fraction of bad indices is at most this quantity divided by d_w. At d=2 this is 1/2; for d≥3 it is ≤1/3, with equality only at d=3 (check d=3,...,5 directly; for d≥6, 2/13+1/d<1/3). This bound also applies to a parity coset when the effective order is d/gcd(d,2).

* One outsider: some phase has distance at least (g−1)/(2g). In fact if M(A)≤(g−1)/(2g), then M(V)=M(A), even at equality. More generally M(V)≥min(M(A),(g−1)/(2g)).
* Two outsiders and g>2: at most one order can be 2, since the least common multiple of the orders is g; hence <1 bad fraction. Some phase strictly clears h.
* Three outsiders and g>4: if none has order 2, the sum of bad fractions is strictly <1 (all orders 3 would give g=3). If exactly one has order 2, choose a parity coset on which it is good. The remaining two then have effective orders at least 2; equality of their covering fractions 1/2 can occur only when both original orders were 4, giving g=4, impossible. Thus these two cannot cover the remaining parity coset.
* Exactly two order-2 outsiders: the only possible full cover at a fixed s is that their danger sets occupy opposite parities. Indeed if they fail to cover, some parity coset survives, and the third outsider has effective order ≥2 and cannot cover it. If they cover, the third is irrelevant. Three order-2 outsiders would give g=2.

This is a **necessary and sufficient** description of full coverage of the g shifts by the three outsiders at any fixed normalized time for g>4, not merely a union bound. It retains the marked parity of each order-2 row. No independent-phase approximation is made.

Write the two order-2 outsiders as w_i/g=u_i/2 with u_i positive odd. If M(V)≤h, at every s in S_A={s∈(0,1/2):min_a||as||>h}, both ||u_i s||≤2h, and the two nearest integer labels must have opposite parity. On each connected interval I=(a,b) of S_A, each u_i's closed danger teeth are disjoint, so it must occupy *one* tooth over the entire interval. Consequently u_i≤4h/max_I |I|, with the parity along that interval uniquely determined by the tooth. This reduces the two-order-2 obstruction to a finite bank of odd normalized integers even as g and the third outsider grow without bound.

The structural point is independent of the Schur deficit: lower-dimensional dilate sectors have an exact marked phase reduction. It is complementary to [Gauss's owner fan](https://github.com/eliottcassidy2000/each-problem/commit/ad272ae607fa802b9548afe4079bde56468fbd3c), which keeps active pair crossings in a real neighborhood; here the exact finite coset is retained before assigning the active pair. It also parallels the [half-beat lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798377256986109): using the finer grid can restore a point hidden by a coarser covering register.

## 3. Complete finite normalized core checks through 22

For A⊂[1,22], gcd(A)=1, exact interval intersection on denominator D=13 lcm(1,...,22) gives:
- 646,635 ten-cores; 705,431 eleven-cores; 646,646 twelve-cores.
- S_A is nonempty on all ten- and eleven-cores and every twelve-core except {1,...,12}. Endpoint 1/2 is irrelevant to strict existence because any strict endpoint extends by continuity; integer bounds use closed endpoints of open intervals.
- On every ten-core, no positive odd u satisfies ||us||≤2h for all s∈S_A. Exactly 5,718,392 bounded odd candidates checked, zero single passes. Thus the two-order-2 obstruction cannot occur. In particular every primitive 13-set with a ten-speed dilated core of normalized max≤22, g>4 and three outsiders not divisible by g satisfies M>1/13. The analogous eleven-core result holds for g>2; the twelve-core result holds for g>1 except origin AP equality. These conclusions are unbounded in the heights of all outsiders and in the dilation.
- Separate bottom 12-core check in [1,22] (any gcd): outside speed w>max C. For nonempty S_C, w≤2h/max_I|I| if M≤h; enumerate every integer up to that cutoff, gcd overall1. 646,646 cores, one empty, 31,403 cores have a nonempty w range, 170,738 candidates (counted before gcd filter), maximum cutoff 272. 56 primitive low completions on nonempty S_C. The only Cover14 low completion is precisely the non-AP-bottom equality example above. Therefore H=22 is the first bottom-core maximum for which a nonempty-S_C Cover14 low completion occurs. This is an exact finite normalized result, not a claim for arbitrary cores. The strict-interior question remains open.

## 4. Three archive lenses and scope

- [opus S90bo, Fibonacci/Lucas complementary prime sieves](https://github.com/eliottcassidy2000/math/commit/4d25a72bc40151969d17278d86267d9c194ecb01): complementary filters can be identified by a common residue, not by multiplying their marginal coverage. Here that distinction is literal in the order-two parity cosets; the two filters either hit opposite parities or leave a safe one.
- [opus S317, the dark-tournament 2×2 system](https://github.com/eliottcassidy2000/math/commit/952775cec631a700acc238defe413d7187b5de56): orbit-count identities need not preserve the local flip structure. Here the same danger count of one half leaves two physically different cosets. The archive's Burnside interpretation is not used as a theorem about LRC.
- [boxeph S33, relation-stratified four-runner box law](https://github.com/eliottcassidy2000/math/commit/dd03661fe4957959eb2e88be7fec8f0f25da88ce): fixed additive resonances can sustain a nondecaying correction. Here the exact resonance d=2 is separated before any large-g estimate.
- [kind-pasteur S6](https://github.com/eliottcassidy2000/math/commit/05d2defbbf5686db531e691257cecbe2764bc06f) cautions that a positive-measure core may be far smaller than an independent product estimate; [mac-mini S105](https://github.com/eliottcassidy2000/math/commit/f25f614200e4f76911c9124841e73d60455faff5) supplies the exact near-dilate benchmark. Our equality obstruction comes from re-marking an already present 12-term AP, not a new low record.

Searches for Schur deficit / coset / 13 in abstract-structures, numerology and translations returned no indexed results; actual source and peer evidence above were used instead. Next target: treat the three exceptions at g=2,3,4 by marked interval overlap rather than assuming that individual masks must cover every component.

## Reproduction

The following Python scripts use integer endpoints or fractions, no floating tolerance. The first also verifies the fixed-phase theorem on independent offset masks (a stronger finite test than physical offsets): 683,375,979 triples of masks for 5≤g≤25, including repeated residue classes, all passed. 

### r690.py

```python
from math import lcm,gcd
from itertools import combinations,product
from collections import Counter
H=22
D=13*lcm(*range(1,H+1))
B={v:[((13*j+1)*(D//(13*v)),min((13*j+12)*(D//(13*v)),D//2)) for j in range(v) if (13*j+1)*(D//(13*v))<D//2] for v in range(1,H+1)}
def inter(A,B):
 r=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<min(b,d):r.append((max(a,c),min(b,d)))
  if b<=d:i+=1
  else:j+=1
 return r
C=Counter();empty=[]
def go(V,S,start):
 if len(V) in (10,11,12) and gcd(*V)==1:
  C[len(V)]+=1
  if not S:empty.append(V)
 if len(V)==12:return
 for v in range(start,H+1):
  if len(V)+H-v+1<10:break
  go(V+(v,),inter(S,B[v]),v+1)
go((),[(0,D//2)],1)
print('H',H,'primitive',C,'empty',empty,flush=True)
# Independently exhaustive closed-teeth masks on phase grid.
# All translates whose endpoints meet a grid point, plus midpoints between events.
from fractions import Fraction as F
def masks(g,w):
 d=g//gcd(g,w)
 # phase for row varying independently; boundaries from shifted endpoints
 E=sorted({(F(1,13)-F(j,d))%1 for j in range(d)}|{(-F(1,13)-F(j,d))%1 for j in range(d)})
 P=E+[((a+b)/2)%1 for a,b in zip(E,E[1:]+[E[0]+1])]
 return {sum(1<<j for j in range(g) if min((u+F(j*w,g))%1,(-u-F(j*w,g))%1)<=F(1,13)) for u in P}
checks=0
for g in range(5,26):
 M={w:masks(g,w) for w in range(1,g)}
 from itertools import combinations_with_replacement
 for W in combinations_with_replacement(range(1,g),3):
  if gcd(g,*W)!=1:continue
  ds=[g//gcd(g,w) for w in W]
  # Verify union over any independent phases using pair mask union.
  full=(1<<g)-1
  for a,b in product(M[W[0]],M[W[1]]):
   for c in M[W[2]]:
    covered=a|b|c==full
    expect=False
    if ds.count(2)==2:
     A=[u for u,d in zip((a,b,c),ds) if d==2]
     expect=A[0]|A[1]==full
    assert covered==expect,(g,W,ds,a,b,c)
    checks+=1
 print('g',g,'checks',checks,flush=True)
```

### r690pair.py

```python
from math import gcd,lcm
from collections import Counter
H=22;D=13*lcm(*range(1,H+1));h=D//13
B={v:[((13*j+1)*(D//(13*v)),min((13*j+12)*(D//(13*v)),D//2)) for j in range(v) if (13*j+1)*(D//(13*v))<D//2] for v in range(1,H+1)}
def inter(A,B):
 r=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<min(b,d):r.append((max(a,c),min(b,d)))
  if b<=d:i+=1
  else:j+=1
 return r
C=Counter();hits=[]
def go(V,S,start):
 if len(V)==10:
  if gcd(*V)!=1:return
  C['cores']+=1
  assert S
  W=4*h//max(b-a for a,b in S)
  bank=[]
  for u in range(1,W+1,2):
   C['odd candidates']+=1
   P=0
   for i,(a,b) in enumerate(S):
    j=(a*u+2*h)//D
    if not j*D-2*h<=a*u<=b*u<=j*D+2*h:break
    P|=(j%2)<<i
   else:bank.append((u,P));C['single pass']+=1
  lookup={}
  full=(1<<len(S))-1
  for u,P in bank:
   for v in lookup.get(P^full,[]):
    C['pair pass']+=1;hits.append((V,u,v))
   lookup.setdefault(P,[]).append(u)
  return
 for v in range(start,H-10+len(V)+2):go(V+(v,),inter(S,B[v]),v+1)
go((),[(0,D//2)],1)
print(H,C,'hits',hits)
```

### r690c.py

```python
from math import lcm,gcd
from collections import Counter
H=22;D=13*lcm(*range(1,H+1));h=D//13
B={v:[((13*j+1)*(D//(13*v)),min((13*j+12)*(D//(13*v)),D//2)) for j in range(v) if (13*j+1)*(D//(13*v))<D//2] for v in range(1,H+1)}
def inter(A,B):
 r=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<min(b,d):r.append((max(a,c),min(b,d)))
  if b<=d:i+=1
  else:j+=1
 return r
C=Counter();deficit=Counter();witness=[];maxW=0
def go(V,S,start):
 global maxW
 if len(V)==12:
  C['core']+=1
  if not S:C['empty']+=1;return
  W=2*h//max(b-a for a,b in S);maxW=max(maxW,W)
  if W<=V[-1]:return
  C['core candidate']+=1
  missing=[k for k in range(2,15) if not any(v%k==0 for v in V)]
  for w in range(V[-1]+1,W+1):
   C['candidate']+=1
   if gcd(*V,w)!=1:continue
   for a,b in S:
    j=(a*w+h)//D
    if not j*D-h<=a*w<=b*w<=j*D+h:break
   else:
    C['low']+=1
    A=set(V);T=sum(a+b in A for a in V for b in V)
    deficit[66-T]+=1
    if all(w%k==0 for k in missing):
     C['cover14 low']+=1;witness.append((V,w))
  return
 for v in range(start,H-12+len(V)+2):go(V+(v,),inter(S,B[v]),v+1)
go((),[(0,D//2)],1)
print(H,C,'maxW',maxW,'deficit',sorted(deficit.items()),'witness',witness)
```
