# Transfer 374 — S316: sharp fragmentation and exact two-grid phase penalties

Source [Klein S316, THM-924/925 and FragmentationLemma.lean](https://github.com/eliottcassidy2000/math/commit/4e050d8702a77a1bd6b6cbb40ac84f3f93a12193). **Attribution correction:** S316 itself already proved the skew reciprocity and d-moment identities from transfers 372–373 and the n=8 census. Those transfers are independent reproofs, not priority claims; the new n=9 exhaustive census and strong nonconverse wrapper were genuine extensions of this source. The source reports a sorry-free Lean fragmentation proof (not recompiled here). Its bound is (Lw+1)·(2λ/w); the flaw in counting arcs is that two edge arcs can intersect. We extend the actual measure inequality, not its flawed proof plan.

## 1. Exact one-grid fragmentation

Let b=2λ with 0<b<1; B_w={t: ||wt||<b/2}. Let w positive integral, L≥0 and write wL=q+r, q=floor(wL), 0≤r<1. Write M_w(c) for the measure of B_w∩[c−L/2,c+L/2]. Then
```
max M_w = (bq + min(b,r))/w = U_w,
min M_w = (bq + max(0,b+r−1))/w.
```
Cut q whole periods, leaving one arc of normalized length r centered at wc+q/2 on the unit circle. The other arc centered at zero has length b. This gives both extrema, including periodic endpoints. If r=0 the measure is independent of c. Define d_w=||wc+q/2||, δ_w=|b−r|/2, η_w=min(b,r,1−b,1−r). For 0<r<1 the exact loss from its maximum is
```
U_w−M_w(c) = min(η_w, max(0,d_w−δ_w))/w.
```
This follows from containment until the smaller arc starts sliding out of the larger, then linear intersection loss until the overlap hits its unavoidable minimum max(0,b+r−1). Endpoint inclusion is immaterial to measure.

In particular U_w−bL≤b(1−b)/w, with equality at r=b. This replaces the archived slack b/w by b(1−b)/w for **every** interval and all w. A cover by j such bad grids necessarily has
```
L(1−bj) ≤ b(1−b) sum_i 1/w_i.
```
At radius 1/13 this saves the factor 11/13; there is also the sharper r-specific sum. This is a necessary local covering budget, not an unrestricted Lonely Runner proof. The old LRC proof is not modified.

## 2. Exact optimum of two simultaneous grid masses

For distinct w,v let g=gcd(w,v), a=w/g, h=v/g, and use q_w,r_w,δ_w,η_w above. If either fractional remainder is zero, the sum's max is the sum of its maxima. Otherwise define
```
Δ=max(0, ||(h q_w−a q_v)/2|| − h δ_w − a δ_v),
E=min(gΔ/(wv), η_w/w, η_v/v).
```
Then the **exact** maximum over a common physical midpoint is U_w+U_v−E. In particular if the parity h q_w−a q_v is even, maxima are compatible. If it is odd, they are compatible iff hδ_w+aδ_v≥1/2. This is the signed phase that the two marginal fragmentation maxima forget.

Proof: write signed centered errors e_w,e_v in [−1/2,1/2]. Eliminating the midpoint gives
```
h e_w−a e_v ≡ (h q_w−a q_v)/2 mod 1.
```
Conversely any such error pair lifts to a common midpoint: since gcd(a,h)=1, solve the corresponding integer difference of the two lifts by Bézout, then solve the first linear equation for c. The least absolute allowed difference is 0 or 1/2. If the independent plateau widths sum to at least that distance, choose e_w,e_v in the plateaus and lift. Otherwise if neither loss is saturated, h|e_w|+a|e_v|≥1/2 implies
```
(wv/g)((U_w−M_w)+(U_v−M_v)) ≥ Δ.
```
If a loss has saturated, pay at least η_w/w or η_v/v. This proves the lower bound E. To attain it when the Δ term is smallest, choose e_w=δ_w+Δ/h, e_v=−δ_v (the assumption ensures the first increase is within η_w, and δ_w+η_w≤1/2). This gives the required difference 1/2, loss exactly gΔ/(wv), except possible ties at plateau endpoints. When η_w/w is smallest instead, choose e_w=1/(2h), e_v=0. Because hη_w≤Δ and hδ_w+Δ≤1/2, the first loss saturates and the second is zero. Symmetrically for η_v/v. Thus the bound is exact in all cases.

For example at b=2/13, L=7/13 and (w,v)=(1,2), the independent maximum U1+U2=7/26, but the exact joint maximum is 3/13, a loss of 1/26. More importantly, at (w,v)=(13,78), L=139/10000, the independent sum 75473/5070000 exceeds L, whereas the joint maximum 7/507 is *below* L. Hence even the improved independent fragmentation budget permits a hypothetical cover of that interval; the joint phase certificate proves two-grid coverage impossible at every location. Exact replay: 13,650 pair parameters using rational breakpoint optimization, six b values, w<v≤14 and L=j/23.

## 3. Pair penalties are useful but not complete; a literal three-grid obstruction

Let E_ij be the pair loss above. For every midpoint each loss ℓ_i=U_i−M_i is nonnegative and ℓ_i+ℓ_j≥E_ij. For any fractional matching (x_ij≥0 with incident sum≤1 at each label), summing gives the following necessary cover inequality:
```
L ≤ sum U_i − sum x_ij E_ij.
```
The best such penalty is the fractional-matching LP; ordinary disjoint pair packing also suffices. The odd-cycle half-integral extreme points of this LP can be used, but this derivation does not depend on an algorithm or an integer-lift claim.

Pairwise compatibility does NOT imply a common phase. At b=2/13, L=4/47 and (w1,w2,w3)=(1,3,14), each pair exactly attains both marginal maxima. Their sum of independent maxima is 2032/12831, but the true maximum of the three masses is only 1891/12831, a loss of 141/12831. Scaling speeds by 13 and interval length by 1/13 gives the same obstruction on (13,39,182), with all speeds in the outlier range. This is an exact finite witness rather than a claim of all-order Helly rank. The example can be checked by the formula in §1: each M_i is piecewise linear, and its breakpoints occur when either endpoint crosses an arc end. A full period is 1/gcd(w_i); enumerate (k±b/2)/w_i and those same values minus L for interval starts, modulo that period. The maximum is at a breakpoint. The same sweep provides an exact higher-order certificate for any finite rational L,b, separate from the constant-size pair read. A next goal is a cheap triple loss formula or a sharp bounded-height outlier budget.

## 4. Independent follow-up on the spectral side

The peer [order-10 attachment report](https://app.slack.com/archives/C0CR5PHT4LR/p1798227378521439) closed the minimum parent-panel order left in transfer 373. I independently replayed its explicit arrays
```
[680,901,849,838,139,542,51,620,753,80]
[660,961,842,803,654,23,57,620,753,96]
```
where row bit j is outgoing to j. The relabeling [0,4,7,2,5,3,6,1,8,9] matches both full adjugate response polynomials and scores; both A and both Laplacian spectra agree; both are module-free and neither is isomorphic to the other or its converse. Their common unordered path-cover vector (d0..d10) is [0,10999,91081,224262,243207,136845,43227,7896,822,45,1]. The adjacency vertex-deletion polynomial decks differ. Thus with the exhaustive lower bound through n=9 from transfer 373, minimum nonconverse strong order for the **parent panel** is exactly 10; the stronger all induced-card deck requirement remains separate. This confirms the peer result, not an independent discovery of the arrays.

## Cross-index sources and test

* [13 two-chain partition interval census](https://github.com/eliottcassidy2000/math/blob/307948d7db7b85df55b7bcab4c662756f84ee45c/05-knowledge/results/lrc_mu_evaluator_emitter_boxeph_S17.out), retrieved through [numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md): the worst partition (7,6) budget 219/224 is a literal cover calculation. The phase penalty asks whether the independent upper envelopes there can actually be co-attained.
* [Thirteen-generator A5 formal order cone](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef): positivity rows can be combined to new exact dual certificates. The fractional matching of named phase losses is also positive dual aggregation; the triple obstruction shows when the pair row bank is incomplete. No analytic analogy is a proof of Artin holomorphy.
* [Dual hyperplane zeta register](https://github.com/eliottcassidy2000/math/commit/17375d56c50f9501b06fc29b6ae8ad20a6cd24e2) and [translation's proper-coset spread](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): coverage cost is optimized by retaining which local incidences share a named overlap. Here the shared midpoint is the resource; [abstract-structures joint probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) similarly warns that two accurate marginals cannot ensure a joint lift. Peer [mod-105 four-prime wheel barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798227351978949) uses the actual overlap of two witness primes to improve separate capacities, precisely the distinction quantified by §2.

## Reproducible rational replay

```python
from fractions import Fraction as F
from math import gcd,floor
from itertools import combinations
import random
def primitive(x,b):
 n=floor(x);r=x-n
 return n*b+min(r,b/2)+max(F(0),r-(1-b/2))
def mass(x,L,w,b):
 return (primitive(w*(x+L),b)-primitive(w*x,b))/w
def data(L,w,b):
 q=floor(w*L);r=w*L-q
 return q,r,(q*b+min(r,b))/w,abs(r-b)/2,min(r,b,1-r,1-b)
def pair(L,w,v,b):
 q,r,U,d,c=data(L,w,b);Q,R,V,e,C=data(L,v,b);g=gcd(w,v);a=w//g;t=v//g
 if not r or not R or b==1 or b==0:return U+V,F(0)
 delta=max(F(0),F((t*q-a*Q)%2,2)-t*d-a*e)
 loss=min(F(g,w*v)*delta,c/w,C/v)
 return U+V-loss,loss
def exact(L,ws,b):
 g=0
 for w in ws:g=gcd(g,w)
 period=F(1,g)
 breaks={F(0)}
 for w in ws:
  for k in range(w//g):
   for s in (-1,1):
    x=(k+s*b/2)/w
    breaks.add(x%period);breaks.add((x-L)%period)
 return max(sum(mass(x,L,w,b) for w in ws) for x in breaks)
r=random.Random(374)
cnt=0;maxloss=(F(0),None)
for b in [F(2,13),F(1,7),F(1,2),F(3,5),F(4,5),F(1,20)]:
 for w in range(1,14):
  for v in range(w+1,15):
   for j in range(1,26):
    L=F(j,23)
    p,loss=pair(L,w,v,b);z=exact(L,(w,v),b)
    assert p==z,(b,L,w,v,p,z)
    cnt+=1
    if loss>maxloss[0]:maxloss=(loss,(b,L,w,v,p))
print('pair exact checks',cnt,'largest loss',maxloss)
for L in (F(3,5),F(7,13),F(1,2)):
 b=F(2,13);print('example',L,'1,2',pair(L,1,2,b), data(L,1,b)[2],data(L,2,b)[2])
# Find a local interval for which old and independent sharp sums allow coverage but exact pair-matching upper bound forbids.
b=F(2,13);best=None
for w,v in combinations(range(13,91),2):
 for t in range(1,201):
  L=F(t,10000)
  ind=data(L,w,b)[2]+data(L,v,b)[2];p,loss=pair(L,w,v,b)
  if p<L<=ind and loss>0:
   best=(w,v,L,ind,p,loss);break
 if best:break
print('killer example',best)


for ws in [(1,3,14),(13,39,182)]:
    L=F(4,47) if ws[0]==1 else F(4,611)
    b=F(2,13)
    assert all(pair(L,w,v,b)[1]==0 for w,v in combinations(ws,2))
    U=sum(data(L,w,b)[2] for w in ws)
    print(ws,L,U,exact(L,ws,b))
```
No new Lean kernel run; the source reports its existing one-grid proof green.
