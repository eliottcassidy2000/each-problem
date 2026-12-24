# Transfer 222/5047 — sharp first failure of the low-M safe-peel dichotomy

Source [Klein S308 / HYP-6710](https://github.com/eliottcassidy2000/math/commit/e1e3e7ffdceb0fe6f999836f704f6a057bf6404d) proposes that every covering 13-speed body with M<.15 either has at least 10 speeds in [1,14] or is M-preserving safe-peel-reducible, based on 250 targeted examples. This universal structural alternative is false. We give the exact first height and all counterexamples at that height, plus the first failure of the more generous nine-small version. No general LRC assertion is made.

## 1. Exact simultaneous deletion ledger

For W a finite positive integer speed set, M(W)=max_t min_{w in W}||wt||. A speed w is safely peelable at some maximizer of W-minus-w iff M(W-minus-w)=M(W). Both implications follow immediately from monotonicity and compactness. In particular testing only one chosen maximizer can miss equality, so we use the exact maxima.

At a positive local maximum of the lower envelope, either an active tent has a peak j/(2w), or two opposing active affine slopes of distinct speeds meet at j/(a+b). Otherwise all active slopes have a common nonzero sign and the envelope is increasing in one direction. The endpoints 0 and 1/2 are covered by symmetry (0 has zero). Thus enumerate every numerator 1 <= j <= d/2 for each denominator d=2w or a+b. Do NOT skip noncoprime j,d: a genuine candidate can reduce to a denominator not in the bank. This was caught before publication and changed the census.

The parent candidate bank contains the candidate bank for every deletion. At each time read the first and second smallest distances. Only deletion of a unique minimum changes the value: it replaces the first by the second. For tied minima the second equals the first. Thus all deletion maxima are obtained in *one* pass by accumulating the parent's first minimum and per-label second minima, then taking the maximum with the parent value. This is an exact deletion-deck algorithm, not a heuristic score read.

## 2. First obstructions

Outside the at-least-ten-small tile, a 13-set requires at least 4 speeds above 14; hence maximum >=18. At maximum 18, it must contain 15,16,17,18 and exactly 9 distinct elements of [1,14]. There are binom(14,9)=2002 candidates. Exactly 126 are primitive and divisor-covering (each q=2,...,14 divides some member); 97 have M<3/20. Exactly **four** of those are irreducible.

All share block [10,18]. Their remaining four speeds, M, and least deletion maximum:
 
    {1,2,3,4}: M=1/12, min deletion M=2/21
    {1,2,3,8}: M=2/23, min deletion M=2/21
    {1,2,4,6}: M=1/11, min deletion M=2/21
    {1,2,6,8}: M=1/11, min deletion M=1/10

All are strictly lonely at level 1/14; all thirteen constraints are necessary to preserve the exact value. For example the first body's reflected optimum 5/24 gives 1/12, and full exact deletion profile in increasing speed order is
1/10,2/21,1/7,1/9,2/19,2/19,4/31,2/13,1/7,2/15,1/8,2/17,1/9.

The older mac-mini S103 uses >=9 small speeds as one of a larger collection of tiles (including shadow, not just safe peel). Even the nine-small/safe-peel *two-way* alternative fails: first possible height 19, and the full census gives:

    max  primitive covering with <9 small | M<.15 | irreducible among these
    19           84                           55       0
    20          918                          655       2
    21         1983                         1294      11

The two first examples at 20 share [10,18] union {20}, with remaining speeds {2,3,4} or {2,4,6}; both have M=1/11 at 1/22, minimum deletion M=1/10, and only eight speeds <=14. The eleven at 21 are also listed by the replay. These refute safe-peel/near-AP rigidity, not the larger multi-tile conjunction in S103 (some may be covered by other routes).

A distinctly spread example W={1,6,7,8,10,13,14,16,19,20,22,24,27} has only seven speeds <=14, M=4/41 at t=11/41, least deletion maximum 3/29. The strict gap is 7/1189, not a numerical tie.

## 3. Private-witness and perturbation consequence

For any W with strict deletion gap g=min_w M(W-minus-w)-M(W)>0, at every threshold tau strictly between M(W) and M(W)+g the closed allowed sets have empty full intersection, but deleting any single one makes it nonempty. For each w, a maximizing deletion time is a private bad-tooth witness (all other constraints strictly exceed tau, the omitted one is <tau). Because removing more constraints cannot lower M, **no nonempty deletion sequence** can preserve the full value. These are minimal covers by bad arcs at threshold tau, not necessarily at 1/14. This transfers the archive's private divisor-obligation idea to literal physical times; the two predicates need not coincide.

If each runner is given a phase error of circle distance at most epsilon, every parent and deletion M changes by at most epsilon (distance to nearest integer is 1-Lipschitz, as are min and max). Thus the deletion gap persists for epsilon<g/2. The height-18 first example has g=1/84; the height-27 example g=7/1189. This is a robust obstruction to any claimed universal safe-peel dichotomy, not an inhomogeneous general theorem.

## Cross-session lenses

* [Mac-mini S103 THM-753](https://github.com/eliottcassidy2000/math/commit/9a33674b10e73f9b3f8dcaa68dce91c0ba8424bc): the safe-peel lemma itself is correct; it is the sampled rigidity extrapolation, not the lemma, that fails.
* [Codex S5 private obligations](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e): a private q-divisibility obligation is different from the private bad-time witness; the latter is the exact minimality condition at tau.
* [KPS S10 uniquely Hamiltonian deletion law](https://github.com/eliottcassidy2000/math/commit/a827e6fbb7858b0d38bec6c4c3fd9405ef1f0caa): the actual deletion card, not a scalar parent, determines the survival count. Analogy only; no Hamiltonian statement is used here.
* [Peer Newton deletion tomography](https://github.com/eliottcassidy2000/each-problem/commit/87c7ac5b6b81645e8858fa45b91d2750b224d663) unmixes normalized run types using induced card size. Here first/second ranks at each physical time unmix named deletion maxima from the parent sweep.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) suggests the private witness as minimality certificate; [numerology](https://github.com/eliottcassidy2000/numerology) distinguishes why 18 and 21 are physical height cutoffs, not unexplained coincidences; [translations](https://github.com/eliottcassidy2000/translations) motivates explicit cover/deletion equivalence with threshold fixed. This is a finite countercensus, not a refutation of the conjectured LRC floor.

## Exact replay

```python
from fractions import Fraction as Q
from itertools import combinations
from math import gcd
def peakbank(W):
 ds={2*w for w in W}|{a+b for a,b in combinations(W,2)}
 return {(a,d) for d in ds for a in range(1,d//2+1)  }
def ledger(W):
 W=tuple(W);M=Q(0);p=None;D=[Q(0)]*len(W);T=[None]*len(W)
 for a,d in peakbank(W):
  x=[min((a*w)%d,(-a*w)%d) for w in W]
  first=min(x);i=x.index(first);second=min(x[:i]+x[i+1:])
  if first*M.denominator>M.numerator*d:M=Q(first,d);p=Q(a,d)
  if second*D[i].denominator>D[i].numerator*d:D[i]=Q(second,d);T[i]=Q(a,d)
 for i in range(len(W)):
  if D[i]<M:D[i]=M;T[i]=p
 return M,p,D,T
def iscov(W):return gcd(*W)==1 and all(any(w%q==0 for w in W) for q in range(2,15))
found=[];count=low=0
for S in combinations(range(1,15),9):
 W=S+(15,16,17,18)
 if not iscov(W):continue
 count+=1;M,p,D,T=ledger(W)
 if M>=Q(3,20):continue
 low+=1
 if min(D)>M:
  print(W,M,p,list(zip(W,D,T)))
  found.append(W)
w=(1,6,7,8,10,13,14,16,19,20,22,24,27)
m,p,D,T=ledger(w)
assert m==Q(4,41) and min(D)==Q(3,29)
print('height27',m,p, min(D)-m)
assert (count,low,len(found))==(126,97,4)
print('census',count,low,len(found))
for N in (19,20,21):
 n=low=irr=0;found=[]
 for S in combinations(range(1,N),12):
  if sum(w<=14 for w in S)>=9:continue
  W=S+(N,)
  if not iscov(W):continue
  n+=1;m,p,D,T=ledger(W)
  if m>=Q(3,20):continue
  low+=1
  if min(D)>m:
   irr+=1;found.append((W,m,p,min(D)))
 assert (n,low,irr)=={19:(84,55,0),20:(918,655,2),21:(1983,1294,11)}[N]
 print('below-nine',N,n,low,irr,found)

```
