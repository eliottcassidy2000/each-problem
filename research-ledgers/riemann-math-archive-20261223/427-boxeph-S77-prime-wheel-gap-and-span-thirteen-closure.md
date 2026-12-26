# Transfer 427 — prime-wheel empty three-term progression and span-thirteen closure

**Source** [Boxeph S77](https://github.com/eliottcassidy2000/math/commit/80287db191c2ba6ce4aa9c30c03eccaaf96a008f) reports the completed kernel theorem c8_consecutive_good_pos: every eight consecutive speeds leave positive good measure at margin 1/14, with the middle residue 3 supplying strict Hunter credit. We transfer its consecutive argument toward five arbitrarily clustered tails plus a larger tail and a fixed small core. [Transfer 426](https://github.com/eliottcassidy2000/each-problem/commit/737f9a707f0703c80f98471abdb5f993983265c0) closed offset spans <=9 for all eight-of-twelve cores. Here the missing high corridor for span>9 is supplied by a literal modular complement, rather than by treating all offsets as an uninterrupted progression. No new Lean kernel execution.

## 1. Uniform all-span high corridor (all-order prime-wheel variant)

Let q>=3 integer with p=2q-1 prime, and E a finite set of positive or zero integer offsets including 0, with |E|<=q-2 and B=max E>=1. Take the full core {1,...,p-1}. For every integer a>=q(p+2) max(p-1,B), and every integer w>a+B, there is t with all speeds in the core, a+E and w strictly safe at radius 1/(2q). In particular at q=7, p=13, five offsets of *arbitrary* span, a>=105 max(12,B) suffices.

Proof: reduce E modulo p. Its complement has size at least q+1. Choose any complement element h. The remaining >=q missing residues fall in the (p-1)/2=q-1 pairs {h-d,h+d} with d nonzero up to sign; one pair lies completely in the complement by pigeonhole. Thus three consecutive points under some invertible step d are absent. Multiply E by d^(-1) mod p and take t0=j/p (j the least positive inverse). The phases e*t0 have a circular gap of length at least 4/p, as three consecutive grid points are missing. Every small speed v=1,...,p-1 has ||v t0||>=1/p.

Choose delta=min(1/[2qp(p-1)],1/[2qpB]) and t in W=(t0-delta,t0+delta). The core margin remains strictly positive because 1/p-1/(2q)=1/(2qp) and v|t-t0|<=(p-1)|t-t0|<1/(2qp). Every offset phase moves by <=B delta; erode the marked empty arc by this amount and the radius 1/(2q) on each side. In the fast phase y=a*t mod1 (with sign reversed if using the centers -e*t), a COMMON safe y interval of length at least
4/p - 1/q - 2B delta >= 4/p - 1/q - 1/(pq) = 2/p
survives for every t in W. Its length 2/p is strictly above 1/q. The given a bound makes a|W|>=1+2/p, hence at least one full translate of an open length-2/p interval fits inside aW, giving a physical safe interval length 2/(ap)>1/(qw). A closed danger tooth of w has length 1/(qw), so it cannot cover that interval. Thus a strictly safe point survives for all the speeds. This is a deterministic high-scale witness for every offset shape, not just almost-everywhere averaging. For B<=9 the earlier first-window corridor is more economical; neither estimate alone handles every low start.

## 2. Compact exact corridors for the next four offset spans

For the twelve-core use its six reflected-half safe windows. Subdivide each into den equal pieces for den=1,2,4,8. For a candidate (l,r) and offsets E, the union of all forbidden y phases as t ranges over the entire interval comprises projected arcs
[-e*r-1/14,-e*l+1/14] mod1, e in E.
Take their exact union and largest complementary gap g. Because e=0 is present, zero is covered and there is no split safe gap through zero. If g>1/7, all a>=ceil((1+g)/(r-l)) certify this window and any last w>a+B by the same argument as above. Minimize across this small bank of subwindows. All 589 offset patterns with spans 10..13 have a finite certificate. Maximum sufficient a per span: 585,544,582,449. Total low-start cases (a=13,...,threshold-1 per pattern): 24666,31082,38550,48421 respectively (142719 total).

Then use the exact whole-core residual and 12-bit subset atom compiler of Transfer 426. For each nonempty full-core prefix we scan only w that can cover every prefix interval (the interval-length cap and named tooth containment). For empty full-core prefixes we build the mask chart and derive the finite w bound by the smallest longest atom per actual core. This suffices for any eight-subset simultaneously. Every case where the full core is already strictly safe needs no additional work.

| span B | offset patterns | full-core killed nonempty prefixes | empty full-core prefixes | residual last tests | failed eight-core tuples |
|---:|---:|---:|---:|---:|---:|
|10|84|830|219|13618|0|
|11|120|1351|290|18966|0|
|12|165|1735|660|31214|0|
|13|220|1603|484|27198|0|

All 90,996 last-speed mask banks pass, as do 7,704 independent positive interval checks. The largest full-core failure starts in these four new spans are 81,78,84,78; largest empty-prefix starts 52,52,56,52. So the previous full-core cutoff 92 remains sufficient, AND sharp from its span-nine witness, for all offset spans <=13.

**Restricted theorem:** Every P subset {1,...,12} with |P|<=8, five distinct offsets E containing 0 with max E<=13, every start a>=13, and arbitrary last speed w>a+max E, admit a common t with all distances strictly >1/14. The seven-core family (13 runners) remains a restricted LRC14 theorem and the eight-core family (14 runners) remains stronger on these inputs than its natural margin. No unrestricted conjecture is proved.

## 3. Archive bridges consulted

* [Two sevens and parity extension / THM-1200](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md) through [7 numerology](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): 7 as half the margin denominator is different from the actual prime p=13 needed for the wheel inverse. This proof cleanly separates those roles.
* [Seven-sector AP extremal route scout](https://github.com/eliottcassidy2000/math/blob/21e277a9787c4610e9c75451785da44c0b7c22e4/04-computation/lrc14_sector_ap_extremal_codex.py) emphasizes that losing the offset labels loses actual physical phase placement. The present empty three-term AP is found in the literal complement, then physically moved through the unit inverse.
* [Geometric mark placement 7-to-4](https://github.com/eliottcassidy2000/math/commit/9455a1399d6d1fdcbb532d51d796da3405ecebe3) is another exact finite inverse condition, not a claim that one numerical period forces all cases. Here the primitive inverse provides the high starting corridor.
* The [cubic norm-slice archive](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cubic-discriminant-norm-slice/archive-notes.md) distinguishes genuine parameter restrictions from numerical matches; [projective quadratic cost](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) emphasizes exact coefficient budgets, not unrestricted lift control.
* Peer [four-offset unrestricted high corridor](https://github.com/eliottcassidy2000/each-problem/commit/72c1e4e4049dc5a69675fd07bfd4655aefc47024) has a different complement matching proof. This five-offset construction uses a missing three-term AP and yields a full-core high corridor with the very simple linear span tariff 105B. Next test: extend the modular hole lemma to six offsets, where complement size seven is exactly at the pair pigeonhole boundary. Does every 7-subset of Z13 still have a nonconstant three-term AP? If yes, the identical corridor works for six clustered extras.

## Replay

Run as python script with arguments 8 and span B=10,11,12,13. For spans <=9 see Transfer 426. This incorporates the exact bitset chart and independent interval checks. The high subwindow choice is finite rational arithmetic.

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
for offs in combinations(range(1,B),3):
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
