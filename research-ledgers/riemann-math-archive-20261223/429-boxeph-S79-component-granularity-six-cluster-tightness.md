# Transfer 429 — granularity converter and six-cluster tightness classification

**Source:** [Boxeph S79](https://github.com/eliottcassidy2000/math/commit/49703d9fcdcb5f704629c5937ddaf73bb0035fa5) reports a Lean-kernel Lipschitz interval converter and 12 sampled boundary families. Its paper claim mu_0=0 iff M=1/14 needs the hypothesis M>=1/14; in general the exact equivalence is M<=1/14. Also its displayed Lean volume theorem is on the real line, not yet normalized to a unit circle. Periodicity lets an interval of length <=1 project with the same Haar measure. Here we give a different arithmetic converter, and complete a larger restricted family with precisely the two known tight exceptions. No new Lean run is claimed.

## 1. Denominator granularity beats the continuous worst-case converter

Let V be a nonempty finite set of distinct positive integer speeds, v_max=N>=1. Let mu_0 be circle measure of all strict good times (all distances >1/14). Good intervals have literal left and right endpoints
l=(14m+1)/(14u), r=(14n-1)/(14v)
for some u,v in V and integers m,n. Since zero is bad, none of the open good components wraps around zero; each left endpoint exits at least one danger tooth, and right endpoint enters at least one. Put g=gcd(u,v), A=u/g, B=v/g. Then
14uv(r-l)/g = 14(An-Bm)-(A+B)
is a positive INTEGER, congruent to -(A+B) mod14. Let z be its least positive residue representative in {1,...,14}; then
r-l >= g z/(14uv).
This is a literal endpoint tariff, not an asymptotic estimate. For u=v, the difference is exactly 12/(14u), the full same-runner good arc. For distinct u,v, uv<=N(N-1). Therefore every nonempty component has width at least 1/[14N(N-1)] for N>=2. (The N=1 case is elementary.) Every integer modulus Q>14N(N-1) samples EVERY such component strictly. This removes the extra factor of order N of using a global Lipschitz floor and total-breakpoint count alone. No premise of positive coverage is supplied by the tariff: it is conditional only on existence of a strict component.

This component-width lower bound is sharp for infinitely many N: set u=7k+6, v=u+1, m=u-k-1,n=m+1. Then un-vm=k+1, the numerator 14(k+1)-(2u+1)=1, and (l,r) is a positive good component of {u,v}. The proof of sharpness for grid sampling does not imply that this is the shortest rational witness for the whole two-runner set. Separately, the peak M of the minimum distance function is attained at a rising/decreasing line crossing t=(m+n+1)/(u+v), possibly u=v; at such t M=(un-vm+u)/(u+v) after the appropriate line labeling. In particular M is rational of denominator <=2N. For M>1/14, this gives a strict margin >=1/(28N) before invoking the Lipschitz interval bound. The explicit endpoint tariff is at least as strong in the uniform component guarantee and tracks the gcd and residue sidecars.

The exact equivalence mu_0>0 iff M>1/14 follows by continuity and compactness, without assuming LRC. At equality M=1/14 there can be rational **non-strict** witnesses even though every strict grid is empty. The source's 12 positive examples do not alone exclude other tight or sub-threshold families.

## 2. Main theorem: six extras of span <=13, arbitrary last speed, every six-of-twelve core

Let P subset {1,...,12} with |P|=6. Let E={0=e0<e1<...<e5=B<=13}, a>=13 integer, and arbitrary integer w>a+B. Then the thirteen distinct speeds
V=P union {a+e:e in E} union {w}
satisfy Lonely Runner at margin 1/14. More precisely, a **strict** witness exists except exactly TWO labeled tuples:
* P={2,4,6,8,10,12}, a=14, E={0,2,4,6,8,10}, w=26 (twice {1,...,13});
* same P and a, E={0,2,4,6,8,12}, w=48 (twice {1,...,11,13,24}, the GW control).

Both exceptions have M exactly 1/14: strict emptiness is certified by the exact interval replay; t=1/28 is a non-strict witness directly. Thus the only zero strict mass families in this restricted bank reduce to known tight families. No conjectural general classification is invoked. By extending a smaller core to a six-subset, any smaller core also has a non-strict witness.

Stronger: every SEVEN-of-twelve core has a strict witness at the same margin for these inputs except for the twelve tuples obtained by adjoining any one of {1,3,5,7,9,11} to the two displayed six-cores. Those are 14-runner tuples; we are not asserting failure at their natural 1/15 threshold nor claiming their exact M here.

## 3. Proof and finite residual compiler

Use the six-offset version of [Transfer 428](https://github.com/eliottcassidy2000/each-problem/commit/262a95b200309410193ce5ba79f452b76dd22993): the best multiplier gap mod13 is at least 5/13 for any six residues. This supplies a high corridor for arbitrary B. More economically, the same exact rational subwindow search of [Transfer 427](https://github.com/eliottcassidy2000/each-problem/commit/f42e47aa0440b49e891ce43564bcc942a8dfcba8) chooses an explicit threshold for each actual E: in one of the six reflected-half full-core windows split into 1,2,4,8 equal pieces, form the union of shifted forbidden phase arcs over the whole subwindow (l,r), take its largest remaining gap gamma. If gamma>1/7, a>=ceil((1+gamma)/(r-l)) leaves a whole real safe interval of width gamma/a for the first six extras plus all 12 core speeds; last w cannot cover it. Each enumerated pattern has such a finite threshold. Thus only finitely many starts need analysis; w remains arbitrary.

For each start below threshold, compute the exact common full-core strict prefix interval bank by integer scaled intersections. If nonempty, only last speeds w<=D/(7L) (L longest scaled length, D denominator) can kill it. Filter these by literal open-interval/closed-tooth containment using the exact integer test. For empty full prefixes, use the twelve-bit core-membership atoms on the half circle as in Transfer 426. For each actual seven-core there must be some safe atom. The OR cover of K-subsets in descending atom length gives an explicit common finite last-speed cutoff. Check candidate w by OR-ing the masks of surviving atoms, which is exact for existence separately for every chosen core. All arithmetic is integer except the initial rational subwindow endpoints/threshold.

| B | seven-core banks tested | empty full prefix | nonempty full prefix with killing w | failing seven-core tuples |
|--:|--:|--:|--:|--:|
|5|205|16|12|0|
|6|2673|45|87|0|
|7|5823|100|243|0|
|8|11432|189|525|0|
|9|19976|322|986|0|
|10|31996|510|1711|6|
|11|51530|765|3171|0|
|12|95734|1815|4750|6|
|13|99317|1595|5207|0|

Total **318686** actual seven-core mask banks. Every exception lies in the two (a,E,w) tuples stated above. For further assurance run the six-core bank explicitly at spans 10 and 12 (119738 more banks), with exactly the two six-core failures. At every other span the seven-core result implies the six-core result by inclusion. All failing tuples were independently checked by direct intersection of actual speeds. The 1600 arithmetic tariff cases contain 145625 positive components; the sharp example series has 100 checks.

## Archive bridges

* [Mod-five width-thirteen span law](https://github.com/eliottcassidy2000/math/blob/52f5588b54dda9aa81c4d32a224a393ca96c7d61/research/gilbreath-mod-five-sharp-width-eventual-all-scale-span-law.md) from [26 numerology](https://github.com/eliottcassidy2000/numerology/blob/main/26/README.md) separates literal span and wheel residue. Here the two tight scaled core exceptions carry the actual 26 label, not a transfer of the prime-gap theorem.
* [Rectangular equal-area moment crossing cap](https://github.com/eliottcassidy2000/math/blob/7237a27337a0062c2c670a74bf1c57c340023e48/research/hardy_rectangular_equal_area_moments_crossing_cap_20261213.md) has a sharp minimum integer example despite matching moments. Here a minimum positive interval width is forced by the endpoint's integer numerator.
* [Quintic first-moment 26/60 minimal observer](https://github.com/eliottcassidy2000/math/blob/023d44e222c61a262064ec27b6b64b71416b9fd3/research/quintic_frobenius_first_moment_minimal_26_60_20261213.md) uses a common finite observer rather than repeated group realizations; here one named-core mask bank simultaneously certifies all subset choices.
* [Height-volume envelope AS-C08](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) distinguishes exact divisibility from a continuous norm floor. [One-sided identity prime-knot read](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/one-sided-identity-prime-knot.md) uses an explicit endpoint interpolation argument; ours is rational interval arithmetic and is unrelated to analytic GRH validity.
* Peer [adaptive DRT marked complement decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798253555264159) similarly keeps an exact residual coordinate bank rather than repeating a full test for every possible completion; our masks are actual safe subsets. No implication between tournament reconstruction and LRC.
* Next test: extend 6-cluster span beyond 13 or move to seven clustered extras with a five-core. Tight cases must be checked at equality, in contrast to the positive-measure branch.

## Replay A: arithmetic tariff

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
def good(V):
 D=lcm(*(14*v for v in V));R=[(0,D)]
 for v in V:
  h=D//(14*v);G=[]
  for l,r in R:
   for k in range(l//(14*h),r//(14*h)+1):
    a=max(l,(14*k+1)*h);b=min(r,(14*k+13)*h)
    if a<b:G.append((a,b))
  R=G
 return [(F(l,D),F(r,D)) for l,r in R]
def audit(V):
 rho=F(1,14);R=good(V);Vmax=max(V);gaps=0
 for l,r in R:
  left=[u for u in V if (14*u*l).denominator==1 and int(14*u*l)%14==1]
  right=[v for v in V if (14*v*r).denominator==1 and int(14*v*r)%14==13]
  assert left and right
  for u in left:
   for v in right:
    g=gcd(u,v);A=u//g;B=v//g;z=(-A-B-1)%14+1
    assert (14*u*v*(r-l)/g).denominator==1
    assert r-l>=F(g*z,14*u*v)
  assert r-l>=F(1,14*Vmax*max(Vmax-1,1))
  Q=14*Vmax*max(Vmax-1,1)+1
  assert ((Q*l)//1+1)<Q*r
  gaps+=1
 return gaps
def sharp():
 for k in range(0,100):
  u=7*k+6;v=u+1;m=u-k-1;n=m+1
  l=F(14*m+1,14*u);r=F(14*n-1,14*v)
  assert r-l==F(1,14*u*v)
  assert (l,r) in good([u,v])
if __name__=='__main__':
 import random
 rng=random.Random(429);cases=0;gaps=0
 for _ in range(1600):
  V=sorted(rng.sample(range(1,75),rng.randint(2,14)))
  gaps+=audit(V);cases+=1
 sharp()
 print(cases,gaps,'sharp components',100)
```

## Replay B: six-cluster closure

Run with args 7 and each span B=5..13; for K=6 run B=10,12. This includes the direct failure checks. For the two six-core failures run the simple literal equality test at t=1/28 as described above.

```python
from fractions import Fraction as F
from math import lcm,ceil,floor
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
S=(14,[(0,14)])
for v in range(1,13):S=add(S,v)
def max_gap(E,l,r):
 # forbidden y intervals swept as t runs through [l,r]
 T=[]
 for e in E:
  x=-e*r-F(1,14);y=-e*l+F(1,14)
  if y-x>=1:return F(0)
  for k in range(floor(x),ceil(y)):
   a=max(F(0),x-k);b=min(F(1),y-k)
   if a<b:T.append((a,b))
 T.sort();end=F(0);gaps=[]
 for a,b in T:
  if a>end:gaps.append(a-end)
  end=max(end,b)
 gaps.append(1-end)
 # zero lies in forbidden interval for e=0; no wrap-safe gap
 return max(gaps,default=F(0))
def high(E):
 best=None;wit=None
 # full core windows, half-circle; use full and evenly split pieces
 for x,y in S[1][:6]:
  l,r=F(x,S[0]),F(y,S[0])
  for den in (1,2,4,8):
   for k in range(den):
    a=l+(r-l)*k/den;b=l+(r-l)*(k+1)/den
    g=max_gap(E,a,b)
    if g>F(1,7):
     z=ceil((1+g)/(b-a))
     if best is None or z<best:best=z;wit=(a,b,g)
 return best,wit
from collections import Counter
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
B=int(sys.argv[2]) if len(sys.argv)>2 else 10
for offs in combinations(range(1,B),4):
 E=(0,)+offs+(B,)
 bound,_=high(E)
 for a in range(13,bound):
  Y=S
  for e in E:Y=add(Y,a+e)
  D,R=Y;W=a+B+1
  if R:
   L=max(r-l for l,r in R);maxw=D//(7*L)
   if maxw<W:continue
   H=14*D;RR=[(14*l,14*r) for l,r in sorted(R,key=lambda p:p[0]-p[1])]
   candidates=[w for w in range(W,maxw+1) if all((r*w-D+H-1)//H <= (l*w+D)//H for l,r in RR)]
   if not candidates:continue
   stats['nonempty_prefix']+=1;stats['maxfullbad']=max(stats['maxfullbad'],a)
  else:candidates=None;stats['empty_prefix']+=1;stats['maxfullempty']=max(stats['maxfullempty'],a)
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
if K<=8 and not failure:
 for a,E,w,m in eqtest:
  P=[j for j in range(1,13) if m>>(j-1)&1]
  assert direct(P,[a+x for x in E]+[w])[1]
 print("independent positive checks",len(eqtest))
if failure:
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
