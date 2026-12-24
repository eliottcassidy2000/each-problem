# 185/5047 — mac-mini S85: two adversarial outsider phases, sharp punctured-core floor

Source: [S85](https://github.com/eliottcassidy2000/math/commit/a761aebdea84b01bb3697845b3174cbd160b6294) identifies the exact middle-interval integral for the near-AP residue. The preceding [S84 transfer](https://github.com/eliottcassidy2000/each-problem/commit/6bd2840973bd79e00d787e1e265d691d95d2242d) used one folded moving window. Here two independently offset runners are handled with a linear first-phase event bank, not a Cartesian product of all raw endpoints.

## Sharp theorem
For h=1,...,12 let C=[1..12] minus {h}. Let v,w be integers with max C<v<w, and suppose C union {v,w} contains a multiple of each modulus 2,...,14. With all eleven core runners starting together, and arbitrary independent initial phases theta,eta on v,w,
[
\operatorname{meas}\{t:\|ct\|\ge1/14\ (c\in C),\ \|vt+\theta\|\ge1/14,\ \|wt+\eta\|\ge1/14\}\ge 7/1716.
]
This is sharp at h=6, v=13, w=42, theta=391/392, eta=19/28. Direct clipping at those phases gives exactly the three safe intervals [1/14,365/5096], [813/5096,9/56], [127/154,139/168], with total length 7/1716. Thus the same global floor as our one-outsider theorem persists with a genuinely independent second phase, on these twelve core families. No statement about arbitrary eleven-speed cores or arbitrary phases of the eleven core runners.

## Finite-height reduction
Let G be the core-safe set, L its measure and r its interval count, p=1/7, s=6/7. Write A(v)=the exact minimum first-phase safe mass (S84). For any independently shifted v,w we have the following lower bounds:
1. (1-2p)L - rps(1/v+1/w), by two one-window tent bounds.
2. A(v)+A(w)-L, by inclusion-exclusion of the two live subsets of G.
3. A(v)-pL-rps/w, by first peeling and bounding the second danger on all G.
4. s*A(v)-R_v ps/w, by first peeling then applying the tent to the remaining intervals. R_v is the largest possible number of intervals after the first clipping.

The first phase x is the beginning of a periodic danger band of length p/v in the time coordinate. Work mod 1/v; arrangement events are x = a or a-p/v mod 1/v for each endpoint a of G. On intervening open cells the number of live intervals is constant, so R_v is found exactly at endpoints and midpoints. Overcounting components at isolated points is harmless.

For b=7/1716, if v>floor(2rps/((1-2p)L-b))+1 then bound 1 gives >b. For every smaller v, s*A(v)>b (minimum slack 5/1716, at h6 v13, exact test). Bounds 3 and 4 give a finite cutoff W as the minimum of floor(rps/(A(v)-pL-b)) (infinite if denominator nonpositive) and floor(R_v ps/(sA(v)-b)). If w>W, one bound gives >b. For each v,w within this finite region the divisor-covering condition reduces to w multiple of the lcm of all q in 2..14 lacking a multiple in C union {v}; no other w need be tested. Bound 2 handles 94 of the 140 finite pairs. The remaining 46 require the simultaneous phase calculation. The largest w in this bank is 588. Table for h=1..12 (first v cutoff M, largest w cutoff W reached, total finite pairs, simultaneous tests):
```
1   42 31 2 0
2   65 72 9 0
3   64 60 9 0
4   79 102 17 1
5   85 82 16 0
6   106 588 71 42
7   46 58 6 0
8   58 54 0 0
9   57 55 0 0
10  77 110 3 0
11  69 68 0 0
12  95 270 7 3
```

## Exact joint integral in one phase register
Choose D=lcm(7v,7w, denominators of all core interval endpoints). Express time in units 1/D. Put V=D/v, W=D/w, P=V/7. First danger starts x+jV and ends x+P+jV, x in [0,V). Its complement has intervals [x+P+jV,x+(j+1)V]. After clipping with core, each endpoint is either fixed (a core endpoint z) or moving (x+u+jV, u=0,P). Core clipping changes only at x=z-u mod V.

Fold the surviving set by w as in S84. The second moving window of length D/7 in folded integer units maximizes danger at one of the folded endpoints or its negative D/7 translate. As x varies:
- two fixed endpoints have constant relative position;
- two moving endpoints have constant relative position mod D because both move at speed w;
- moving and fixed endpoints can change order only when w(x+u+jV-z) is 0 or ±D/7 modulo D, i.e. x = z-u+c modulo gcd(V,W), where c is 0 or ±W/7. Fold wraps themselves may be ignored on a circle (or treated as a common origin change).

Include all those x values in [0,V), plus core clipping events and zero. Between them the integral corresponding to each candidate second window is affine: pairwise order of all folded endpoints and their window translates stays fixed up to circular origin. Whole wraps in first-clipped interval length change only when its two endpoints align mod W, already included. Therefore the joint safe mass minimized over the second phase is the minimum of finitely many affine functions on each first-phase cell, hence concave there. Its minimum is attained at a first-phase endpoint. No gridding approximation: each x is an exact integer unit 1/D; maximization of the second phase is the literal window sweep. The candidate count is <=1+4r+12r*w/gcd(v,w). For the 46 difficult pairs, 543,228 first-phase candidates were evaluated. The minimum is 7/1716, attained on exactly one pair of speeds and core index in that bank, as displayed above. Other pairs in the bank strictly clear the target; the theorem only claims an attaining tuple, not unique phases globally.

## Links / translations
- [Exact-fiber second-order drift](https://github.com/eliottcassidy2000/math/commit/97f7fb63b999a5cd5005699ff9879ece7eede39f): the surviving arrangement boundaries, not all formal terms, pay for the calculation. Our phase sweep is exact rather than a strand-area estimate.
- [Translated AP binary IFS](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50): mod14 has the 2×7 split; the present shared seam gcd(V,W) retains the actual wrapped coincidences.
- [Polygon sides versus diagonal resonance debt](https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213): the opposite phase-pair interactions are inside data rather than independent marginal hazards. No transfer of a tournament theorem.
- Peer [punctured Farey row bank](https://github.com/eliottcassidy2000/each-problem/commit/832be87eeb0c467626ff84e5df89a800be030544) supplies the exact old core intervals; [AP/GW tight twins](https://github.com/eliottcassidy2000/each-problem/commit/7343091f425da245b3d14c527ad19950246079bf) shows why the named boundary contacts may determine the first new interval. A useful next question: can the one-dimensional event law be lifted to three independently offset outsiders without cubic raw endpoint enumeration?
- Supporting layers: [common phase bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/erdos-s241-exact-common-phase-bank.md), [triangular projection budget](https://github.com/eliottcassidy2000/translations/blob/main/runner-singleton-pair-to-triangular-projection-budget.md), [numerology 182](https://github.com/eliottcassidy2000/numerology/blob/main/182/README.md). Here 182=13·14 is a missing-modulus lcm, independent of the archived 182 missed-candidate count.

## Self-contained exact Python replay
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
from math import gcd
p=F(1,7);s=1-p;ps=p*s
target=F(7,1716)
bank=[]
for h in range(1,13):
 C=tuple(i for i in range(1,13) if i!=h);I=core(C);L=sum(b-a for a,b in I);r=len(I);m=lcm(*(q for q in range(2,15) if not any(v%q==0 for v in C)))
 assert (1-2*p)*L>target
 M=floor(2*r*ps/((1-2*p)*L-target))+1
 Fails=[];minlb=None;zero=[];ns=0;maxw=0
 cache={}
 def A(v):
  if v not in cache:cache[v]=fold(I,v)[0]
  return cache[v]
 for v in range(max(C)+1,M+1):
  A0=A(v)
  assert s*A0>target
  # after clipping G by v at most r+v components (actually <=r+v)
  # max components over first-phase endpoint chambers
  P=F(1,7*v);V=F(1,v);Xs=sorted({F(0)}|{(a-u)%V for z in I for a in z for u in (0,P)})
  Y=Xs+[(a+b)/2 for a,b in zip(Xs,Xs[1:]+[V])]
  def cnt(x):
   return sum(max(a,x+P+j*V)<min(b,x+(j+1)*V) for a,b in I for j in range(floor(v*(a-x))-1,floor(v*(b-x))+1))
  R=max(map(cnt,Y))
  t1=floor(r*ps/(A0-p*L-target)) if A0>p*L+target else 10**9
  t2=floor(R*ps/(s*A0-target))
  W=min(t1,t2)
  if W<=v:continue
  maxw=max(maxw,W)
  # covering condition: each missing q divides v or w
  m2=lcm(*(q for q in range(2,15) if not any(a%q==0 for a in C+(v,))))
  for w in range(m2*(v//m2+1),W+1,m2):
   ns+=1
   B=A0+A(w)-L
   if B<target:Fails.append((v,w,B));bank.append((h,v,w))
   if minlb is None or B<minlb[0]:minlb=(B,v,w)
 print(h,'m',m,'r',r,'M',M,'wmax',maxw,'zero',zero,'tested',ns,'fail',len(Fails),'min',minlb,'cases',Fails[:30],flush=True)

def exact_two(I,v,w):
 from bisect import bisect_right
 D=lcm(7*v,7*w,*(x.denominator for z in I for x in z));V=D//v;W=D//w
 P=V//7;Q=D//7
 J=[(int(D*a),int(D*b)) for a,b in I]
 g=gcd(V,W);X={0}
 for a,b in J:
  for z in (a,b):
   for u in (0,P):
    X.add((z-u)%V)
    for c in (0,W//7,-W//7):
     base=(z-u+c)%g
     X.update(range(base,V,g))
 def first(x):
  K=[]
  for a,b in J:
   # live intervals start x+P+j*V, finish x+(j+1)*V
   for j in range((a-x)//V-1,(b-x)//V+1):
    l=max(a,x+P+j*V);h=min(b,x+(j+1)*V)
    if l<h:K.append((l,h))
  return K
 def second(K):
  N=0;E={0:0,D:0}
  def seg(a,b):
   E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
  for a,b in K:
   A=a*w;B=b*w;q,r=divmod(B-A,D);N+=q
   a=A%D;b=(a+r)%D
   if r:
    if a<b:seg(a,b)
    else:seg(a,D);seg(0,b)
  H=[];S=[0];T=sorted(E);n=N
  for a,b in zip(T,T[1:]):
   n+=E[a];H.append(n);S.append(S[-1]+n*(b-a))
  def cum(t):
   q,r=divmod(t,D);j=bisect_right(T,r)-1
   return q*S[-1]+S[j]+H[j]*(r-T[j])
  best,y=max((cum(y+Q)-cum(y),y) for y in (set(T[:-1])|{(a-Q)%D for a in T[:-1]}))
  return S[-1]-best,y
 best=None
 for x in X:
  K=first(x);m,y=second(K)
  if best is None or m<best[0]:best=(m,x,y)
 return F(best[0],D*w),F(best[1],D),F(best[2],D),len(X)

print("BANK",len(bank),flush=True)

assert len(bank)==46
count=0
for h,v,w in bank:
 C=tuple(i for i in range(1,13) if i!=h);I=core(C);z=exact_two(I,v,w);assert z[0]>=target;count+=z[3];print(h,v,w,z,flush=True)
assert count==543228
```
