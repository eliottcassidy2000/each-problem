# 184/5047 — mac-mini S84: sharp phase-adversarial live mass on punctured near-AP cores

Source [S84](https://github.com/eliottcassidy2000/math/commit/c2176a722d07697e7be0a07617612982df7f33bc) correctly identifies the all-dangerous tail's binomial cancellation as formal. Its proposed direct metric x-integral is developed in [Klein S288](https://github.com/eliottcassidy2000/math/commit/2068f3954dcbd41077cb05cb9796b72beee02985). Here we replace the variance estimate for one peeled runner by an exact worst-phase folded integral. This is about the common-start core with the last runner allowed an arbitrary initial phase, not general arbitrary-phase Lonely Runner.

## Results
Set rho=1/14, p=2rho=1/7, s=1-p. C consists of twelve positive speeds and G={t: ||ct||>=rho for every c in C}. Define
A(C,v)=min_theta meas{t in G: ||vt+theta||>=rho}.
Let v>max C be an integer satisfying divisor-covering: C union {v} has a multiple of every q=2,...,14. This is exactly v a multiple of m=lcm of the q in that range lacking a multiple in C.
For every core C=[1..13] minus {h}, all-height exact minima of A are as follows. The two extra twelve-speed cores are listed below. Values are rational, not sampled.

| hole h | m | arcs r | core mass | min A | attaining v | checked upper cutoff U |
|---:|---:|---:|---:|---:|---:|---:|
|1|14|2|1/14|3/49|14|28*|
|2|14|2|11/364|51/2548|14|41|
|3|14|4|11/273|115/3822|14|110|
|4|14|4|97/4004|893/84084|42|48|
|5|14|8|103/2860|3617/140140|14|193|
|6|14|4|7/858|7/1716|42|168|
|7|14|6|4319/51480|57191/2522520|14|14|
|8|56|4|950/21021|1471/42042|56|130|
|9|126|6|3273/56056|49685/1009008|126|912|
|10|70|4|1520/63063|718/45045|70|103|
|11|154|10|4733/76440|3953/76440|154|901|
|12|84|4|426/35035|563/105105|84|96|
|13|182|12|6617/194040|4637/194040|182|275|

* Hole 1 uses period two in v/14, not the discrepancy cutoff.

Additional C=[1..9] union {11,13,20}: m=84, r=6, core mass 1847/140140, min A=383/60060 at v=84, U=149. With 30 in place of 20: m=84, r=10, mass 11087/630630, min A=11449/1261260 at v=84, U=204.

All fifteen cores have a common exact floor 7/1716. The unique minimum value in the table occurs at hole 6, v=42. A maximizing danger-window start is x=7/11 in the folded coordinate y=vt mod 1 (so take theta=-rho-x modulo 1); the unshifted safe mass there is 7/858, twice the worst-phase value. For h=12,13 the phase-zero minima equal the adversarial values. Removing the covering restriction changes the answer: h=12 has zero worst-phase mass at v=18,24,30, and no other v>13; h=13 at v=13 alone among v>12. These zero-minima refer to potentially nonzero initial phase.

## Exact folded integral
Write G as the disjoint union of r intervals I_j with lengths l_j (endpoints irrelevant to measure). Under y=vt mod1 each interval contributes floor(v*l_j) to the density of the folded occupancy plus one directed circular residual interval of length frac(v*l_j), starting at {v*a_j}. Let W_v(y) be the resulting nonnegative integer step function; scaling ensures integral W_v=v*|G|. Thus
A(C,v)=|G| - (1/v) max_x integral_{x}^{x+p} W_v(y)dy.
The moving-window integral is continuous piecewise linear. Its breakpoints are precisely among the endpoints of W_v and those endpoints shifted by -p. The maximum therefore needs at most 4r+2 exact candidate starts. The actual phase matters, unlike an occupancy histogram alone. One can put all endpoints over D=lcm(7, endpoint denominators), keep integer interval contributions to W, and evaluate every window using prefix area. Replaying the 15 banks certifies the table with 13,474 exact candidate-start evaluations (including redundant exploratory checks).

## All-height cutoff
The worst possible danger length within one interval is at most p*floor(v*l_j)+min(p,frac(v*l_j)) in folded units. Subtract from v*l_j; the phase-independent lower bound per interval is [s*floor(v*l_j)+max(0,frac(v*l_j)-p)]/v. Relative to s*l_j the loss is at most ps/v (maximum of p and s tent at frac=p). Summing gives
A(C,v)>=s|G| - rps/v.
If a candidate a<s|G| is attained, no v>floor(rps/(s|G|-a)) can improve it. If a=s|G|, the endpoint phases and residual lengths repeat with period D0=lcm of endpoint denominators in v. Along the m-step ray the residual integral difference from s*v*|G| repeats with period lcm_j den(endpoint_j)/gcd(m,den(endpoint_j)). Consequently the negative correction divided by v is always smallest at the first occurrence of a residue; the hole-1 case has period 2 and both representatives tie at mean. The finite replay uses the bound before or at the final candidate, so cannot omit a better value.

This avoids expansion of all mixed subset moments and even the endpoint autocorrelation: the entire translated one-peel problem is a circular moving-window integral. It is stronger than an unshifted certificate and establishes a small positive floor for these fifteen unbounded divisor-covering families. It does not treat all twelve-speed cores, simultaneous adversarial phases, or unrestricted LRC14.

## Archive and crosswalks
- [Tribonacci interval conflict graph](https://github.com/eliottcassidy2000/math/commit/c7d9c22ff5d17d2e985d0bdebcaf591423613551): an interval ordering simplifies a combinatorial partition function; here ordered endpoints give the entire metric response.
- [k-fold partition identity](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3): the scalar cancellation is exact but loses positions, like S84's moment sum.
- [7,21 and apex-7 numerical echo](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46): p=1/7 here is a window length, not a tournament obstruction. The v=42 worst mark also echoes Catalan 42 and the separate tagged triangle budget in numerology/42/README.md.
- Peer [punctured Farey cells](https://github.com/eliottcassidy2000/each-problem/commit/832be87eeb0c467626ff84e5df89a800be030544) gives a linear-size candidate set per old Farey cell. The folded window operator is a natural next layer after those exact cells, rather than a new global bound from the Farey limit.
- Supporting layers: [live-mass to phase occupancy](https://github.com/eliottcassidy2000/translations/blob/main/live-mass-to-phase-occupancy-to-dilated-carry-clusters.md), [polar filters and fixed-margin cuts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lrc/weil-multi-prime-polar-and-cut-receiver.md), [42](https://github.com/eliottcassidy2000/numerology/blob/main/42/README.md).

## Exact replay
```python
from fractions import Fraction as F
from math import floor,lcm
def clip(I,v,rho):
 J=[]
 for a,b in I:
  for j in range(floor(v*a),floor(v*b)+1):
   x=max(a,(j+rho)/v);y=min(b,(j+1-rho)/v)
   if x<y:J.append((x,y))
 return J
def core(C):
 I=[(F(0),F(1))]
 for v in C:I=clip(I,v,F(1,14))
 return I
def fold(I,v):
 # integer endpoints in common denominator D, full wind contributes base
 D=lcm(7,*(x.denominator for z in I for x in z))
 p=D//7; N=0; E={0:0,D:0}
 for a,b in I:
  A=int(a*v*D);B=int(b*v*D);q,r=divmod(B-A,D);N+=q
  a=A%D;b=(a+r)%D
  if r==0:continue
  def seg(a,b):
   E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
  if a<b:seg(a,b)
  else:seg(a,D);seg(0,b)
 K=sorted(E);H=[];S=[0];h=N
 for a,b in zip(K,K[1:]):
  h+=E[a];H.append(h);S.append(S[-1]+h*(b-a))
 from bisect import bisect_right
 def integral(t):
  q,r=divmod(t,D)
  j=bisect_right(K,r)-1
  return q*S[-1]+S[j]+H[j]*(r-K[j])
 shifts=set(K[:-1])|{(a-p)%D for a in K[:-1]}
 best=max(integral(x+p)-integral(x) for x in shifts)
 worst=min(integral(x+p)-integral(x) for x in shifts)
 true=integral(p//2)-integral(-p//2) if p%2==0 else None
 return F(S[-1]-best,D*v),F(S[-1]-worst,D*v),len(shifts),F(best,D*v)
def bound(I,v):
 p=F(1,7);s=1-p
 return sum((s*floor(v*(b-a))+max(F(0),v*(b-a)%1-p))/v for a,b in I)
def analyze(C):
 I=core(C);L=sum(b-a for a,b in I);r=len(I);U=floor(F(1,7)*r/L)+1
 fails=[];low=None;checks=0
 for v in range(max(C)+1,max(max(C)+2,U+1)):
  a,b,k,z=fold(I,v);assert a>=bound(I,v);checks+=k
  if a==0:fails.append(v)
  if low is None or a<low[0]:low=a,v
 print(C,'r',r,'L',L,'cut',U,'zero',fails,'min',low,'checks',checks)
 print('intervals',I)
for C in [tuple(range(1,13)),tuple(range(1,12))+(13,),tuple(range(2,14)),tuple(range(1,11))+(12,13),tuple(range(1,10))+(11,13,20),tuple(range(1,10))+(11,13,30)]:analyze(C)
def covered(C):
 I=core(C);L=sum(b-a for a,b in I);r=len(I);p=F(1,7);s=1-p
 m=lcm(*(q for q in range(2,15) if not any(v%q==0 for v in C)))
 V=m*(max(C)//m+1)
 a,b,k,z=fold(I,V)
 # Min over all multiples is attained within one residue period: periodic tent on endpoints.
 period=lcm(*(x.denominator//__import__('math').gcd(x.denominator,m) for w in I for x in w))
 best=(a,V);checks=k
 n=V//m
 # if equality at first, seek a nonzero negative deficit within modest bank first
 for j in range(n+1,n+min(period+1,50)):
  v=m*j;a,b,k,z=fold(I,v);checks+=k
  if a<best[0]:best=(a,v)
 if best[0]<s*L:
  U=floor(r*p*s/(s*L-best[0]))
  for j in range(n,U//m+1):
   v=m*j;a,b,k,z=fold(I,v);checks+=k
   if a<best[0]:best=(a,v)
 else:
  U=m*(n+period-1)
  if period>100000: print('unresolved equality',C,period);return
  for j in range(n,n+period):
   v=m*j;a,b,k,z=fold(I,v);checks+=k
   if a<best[0]:best=(a,v)
 print('COVER',C,'m',m,'r',r,'mass',L,'worst',best,'U',U,'period',period,'checks',checks)
for h in range(1,14):covered(tuple(i for i in range(1,14) if i!=h))
covered(tuple(range(1,10))+(11,13,20));covered(tuple(range(1,10))+(11,13,30))
```
