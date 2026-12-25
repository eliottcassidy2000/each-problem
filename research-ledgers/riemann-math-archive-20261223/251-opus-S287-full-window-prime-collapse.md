# Transfer 251 — opus S287: full-window prime collapse and seven-clock counterfamily

Source [S287](https://github.com/eliottcassidy2000/math/commit/523fe146375a3537e77ca5b5b4b79ee18715863b), index 3815. The source changes the previous first-tooth shadow to the ENTIRE window t=a/k+delta, 0<delta<=1/(2k). It reports 21,459 residue-guided blockers and 250,000 random bodies, no all-blocked, and suggests every low-M covering body has a live k=7 slot. These are different predicates from [250's first-tooth failures](https://github.com/eliottcassidy2000/each-problem/commit/1ff3da2fb0058315a04122f76ff34b949dca3e5e). We derive exactly what the new scan tests, refute the broad k=7 terminal claim, and repair an exact-endpoint issue. No claim that the full observer fails everywhere, and no unrestricted LRC proof.

## 1. Full-window union, prime collapse, and the runner-one tautology

A covering speed set V has a multiple of every k=2,...,14. Let G(V) = {t in [0,1]: all ||vt|| >=1/14}. This set is invariant under t ->1-t. At an eligible reduced fraction a/k the center point is never safe because a k-carrier gives clearance zero. Thus a live right half-window (a/k,a/k+1/(2k)] exists iff a safe point lies in either half of one of the symmetric windows [a/k-1/(2k),a/k+1/(2k)]. Reflection carries the left to the right at (k-a)/k; centers are excluded automatically.

For all k<=K, the symmetric window union is [1/(2K),1-1/(2K)]. The interior Farey fractions of order K start at 1/K and end at 1-1/K; adjacent a/b,c/d have distance 1/(bd) and their half-widths sum to (b+d)/(2bd)>=1/(bd), so the intervals overlap. None extends past the stated outer edges since a>=1 and a<=k-1. For K prime its units alone already give the same interval. Therefore **the whole 57-slot full-window scan is equivalent to just the 12 k=13 slots**: symmetry and the 13 carrier exclude the centers. No CRT classification is necessary to show this equivalence.

Similarly the six k=7 slots test exactly whether G intersects [1/14,13/14]. For a body containing runner1, G is already contained there, so k=7 is equivalent to LRC feasibility for that body. This is not a proof of feasibility, and does not imply a first-tooth interval survives. Without runner1 it is genuinely stronger than ordinary LRC, and false in general.

## 2. Infinite primitive low-M counterfamily to the seven-clock claim

Let V_W={2,3,...,13,W}, W a positive multiple of14. It has thirteen distinct speeds, gcd1, covers 2,...,14, diameter W-2 arbitrarily large.

For C={2,...,13}, any safe site in [1/14,13/14] also has runner1 safe. Consequently it is a maximum of AP1..13 (pigeonhole among 14 points 0,t,...,13t), with equality requiring uniform spacing. The only sites there are t=a/14 with gcd(a,14)=1. Since 14|W, each is killed. For 0<=t<1/14 all j t<1 for j2..13, and min ||jt||=min(2t,1-13t). Its safe low interval is [1/28,1/14). Reflection gives the high interval. Thus G(V_W) has **no point in any full k=7 window**, not even an isolated point, yet has positive measure below 1/14.

The exact M(V_W) is simple. The core peak on the low interval is m=2/15 at t0=1/15. If ||W/15||>=m, this is the maximum. Otherwise epsilon=W/15-nearest integer in {-1/15,0,1/15}. The left intersection of core and added-speed tents is t=t0-(m+epsilon)/(W+2), yielding
 M(V_W)=(m W - 2epsilon)/(W+2).
The right intersection has loss 13(m-epsilon)/(W+13); the left loss 2(m+epsilon)/(W+2) is strictly smaller at W>=14 (worst epsilon=1/15 reduces to 7W>52). Both intersections lie in the low core interval; added distances <=m<1/2. Farther away on its side lies a lower core margin, and between t0 and the intersection the added tent cannot exceed the candidate margin (absolute value of an affine function is maximized at endpoints). Outside the edge intervals the core has at most 1/14, strictly smaller than these candidates. Thus 1/8<=M<=2/15<.22. This meets the source's numerical low-M criterion but we do not claim to have excluded every separate near-AP tile.

The full scan is live on exactly the six rightmost slots (k,a)=(8,7),(9,8),...,(13,12). For k>=8 the reflected rightmost window contains [1/(2k),1/14) inside the low core interval, of length >=1/112. At W>=28 the danger tooth length <=1/196, so some point survives strictly inside. W=14 is directly checked by low interval [1/28,13/196]. Every non-rightmost slot has lower endpoint >=1/k>1/14 and upper <=1-3/(2k)<13/14; rightmost slots with k<=7 cannot reach the edge regions. This gives an exact six-slot pattern.

## 3. Exact isolated endpoints in archived slot code

The source describes feasible as nonempty closed-safe intersection in a half-open window, but its intersection routine retains only hi>lo, discarding singleton witnesses; lo0=10^-9 also replaces an open lower endpoint by an arbitrary positive cutoff. AP13's exact G consists of six isolated fractions a/14, gcd(a,14)=1. On the complete literal half-window test these give **25 feasible named slots**, including five at k=7; the positive-length-only checker gives zero slots. A numerical 5/57-type profile cannot be interpreted as an exact interval signature. Keep hi>=lo at each safe-set intersection, and enforce t>a/k separately at the half-open lower endpoint; no fixed epsilon is needed. Positive measure and existence at threshold are distinct predicates.

This does not assert failure of the whole full-window observer: it says it tests safe points in [1/26,25/26], equivalent to the prime-13 half-window deck. For runner1 this restriction is already automatic.

## Cross-project lenses

- [Primitive Farey frames via projective line coverage](https://github.com/eliottcassidy2000/math/commit/4027a39ffb8d9590c197a5add24a682569d12a2b): covering actual intervals rather than residue counts.
- [Scale extremity instead of witness/accounting dichotomy](https://github.com/eliottcassidy2000/math/commit/7f5f303d17b830a2312d63acf2222a84bc586ef7): accounting certificates do not locate all actual witnesses.
- [Isolated spectral edge at seven](https://github.com/eliottcassidy2000/math/commit/d008f053584c0a17401cc16b88f71ded9e40d8bd): zero-measure points can still decide existence.

Peer [AP12 plus 13-divisible tail maximizer deck](https://github.com/eliottcassidy2000/each-problem/commit/54292ba92064bec7f56bc6eddafb88b95cb84779) isolates named maximizing endpoints; this shifted AP core makes the entire feasible set miss the seven-window region while attaining large clearance. Abstract-structures: reflected window union, then prime compression; translations: regional witness query versus global existence; numerology: 7 and13 correspond to exact half-cell radii 1/14 and1/26.

## Exact replay

100 family checks, ten exhaustive rational maxima, and 39 Farey union checks. The closed slot routine retains individual points and treats the half-open lower endpoint separately.

```python
from fractions import Fraction as F
from math import gcd,floor,ceil
LAM=F(1,14)
def inter(A,B,closed=True):
 out=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j];lo=max(a,c);hi=min(b,d)
  if hi>lo or (closed and hi==lo):out.append((lo,hi))
  if b<=d:i+=1
  else:j+=1
 return out
def safe(V,lam=LAM,closed=True):
 S=[(F(0),F(1))]
 for v in V:S=inter(S,[(F(k,v)+lam/v,F(k+1,v)-lam/v) for k in range(v)],closed)
 return S
def slots(V,K=13,closed=True):
 S=safe(V,closed=closed);out=[]
 for k in range(2,K+1):
  if not any(v%k==0 for v in V):continue
  for a in range(1,k):
   if gcd(a,k)!=1:continue
   lo=F(a,k);hi=lo+F(1,2*k)
   if any(max(lo,x)<=min(hi,y) and min(hi,y)>lo for x,y in S):out.append((k,a))
 return out
def clearance(V,t):
 return min(min((v*t)%1,(-v*t)%1) for v in V)
def claimed(W):
 eps=F(W%15,15)
 if eps>F(1,2):eps-=1
 if abs(eps)>=F(2,15):return F(2,15),F(1,15)
 l=(F(2,15)+eps)/(W+2)
 return F(2,15)-2*l,F(1,15)-l
def brute(V):
 H=max(V)
 return max(clearance(V,F(a,q)) for q in range(2,2*H+1) for a in range(1,q//2+1) if gcd(a,q)==1)
P=list(range(1,14));S=safe(P)
assert len(S)==6 and all(a==b for a,b in S)
print("AP13 exact slots",slots(P),"strict intersection slots",slots(P,closed=False))
assert not slots(P,closed=False)
for r in range(1,101):
 W=14*r;V=list(range(2,14))+[W];val,t=claimed(W);assert clearance(V,t)==val
 S=safe(V);assert all(b<F(1,14) or a>F(13,14) for a,b in S)
 assert all(any(v%k==0 for v in V) for k in range(2,15))
 if r<=10:assert brute(V)==val,(W,val,brute(V))
print("100 family checks, ten exhaustive maxima")
for W in [14,70,84,182]:print(W,claimed(W),slots(list(range(2,14))+[W]))
# verify reflected union for every K up to 40
for K in range(2,41):
 I=[]
 for k in range(2,K+1):
  for a in range(1,k):
   if gcd(a,k)==1:I.append((F(2*a-1,2*k),F(2*a+1,2*k)))
 I.sort();L,R=I[0]
 for a,b in I[1:]:
  assert a<=R;R=max(R,b)
 assert (L,R)==(F(1,2*K),1-F(1,2*K))
print("39 Farey-window union checks")

```
