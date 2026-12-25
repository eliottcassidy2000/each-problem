# Transfer 358 / 5047 — periodic fragmentation with a sharp pair-overlap forest refund

Source [death-star S30](https://github.com/eliottcassidy2000/math/commit/ae395c61729b3ca0a7f343af734a82ecf8c588d0). Its FragmentationLemma.lean contains a proved period translation but three admitted steps. Below is an ordinary mathematical transfer and extension (no Lean executable in the present environment, so no claim of Lean closure). Its other topic K_{7,8}/K_{8,8} is covered by transfer 357's all-order bipartite construction/deletion proof.

## 1. Correct periodic-window proof and the exact single-grid maximum

For integer w≥1, λ∈(0,1/2], D_w={t:||wt||<λ}. Let I have length L≥0. Put k=floor(wL), r={wL}. The measure on *any* full period of length 1/w is 2λ/w: if the interval crosses the conventional period boundary, split it there and use translation to identify the ending piece with the missing initial piece. The residual interval of length r/w intersects the bad set in at most min(r,2λ)/w (contained in one full period interval; both its own length and that full bad mass bound it). The maximum is attained by placing the residual interval to overlap as much as possible with the contiguous bad arc on the period circle. Thus

U_w(L)=[2λ floor(wL)+min({wL},2λ)]/w.

This sharp single-grid tariff already appeared in transfer 345. The archived weaker bound follows by min≤2λ, floor≤wL. Its trivial λ>1/2 branch follows directly from length. Summing over any covering family gives the archived killer_budget:
L(1−2jλ) ≤ 2λ Σ 1/w_i.
No arc-counting of partly intersected end windows is needed, and no sorries are removed from the archived Lean file here.

## 2. Full-period pair mass, and a rigorous lower window tariff

For p,q positive integers, g=gcd(p,q), a=p/g, b=q/g. Define f(t)={t}(1−{t}). The overlap of the two bad grids per unit interval is exactly

mu(p,q)=4λ²+[f(λ(a+b))−f(λ|a−b|)]/(ab).

Proof: after dilation reduce to coprime a,b. The a centers i/a and b centers j/b have pairwise differences enumerating the full ab-residue grid once by CRT. The intersection of two lifted arcs of half-widths λ/a,λ/b at offset d/(ab) is [λ(a+b)−|d|]_+−[λ|a−b|−|d|]_+, divided by ab. Summing d∈Z counts wraps correctly (arc lengths ≤1). For u≥0, Σ_{d∈Z}(u−|d|)_+=u²+{u}(1−{u}) by the arithmetic sum. Subtraction yields the law. The same proof allows different radii λ_p,λ_q∈[0,1/2] by replacing the two arguments with λ_p b+λ_q a and |λ_p b−λ_q a|; the independent mass becomes 4λ_pλ_q.

The intersection D_p∩D_q has period 1/g. For any I of length L, put t=gL, k=floor(t), r={t}. The full periods contribute k mu/g, and in a residual interval the missing mass is at most the full complement per period. Hence the computable lower bound

B_pq(L)=[k mu+max(0,r+mu−1)]/g.

The remainder lower bound need not be sharp: it does not retain the internal positions of the pair's bad components. The complete pair shift profile sharpens it exactly (section 4).

## 3. Forest refund for any physical interval

For any forest F on runner labels, pointwise 1_{union D_w} ≤ Σ 1_{D_w}−Σ_{ij in F}1_{D_i∩D_j}, because the induced forest on the active labels has at most (#active−1) edges if it is nonempty. Integration on I gives

mu(I∩union D_w) ≤ Σ U_w(L)−Σ_{ij in F} B_ij(L).

All lower credits are nonnegative, so a maximum-weight spanning tree on the complete label graph gives the strongest bound of this form, computable by Kruskal. Subtracting its credit from the exact upper single-grid tariffs yields a strict no-cover certificate whenever the result is <L. This is the finite-window extension of the archived Hunter path inequality, not independence or a disjointness claim.

Examples, λ=1/14:
- V={1,18,24,40,44}, L=5/16: independent exact upper sum 3049/9240≥L; maximum tree refund 43/2310; joint upper 137/440<5/16. This certifies a point outside all five bad grids on *every* interval of that length.
- V={10,11,12,13,14,15,16}, L=1/2: upper sum 7759/15015 exceeds half; tree bound 384883/840840<1/2.
- V={1,...,9}, L=1: tree bound 629/735<1 (single sum 9/7).

Fixed-seed arithmetic test of 3,000 banks (j=4,…,9, 500 each, speeds drawn from 1..60 and lengths multiples of 1/16): single tariff sum fails to certify 1,624; the tree refund certifies 411 of those. This is a finite test of the bound, not a probability about unknown LRC configurations or a proof of LRC14.

## 4. Exact pair-window remainder (another precise refinement)

The reduced coprime pair overlap J⊂[0,1) is a finite union of intervals computed by sorting the two grids' endpoints; retain its cumulative integral M(t)=∫_0^t 1_J, extended by M(t+1)=M(t)+mu. For r∈[0,1), the exact minimal remainder mass is min_{y∈[0,1)} [M(y+r)−M(y)]. This is continuous piecewise linear in y; a minimum occurs at a boundary of J or a boundary shifted by −r (or any point if constant). Sorting the endpoint list once, storing cumulative lengths, and testing these O(a+b) candidates by binary search gives O((a+b)log(a+b)) rational operations per remainder query, or a linear sweep with shifted co-ordered pointers. Use this exact minimum in place of max(0,r+mu−1) in the lower tariff. For (p,q)=(7,8), λ=1/14 and L=3/4, the crude lower tariff is 0 but the exact minimum is 1/784. The two procedures have the same full-period law. No strict whole-tree rescue was found in the additional 100-bank small trial; the strict pair-level improvement is real but not a claimed new global cutoff.

For general coverings the forest bound still ignores collisions between more than two labels and the different phases at which pair minima are attained. Retaining jointly attainable minima is a separate task.

## Archive connections

- [Hunter path-Bonferroni lemma](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/hypotheses/HYP-4021-path-hunter-bonferroni-measure-inequality.md) uses a literal adjacency bank; here optimizing the tree uses sharp phase-free local weights without claiming joint sharpness.
- [Periodic reset phase transition](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/gilbreath-periodic-reset-power-phase-transition.md): periodic mass and partial-period edge debt need separate registers.
- [k=9 conditional tent floor](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/01-canon/theorems/THM-655-average-form-conditional-tent-k9-uniform-discharge.md): the tent shape gives exact local mass, but doesn't imply that every k≥11 packet admits a useful tree.
- Peer's [greedy cooldown suffix bound](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1) is an analogous separate local tariff; combining independent extrema requires a joint phase check, like the CRT pruning there.
- [Abstract structures coherence vs cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/archive-notes.md): a union-cover contradiction must preserve the actual local overlap. [Numerology 14](https://github.com/eliottcassidy2000/numerology/tree/main/14) records the period-14 Hasse-jet distinction; radius 1/14 here is a different mathematical role. [Translations](https://github.com/eliottcassidy2000/translations): the forest charge is an exact set inequality, whereas taking separate extrema gives only a one-way certificate.

## Replay
1,260 exact rational interval-pair checks validate the full-period law and lower bound; random banks as above. No Lean check in this environment.

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def frac(x):return x%1
def mu(p,q,lam):
 g=gcd(p,q);p//=g;q//=g
 def f(x):x%=1;return x*(1-x)
 return 4*lam*lam + (f(lam*(p+q))-f(lam*abs(p-q)))/(p*q)
def hi(w,L,lam):
 t=w*L;k=t//1
 return (k*2*lam+min(t-k,2*lam))/w
def lo(p,q,L,lam):
 g=gcd(p,q);t=g*L;k=t//1;u=mu(p,q,lam)
 return (k*u+max(F(0),t-k+u-1))/g
def tree(V,L,lam):
 P=[i for i in range(len(V))]
 def par(x):
  while P[x]!=x:x=P[x]
  return x
 total=F(0);E=[]
 for val,i,j in sorted(((lo(p,q,L,lam),i,j) for (i,p),(j,q) in combinations(enumerate(V),2)),reverse=True):
  a,b=par(i),par(j)
  if a==b:continue
  P[a]=b;total+=val;E.append((i,j,val))
 return total,E
def check(V,L,lam):
 U=sum(hi(w,L,lam) for w in V);R,E=tree(V,L,lam)
 return U,R,U-R,E
lam=F(1,14)
for V,L in [(list(range(1,9)),F(1)),(list(range(1,10)),F(1)),(list(range(1,8)),F(1,2)),(list(range(10,17)),F(1,2)),(list(range(20,28)),F(1,2))]:
 print(V,L,check(V,L,lam)[:3])
from random import Random
rng=Random(358)
H=0;tot=0;witness=None;best=None
for j in range(4,10):
 for _ in range(500):
  V=sorted(rng.sample(range(1,61),j));L=F(rng.randint(1,16),16)
  U,R,W,E=check(V,L,lam)
  if U>=L:
   tot+=1
   if W<L:
    H+=1
    if witness is None and L<1:witness=(V,L,U,R,W)
    if best is None or j>best[0]:best=(j,V,L,U,R,W)
print('rescue',H,tot,'witness',witness,'largest j',best)
# exact intersection test on arbitrary rational intervals
N=0
for p,q in combinations(range(1,16),2):
 for lam in (F(1,14),F(1,5),F(2,7),F(1,2)):
  def bad(w,t): return min(t*w%1,1-t*w%1)<lam
  for x,L in [(F(0),F(1)),(F(1,13),F(6,13)),(F(-3,7),F(2,5))]:
   y=x+L;P={x,y}
   for w in (p,q):
    for k in range((x*w).__floor__()-1,(y*w).__ceil__()+2):
     for t in ((F(k)-lam)/w,(F(k)+lam)/w):
      if x<t<y:P.add(t)
   P=sorted(P);z=sum(b-a for a,b in zip(P,P[1:]) if bad(p,(a+b)/2) and bad(q,(a+b)/2))
   assert z>=lo(p,q,L,lam)
   if L==1:assert z==mu(p,q,lam)
   N+=1
print('interval checks',N)
from bisect import bisect_right
from functools import lru_cache
@lru_cache(None)
def core(p,q,lam):
 P={F(0),F(1)}
 for w in (p,q):
  for k in range(w+1):
   for a in ((F(k)-lam)/w,(F(k)+lam)/w):
    if 0<a<1:P.add(a)
 P=sorted(P);C=[F(0)];v=[]
 for a,b in zip(P,P[1:]):
  v.append(all(min(z*(a+b)/2%1,1-z*(a+b)/2%1)<lam for z in (p,q)))
  C.append(C[-1]+v[-1]*(b-a))
 return P,C,v
@lru_cache(None)
def residual_min(p,q,r,lam):
 if not r:return F(0)
 P,C,v=core(p,q,lam)
 def integral(t):
  k=t//1;t-=k;j=bisect_right(P,t)-1
  return k*C[-1]+C[j]+v[j]*(t-P[j])
 return min(integral(x+r)-integral(x) for x in set(P[:-1])|{(x-r)%1 for x in P[:-1]})
def sharp_lo(p,q,L,lam):
 g=gcd(p,q);t=g*L;k=t//1
 return (k*mu(p,q,lam)+residual_min(p//g,q//g,t-k,lam))/g
def strongtree(V,L,lam):
 P=list(range(len(V)));total=F(0)
 def find(x):
  while P[x]!=x:x=P[x]
  return x
 for b,i,j in sorted(((sharp_lo(p,q,L,lam),i,j) for (i,p),(j,q) in combinations(enumerate(V),2)),reverse=True):
  a,c=find(i),find(j)
  if a!=c:P[a]=c;total+=b
 return total
rng=Random(358);N=0;rescued=0;sample=None
for _ in range(100):
 j=rng.randint(4,9);V=sorted(rng.sample(range(1,31),j));L=F(rng.randint(1,16),16)
 U,R,W,_=check(V,L,lam);sr=strongtree(V,L,lam)
 assert sr>=R
 if W>=L and U-sr<L:
  rescued+=1
  if sample is None:sample=(V,L,W,U-sr)
 N+=1
print('exact tree',rescued,N,sample)
rng=Random(19358);tries=0
for _ in range(10000):
 j=rng.randint(5,9);V=sorted(rng.sample(range(1,26),j));L=F(rng.randint(5,31),32)
 U,R,W,_=check(V,L,lam)
 if not L<=W<=L+F(1,10):continue
 tries+=1
 sr=strongtree(V,L,lam)
 if U-sr<L:
  print('first exact-only',V,L,W,U-sr,'tries',tries);break

```
