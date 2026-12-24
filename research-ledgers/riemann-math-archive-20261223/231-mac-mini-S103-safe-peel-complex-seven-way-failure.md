# Transfer 231 — the safe-peel complex is not a matroid; seven-way first failure

Source [mac-mini S103](https://github.com/eliottcassidy2000/math/commit/9a33674b10e73f9b3f8dcaa68dce91c0ba8424bc), [THM-753](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-753-safe-peel-reduction-to-irreducible-cores.md). The elementary M-preserving reduction stands. The reported ~98% and coverage by tiles are empirical. We replace repeated arbitrary deletion choices with a literal finite hypergraph and an exact all-subset max transform.

## 1. Safe deletion complex

For distinct positive speeds V, let m=M(V)>0. A proper deletion D⊂V is safe if M(V\D)=m. Because removing constraints can only increase M, the safe sets form a downward-closed complex, and every ordering of a safe deletion is M-preserving at every prefix. But maximal safe deletions need not have the same size.

For each t, form its bad mask B(t)={v∈V: ||vt||≤m}. These masks are nonempty. A proper deletion D raises M strictly iff some B(t)⊆D: all remaining speeds then exceed m, and conversely an improving optimizer gives such a mask. Therefore the inclusion-minimal bad masks are exactly the minimal nonfaces of the safe deletion complex. A retained set is M-preserving iff it hits every such mask. The irreducible terminal cores are its inclusion-minimal transversals. In particular a speed is individually irremovable iff its singleton is a minimal bad mask, not merely because it is active at one chosen maximum.

The mask bank needs only the threshold events (j+m)/v and (j+1−m)/v. On the intervening open intervals every indicator is constant. At a threshold endpoint the weak bad mask includes both neighboring open masks, so no new minimal mask is gained. Sort all endpoints, reflect to [0,1/2], toggle the named bit at each crossing, and take minimal masks. Simultaneous events are processed together. At m=1/2 every mask is the entire V, so every proper deletion is safe. This is an exact O(H log H) event sweep where H=Σ v, before mask minimization. It is distinct from the archive's finite rational-clock obligation bank: here the full threshold, not just selected clocks, is encoded.

Independently one may use the full parent peak bank t=a/d where d=v+w (including v=w) and reflect into (0,1/2]. Every nonempty subset optimum is represented because a positive maximum of the tent minimum has two opposite slopes binding or a single tent apex. The two finite constructions yield the identical minimal mask bank, verified below.

## 2. The earliest primitive covering order already fails exchange

Use the covering row V=[2,14] with 13 speeds and m=1/8. (This is the earliest possible maximum height for a 13-speed row blocking q=8,...,14.) The exact 20 minimal nonfaces are

- singletons: {2},{14};
- pairs: {5,10},{6,12},{9,10},{3,6},{10,11},{4,11},{11,12},{8,9},{4,8},{7,8};
- triples: {4,9,13},{3,10,13},{5,6,11},{5,7,12},{6,7,13},{3,7,10},{3,8,11},{5,8,13}.

The numbers of safe deletion sets by size 0,...,6 are (1,11,45,80,58,16,1). There are 26 distinct minimal retained terminal cores: 1 of size 7, 10 of size 8, 13 of size 9, and 2 of size 10. For instance (2,4,6,8,10,12,14) and (2,3,4,7,9,10,11,12,13,14) both have M=1/8 and every further deletion raises M. Their complements are maximal safe deletions of sizes six and three. Hence the safe-deletion complex fails the matroid exchange axiom and any greedy peel rule can be order-dependent in its terminal size. This does not affect the valid one-safe-peel reduction.

## 3. Seven-way collective failure

Among all 966 primitive covering 13-rows of maximum height 14 through 18, the distributions of *maximum minimal-nonface size* are exactly

| height | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---:|---:|---:|---:|---:|---:|---:|---:|
|14|3|2|2|0|0|0|0|
|15|3|10|6|2|0|0|0|
|16|9|32|30|9|4|0|0|
|17|20|57|65|31|8|0|1|
|18|49|206|219|144|44|8|2|

At height 17 the unique row with order-seven obstruction is V=[5,17], with M=5/22. The minimal nonface D={6,7,8,9,14,15,16} is literal: retain C={5,10,11,12,13,17} and M(C)=4/15. Restoring any one member of D to C gives exactly M=5/22. By monotonicity every proper subset of D is therefore safe, while the seventh deletion increases M. So even a decoder checking every group of at most six deletions cannot in general infer the seventh from local safe flags. The claim is about one full-support failure, not a proof that the entire six-deck cannot reconstruct V by other means. These rows are genuinely lonely and no unrestricted LRC result is asserted.

## 4. Max-zeta gives the entire deletion landscape in one pass

For each time in the parent peak bank, sort the n runner distances. Record (P_i,z_i) where P_i is the mask of the first i ordered names and z_i is the distance of the next name. Any deletion containing P_i leaves all remaining distances at least z_i at that time. Conversely for a given proper deletion D, the prefix ending just before its first retained name is contained in D and reads that exact distance. Set A[P] to the maximum z recorded with that prefix, or zero if never recorded. The ordinary subset-zeta transform over the max semiring yields

    M(V\D) = max_{P⊆D} A[P].

The candidate-bank completeness argument establishes equality for every proper subset. Thus the entire deletion landscape is O(T n log n+n 2^n) arithmetic operations, T the number of candidate times, rather than recomputing each subset's envelope from scratch. Store an attaining time with each maximum if desired. Ties in the distance sort are harmless: a prefix may delete some tied minima, but the next equal value remains valid. This generalizes the single-deletion second-minimum ledger from transfer 222.

## 5. Peer continuation and archive lenses

[Ramanujan's independent per-peak criterion](https://github.com/eliottcassidy2000/math/blob/e59d407461e8cd0e05c67d62b0efbad1bfee26d9/research/ramanujan-lrc-single-tail-eventual-monotonicity-independent-peak-test.md) answers the previous transfer's question: to decide eventual monotonicity, for each top peak i put d_i=min of its slopes, d_*=min_i d_i, and q_i=denominator of w t_i. The leading deficit is constant exactly when d_i max(0, μ−floor(q_i/2)/q_i) ≥ μ d_* for every i. Taking the minimum over all residues commutes with the minimum over peaks; an aligned minimum-slope chart supplies equality at all residues. When μ≤1/3 this is equivalent to every top peak being aligned. No joint CRT enumeration is needed for that extremal minimum, whereas simultaneous deletion really does need a joint mask. This is peer's proved criterion and 28,088 synthetic checks, not our independent verification of their census.

Three fresh archive links:
* [Obligation hypergraph with private pivots](https://github.com/eliottcassidy2000/math/commit/70e7729f4082c794a282d2169e4a73c8bcee1c48) — the old clock-cover incidence is a finite necessary bank; the exact threshold sweep gives the full dual hitting-set complex for deletions.
* [Odd-cycle packing matroid boundary](https://github.com/eliottcassidy2000/math/commit/734f84508b788f9e620f1999cd34c6928a87d513) — a separate exchange failure. The explicit nonpure safe complex prevents treating the peel order as a matroid basis selection.
* [Tournament packing/covering and QR triangle design](https://github.com/eliottcassidy2000/math/commit/25499c447d4414779c8a55daf07b85430b903eae) — a design certificate based on pair incidence cannot silently replace a higher-order named forbidden-face test. This is an analogy, not a tournament realization of the deletion complex.

Peer [all-budget common deletion DP](https://github.com/eliottcassidy2000/each-problem/commit/5c5a66fc7dfbb396a43c41ae1938682beea2ba91) likewise retains actual omitted groups before optimizing budgets; [seven-adic occupancy envelope](https://github.com/eliottcassidy2000/each-problem/commit/ddc095dc7005394adf4f0fc3ee2831a9f61fae77) handles another actual joint mask, with a different objective.

Abstract-structures: clutter dualization, downward-closed deletion sets, max semiring transform. Numerology: 7 is the first large collective failure order at height 17, not the number of runner valuation layers. Translations: exact equivalence between threshold coverage and hitting every open-cell bad mask. Next target: sharp maximum minimal-nonface size for 13 speeds, and whether a low-margin bound such as M<0.15 limits the obstruction order.

## Exact replay

966 independent comparisons of event-sweep and full-peak construction; 24,573 safe-set decisions by independent max-zeta; 300 direct subset optimum controls and literal retained witnesses.

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
from collections import Counter
def bank(V):
 return [(a,d) for d in {2*v for v in V}|{v+w for v,w in combinations(V,2)} for a in range(1,d//2+1)]
def opt(V):
 m=F(0)
 for a,d in bank(V):
  z=min(min(v*a%d,-v*a%d) for v in V)
  if z*m.denominator>m.numerator*d:m=F(z,d)
 return m
def minimal(S):
 out=[]
 for b in sorted(set(S),key=lambda x:x.bit_count()):
  if not any(a&b==a for a in out):out.append(b)
 return set(out)
def exact_masks(V,m):
 return minimal(sum(1<<i for i,v in enumerate(V) if min(v*a%d,-v*a%d)*m.denominator<=m.numerator*d) for a,d in bank(V))
def sweep(V,m):
 allbits=(1<<len(V))-1
 if m==F(1,2):return {allbits}
 ev={}
 for i,v in enumerate(V):
  for j in range(v):
   for t in [(j+m)/v,(j+1-m)/v]:
    if 0<t<F(1,2):ev[t]=ev.get(t,0)^(1<<i)
 masks=[allbits];b=allbits
 for t in sorted(ev):b^=ev[t];masks.append(b)
 return minimal(masks)
def safe_complex(V,E):
 n=len(V);A=(1<<n)-1;bad=bytearray(1<<n)
 for b in E:
  s=A^b;j=s
  while True:
   bad[b|j]=1
   if not j:break
   j=(j-1)&s
 facets=[d for d in range(1<<n) if not bad[d] and all(bad[d|1<<i] for i in range(n) if not d>>i&1)]
 return Counter(d.bit_count() for d in range(1<<n) if not bad[d]),Counter(n-d.bit_count() for d in facets)
def cov(V):return gcd(*V)==1 and all(any(v%q==0 for v in V) for q in range(8,15))
for H in range(14,19):
 count=Counter();nonpure=0
 for S in combinations(range(1,H),12):
  V=S+(H,)
  if not cov(V):continue
  m=opt(V);E=sweep(V,m);assert E==exact_masks(V,m)
  count[max(x.bit_count() for x in E)]+=1
  if H==14 and len(safe_complex(V,E)[1])>1:nonpure+=1
 print(H,dict(sorted(count.items())),nonpure)
V=tuple(range(2,15));m=opt(V);E=sweep(V,m)
print('V14 f-vector and terminal cores',safe_complex(V,E))
for C in [(2,4,6,8,10,12,14),(2,3,4,7,9,10,11,12,13,14)]:
 assert opt(C)==m and all(opt(tuple(x for x in C if x!=v))>m for v in C)
V=tuple(range(5,18));D=(6,7,8,9,14,15,16);m=opt(V)
C=tuple(v for v in V if v not in D)
print('V17 sevenfold',m,D,C,opt(C))
for v in D:
 print('keep',v,opt(tuple(sorted(C+(v,)))))
 assert opt(tuple(sorted(C+(v,))))==m
assert opt(C)>m
def max_zeta(V):
 n=len(V);A=[F(0)]*(1<<n)
 for a,d in bank(V):
  vals=sorted((min(v*a%d,-v*a%d),i) for i,v in enumerate(V))
  mask=0
  for z,i in vals:
   A[mask]=max(A[mask],F(z,d));mask|=1<<i
 for i in range(n):
  for D in range(1<<n):
   if D>>i&1:A[D]=max(A[D],A[D^(1<<i)])
 return A
import random
rng=random.Random(103)
for V in [tuple(range(2,15)),tuple(range(5,18)),(2,3,4,6,7,9,10,11,12,13,14,15,16)]:
 A=max_zeta(V);m=opt(V);E=sweep(V,m)
 assert all((A[D]==m)==(not any(e&D==e for e in E)) for D in range((1<<len(V))-1))
 for D in rng.sample(range((1<<len(V))-1),100):
  assert A[D]==opt(tuple(v for i,v in enumerate(V) if not D>>i&1))
print('max-zeta: 24,573 safe decisions + 300 direct subset optima')

```
