# S14 transfer: coupled length/component potential with optimal uniform ratio

Transfer 547/5399, named source ordinal 2829, kind-pasteur:2026-07-02:S14, [source commit 6e316ece814f1aa7b9916963b7fa1ec9e16baeac](https://github.com/eliottcassidy2000/math/commit/6e316ece814f1aa7b9916963b7fa1ec9e16baeac). Read actual [LRCPeelAssembly.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCPeelAssembly.lean) from the frozen archive: length_diffF_ge, dangerPair as two unwrapped combs, damped_peel, goodRegion2_pos_of_peel, exists_lonely_of_goodRegion2_pos. No independent Lean rebuild. Archived damped_peel loses 4h per old component divided by the new speed. Earlier S11 transfer already sharpened plain length via exact phase discrepancy; here we keep **length and fragmentation jointly in one propagated potential**. It is not an unconditional LRC proof.

## 1. Sharp single-interval joint charge

Write rho=2h in (0,1), g=1-rho. Let G be a finite disjoint union of positive-length intervals, k(G) count positive-length components, and L(G) its total length. Endpoints do not change L; use the closure of the positive-length pieces for component counting, and take genuine separated components so isolated points do not add to k. The new allowed set for speed w>0 and arbitrary phase phi is the periodic open comb C = union of ( (j+phi)/w, (j+phi+g)/w ), j integer. The original unshifted lonely-runner good set is this comb with phi=h, plus endpoints (which do not affect positive measure). Put G'=G intersect C, and for a penalty a in [0,g) define
```
Q_{w,a}(G')=L(G')-a*k(G')/w.
A(a)=g*rho+(1+g)*a.
```
Then the sharp uniform inequality is
```
Q_{w,a}(G') >= (g-a)L(G)-A(a)*k(G)/w.       (1)
```
Proof on one interval rescale and translate to w=1, phi=0, endpoints x<y not at comb boundaries. Let H(u) be the periodic function on (0,1), with jump -a at 0, given by
```
H(u)=(rho+a)u       if 0<u<g;
H(u)=g-(g-a)u      if g<=u<1.
```
It has distributional derivative 1_{(0,g)}-(g-a)-a*sum_{j in Z}delta_j. For generic endpoints the positive component count inside (x,y) equals the number of integers in (x,y) plus 1_{fractional(x)<g}. Thus
```
L(G')-a*k(G')-(g-a)(y-x)
 = H({y})-H({x})-a*1_{fractional(x)<g}.
```
The minimum of H is 0 as approached from the right of 0; its maximum is g(rho+a). Hence the sharp lower bound is -g(rho+a)-a=-A(a). At equality in the limiting sense choose x=g-epsilon, y=1+epsilon, so there are two partial pieces each of length epsilon. The discrepancy is -A(a)+2 epsilon (rho+a). One can insert any integer number of whole periods between the endpoints without changing it. At exceptional endpoints approximate by generic intervals containing the original endpoints: length converges and positive-piece count cannot jump up in the limit; since a>=0, (1) follows. Sum over disjoint intervals (merging adjacent pieces can only reduce the output penalty). This proves both the inequality and sharpness on one interval for all real phase shifts. At a=0 it reduces exactly to the archived sharp one-interval mass discrepancy g*rho/w.

## 2. Static invariant and exact uniform ratio

For a previous physical speed s>0 write P_{s,a}(G)=L(G)-a*k(G)/s. If w/s>=R(a):=A(a)/(a(g-a)), with 0<a<g, equation (1) gives
```
P_{w,a}(G') >= (g-a)*P_{s,a}(G).
```
In particular one positive marked seed potential certifies any finite sequence with adjacent speed ratios at least R(a), with no new census of k or L after each peel. This is a contraction of the boundary tariff, not a guarantee that the actual lonely mass decreases by no more than g alone.

Minimize R(a). The quadratic condition R*a*(g-a)>=g*rho+(1+g)*a has a positive solution iff its vertex is positive and discriminant nonnegative. Equivalently R*g-(1+g)>=2 sqrt(R*g*rho), or sqrt(R*g)>=sqrt(rho)+sqrt(2). Thus
```
R_*=(sqrt(2)+sqrt(rho))^2/g,
a_* = g sqrt(rho)/(sqrt(2)+sqrt(rho)).
```
At rho=1/7 (13 moving speeds, distance 1/14), R_*=(15+2 sqrt(14))/6=3.747219... . The all-rational choice a=2/11 yields R=341/91=3.747252747..., contraction factor g-a=52/77. A seed of positive potential L(G)>(2/11)k(G)/s thus survives every finite tail w_i with 91*w_{i+1}>=341*w_i, independently of phases. Taking ratio 4 also works. This is sharp within the static single-coefficient potential transfer with decay g-a on arbitrary interval regions: the preceding two-partial-tooth example approaches the exact worst error, and inserting whole periods allows the old potential to be positive. It is not a lower bound on ratios sufficient for actual arithmetic good regions, whose endpoint phases are constrained.

## 3. Adaptive finite horizon: a literal two-state fractional-linear recurrence

A sharper finite-tail compiler avoids unnecessary common ratio thresholds. For a prescribed sequence s_0,...,s_m choose last penalty a_m=0 and set backwards
```
a_{j-1}= (s_{j-1}/s_j) * [g*rho+(1+g)*a_j]/(g-a_j).
```
As long as every output penalty a_j (j>=1) is <g, (1) yields
```
L(G_m) >= product_{j=1}^m(g-a_j) * (L(G_0)-a_0*k(G_0)/s_0).
```
The initial penalty a_0 may even exceed g if the supplied seed has sufficiently long intervals; no prior update uses it as an output penalty. All calculations for rational parameters require only rational 2-by-2 matrix products, since the recurrence at ratio R is [(1+g),g*rho; -R,R*g] acting by a linear fractional map. No independent recomputation of fragmentation at intermediate speeds. For constant ratio 3 and rho=1/7, nine successive backwards updates starting at 0 still give a_0<g; the tenth gives a_0>g (so retaining a positive seed is harder); the eleven-stage formula fails because the tenth output penalty exceeds g. This is a horizon of this particular certificate, not an arithmetic counterexample. Large first speed, varying ratio, and actual marked endpoint accounting can improve it.

## 4. Exact regression checks

124,644 exact rational checks of the single-interval inequality on grids with rho=i/14 for i=1..13 and six penalty values (including the limiting a=g in the single-interval bound), including tests approaching the two-partial-tooth sharp boundary. Another 3,000 random disjoint-region/phase checks at rho=1/7, a=2/11, ratios >=341/91. Total 127,644. No floating-point threshold used.

## 5. Cross-topic mechanisms

- [S39 linear-in-component far peel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-uniform-looseness-is-lrc-hard-the-far-peel-is-measure-and-linear.md) identifies p as the physical count, not the square of magnitude. The new potential makes the same count reusable over a full scale ladder.
- [S28 July 1 multi-outlier union floor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-3950-lrc14-multi-outlier-flat-ratio-arc-count-peel.md) pays once at a fixed seed by union bound; it works for comparable outliers. The potential uses geometric damping and prices the fragmentation; neither universally subsumes the other.
- [Depth-five Gilbreath branching-component potential](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-depth-five-potential-balanced-branching-components.md) uses a rational coboundary despite branching. H here is a literal periodic primitive with a marked atom, so the discrepancy of the interior and number of fragments becomes one endpoint difference, plus a visible entrance penalty. No prime-gap inference follows.
- Peer connection: [third-jet integer tangent removing the logarithmic charge](https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467): retaining one more boundary coordinate avoids separately paying all wrapped inverse intervals. Here the atom at each new component start is the extra coordinate, allowing an algebraic backward potential compiler instead of charging worst boundary length and worst component growth independently. The methods and hypotheses differ.

The unresolved LRC14 step is still the compressed or comparable-speed stratum, or establishing the positive marked seed potential for a sufficiently comprehensive decomposition. Positive measure implies an ordinary lonely time; a failed potential certificate does not prove none exists.

## Reproduction

```python
from fractions import Fraction as F
from itertools import combinations
from random import Random

def crop(l,r,g):
 out=[]
 for j in range(l.numerator//l.denominator-1,r.numerator//r.denominator+2):
  a,b=max(l,F(j)),min(r,F(j)+g)
  if a<b:out.append((a,b))
 return sum((b-a for a,b in out),F(0)),len(out)
count=0
for rho in map(lambda i:F(i,14),range(1,14)):
 g=1-rho
 for a in (F(0),g/8,g/4,g/2,3*g/4,g):
  C=g*rho+(1+g)*a
  for l,r in combinations([F(i,28) for i in range(57)],2):
   L,j=crop(l,r,g)
   assert L-a*j>=(g-a)*(r-l)-C
   count+=1
  for eps in (F(1,1000),F(1,100000)):
   # Tail of one tooth and head of next, sharp as epsilon -> 0.
   eps=min(eps,g/4,rho/4)
   l,r=g-eps,1+eps
   L,j=crop(l,r,g)
   assert j==2 and L==2*eps
   assert L-a*j-(g-a)*(r-l)==-C+2*eps*(rho+a)
   count+=1
rho=F(1,7);g=1-rho;a=F(2,11);C=g*rho+(1+g)*a
R=C/(a*(g-a))
print('checks',count,'rational a',a,'ratio',R,float(R),'q',g-a)
# Test transfer on random disjoint unions and arbitrary shifted combs.
rng=Random(1454)
for _ in range(3000):
 s=rng.randrange(1,12);w=(R.numerator*s+R.denominator-1)//R.denominator+rng.randrange(0,5)
 z=sorted(rng.sample(range(1001),2*rng.randrange(1,8)))
 phase=F(rng.randrange(20),20)
 G=[(F(l,1000),F(r,1000)) for l,r in zip(z[::2],z[1::2])]
 old=sum((r-l for l,r in G),F(0))-a*len(G)/s
 L=F(0);k=0
 for l,r in G:
  v,j=crop(w*l-phase,w*r-phase,g);L+=v/w;k+=j
 assert L-a*k/w>=(g-a)*old
 count+=1
print('all checks',count)

```
