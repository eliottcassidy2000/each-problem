# Transfer 722 — sharp all-prime one-replacement shell rigidity and exact radius-two counts

Source [S128c92 HYP-7995](https://github.com/eliottcassidy2000/math/commit/cadba9d4450dc47c596001aa949a39ed9d95f026): its attempted exhaustive census at p≥307 did not complete, while randomized greedy minimalization sampled many covers near AP/GW. The reported capture–recapture estimates were explicitly limited to the greedy-reachable space. A small number of repeats in a nonuniform sampling distribution cannot establish the size of the full improper set, and the source's word “confirmed” is not a proof of eventual collapse. This session replaces the radius-one portion with an exact all-prime theorem and gives literal normalized counts for the radius-two portion.

Let A={1,...,13}, G={1,...,11,13,24}, p≥41 prime. A folded speed set is improper if no j/p has all distances ≥1/14. The orbit is by nonzero scalar multiplication, independent sign folding, and permutation. Say an orbit lies within radius k of the two founders if some representative differs from A or G by at most k substitutions. These are size-13 covers (not necessarily inclusion-minimal at every p).

**Theorem.** At every prime **p>2339** the radius-one improper shell consists exactly of the two founder orbits. This threshold is sharp: at p=2339 the F3 family {1,...,11,13,36} is a third orbit within radius one. No claim about radius≥2 or unrestricted orbits follows from this theorem.

## 1. Consecutive physical witnesses force a bounded replacement speed

Fix one of the 26 deletion cores C obtained by removing a single speed from A or G. The continuous safe set of C for clearance ≥1/14 is a finite union of rational intervals. Let w be the length of its longest interval (positive in every one of these cores, as independently computed by exact intersections).

At p>14, no phase of a nonzero speed on the grid can equal the threshold. If appending a folded speed x (1≤x≤(p−1)/2, x not in C) makes the enlarged tuple improper, every integer j in a physical core-safe grid run must have fold(jx mod p)≤floor(p/14). For a run containing L consecutive sites, represent each residue in [−floor(p/14),floor(p/14)]. If L≥2 its successive differences are congruent to x mod p and have absolute value at most 2floor(p/14)<p/7. Since x≤p/2, the only possible difference is x itself (x−p has magnitude≥p/2). Thus the progression cannot wrap, and

    (L−1)x < p/7.

The longest continuous interval contains a grid run with L≥p w−1. For p≥4/w, L−1≥p w/2, and hence x<2/(7w). We can now check a **fixed finite integer replacement list** independent of the large prime. This simple run constraint is stronger than inspecting area alone because the surviving points are consecutive in physical grid order.

## 2. Exact tail calculation

For all 26 cores compute w, bound x by floor(2/(7w)), enumerate x outside the core, and intersect the full candidate's rational safe intervals. For a candidate with positive widest interval v, any p≥ceil(1/v) has a grid witness. (Open versus closed endpoints does not matter at p>14.) Exactly the 26 restorations of the original removed speed and the two substitutions A−12+24 and G−24+12 have no positive-width safe interval on this bounded list. The complete scan tests **659 candidates**.

The largest tail cutoff comes from A−6: w=5/1848 gives x≤105, positivity begins in the run argument at p≥1479, and its smallest positive full width is 2/5313 at x=69. This yields p≥2657. The other tightest core is A−12 = G−24, w=1/245, minimum positive full width 1/2520 at x=36. All other thresholds are smaller. Thus for all p≥2657 the only radius-one orbits are A/G.

Independently check all **372 primes 41..2657**. For each actual safe grid run of each core use the sharper inequality x<p/[7(L−1)] whenever the run has length at least 2, then check its entire safe grid against each possible x. This requires 149,162 exact replacement checks; among the prime rows 242 have an additional orbit. The final nonfounder occurs at p=2339, namely the F3 replacement x=36 of the common core A−12=G−24. No additional orbit survives in the finite remainder beyond 2339 or in the analytic tail. This proves the sharp onset (for radius at most one only). The sample shell need not become monotone before the permanent onset: p=1201 has no extra radius-one orbit, but p=1601 does.

## 3. Radius-two exact local census

A two-mark search need not enumerate arbitrary 13-sets. Inverse tile indices for speeds give masks for bad grid numerators. Remove a named pair from a founder, forming the uncovered set U. Every new pair must jointly cover U; after one replacement u, if its residual has more than floor(p/14) points the branch is dead. Otherwise the second replacement must cover one fixed remaining point and the full residual. Enumerate every legal ordered-increasing replacement pair. Canonicalize each resulting set of 13 speeds by the minimum folded sorted tuple over all scalars. Since the lexicographic minimum begins with 1, only the 13 scalars taking one chosen speed to 1 need evaluation. Include the one-mark and zero-mark passes and keep the minimum radius per orbit.

|p|radius 0|radius 1 (additional)|radius 2 (additional)|
|---:|---:|---:|---:|
|211|2|214|1827|
|223|2|27|55|
|251|2|9|81|
|263|2|7|18|
|293|2|22|26|
|307|2|20|8|
|331|2|23|19|
|349|2|5|5|
|397|2|31|70|
|457|2|4|2|
|467|2|7|7|
|503|2|6|2|
|601|2|1|0|
|701|2|9|7|
|809|2|4|2|
|1009|2|1|0|
|1201|2|0|0|
|1601|2|1|0|
|1999|2|1|0|
|2339|2|1|0|
|2341|2|0|0|
|2503|2|0|0|
|2657|2|0|0|

This is an **exhaustive census restricted to the radius-two shell**, not an estimate of all minimal covers. It shows genuine local thinning, but with substantial prime-to-prime fluctuations (and p=397 has 103 total local orbits). In particular it replaces extrapolation from the source's “all sampled size13” observation by exact named orbit counts on an explicitly specified fraction of the search space. The sample sizes in the source are raw minimal cover counts, not normalized orbit counts, so the numbers are not directly comparable. A low capture–recapture estimate can coexist with an arbitrarily large missed tail: append many tiny-probability outcomes and compensate with a small reduction of the original probabilities, making the observed sample likelihood arbitrarily close. The old sampling measure was not uniform. Nothing here bounds the number of orbits outside radius two.

## 4. Three new cross-archive lenses

* [Oracle S2 Zeckendorf RLL encoder](https://github.com/eliottcassidy2000/math/commit/2d6ddad7324ae78f7422d5b311dce27bbe40bf18): a local legal run constrains the whole codeword. The marked consecutive safe grid run here is an actual arithmetic restriction on the new step, not a statistical density.
* [S539 circle-section chip-firing](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6): instead of comparing occupancies alone, we keep which consecutive sections of the numerator line are actually occupied. Does the successor graph for two foreign steps have a bounded-run language forcing short resonances?
* [S198 dominant-gap burden](https://github.com/eliottcassidy2000/math/commit/5a347221e32dd397ffcb91439f68a299db9ed1b8): a large literal gap separates additive blocks. The longest safe interval is the dual restriction here, preventing a putative wrap between consecutive bad residues.
* Gauss's [all-height single-replacement real density](https://github.com/eliottcassidy2000/each-problem/commit/9560b973dbe70a3ef58a7d1a555e81cea75d721b) supplies a close confirmation of the real GW exception. The new step treats **finite-field grid-only aliases** of both founders, and the F3 orbit at p=2339 survives even though its real maximum exceeds 1/14. That is precisely why a real-only single-replacement result is insufficient for the level-one sieve.

Supporting searches one replacement (abstract-structures), 2339 (numerology), phase run (translations) found no indexed hits. Next prove an effective radius-two cutoff via joint run occupancy rather than a brute force over all primes. None of these results independently establishes the full 14-runner theorem or global two-orbit shell.

## 5. Replay: analytic tail

Save the following as rigid.py.

```python
from fractions import Fraction as F
from math import lcm
A=set(range(1,14));G=set(range(1,12))|{13,24}
def safe(V):
 Q=14*lcm(*V)
 L=[(0,Q)]
 for v in sorted(V):
  d=Q//(14*v)
  B=[((14*j+1)*d,(14*j+13)*d) for j in range(v)]
  # each list sorted disjoint, use two pointer
  N=[];i=j=0
  while i<len(L) and j<len(B):
   a,b=L[i];c,e=B[j];l=max(a,c);r=min(b,e)
   if l<=r:N.append((l,r))
   if b<e:i+=1
   else:j+=1
  L=N
 return [(F(l,Q),F(r,Q)) for l,r in L]
def width(L):return max((b-a for a,b in L), default=F(0))
def ceil(x):return -(-x.numerator//x.denominator)
overall=0;tot=0;zeros=[]
for group,B in [('AP',A),('GW',G)]:
 for lost in sorted(B):
  C=B-{lost};L=safe(C);w=width(L);assert w>0
  start=ceil(4/w)
  H=(F(2,7)/w).__floor__()
  m=F(1);arg=None;n=0
  for x in range(1,H+1):
   if x in C:continue
   s=width(safe(C|{x}));n+=1
   if not s:zeros.append((group,lost,x));continue
   if s<m:m=s;arg=x
  cut=max(start,ceil(1/m));overall=max(overall,cut);tot+=n
  print(group,lost,w,'x<=',H,'p start',start,'min width',m,'at',arg,'cut',cut)
print('overall',overall,'tests',tot,'zeros',zeros)

```

## 6. Finite one-replacement cutoff

Run next to rigid.py (the import executes the preceding definitions only).

```python
from math import isqrt
from fractions import Fraction as F
exec(open('rigid.py').read().split('overall=')[0])
def fold(x,p):x%=p;return min(x,p-x)
def canon(V,p):return min(tuple(sorted(fold(pow(v,-1,p)*w,p) for w in V)) for v in V)
C=[(name,lost,B-{lost},safe(B-{lost})) for name,B in [('AP',A),('GW',G)] for lost in sorted(B)]
rows=[];witnesses=[];checks=0
for p in range(41,2658):
 if any(p%d==0 for d in range(2,isqrt(p)+1)):continue
 h=(p-1)//2;d=p//14
 CA=canon(A,p);CG=canon(G,p);E=set()
 for name,lost,B,L in C:
  runs=[(ceil(p*a),(p*b).__floor__()) for a,b in L]
  U=sorted({r for l,r0 in runs if l<=r0 for r in range(l,r0+1)})
  D=max((r-l for l,r in runs),default=0)
  H=min(h,p//(7*D)) if D>0 else h
  for x in range(1,H+1):
   if x in B:continue
   checks+=1
   if all(fold(x*r,p)<=d for r in U):
    k=canon(B|{x},p)
    if k not in (CA,CG):
     E.add(k);witnesses.append((p,name,lost,x))
 rows.append((p,len(E)))
print('prime rows',len(rows),'checks',checks,'last extra',max(p for p,n in rows if n),'nonzero rows',sum(n>0 for p,n in rows))
print('last 20',[(p,n) for p,n in rows if n][-20:])
print('last witnesses',witnesses[-10:])

assert max(p for p,n in rows if n)==2339
assert len(rows)==372
```

## 7. Exact radius-two bank

```python
from itertools import combinations
from collections import Counter
from math import isqrt
A=frozenset(range(1,14));G=frozenset(range(1,12))|{13,24}
def fold(x,p):x%=p;return min(x,p-x)
def canonical(V,p):
 # for min tuple, first coordinate 1 forced; only try scalars sending one element to +/-1
 return min(tuple(sorted(fold(pow(v,-1,p)*w,p) for w in V)) for v in V)
def build(p):
 h=(p-1)//2; d=p//14
 T={v:sum(1<<(fold(j*pow(v,-1,p),p)-1) for j in range(1,d+1)) for v in range(1,h+1)}
 return h,d,T,(1<<h)-1
def near(p,kmax=2):
 h,d,T,F=build(p)
 S={};R={};raw={}
 for name,B in [('AP',A),('GW',G)]:
  E=[v for v in T if v not in B]
  for k in range(kmax+1):
   hit=0
   for D in combinations(sorted(B),k):
    U=F
    for i in B.difference(D):U &= ~T[i]
    if not U:
     R.setdefault((name,k),[]).append((D,()))
    if k>=1:
     for u in E:
      if not (U&~T[u]) and k>=2:
       R.setdefault((name,k),[]).append((D,(u,)))
    if k==0:
     C=[()] if not U else []
    elif k==1:C=[(u,) for u in E if not U&~T[u]]
    elif k==2:
     # every pair covering U has a least uncovered point contained in one chosen tile
     C=[]
     for i,u in enumerate(E):
      M=U&~T[u]
      if not M:C.extend((u,v) for v in E[i+1:]);continue
      if M.bit_count()>d:continue
      l=M&-M
      C.extend((u,v) for v in E[i+1:] if T[v]&l and not M&~T[v])
    for X in C:
     V=B.difference(D)|set(X);hit+=1;key=canonical(V,p)
     S[key]=min(S.get(key,99),k)
   raw[name,k]=hit
 return Counter(S.values()),raw,R
if __name__=='__main__':
 for p in [211,223,251,263,293,307,331,349,397,457,467,503,601,701,809,1009,1201,1601,1999,2339,2341,2503,2657]:
  c,raw,R=near(p)
  print(p,dict(c),raw,'short',[(i,len(x)) for i,x in R.items()], flush=True)

```
