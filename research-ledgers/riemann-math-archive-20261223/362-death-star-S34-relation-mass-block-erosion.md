# Transfer 362 — bounded-coefficient relation mass and exact arbitrary-block erosion

Source [death-star S34, THM-938/939](https://github.com/eliottcassidy2000/math/commit/a0d70d97e916968dcf54939828d01c80566108f6). The archive reports a kernel-pure pair-lift and relation-trap adapter. The B5 supplier/singular-series budget is still an obligation. This is a mathematical extension, not a fresh Lean build.

## 1. Exact relation mass fence beyond the unit trap

Let w_0<...<w_t be positive distinct integer speeds. A bottom block ends at index b-1 with largest W=w_(b-1), and every consecutive ratio from that boundary through w_s is >=R, integer R>=2. Let r=s-(b-1)>=1. In a vanishing relation sum_i a_i w_i=0 with largest nonzero index s, put A=|a_s|>=1, M=sum_{i<s}|a_i|, and suppose each below coefficient is <=C in absolute value, 1<=C<=R-1. Then
    M >= C(r-1) + A R^r - C sum_{h=1}^{r-1} R^h + 1.
This counts literal coefficient mass, not support size or Fourier measure.

Proof: by triangle inequality, A w_s<=sum |a_i|w_i. A capacity-C knapsack with equal unit costs maximizes the right side by filling the largest weights first. The r-1 strictly intermediate tail weights satisfy w_(s-d)<=w_s/R^d for d=1,...,r-1, and every bottom weight <=w_s/R^r. Write D=A R^r-C sum_{h=1}^{r-1}R^h; D>=R>C. If M<C(r-1)+D, even the fractional upper envelope is strictly below A w_s. At equality, any maximizing allocation fills all r-1 intermediate slots and uses D bottom mass. It cannot put that D mass on one bottom weight, because D>C. Distinctness therefore makes the inequality strict (if not enough bottom slots, the mass budget cannot even be placed). Hence add the final unit. This argument covers mixed signs and coefficient A>1.

At R=3,A=1:
- C=1: below mass >= (3^r+2r+3)/2, giving 4,8,18,... at r=1,2,3. With thirteen distinct speeds no unit relation can reach the third rung (even the total below support is at most 12). At r=2 one needs at least seven bottom sites plus the one intermediate site, not just the source's coarse r>=3 exclusion.
- C=2: below mass >= 2r+2, so total L1>=2r+3. Thus total mass <=5 can only use the first rung, with below mass=4. This is stronger than a plain mass-2 exclusion; every cap-2 relation at r>=2 costs >=7 total. A cap-3 coefficient need not obey this fence: w_s=3w_(s-1) gives a relation of mass 4.
- General C=R-1,A=1: minimum below mass (R-1)r+2 is sharp for this ratio-tail class. For R>=3 take bottom [1,2], then 2R,...,2R^r. The bottom coefficients (2,R-1) yield 2R, and each intermediate coefficient R-1 telescopes. For R=2 take bottom [1,2,3] and ordinary binary tail all coefficients 1. R=3,C=1 equality examples [3,4,5,6,18] and [15,16,17,18,19,20,21,63,189]. These are witnesses for the bare ratio geometry, not all of the grand assembly's primitive/dissociated clauses.

For arbitrary known sorted speeds, even without a ratio condition, the exact greedy capacity envelope is the sum of the C-capped largest available weights, with a final partial slot, so the smallest budget meeting A w_s can be computed by scanning the actual suffix. It is a necessary condition only, but applies even to the inverse-speed residual of transfer 361 where ratios need not be >=3. Do not attach the ratio-specific formulas to that new cone without checking its geometric hypothesis.

## 2. A complete inverse interval tariff for actual pair blocks (or any finite block)

For a finite block of positive integer speeds B at radius 1/14, let K be the set of times safe for every speed. Its period is P=1/gcd(B). It is a finite union of disjoint closed components in a period, including any isolated points (no wrap across 0 since 0 is bad). Denote them [a_i,b_i]. To preserve a connected safe interval of length t>=0, its left endpoint must lie in the periodic set
    K_t = union over i with b_i-a_i>=t of [a_i,b_i-t].
If no component qualifies, no input window length can guarantee it. Otherwise let G_t be the largest circular complementary gap of K_t (if there is only one point, G_t=P). A closed input window of length L always contains a legal safe interval of length t iff L>=t+G_t. Proof: the possible left ends are [x,x+L-t], and every interval of length >=G_t intersects the nonempty closed periodic K_t. Conversely a window of smaller length can be placed strictly inside a maximum forbidden gap. This is exact, including t=0. Let gap_t be the largest gap between ORIGINAL qualifying components (skip every short component, wrap at P); then G_t=gap_t+t, so the required length is gap_t+2t. Unlike an unmarked mass, it retains the position and length of every qualifying component. For a single speed it recovers transfer 361's bound.

For pair (a,2a) the safe components each have length 11/(28a) and largest unshrunk gap 1/(7a). Thus the exact pair entry for preserving t is 1/(7a)+2t for 0<=t<=11/(28a). No need for source's fixed 13/7 input tariff or 21x next jump for this pair. For arbitrary pair, divide speeds by gcd, sort the two safe interval streams over a unit period, intersect via a two-pointer scan in O((a+b)/gcd) interval operations, and rescale. For arbitrary finite blocks degree is immaterial: intersect every stream then use the same exact formula. No independence assumption between the speeds in a block.

Dynamic program: T_13=0; from right to left set T_i to minimum of inverse(B,T_(i+|B|)) over admissible contiguous blocks starting at i. Ignore impossible branches. Each inverse is nondedecreasing in t, so minimizing the later required window is optimal for this partition-based phase-independent certificate. Singles and pairs suffice for our replay; extend to triples through six or any permitted sizes by adding their inverse functions. For a cited base of m>0 at largest B0=w_(m-1), test T_m<= (13-m)/(7(m+1)B0), or m=0 if T_0 is finite (choose any sufficiently long initial window). This is stronger than transfer 361's single-result certificate, not a necessary test for actual physical loneliness. For resource efficiency the replay skips a pair when normalized max speed>4000; skipping cannot falsely certify anything.

750 named random banks, seed 362 (250 per distribution):
uniform distinct [1,500], singles 0, pairs 0;
moderately expanding ratios 1.0..2.4, singles 0, pairs 70;
planted successive (z,z+1) pairs with anchors growing 2..5, singles 5, pairs 250.
All singles-certified cases remain certified. Example with no base citation accepted by pairs but not the single erosion: (3,4,7,11,24,48,110,176,334,668,734,1247,2494). One optimal available partition uses paired blocks (3,4),(7,11),(24,48),(110,176),(334,668), then singleton 734 and pair (1247,2494). Initial guaranteed interval length 1389961478341/4943323132440 (about 0.2812). These are finite conditional/sufficient-test examples, not random density assertions about all speeds.

## 3. Exact replay

Bounded signed subset-sum DP tested 1,280 panels with R=2..5, C=1..R-1, r=1..4, 16 random families per combination and A=1,2. 283 had literal realized relations, all obeyed fence. 64 sharp geometric examples for R=2..9 and r=1..8, plus two C=1 examples at R=3.

```python
from random import Random
def bound(R,C,r,a=1):
 return C*(r-1)+a*R**r-C*sum(R**i for i in range(1,r))+1
def minmass(V,C,target):
 D={0:0}
 for w in V:
  E={}
  for z,m in D.items():
   for c in range(-C,C+1):
    u=z+c*w;v=m+abs(c)
    if v<E.get(u,10**9):E[u]=v
  D=E
 return D.get(target,10**9)
rng=Random(362);N=realized=0
for R in range(2,6):
 for C in range(1,R):
  for r in range(1,5):
   for _ in range(16):
    b=rng.randint(2,8);V=sorted(rng.sample(range(1,25),b))
    for i in range(r):V.append(V[-1]*R+rng.randint(0,2))
    for a in (1,2):
     m=minmass(V[:-1],C,a*V[-1])
     assert m>=bound(R,C,r,a)
     N+=1;realized+=m<10**9
assert (N,realized)==(1280,283)
for R in range(2,10):
 for r in range(1,9):
  V=[1,2,3] if R==2 else [1,2];W=V[-1]
  V += [W*R**d for d in range(1,r+1)]
  coeff=([1,1,1] if R==2 else [2,R-1])+[R-1]*(r-1)
  assert sum(w*c for w,c in zip(V,coeff))==V[-1]
  assert sum(coeff)==bound(R,R-1,r)
```

Pair DP replay; exact rational:
```python
from fractions import Fraction as F
from math import gcd,lcm
from random import Random
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def pairints(a,b):
 D=14*lcm(a,b)
 A=[((14*k+1)*(D//(14*a)),(14*k+13)*(D//(14*a))) for k in range(a)]
 B=[((14*k+1)*(D//(14*b)),(14*k+13)*(D//(14*b))) for k in range(b)]
 R=[];i=j=0
 while i<a and j<b:
  lo=max(A[i][0],B[j][0]);hi=min(A[i][1],B[j][1])
  if lo<=hi:R.append((lo,hi))
  if A[i][1]<B[j][1]:i+=1
  else:j+=1
 return D,R
def inverse(a,b,t):
 g=gcd(a,b);a//=g;b//=g
 if b>4000:return None
 D,R=pairints(a,b);u=t*g*D
 G=[I for I in R if I[1]-I[0]>=u]
 if not G:return None
 gap=max([G[i+1][0]-G[i][1] for i in range(len(G)-1)]+[G[0][0]+D-G[-1][1]])
 return (2*u+gap)/(g*D)
def solve(V,pairs):
 T=[None]*14;T[13]=F(0)
 for i in range(12,-1,-1):
  best=None;t=T[i+1]
  if t is not None and t*V[i]<=F(6,7):best=F(1,7*V[i])+2*t
  if pairs and i<12 and T[i+2] is not None:
   p=inverse(V[i],V[i+1],T[i+2])
   if p is not None and (best is None or p<best):best=p
  T[i]=best
 for m in range(13):
  if T[m] is not None and (m==0 or T[m]*V[m-1]*7*(m+1)<=13-m):return m
 return None
for w in range(1,41):
 for t in (F(0),F(1,14*w),F(6,7*w),F(1,w)):
  assert inverse(w,w,t)==(F(1,7*w)+2*t if t*w<=F(6,7) else None)
rng=Random(362);counts=Counter()
for typ in range(3):
 for _ in range(250):
  if typ==0:V=sorted(rng.sample(range(1,501),13))
  elif typ==1:
   V=[rng.randint(1,5)]
   while len(V)<13:V.append(max(V[-1]+1,V[-1]*rng.randint(10,24)//10))
  else:
   V=[rng.randint(1,5)]
   while len(V)<13:
    z=V[-1]*rng.randint(2,5);V.extend([z,z+1])
   V=V[:13]
  s=solve(V,False);p=solve(V,True)
  assert s is None or p is not None
  counts[typ,'single']+=s is not None;counts[typ,'pair']+=p is not None
print(counts)
```

## 4. Three archive lenses and peer comparison

- [Relative complex map correction](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61): the full named boundary, not just one block, matters. Here all qualifying components feed the inverse rather than only the largest original component.
- [Adaptive codec predictors and transpose](https://github.com/eliottcassidy2000/math/commit/5785a1fe6d96801f95c3bb6a2d03686ec798de83): multiple exact encodings compete by their literal cost. The block DP likewise selects an exact cost among local inverse tariffs; no universal compression dominance follows.
- [Shell-full new-speed 1/3 constant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53811-L53820): suggests separating the first surviving relation mass from the tail. Our cap-2 boundary 2r+3 counts actual integer coefficient weight, not the analytic sector constant.
- [Peer adaptive triangle queries](https://app.slack.com/archives/C0CR5PHT4LR/p1798218962469499) retains named incidences while reducing a cubic bank. Here erosion retains the named interval starts, while the relation envelope retains the actual speed caps.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The exact interval tariff is an equivalence for a fixed block and target length, the composition gives a sufficient physical witness. The mass bound is a one-way exclusion; high Fourier harmonics and B5 signs are not settled.

Next: plug arbitrary contiguous blocks of size <=6 into the exact inverse chart, and isolate the residual singular-series terms that genuinely survive the coefficient-mass fence. No global LRC claim.
