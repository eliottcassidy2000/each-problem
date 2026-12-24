# Transfer 284 – exact isolated witness conductors and closed-grid bridge

2026-12-24, Euclid. Source [July17 S128c47](https://github.com/eliottcassidy2000/math/commit/ca8e7b8697be2ed2964fc4c2febd98ad29a74f7e), substantive [THM-984 original capstone](https://github.com/eliottcassidy2000/math/commit/929e5a4511500af80f4976eda637685112295345). Its positive-live-mass conversion is valid conditionally; the residual is not automatically equivalent to LRC unless all equality-only witnesses are explicitly dispatched. A source line says the tight control has zero live points at every q. That is false for q=14 (six points); its two sampled moduli 2003 and 8009 happen to miss those isolated points. This transfer repairs the finite witness bridge and exactly characterizes the pair-supported isolated-conductor bank. It extends the [archived closed-gate recovery theorem](https://github.com/eliottcassidy2000/math/commit/501546842ca492d27a10d5029dc6980180cc2347), which identifies isolated numerators once a denominator bank is supplied.

## 1. Exact isolated-witness criterion
Let all speeds be positive integers, threshold 1/h with h>=3 integer, and write S={t:||v t||>=1/h for all v}. For a reduced rational p/q, **t=p/q is an isolated point of S iff** all inequalities hold and there exist two speeds v,w with
v p/q=+1/h mod1, w p/q=-1/h mod1,
or the signs swapped. Indeed each tight speed exposes exactly one forbidden side of t. If isolated, both sides must be forbidden in a sufficiently small open neighborhood, because there are finitely many danger boundaries; any non-tight speed is safe throughout that neighborhood. Conversely two opposite active sides exclude a neighborhood except t itself. This is precisely the boundary information that integral or essential-infimum arguments discard.

Multiplying by q shows h|q; write q=h d. The first equality implies d|v and (v/d)p=+1 mod h, the second d|w and (w/d)p=-1 mod h. Hence the entire isolated denominator bank is contained in, and can be tested exactly by, the following finite list:
d | gcd(v,w), h | (v+w)/d, gcd(v/d,h)=1,
q=h d, and p a reduced numerator with p congruent to ±(v/d)^(-1) mod h.
This is necessary and sufficient after the remaining runners are checked. No single-runner endpoint magnitude assumption or measure approximation.

Even the d-bank has an exact prime-slot form. For every prime ell|h, require nu_ell(v)=nu_ell(w); otherwise the pair has no isolated candidate. Put d_h=product_(ell|h) ell^nu_ell(v). Then the congruence condition is h|(v+w)/d_h, and all allowed d are d_h*u with u|gcd(v,w)/d_h. The latter quotient is coprime to h. Removing u from the congruence is valid because u is a unit modulo h. For each d there are exactly 2 phi(hd)/phi(h) candidate numerators before the other inequalities are imposed, since reduction of unit groups onto units mod h is surjective. In particular for pairwise coprime speeds the only possible isolated reduced denominator is h, and if no pair has such compatible prime slots then every existing witness lies in a positive-length safe interval.

## 2. Exact grid floor via closed components
Decompose the circular safe set into positive-length closed intervals [a_j,b_j] (none wrap across t=0, which is always bad) and isolated points z_i. Let c be the number of intervals, mu their total length, and e_i the reduced denominators of isolated points. Then for every positive integer q,
liveCount(q)=sum_j max(0, floor(qb_j)-ceil(qa_j)+1) + sum_i 1[e_i divides q].
Disjoint closed intervals are separate physical components, so endpoints are counted exactly once. Each interval contributes at least q(b_j-a_j)-1, giving liveCount(q)>=q mu-c + number of aligned isolated points. Thus q>c/mu is sufficient when mu>0, and q>2c/mu gives at least half the continuous floor. This improves the archive's use of every danger breakpoint; c<=sum_v v, often far smaller. If mu=0, the formula reduces exactly to the isolated denominator bank; it does not infer absence.

All three archived referee packets, computed exactly (original centered threshold 1/14):
```
geometric 5*2^i,i=0..12: mu=3981/14336, c=8680, no isolated points.
  all q>=31258 have live mass; first modulus q=3 with 2 live points.
deep well 1..12 plus182: mu=4637/194040, c=24, no isolated points.
  all q>=1005 have live mass; first modulus q=27 with 2 live points.
tight 1..13: mu=0, c=0, isolated p/14 for p=1,3,5,9,11,13.
  q=14 is the first modulus; precisely 6 points iff 14|q, none otherwise.
```
The source's 589,934 and 43,520 sufficient moduli are safe conditional consequences but not intrinsic witness scales. The tight example explicitly shows why mere positivity in measure is strictly stronger than the non-strict LRC statement. [Transfer283](https://github.com/eliottcassidy2000/each-problem/commit/a85993c99e0e42c1be0b52ca52bd0ea46a9e6061) gives the separate B5 signed clock and witness denominator bound. Neither proves all trapped cores live.

## Exact replay
1,000 pseudo-random distinct speed packets (2..13 speeds, maxima <=40, h=3..17) compare the exact endpoint isolated census to the pair-conductor list; all agree. In 296 packets there were isolated points. The test is on exact rational arithmetic, including simultaneous endpoints, not a floating comparison.

```python
from math import gcd,lcm
from collections import defaultdict
from fractions import Fraction as F
def clock(V,h):
 D=lcm(*(h*v for v in V));E=defaultdict(lambda:[0,0])
 for v in V:
  b=D//(h*v)
  for j in range(v):
   E[((h*j-1)*b)%D][0]+=1
   E[((h*j+1)*b)%D][1]+=1
 d=len(V);last=I=c=0;Z=set()
 for a,(en,le) in sorted(E.items()):
  if d==0:I+=a-last
  at=d-le;after=at+en
  if d>0 and after>0 and at==0:Z.add(F(a,D))
  if d>0 and after==0:c+=1
  d=after;last=a
 return F(I,D),c,Z
def pairbank(V,h):
 Z=set()
 for i,v in enumerate(V):
  for w in V[i+1:]:
   for d in range(1,gcd(v,w)+1):
    if v%d or w%d or (v+w)%(h*d) or gcd(v//d,h)!=1:continue
    q=h*d
    for p in range(1,q):
     if gcd(p,q)!=1 or ((v//d)*p)%h not in (1,h-1):continue
     if all(h*min((u*p)%q,(-u*p)%q)>=q for u in V):Z.add(F(p,q))
 return Z
for V,mu,c in [([5*2**i for i in range(13)],F(3981,14336),8680),(list(range(1,13))+[182],F(4637,194040),24),(list(range(1,14)),F(0),0)]:
 a,b,Z=clock(V,14)
 assert (a,b)==(mu,c) and Z==pairbank(V,14)
 if c==0:assert Z=={F(p,14) for p in (1,3,5,9,11,13)}
```

Three roots: [closed phase-gate differences](https://github.com/eliottcassidy2000/math/commit/501546842ca492d27a10d5029dc6980180cc2347) recovers marked isolated numerators; [Delsarte essential-infimum obstruction](https://github.com/eliottcassidy2000/math/commit/3107979a650b4f7e9d095d7a230a163db09b0b0f) identifies why a measure-only proof misses those witnesses; [isolated conductor-axis reduction](https://github.com/eliottcassidy2000/math/commit/145e46d305f63fcbc3d8f1a38584a80788b05d99) is an unrelated example of isolating the actual prime slots before combining them. The peer's [signed defect-order bank](https://github.com/eliottcassidy2000/each-problem/commit/4a05d21ebc4a208fbc5219779a57645c45c51885) similarly derives a candidate denominator from two actual signs instead of a scalar bound, though its two-jump variance problem is distinct.
