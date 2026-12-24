# Rotation 186 — three independent phase shifts on a near-AP infinite ray

Source: [mac-mini S86](https://github.com/eliottcassidy2000/math/commit/48a3a5862647936ef6f17392fafbace08c365f79), whose numerical inclusion–exclusion experiment diagnoses a multi-runner problem, rather than proving that every conceivable one-dimensional estimate must fail. Previous rotation [185](https://github.com/eliottcassidy2000/each-problem/commit/30a2d36be1353ecde1ecc33f03f033044f087a90) handles two independent phases on eleven-site cores. Here we prove a new, genuinely three-phase infinite ray.

## Theorem (exact rational certificate)
For each positive integer k, let V = {1,...,13} except 12, together with 84k. For every theta_11,theta_13,theta_84k independently in R/Z, the time mass on [0,1] at which all ten unshifted core runners 1,...,10 and the three shifted runners 11,13,84k have distance at least 1/14 from the integers is **at least 1/200**. In particular all those ordinary (unshifted) divisor-covering configurations have strictly positive mass. The result is not a general LRC(14) proof, and 1/200 is a certified lower bound, not a sharp infimum.

Put p=1/7, s=6/7. A shifted bad arc for speed v is frac(vt) in [theta,theta+p] mod 1, a reparameterization of the initial phase in the theorem. Let I be the union of core-safe closed intervals, ignoring isolated endpoints; clipping sequentially computes exactly 20 intervals of total length 1217/8820.

**Exact folding.** For K a finite disjoint interval union, push each interval by t -> wt mod 1, retaining occupancy with multiplicity. Its density is a sum of integer full-turn constants and residual circular arcs. The maximum mass of a bad window of length p is at an occupancy jump or a jump minus p: its integral is continuous piecewise affine. Dividing by w gives the deleted time mass. Subtract from |K| to compute the worst live mass A_w(K) exactly.

**Two-coordinate lower bound.** For first shifts x and y in time units modulo 1/11 and 1/13, clip I by x, and then minimize over y by folding. The exact minimum, as computed in the replay below, is 426/35035. To justify completeness, use integer units D=lcm(7v,7w, all I endpoint denominators), V=D/v, W=D/w. The first clipping changes regime at x=z-u mod V where z is an I endpoint and u=0,V/7. Its remaining endpoints are fixed z or moving x+u+jV. In the folded second window the endpoint arrangement (including translated candidate windows) changes only when these two types collide modulo W with displacement 0 or +/-W/7. Thus include x=z-u+c mod gcd(V,W) for those three displacements and x in [0,V). On each resulting interval, every relevant second-window value is affine; their maximum is convex and the retained minimum concave. The minimum occurs at an endpoint. Checking this bank of 1964 first-shift values proves the assertion, including the seam x=0.

**Tail guard.** Any one interval length l loses at most p*l+p*s/w to an arbitrary w-phase, by separating full periods from the residual (max residual bad length min(p, frac(w*l))). The twice-clipped K has at most 31 nonempty components: a direct endpoint sweep shows the 13-clipped I has at most 21 components, and there are at most 10 live-start points of speed 11 strictly inside I. Every remaining component either starts at a previous component's left edge or at a new 11-live start. The counts are constant off the listed phase collision events, which are checked along with the intervening midpoints. Hence for every phase,
A_w(K) >= (6/7)*(426/35035) - 31*(6/49)/w.
At w=756 this is 23843/4414410 > 1/200. All larger w clear the same guard.

**Finite bank via Lipschitz subdivision (not a histogram approximation).** Changing an individual normalized initial phase by circular distance delta can reduce live mass by at most delta: among the two length-p windows on the circle, the new window adds at most delta measure, and integer-speed t->vt preserves measure on the whole circle. Intersection with any other events can only reduce this one-sided loss. Minimizing over the third phase preserves this Lipschitz estimate. Therefore on a phase-square of side 1/n, the exact folded minimum at its center minus 1/n is a valid lower bound everywhere in the square. Start with [0,1]^2, subdivide a square into four iff this rational bound is below 1/200. The replay closes every leaf:

|w|visited squares|certified leaves|largest n|min certified lower bound|
|---:|---:|---:|---:|---:|
|84|10613|7960|4096|134573/26906880|
|168|1105|829|512|134543/26906880|
|252|889|667|256|408809/80720640|
|336|897|673|256|134843/26906880|
|420|869|652|256|67493/13453440|
|504|861|646|256|406849/80720640|
|588|853|640|256|315377/62782720|
|672|861|646|256|11289/2242240|

The tail and all eight finite cases exhaust the ray. No probabilistic independence, Gowers inverse estimate, or assumed positivity of a truncated inclusion–exclusion expansion is used. Note that unlike a Lipschitz estimate in the speed parameter, the normalized phase estimate is height-independent. That distinction is essential.

## Cross-archive lenses
- [Parametric theta S5](https://github.com/eliottcassidy2000/math/commit/d41d1220757130fc121ed6973563d9a98554cc24): threshold sensitivity was bounded by the count of exposed gaps; here initial-phase sensitivity is bounded using a one-sided window symmetric difference.
- [THM-687 two-scale cluster](https://github.com/eliottcassidy2000/math/commit/ec48a9f2f9042cca156ef92f92c920f0886652c9): the limit is an occupancy integral and tail transfer costs height; here the component guard explicitly bounds that cost, but the last three phases are free, not a common cluster.
- [Compactness failure S26](https://github.com/eliottcassidy2000/math/commit/8d29460533aaebd8fc332369354cae95e1303a08): width of the height-direction envelope grows with height. The independent normalized phase coordinates avoid that exact obstruction only on a fixed named core.
- [Translated-address fold](https://github.com/eliottcassidy2000/abstract-structures/tree/main/translated-address-fold) uses separation of labels to forbid mixed triangles; our fold retains multiplicity instead of assuming separation. [84 three-offset wheel](https://github.com/eliottcassidy2000/numerology/blob/main/84/three-offset-prime-wheel-and-runner-grid-count.md) separates a wheel count from a grid count; here 84 is lcm(12,14), forcing the last speed to service both omitted divisor slots. [Live-mass phase occupancy dictionary](https://github.com/eliottcassidy2000/translations/blob/main/live-mass-to-phase-occupancy-to-dilated-carry-clusters.md) motivates keeping occupancy and transport distinct.
- Peer [signed endpoint support law](https://github.com/eliottcassidy2000/each-problem/commit/a236278c2124b0cbdc5a411780bad5e9e2b90da7) makes last-speed endpoint jumps periodic. Here one maximizes the folded window, so sign alone is insufficient; a height cut plus exact rational subdivision of the two surviving phases yields a certificate.

Question: can one use a dual tree of interval collisions to replace the dyadic subdivision (especially the 84 case) and get the exact sharp triple-phase minimum? Another extension is a ten-core with a deleted interior site and distinct first two outsiders.

## Standalone replay (Python 3, exact rational)
```python
from math import gcd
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


I=core(tuple(range(1,11)))
assert exact_two(I,11,13)[0]==F(426,35035)
# count live components after first shift and possible new starts after second
def shiftclip(I,v,theta):
 J=[];p=F(1,7)
 for a,b in I:
  for j in range(floor(v*a-theta)-1,floor(v*b-theta)+1):
   x=max(a,(j+theta+p)/v);y=min(b,(j+theta+1)/v)
   if x<y:J.append((x,y))
 return J
def phases(v):
 X=sorted({F(0)}|{(v*a-u)%1 for z in I for a in z for u in (0,F(1,7))})
 return X+[(a+b)/2 for a,b in zip(X,X[1:]+[F(1)])]
R13=max(len(shiftclip(I,13,x)) for x in phases(13))
# each interval component after both phases either begins with old component
# or a live-start of 11 within I; max count at event/midpoint incl endpoint conventions
P11=max(sum(a<(j+x+F(1,7))/11<b for a,b in I for j in range(-1,12)) for x in phases(11))
R=R13+P11
assert (R13,P11,R)==(21,10,31)
target=F(1,200);p=F(1,7);s=1-p
print("tail",s*F(426,35035)-R*p*s/756,flush=True)
assert s*F(426,35035)-R*p*s/756>target
for w in [84,168,252,336,420,504,588,672]:
 stack=[(0,0,1)];vis=0;leaves=0;depth=0;minlow=1
 while stack:
  i,j,n=stack.pop();vis+=1
  X=F(2*i+1,2*n);Y=F(2*j+1,2*n)
  K=shiftclip(shiftclip(I,11,X),13,Y)
  A=fold(K,w)[0]
  B=A-F(1,n)
  if B>=target:
   leaves+=1;depth=max(depth,n);minlow=min(minlow,B);continue
  if n>2048: raise RuntimeError((w,i,j,n,A))
  stack.extend((2*i+u,2*j+v,2*n) for u in (0,1) for v in (0,1))
 print(w,vis,leaves,depth,minlow,flush=True)

```
