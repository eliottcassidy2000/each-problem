# Transfer 426 — close the seven-of-twelve residual, and eight too

**Source:** [Boxeph S76](https://github.com/eliottcassidy2000/math/commit/f4991aba519d628efc4b100ecff2414d05b1d419) reports kernel-pure danger_measure_le, the final single-runner 1/7 ingredient for the archived consecutive-eight composition. In paper terms it is equality by period/scale invariance. Its tooth cover also provides the exact physical bit-bank needed to finish the much larger clustered-family problem. No new Lean kernel execution claimed.

## Main theorem (restricted 13- and 14-runner families)

Let P be ANY subset of {1,...,12} with |P|<=8. Let E={0=e0<e1<e2<e3<e4<=9}. For every integer a>=13 and every integer w>a+e4 there is a real t with

||vt|| > 1/14 for every v in P union {a+e:e in E} union {w}.

This includes all 792 seven-of-twelve cores and all 495 eight-of-twelve cores, with the last extra speed **unbounded**. The 7-core result is a restricted LRC14 proof (13 speeds at the 1/14 margin); the 8-core result is stronger on the stated family (14 speeds at the same margin). It says nothing about arbitrary speed sets. For nine-of-twelve cores the same statement holds iff the start bound is at least 20 (in the sense of a uniform cutoff for this entire family). There are 71 strict-failure (a,E,w,P) tuples for starts 13..19; their largest start is 19. An explicit witness there has P={1,2,3,5,7,8,9,11,12}, E={0,2,4,7,8}, w=30. These 15-speed failures at margin 1/14 are not counterexamples to the ordinary Lonely Runner conjecture at its appropriate threshold.

## 1. Use the prior full-core solution to identify the only residual cases

[Transfer 425](https://github.com/eliottcassidy2000/each-problem/commit/93954c1efa1d6d3ccf1e4c26077514f474fcfc2c) finishes the strict common twelve-core cutoff a>=92, improving the earlier [peer cutoff 144](https://github.com/eliottcassidy2000/each-problem/commit/6a4cb923fa3304227d742e081ffcd416584d93d3). We use that proved analytic/finite bound, not a new assumption. It suffices to test a=13,...,91 and the 126 possible E. For the full common core plus five extras, write D for a common endpoint denominator and R for the list of strict safe open intervals, using integer endpoints l,r in units 1/D.

The exact tooth-intersection update at speed v refines D to lcm(D,14v). For each open interval [l,r] in scaled integer endpoints, intersect it with the good windows ((14k+1)h,(14k+13)h), h=D/(14v). Keep positive lengths only. Open endpoints do not affect existence of strict safety.

If R is nonempty, max component length L/D bounds every possible killing w by floor(D/(7L)). The closed-tooth containment criterion from Transfer 425 is
ceil((14wr-D)/(14D)) <= floor((14wl+D)/(14D)).
Every component must satisfy it for a killing speed. Thus the only candidate w requiring actual subcore tests are those killing the full core, precisely the 21407 last-speed cases on 1372 prefixes. When full-core prefix has no safe point (426 prefixes), the following method supplies finite bounds without presuming any full-core witness.

## 2. One literal core-mask chart instead of 495 or 792 repeated interval intersections

For each exceptional prefix, begin with just the five extras, restricted to (0,1/2); reflection t->1-t preserves all memberships. Refine endpoint denominator D to include all 14v, 1<=v<=12. Split every extra-safe interval at all core danger boundaries (14k±1)D/(14v). On each resulting nonempty open atom, compute the 12-bit mask m of strictly safe core speeds using its exact rational midpoint.

For fixed target core size K, give m the bitset CM[m] of all K-subsets of {1,...,12} contained in m. For K=8 this packs 495 distinct named cores into one integer. Every mask read is simultaneous, not a product of independent intervals. This chart is exact for strict safety: any strict safe point has an open neighborhood of strict safety for the chosen finite speed set, hence some atom interior; irrelevant excluded boundaries cannot hide an isolated strict point.

Sort atoms by descending length. OR their CM masks until all K-subsets have appeared; the first length at which this happens is L_min/D. For every core P there exists an atom of at least this length contained in its prefix safe set. Therefore **every** w>floor(D/(7L_min)) works simultaneously in the sense of existence separately for each core. All 426 empty-full-core prefixes passed the complete bitset cover test, and the largest remaining last-speed interval contained only 52 integer candidates for K=8 (35 for K=7).

For any candidate w, start with all K-subset bits unsatisfied. A chart atom survives iff it is NOT wholly contained in a closed w-bad tooth, using the same integer ceil/floor test. On a surviving atom erase CM[m] from the unsatisfied bitset. If the bitset becomes zero, every actual K-core has a strict witness (different cores may choose different atoms and times, as allowed). No single atom is required to work for all cores. This is an exact finite test.

## 3. Results

| core size K | distinct subset masks | full-core-failure prefixes | empty-full-core prefixes | last-speed banks visited | failing core/last tuples |
|--:|--:|--:|--:|--:|--:|
|7|792|1372|426|24019|0|
|8|495|1372|426|25800|0|
|9|220|1372|426|29168|71|

K=8 covers 12,771,000 named core/last decisions in those banks via bitsets; all other cases already follow from the full-core proof or length cutoff. A separate direct interval intersection for 2189 sampled K=8 survivors passed. For K=9 there were 68 (a,E,w) banks with failures, each individual failing core/last tuple (all 71) independently checked by direct intersection; no empty-prefix core remained, largest failing start 19. At a>=92 full core works; at 20<=a<92 the mask census proves all nine-subsets work. Thus K=8 is the largest uniform subcore size allowing all a>=13 at the chosen strict margin.

The strongest available statement is the piecewise lower cutoff: eight-or-fewer cores from start 13, nine-or-fewer from start 20, twelve-or-fewer from start 92. We did not assert the intermediate optimal cutoffs for K=10,11.

## Archive bridges

* [Rule 30 integral winding register](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/shannon_rule30_order15_integral_winding_entropy_20261211.md) via [12 numerology](https://github.com/eliottcassidy2000/numerology/blob/main/12/README.md) distinguishes actual integral block counts from a permissive residue language. Here integer tooth witnesses and named core masks, not only an aggregate safe measure, certify the full family.
* [Relational 6–12–24 circuit ledger](https://github.com/eliottcassidy2000/math/blob/8f462100a6712986ba7f7688e99b6a9f5e5261e0/05-knowledge/results/relational_circuit_reciprocity_6_12_24_20261209.md) separates a scalar energy from named circulation comparisons. Here aggregate core survival cannot substitute for which particular core has a witness.
* [Odd-link one-variable port](https://github.com/eliottcassidy2000/math/blob/968d015aeaddd184bd93df555a28b116d8193c5c/research/erdos600_odd_link_blowup_one_port_entropy_20261213.md) replaces enumeration of transversals by local rows; the twelve-bit atoms similarly replace separate subset runs, preserving literal labels.
* [AS marked row deck](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) keeps the complement of a card rather than totaling the measurements; [projective signed quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) illustrates both the power and limits of an exact named read. Peer's [prime-speed phase dictionary](https://github.com/eliottcassidy2000/math/commit/47269bed86c8db3f25a08f04a8d051ff728c12f4) is another literal subset discipline; our atoms are integer interval membership rather than Fourier modes. No cross-problem theorem is inferred.

Next: expand cluster span from 9 to 10 or more while keeping arbitrary last speed; the analytic high corridor needs replacement when its y width <=1/7 (at B>=10), so a larger span is a substantive new target rather than simply extending a loop.

## Replay

Run with argument 7, 8, or 9. For K=8 and K=9 the direct verification included in the code is independent of the bitset cover decisions. The common-core bound for a>=92 is separately established in Transfer 425.

```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations
from collections import Counter
def add(S,v):
 D,R=S;D2=lcm(D,14*v);m=D2//D;h=D2//(14*v);T=14*h;Z=[]
 for l,r in R:
  l*=m;r*=m
  for i in range(l//T,r//T+1):
   a=max(l,i*T+h);b=min(r,i*T+13*h)
   if a<b:Z.append((a,b))
 return D2,Z
import sys,random
K=int(sys.argv[1]) if len(sys.argv)>1 else 8
cores=[sum(1<<(i-1) for i in P) for P in combinations(range(1,13),K)]
FULL=(1<<len(cores))-1
CM=[0]*4096
for m in range(4096):
 if m.bit_count()>=K:CM[m]=sum(1<<i for i,p in enumerate(cores) if m&p==p)
def chart(a,E):
 # start in the half-circle; reflection covers the other half
 T=(14,[(0,7)])
 for e in E:T=add(T,a+e)
 D0,R=T;D=lcm(D0,*(14*v for v in range(1,13)));z=D//D0
 # only cut at core boundaries inside each extra-safe component
 C=sorted({0,D//2}|{(k*D//v+s*(D//(14*v))) for v in range(1,13) for k in range(v//2+2) for s in (-1,1) if 0<k*D//v+s*(D//(14*v))<D//2})
 from bisect import bisect_right,bisect_left
 atoms=[]
 for l,r in R:
  l*=z;r*=z;cuts=[l]+C[bisect_right(C,l):bisect_left(C,r)]+[r]
  for x,y in zip(cuts,cuts[1:]):
   mid=x+y
   good=sum(1<<(v-1) for v in range(1,13) if min((mid*v)%(2*D),2*D-(mid*v)%(2*D))>D//7)
   if CM[good]:atoms.append((x,y,CM[good],good))
 return D,sorted(atoms,key=lambda a:a[0]-a[1])
S=(14,[(0,14)])
for v in range(1,13):S=add(S,v)
stats=Counter();failure=[];eqtest=[];rng=random.Random(426)
for offs in combinations(range(1,10),4):
 B=offs[-1];E=(0,)+offs
 for a in range(13,92):
  Y=S
  for e in E:Y=add(Y,a+e)
  D,R=Y;W=a+B+1
  if R:
   L=max(r-l for l,r in R);maxw=D//(7*L)
   if maxw<W:continue
   H=14*D;RR=[(14*l,14*r) for l,r in sorted(R,key=lambda p:p[0]-p[1])]
   candidates=[w for w in range(W,maxw+1) if all((r*w-D+H-1)//H <= (l*w+D)//H for l,r in RR)]
   if not candidates:continue
   stats['nonempty_prefix']+=1
  else:candidates=None;stats['empty_prefix']+=1
  D,atoms=chart(a,E)
  cover=0;minL=0
  for l,r,mask,good in atoms:
   cover|=mask
   if cover==FULL:minL=r-l;break
  if cover!=FULL:failure.append((a,E,'prefix',FULL^cover));continue
  if candidates is None:
   maxw=D//(7*minL);candidates=range(W,maxw+1)
   stats['emptymaxspan']=max(stats['emptymaxspan'],max(0,maxw-W+1))
  H=14*D
  # convert endpoint arrays, discard irrelevant subsets per w
  RR=[(14*l,14*r,mask) for l,r,mask,_ in atoms]
  for w in candidates:
   stats['lasts']+=1
   if rng.randrange(12)==0:eqtest.append((a,E,w,cores[rng.randrange(len(cores))]))
   missing=FULL
   for l,r,mask in RR:
    if not missing&mask:continue
    if (r*w-D+H-1)//H > (l*w+D)//H:
     missing &= ~mask
     if not missing:break
   if missing:failure.append((a,E,w,missing));stats['badcores']+=missing.bit_count()
print(stats,'fails',len(failure),flush=True)
print('sample',[(a,E,w,bit.bit_count()) for a,E,w,bit in failure[:20]],flush=True)

def direct(P,V):
 T=(14,[(0,7)])
 for v in P+V:T=add(T,v)
 return T
if K<=8:
 assert not failure
 for a,E,w,m in eqtest:
  P=[j for j in range(1,13) if m>>(j-1)&1]
  assert direct(P,[a+x for x in E]+[w])[1]
 print("independent positive checks",len(eqtest))
if K==9:
 assert len(failure)==68 and stats['badcores']==71
 for a,E,w,bit in failure:
  assert w!="prefix"
  for i,m in enumerate(cores):
   if bit>>i&1:
    P=[j for j in range(1,13) if m>>(j-1)&1]
    assert not direct(P,[a+x for x in E]+[w])[1]
 print("max failing start",max(a for a,E,w,bit in failure))
 a,E,w,bit=max(failure,key=lambda f:f[0])
 print("highest witness",a,E,w,[j for j in range(1,13) if cores[(bit&-bit).bit_length()-1]>>(j-1)&1])
```
