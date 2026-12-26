# Transfer 504 — exact product-constrained Hunter path and common-denominator sheet capacities

Frozen source: [opus S341](https://github.com/eliottcassidy2000/math/commit/b88b886cb0d2a7c7bc700d693d2b1519fc88076b), THM-964. Index 4068, circular anchor unchanged. The source's Hunter bound and Markov step are valid. Its original script tests a few product allocations and the finite pair table alone does not establish the global floor. Also the ratio-one entry is the overlap of identical runners, not the limit along distinct nearly equal speeds. The sorted-ratio law can be justified separately. Transfer 503 already established the stronger **global** seven-speed safe measure 14/125 using a marked spanning-tree search. Here we solve the original *sorted path* minimization exactly, a more limited but sharp statement about that particular certificate.

## Exact path minimum

Put alpha=1/7, J(p,q)=measure of the common bad arcs for coprime p>q>0 at margin 1/14. It depends only on the ratio. With k,f=divmod(2p,14), G(z)=f floor(z/14)+min(z mod 14,f), the earlier sawtooth formula is

    J(p,q) = (2q k + G(p+q)-G(p-q))/(14pq).

The bounds J>=1/49-1/(4pq), J>=1/49-1/(7p) are established in [503](https://github.com/eliottcassidy2000/each-problem/commit/7b60c9c5515b10b6b61f83237fd712e675edd6a5). For the j-th largest consecutive ratio in a seven-speed sorted list with max/min<=13, the ratio is at most 13^(1/j). Exact individual floors are:

| j | minimizing p/q (example) | J |
|---|---|---|
| 1 | 13/1 | 1/91 |
| 2 | 10/3 | 1/70 |
| 3 | 9/4 | 1/63 |
| 4 | 9/5 | 1/63 |
| 5 | 8/5 | 1/56 |
| 6 | 16/11 | 3/154 |

The cutoffs for pq are 26,40,55,55,98,269 respectively, obtained using a candidate and J>=1/49-1/(4pq). Thus the sorted-ratio sum is 34003/360360, not a computation restricted to a few allocations.

**Sharp sorted-path certificate:** the minimum sum of the six consecutive J values under product<=13 is exactly 748018/7219485 (~0.1036109916). It is attained by ratios (9/5)^4,15/13,43/41 in any order, e.g. speeds (333125,599625,1079325,1942785,3497013,4035015,4231845). Those are integers, strictly rising, and the ratio product is 846369/66625<13. This minimizes the Hunter path sum, not the actual safe measure.

Proof: take beta=51/2500=0.0204<1/49. If J<beta, then pq<=(1/4)/(1/49-beta)=30625 and p<=(1/7)/(1/49-beta)=17500. Enumerate reduced pairs with 1<p/q<=13 under both bounds, retaining those J<beta. All other ratios can be replaced by the fictitious (ratio=1,cost=beta), decreasing both product and cost, hence giving a valid lower bound. There are 3891 real weak choices plus the dummy, 20 undominated choices. The dynamic program for six slots discards a state (R,C) iff another has product<=R and sum<=C; future multiplications by positive ratio and additions preserve dominance. It leaves 346 states at slot 6 and the minimum above, realized by actual ratios, proving exactness. With one designated dummy, the five-slot relaxed minimum plus beta is 212269/2047500, strictly greater than the optimum. This accounts for every unknown ratio without extrapolation. Hunter and Fubini then give the corresponding global measure and dead-start bounds; 503's 14/125 remains better for the global measure. Neither supplies an inherited-window choice lemma.

## Common denominator, one actual owner across all marked points

Continue the six-anchor physical first-gap bank at h=2/25. A root B is a six-subset of [1..12]. For scale c and six outside orders m|c, write w=(c/m)u with gcd(u,m)=1, u>0. The physical integer speed is unrestricted apart from the previous bank, so this filter is a relaxation.

For q>=2 take all selected numerators a in [1,floor(q/2)] with 25 min(ab mod q,-ab mod q)>2q for every b in B (when specified, restrict gcd(a,q)=1). Reflection allows taking only one representative. Every point (a+qj)/(cq), j=0..c-1, is strictly good for the six anchors. To exclude a counterexample it is enough to find a marked point outside all six outside bad sets, including equality in the bad test.

For one owner write r=ua mod q, H=floor(2mq/25). The sequence u(a+qj) mod mq ranges through every residue in the class r mod q exactly c/m times, because u is a unit mod m. Its bad count is (c/m)*K(m,q,r), where

    K=max(0,floor((H-r)/q)+1)
      +floor((mq-1-r)/q)-floor((mq-H-1-r)/q).

The two counted bands [0,H] and [mq-H,mq-1] are disjoint. Possible u mod q are exactly the residues coprime to gcd(m,q), by CRT; no other prime of m dividing u is forced. Consequently for the *whole* selected bank A, a single owner has capacity at most (c/m)*max_{gcd(v,gcd(m,q))=1} sum_{a in A} K(m,q,va mod q). This is not the sum of six independently optimized per-point phases, nor can the owner choose different v for different a.

If sum of these capacities for the six owners is less than c|A|, at least one physical marked point survives, regardless of any other constraints. The argument allows coincident choices and ignores actual overlaps, so retained rows are not claims of actual coverings. Use q from 2..80 for reduced numerators, plus the listed composite q up to 420 with all good numerators so that divisors share one phase. 3049 direct exact sheet tests independently checked the formula on arbitrary c,m,q,a,u. The vector dot products in the all-numerator replay use float64 solely for speed: every operand and sum is a nonnegative integer bounded by 128*210, exactly represented, hence no rounding. The only Euclidean comparison uses exact integer distances. Rational denominator tests below are genuinely finite necessary conditions, not a proof of unrestricted Lonely Runner.

Input: [503 bank](https://github.com/eliottcassidy2000/each-problem/blob/054561b6ceee2654b925067b022a3f7b7f59d556/research-ledgers/riemann-math-archive-20261223/503-six-anchor-three-bounded-closed-bank.txt). Reduced-numerator sweep alone leaves 508634/599128 base/order pairs, 832 types and 60 scales. Joint unreduced sweep alone leaves 541712, 841 types and 62 scales. Intersection leaves **493057 pairs, 828 types, 59 scales, maximum 128**, removing 106071 pairs. The two tests are complementary. [New exact bank](https://github.com/eliottcassidy2000/each-problem/blob/62dae4bfbbc5a2ae35c19365427962ddf30ec3a9/research-ledgers/riemann-math-archive-20261223/504-six-anchor-common-grid-bank.txt), SHA256 4ef1d15676bb35f56274b1d144c089bb05afe64c50ea5dde37138e9f560800bc. Same hex root-mask encoding, lexicographic order of six-subsets. No actual infinitary physical cover has been asserted impossible solely because a residue candidate was retained. Next: literal set-cover masks (not capacities) for a fixed shared phase, followed by inter-denominator CRT consistency.

## Three archive lenses and a peer connection

- [Zeckendorf pair automaton with phi² mode](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee): the original finite-state tiling retains boundary states; here the exact Pareto state keeps both spread and cost. Could a comparable finite-state recurrence track the marked numerator sets, rather than their cardinality?
- [A5 Hecke thirteen-element Hilbert basis](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef): finite cone generators describe positivity constraints, not realizable poles. Analogously the weak ratio generators and dummy are a lower-envelope certificate, while the grid capacity bank is only a necessary condition. The common 13 is a numerical adjacency, not equivalence. Can a support-minimal certificate for the grid cover be extracted in the same spirit?
- [13-adic lifted hexagons and split Fermat clocks](https://github.com/eliottcassidy2000/math/commit/d482e07920e6fc5e948768d31ca122e08e67e459): the source distinguishes physical lifts from phase classes; here the factor c/m counts actual lifted points per class, while u modulo q determines the single physical owner. Can a p-adic lift register compress simultaneous grids without confusing carries with congruences? This does not imply anything about the number of Fermat primes.

Supporting layers read: [shared witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md), [13 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md), and [proper coset cover](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md). The present object is a finite positive incidence-cover relaxation, as distinct from the character-cover model in the last source. Its exact operation is projection of one owner to a common residue, preserving its joint capacity but forgetting literal intersections. This suggests a joint-residue lift witness rather than taking independently attainable marginals.

Peer: [seven consecutive phases exact safe width](https://github.com/eliottcassidy2000/each-problem/blob/300d6cbc5dbe0427340fcfdd32156c410fb54ad9/lonely-runner/seven-consecutive-phases-exact-safe-width.md) retains every physical phase in arithmetic progression blocks, whereas the sharp path estimate deliberately discards phases. [13-adic marked wall register](https://github.com/eliottcassidy2000/each-problem/commit/87ea12199a790e94b8b7dc26c2b1fa44515f3115) shows why an all-window normalized-width bound cannot come from only the path sum. A natural next test is whether the exceptional width phases at rational centers can be excluded by the literal common-grid masks.

## Replay

Run in a directory with the input bank saved as final503.out. The following scripts are separate; no Lean kernel result is claimed.

### allocation504.py

```python
from fractions import Fraction as F
from math import gcd
# J formula for bad arc mass alpha=1/7.
def J(p,q):
 k,f=divmod(2*p,14)
 def G(z):return f*(z//14)+min(z%14,f)
 return F(2*q*k+G(p+q)-G(p-q),14*p*q)
# alpha²-1/(4pq) bound, find candidates then exact cutoff
s=F(0)
for j in range(1,7):
 def eligible(p,q):return p>q and p**j<=13*q**j and gcd(p,q)==1
 best=min((J(p,q),p,q) for p in range(2,50) for q in range(1,p) if eligible(p,q))
 cap=int(F(1,4)/(F(1,49)-best[0]))
 for p in range(2,cap+1):
  for q in range(1,min(p,cap//p+1)):
   if eligible(p,q):best=min(best,(J(p,q),p,q))
 print(j,best,cap)
 s+=best[0]
print('sum',s,float(s))

```

### path504.py

```python
from fractions import Fraction as F
from math import gcd
def J(p,q):
 k,f=divmod(2*p,14)
 def G(z):return f*(z//14)+min(z%14,f)
 return F(2*q*k+G(p+q)-G(p-q),14*p*q)
def pareto(states):
 out=[];best=None
 for r,v,path in sorted(states):
  if best is None or v<best:out.append((r,v,path));best=v
 return out
for beta in [F(19,1000),F(1,50),F(203,10000),F(204,10000)]:
 cap=int(F(1,4)/(F(1,49)-beta))
 # also lower bound alpha²-alpha/p gives p <= alpha/(alpha²-beta)
 pc=min(cap,int(F(1,7)/(F(1,49)-beta)))
 rows=[(F(1),beta,())]
 for p in range(2,pc+1):
  for q in range((p+12)//13,min(p,cap//p+1)):
   if gcd(p,q)==1 and J(p,q)<beta:rows.append((F(p,q),J(p,q),((p,q),)))
 bank=pareto(rows);D=[(F(1),F(0),())]
 for j in range(6):
  D=pareto((r*s,v+w,x+y) for r,v,x in D for s,w,y in bank if r*s<=13)
 best=min(D,key=lambda x:x[1]);print(beta,cap,len(rows),len(bank),len(D),best,float(best[1]))

```

### path504c.py

```python
from fractions import Fraction as F
from math import gcd
def J(p,q):
 k,f=divmod(2*p,14)
 def G(z):return f*(z//14)+min(z%14,f)
 return F(2*q*k+G(p+q)-G(p-q),14*p*q)
def pareto(states):
 out=[];best=None
 for r,v,path in sorted(states):
  if best is None or v<best:out.append((r,v,path));best=v
 return out
for beta in [F(204,10000)]:
 cap=int(F(1,4)/(F(1,49)-beta))
 # also lower bound alpha²-alpha/p gives p <= alpha/(alpha²-beta)
 pc=min(cap,int(F(1,7)/(F(1,49)-beta)))
 rows=[(F(1),beta,())]
 for p in range(2,pc+1):
  for q in range((p+12)//13,min(p,cap//p+1)):
   if gcd(p,q)==1 and J(p,q)<beta:rows.append((F(p,q),J(p,q),((p,q),)))
 bank=pareto(rows);D=[(F(1),F(0),())]
 for j in range(5):
  D=pareto((r*s,v+w,x+y) for r,v,x in D for s,w,y in bank if r*s<=13)
 best=min(D,key=lambda x:x[1]);print('plus one unknown',best[1]+beta,float(best[1]+beta));print(beta,cap,len(rows),len(bank),len(D),best,float(best[1]));print('with unknown',min((r,v,x) for r,v,x in D if len(x)<6) if any(len(x)<6 for r,v,x in D) else None)

```

### gridfast504.py

```python
from itertools import combinations
from functools import lru_cache
from math import gcd
from collections import Counter
import numpy as np
B=list(combinations(range(1,13),6))
@lru_cache(None)
def marks(b,q):
 return tuple(a for a in range(1,q//2+1) if gcd(a,q)==1 and all(25*min(a*v%q,(-a*v)%q)>2*q for v in b))
@lru_cache(None)
def count(m,q,r):
 h=2*m*q//25
 return max(0,(h-r)//q+1) + (m*q-1-r)//q-(m*q-h-1-r)//q
# independent direct checks
for m in range(1,50):
 for q in range(2,30):
  for r in range(q):
   assert count(m,q,r)==sum(25*min(j,m*q-j)<=2*m*q for j in range(r,m*q,q))
@lru_cache(None)
def cap(m,q,A):
 return max(sum(count(m,q,u*a%q) for a in A) for u in range(q) if gcd(u,gcd(m,q))==1)
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final503.out') if (z:=line.split())]
orders=sorted({m for _,ms,_ in rows for m in ms})
Q=range(2,81)
masks=np.array([[(mask>>i)&1 for i in range(len(B))] for _,_,mask in rows],dtype=bool)
old=masks.sum();bad={}
cs=np.array([c for c,_,_ in rows])[:,None]
for q in Q:
 A=[marks(b,q) for b in B]
 uniq=list(set(A));idx=np.array([uniq.index(a) for a in A])
 caps={m:np.array([cap(m,q,a) for a in uniq])[idx] for m in orders}
 target=cs*np.array([len(a) for a in A])[None,:]
 total=np.stack([sum(c//m*caps[m] for m in ms) for c,ms,_ in rows])
 killed=masks&(total<target)
 bad[q]=int(killed.sum());masks&=~killed
 print(q,bad[q],int(masks.sum()),flush=True)
f=open('grid504fast.out','w')
for (c,ms,_),r in zip(rows,masks):
 mask=sum(1<<i for i in np.flatnonzero(r).tolist())
 if mask:f.write(f'{c} '+' '.join(map(str,ms))+f' {mask:x}\n')
print('FINAL',old,masks.sum(),sum(r.any() for r in masks),len({c for (c,_,_),r in zip(rows,masks) if r.any()}),bad)

```

### gridjoint504.py

```python
from itertools import combinations
from math import gcd
import numpy as np
B=np.array(list(combinations(range(1,13),6)))
rows=[(int(z[0]),tuple(map(int,z[1:-1])),int(z[-1],16)) for line in open('final503.out') if (z:=line.split())]
orders=sorted({m for _,ms,_ in rows for m in ms})
masks=np.array([[(mask>>i)&1 for i in range(len(B))] for _,_,mask in rows],dtype=bool)
cs=np.array([c for c,_,_ in rows])[:,None]
Q=[6,10,12,14,15,20,21,24,28,30,35,36,40,42,48,60,70,84,90,105,120,140,210,420]
for q in Q:
 a=np.arange(1,q//2+1);u=np.arange(q)
 phase=B[:,:,None]*a[None,None,:]%q
 good=np.all(25*np.minimum(phase,q-phase)>2*q,axis=1)
 r=u[:,None]*a[None,:]%q
 caps={}
 for m in orders:
  h=2*m*q//25
  cnt=np.maximum(0,(h-r)//q+1)+(m*q-1-r)//q-(m*q-h-1-r)//q
  # float64 exact for this small integer dot product, optimized BLAS
  allowed=np.array([gcd(int(z),gcd(m,q))==1 for z in u])
  caps[m]=(good.astype(float)@cnt[allowed].T.astype(float)).max(axis=1).astype(int)
 target=cs*good.sum(axis=1)[None,:]
 total=np.stack([sum(c//m*caps[m] for m in ms) for c,ms,_ in rows])
 killed=masks&(total<target)
 masks&=~killed
 print(q,int(killed.sum()),int(masks.sum()),flush=True)
f=open('grid504joint.out','w')
for (c,ms,_),r in zip(rows,masks):
 mask=sum(1<<i for i in np.flatnonzero(r).tolist())
 if mask:f.write(f'{c} '+' '.join(map(str,ms))+f' {mask:x}\n')
print('FINAL',int(masks.sum()),sum(r.any() for r in masks),len({c for (c,_,_),r in zip(rows,masks) if r.any()}))

```

### gridverify504.py

```python
from random import Random
from math import gcd
rng=Random(504)
N=0
for _ in range(5000):
 m=rng.randint(1,128);c=m*rng.randint(1,12);q=rng.randint(2,420);a=rng.randint(1,q-1);u=rng.randint(1,100000)
 if gcd(u,m)!=1:continue
 r=u*a%q;h=2*m*q//25
 count=max(0,(h-r)//q+1)+(m*q-1-r)//q-(m*q-h-1-r)//q
 actual=sum(25*min((u*(a+q*j))%(m*q),(-u*(a+q*j))%(m*q))<=2*m*q for j in range(c))
 assert actual==c//m*count
 N+=1
print(N,'exact tests')

```

### combine504.py

```python
from hashlib import sha256
def read(p):
 return {tuple(map(int,z[:-1])):int(z[-1],16) for l in open(p) if (z:=l.split())}
a=read('grid504fast.out');b=read('grid504joint.out');c=read('final503.out')
d={k:v&a.get(k,0)&b.get(k,0) for k,v in c.items()};d={k:v for k,v in d.items() if v}
s=''.join(' '.join(map(str,k))+f' {v:x}\n' for k,v in d.items())
open('final504.out','w').write(s)
print('FINAL',len(d),len({k[0] for k in d}),max(k[0] for k in d),sum(v.bit_count() for v in d.values()),len(s),sha256(s.encode()).hexdigest())

```

