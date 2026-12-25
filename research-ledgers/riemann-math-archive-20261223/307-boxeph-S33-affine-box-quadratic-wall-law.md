# Transfer 307/5047 — exact rank-two affine box plateaus and periodic t⁻² correction

Source [boxeph S33](https://github.com/eliottcassidy2000/math/commit/dd03661fe4957959eb2e88be7fec8f0f25da88ce), manifest index 3871; [THM-898](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-898-fourrunner-boxhit-relation-stratified.md) identifies the nondecaying residue-6 quadruple remainder and asks for relation constants. Its refutation of the uniform scale-decay conjecture is correct. We compute full limiting relation-subtorus masses and an exact **periodic, quadratic-order** correction for every fixed affine family, not a bound uniform over arbitrary relation lattices. Also the archive's near-AP example has **rank two, not one relation**: attributing the whole plateau to v₁+v₂=v₃+v₄ alone is incorrect. Related [THM-910](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-910-projective-pair-ray-completion-residue-six.md) already settles the limiting negative-residue propagation sign; finite-t arbitrary-core composition and its sharp bound remain open.

## 1. Affine rays: exact two-dimensional chart

Fix integer vectors p_i>0,d_i, integer q≥2, and a set of q-sector labels B_i for each runner. Let v_i(t)=p_i t+d_i, all positive for the t considered. Set f(x,y)=Π_i 1_{floor(q{p_i y+d_i x})∈B_i} on the two-torus. The actual box hit is H(t)=∫_0^1 f(x,t x)dx, with t a positive integer. The limit H∞ is the Haar average ∫∫f; equivalently the image of Haar on the subtorus given by the two fixed rows p,d (rank may be one). Every crossing line on this torus is of the form y=h−s x modulo 1, with s=d_i/p_i and h=c/(q p_i), c=0,...,q p_i−1. Merge identical walls and take the actual total jump J(y; x) across a wall in the positive y direction; coincident walls are assigned once. Cut x∈[0,1] at all pairwise crossings of these lines and at their wraps through y=0. All cut positions rational and independent of t. Each resulting open strip has a fixed cyclic wall order, constant indicator in each y-region, and integer jump J constant along each wall segment. Vertical slice length is affine, so H∞ is the exact rational sum of strip lengths times vertical slice length at the strip midpoint.

For every signed wall segment (s,h,a,b,J), with x∈(a,b), define B₂(u)={u}²−{u}+1/6. Then

**H(t)−H∞ = Σ_segments [s J/(2t(t+s))] · [ B₂((t+s)b−h) − B₂((t+s)a−h) ].**     (∗)

This is an exact finite formula, not merely an asymptotic. Proof: take the Fourier coefficient f̂_l(x) in y with convention exp(−2πily). For l≠0 its derivative in x is Σ_wall s J exp(−2πil(h−s x)), since the line moves with velocity −s and the jump is J. The coefficient is continuous and piecewise differentiable in x because p_i>0: no vertical wall can create a discontinuous full slice. It is periodic in x. Integrate by parts in ∫ f̂_l(x)exp(2πil t x) dx to obtain −1/(2πil t) times the integral of its derivative, and then integrate each wall segment exactly with denominator 2πil(t+s). The result is sJ/(4π² l² t(t+s)) times the exponential endpoint difference. The sum over l≠0 uses Σ exp(2πilu)/l²=2π² B₂(u), proving (∗). To justify evaluating the Fourier series on the line, use Fejér partial sums of the bounded piecewise-constant y-section, pointwise convergence off its finitely many intersections with this line (all v_i(t)>0), then dominated convergence. After the two integrations the series is absolutely summable, so no conditional multivariate summation is needed.

For t≥2 max_i |s_i| (and t>0), |H−H∞| ≤ (Σ_segments |sJ|)/(4t²), since B₂ range has length1/4 and |t+s|≥t/2. This constant depends on the actual affine chart. In particular there is no 1/t term. If instead deriving from the derivative in y one sees denominators t+s and apparent 1/t; the vertex-jump cancellation is exactly the missing first-order term. Taking the x derivative makes the cancellation manifest. For each residue t mod D where D is lcm of all segment endpoint denominators, write rational γ_s(D-residue) = (1/2)Σ_{segments of slope s} sJ[B₂(...end...)−B₂(...start...)]. The error is Σ_s γ_s/[t(t+s)] (coefficient periodic in t). Hence t²(H−H∞) tends to Σ_s γ_s on each residue ray; the formula is rational there at every finite t. If stationary-coordinate p_i=0 is introduced, vertical x-walls can restore 1/t terms and this proof need not apply.

## 2. Actual rank-two plateau in THM-898's first five examples

The source near-AP battery uses d=(0,4,1,3), all p=1. For v=(t,t+4,t+1,t+3), the relation lattice at the affine limit has rank two, namely joint annihilator of (1,1,1,1) and (0,4,1,3). It contains (1,1,−1,−1) but also independent relations, e.g. (3,1,−4,0). Every pair of distinct slopes d_i has nonzero determinant d_i−d_j, so the two-coordinate projection of Haar on the chart is Haar on T² (integer covering map, not necessarily injective). Consequently all pair deviations vanish at the limit. The actual reduced pair gcds are bounded by fixed |d_i−d_j|; more directly (∗) applies to each pair and gives O(t⁻²). The source remainder R=H−product−Σ(pair deviation × remaining marginals) therefore has the limit and periodic t⁻² correction obtained by subtracting the same finite two-wall certificates.

|Boxes|H∞|R∞|triple contribution to R∞|pure centered four-coordinate mass|
|---|---:|---:|---:|---:|
|all miss sector0 (six labels)|313/588|−215/28812|−25/2401|85/28812|
|four singleton 0|1/196|45/9604|25/14406|85/28812|
|singleton (1,5,2,4)|1/196|45/9604|25/14406|85/28812|

The decomposition expands f as product of means plus centered indicators; each singleton-centered integral is zero and each pair-centered integral vanishes on the limit, so R∞ is the sum of four triple terms times the remaining marginal, plus the fully centered quadruple expectation. Triple relations in coordinate orders (012),(013),(023),(123) are respectively (3,1,−4),(1,3,−4),(−2,3,−1),(−2,−1,3); their exact masses are independently available from §3. In particular they and the genuinely four-coordinate term both matter. A single rank-one (1,1,−1,−1) contribution cannot be equated with the full observed 45/9604.

For t≡1 mod7 the singleton 0000 and (1,5,2,4) actual hits are equal by translation x→x+1/7. All rational chart periods for R are covered by D=84 here. The exact leading t²(R−R∞) along the twelve t≡1 mod7 phases ranges from −4691/4116 to −17/147 for the miss box, and from 93/1372 to 921/1372 for the singleton boxes. Neither coefficient is zero on those phases, so the quadratic-order correction is genuinely present. Other source tuples may have different affine directions and phases; this is an exact result for the displayed family, including all of its arbitrarily large realizations t≡1 mod7.

## 3. Isolated rank-one relation constants via box splines

For contrast suppose the limiting subgroup of T^s is ker(k·x mod1), with k a primitive integer vector of nonzero coordinates, s≥2; no extra bounded independent relations. For a single interval box [a_i,b_i], put m_i=min(k_i a_i,k_i b_i), L_i=|k_i|(b_i−a_i), m=Σ m_i. For independent uniform X_i in these intervals the density of Σ k_i X_i is the elementary box spline

ρ(y)= [1/((s−1)! Π L_i)] Σ_{I⊆[s]} (−1)^|I|(y−m−Σ_{i∈I}L_i)_+^{s−1}.

Proof: volume of the sum-bounded simplex by inclusion-exclusion, then differentiate the cdf. Haar on the full torus pushes by primitive k to uniform circle; conditioned on value0 the Haar law is the kernel's Haar law, and the box restriction at this fiber is its volume times the periodized density at0. Equivalently this is the absolutely convergent rank-one Fourier sum; the box boundary has kernel Haar mass zero since at least two coordinates are nonzero. Thus exact slice probability is Π_i(b_i−a_i) Σ_{j∈Z}ρ(j), a finite rational sum for rational endpoints. A union of sectors is handled by disjoint singleton boxes.

For q=7 singleton box, shift by the signed lower endpoints, scale lengths by 7. Widths are integer |k_i|, phase is an integer mod7. The correction relative to 1/7^s has extrema:

| absolute coefficient pattern | min | max |
|---|---:|---:|
|1,1,1|−1/343|5/686|
|1,1,2|−1/343|5/686|
|1,2,2|−1/343|13/2744|
|1,1,1,1|−1/2401|11/7203|
|1,1,1,2|−1/2401|23/28812|
|1,1,2,2|−1/2401|23/28812|
|1,2,2,2|−1/2401|4/7203|

308 exact checks cover all seven phases of primitive absolute patterns of sizes3,4 with each coefficient≤4. In particular isolated (1,1,−1,−1) peaks at 11/7203, about .001527, versus .004685 for THM-898's **rank-two** instance. This does not bound combined independent relations by summing their separate maximum values: the full limiting subgroup matters. If a sequence of one-dimensional subtori has exactly the persistent relation lattice Λ (every fixed integer frequency eventually is in Λ or outside it), then weak convergence follows from character orthogonality, and boxes with null boundary on the limit have convergent mass. Rates need an explicit transversal hypothesis; (∗) supplies the rate for these affine families, not arbitrary relation strata.

## 4. Verification and open boundary

Exact Fraction wall charts vs independent complete integer event sweeps: 450 tests on random common affine slopes, with mixed signs d_i and arbitrary sector unions; 120 additional general-slope tests (p_i∈{1,2,3}, coincidences allowed). Source near-AP family recomputed for t=8,15,22,29,36,50,99,498, including pair subtraction. Formula t²-phase coefficient and triple/four decomposition exact. No FFT or floating arithmetic in these equalities. The rank-one table computed from inclusion-exclusion, not a limiting numerical guess. The named remaining direction is a uniform bound when p,d themselves grow, or when a vertical slow wall appears in a changing multi-core peel. The present t⁻² gain cannot be used indiscriminately to repair the S28 propagation bound.

## 5. Cross-archive and peer questions

- [S91d rational ghosts / Bernoulli B6=1/42](https://github.com/eliottcassidy2000/math/commit/1402defccec269f7f45f9ecc2e0116076ad39573): a transcendental Fourier expansion can reduce to finite rational boundary data, here literally via B₂. Could rank-varying phase charts have an analogous finite residue invariant rather than a generic spectral estimate?
- [S17b achievable gap-OCR polytope](https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88): coarse projection of an actual finite support misses holes. Here linear relation equations select the geometric subtorus, and its section polygon, not an additive-relation count alone, determines the box hit. Could a similar sliced incidence model detect forbidden packing supports?
- [S70 Dedekind/Euler–Maclaurin avatar](https://github.com/eliottcassidy2000/math/commit/6ebd7135d957f9d66dbf0ed9f8cd2411abf273b4): finite B₂ residual is a real phase term. The present formula explicitly retains endpoint phases mod1 rather than assuming their cancellation by average. Could a reciprocity identity exchange two marked affine clocks without losing wall chronology?
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): exact object = torus chart, quotient = persistent relations, operation = wall sweep, repair = phase-dependent Bernoulli boundary sum. [Numerology](https://github.com/eliottcassidy2000/numerology): 7 gives sector denominator; 84 appears as the joint wall clock from coefficients4 and3, not evidence of an independent number-theory conjecture. [Translations](https://github.com/eliottcassidy2000/translations): triangle/box volume ↔ finite signed boundary register exact for the specified affine family, not reversible for arbitrary speed arrays.
- Peer [near/far two-end coverage bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798187370596619) controls collision-scale error via disjoint physical end bits; here the two-scale error has an extra cancellation from taking the tangential derivative in the slow variable. Could an analogous discrete boundary charge speed up their finite multi-run chart? The [three-pack union](https://app.slack.com/archives/C0CR5PHT4LR/p1798186740249949) keeps triple terms beyond pair totals; the exact decomposition here likewise separates triple and quadruple connected data. No LRC or Chan–Pak proof.

## Replay A: exact common-affine chart
```python
from fractions import Fraction as F
from itertools import combinations,product
from math import floor,ceil,lcm,gcd
from collections import defaultdict
def B2(x):
 x%=1;return x*x-x+F(1,6)
def cuts_for(a,b):
 # a-b*x integer, x in [0,1]
 if not b:return []
 lo,hi=sorted([a,a-b])
 return [(a-k)/b for k in range(ceil(lo),floor(hi)+1)]
def chart(ds,boxes,q=7):
 W=[(i,c,F(c,q),d) for i,d in enumerate(ds) for c in range(q)]
 cuts={F(0),F(1)}
 for i,c,a,d in W:cuts.update(cuts_for(a,d))
 for (i,c,a,d),(j,e,b,f) in combinations(W,2):cuts.update(cuts_for(a-b,d-f))
 cuts=sorted(cuts);mu=F(0);rows=[]
 for a,b in zip(cuts,cuts[1:]):
  x=(a+b)/2
  ww=sorted(((h-d*x)%1,i,c,d) for i,c,h,d in W)
  # merge coincident wall positions, if any (same d)
  groups=defaultdict(list)
  for y,i,c,d in ww:groups[y].append((i,c,d))
  ys=sorted(groups);flags=[]
  for k,y in enumerate(ys):
   z=ys[(k+1)%len(ys)]+int(k==len(ys)-1)
   m=(y+z)/2
   hit=all(floor(q*((m+d*x)%1)) in B for d,B in zip(ds,boxes))
   flags.append(int(hit))
   if hit:mu+=(b-a)*(z-y)
  for k,y in enumerate(ys):
   jump=flags[k]-flags[k-1]
   if jump:
    i,c,d=groups[y][0];assert all(D==d for j,e,D in groups[y]);rows.append((d,c,a,b,jump))
 return mu,rows
def exact(t,ds,boxes,q=7):
 vs=[t+d for d in ds];P=q*lcm(*vs)
 cut=sorted({k*P//(q*v) for v in vs for k in range(q*v+1)})
 z=0
 for a,b in zip(cut,cut[1:]):
  if all(q*v*(a+b)//(2*P)%q in box for v,box in zip(vs,boxes)):z+=b-a
 return F(z,P)
def correction(t,rows,q=7):
 return sum(F(d*j,2*t*(t+d))*(B2((t+d)*b-F(c,q))-B2((t+d)*a-F(c,q))) for d,c,a,b,j in rows)
def rem(ds,boxes,t):
 m,r=chart(ds,boxes);z=exact(t,ds,boxes)
 assert z==m+correction(t,r),(ds,boxes,t,z,m+correction(t,r))
 prod0=F(1)
 for B in boxes:prod0*=F(len(B),7)
 p2=F(0);p2lim=F(0)
 for i,j in combinations(range(len(ds)),2):
  L,R=chart([ds[i],ds[j]],[boxes[i],boxes[j]])
  assert L==F(len(boxes[i])*len(boxes[j]),49)
  p2+=correction(t,R)*__import__('functools').reduce(lambda a,b:a*b,[F(len(boxes[k]),7) for k in range(len(ds)) if k not in (i,j)],F(1))
 return z-prod0-p2,m-prod0
if __name__=='__main__':
 ds=(0,4,1,3)
 for boxes in [(set(range(1,7)),)*4,({0},)*4,({1},{5},{2},{4})]:
  m,rows=chart(ds,boxes);prod0=__import__('math').prod(F(len(B),7) for B in boxes);P=lcm(*(x.denominator for r in rows for x in r[2:4]))
  print('source boxes',boxes,'limit',m,'remainder',m-prod0,'period',P,'active wall intervals',len(rows))
  for t in (8,15,22,29,36,50,99,498):
   R,L=rem(ds,boxes,t);print('t',t,'R',R,'t² correction',float((R-L)*t*t))
 # rank1 constants (separate exact slice formula below)
 import random
 random.seed(307);n=0
 for _ in range(150):
  ds=tuple(random.sample(range(-6,12),random.choice((2,3,4))))
  bb=tuple(set(random.sample(range(7),random.randint(1,6))) for i in ds)
  m,rows=chart(ds,bb)
  for t in (15,23,41):
   assert exact(t,ds,bb)==m+correction(t,rows);n+=1
 print('exact affine checks',n)

```

## Replay B: isolated rank-one phases
```python
from fractions import Fraction as F
from math import gcd,prod,factorial,ceil,floor
from itertools import combinations_with_replacement,product
def rho(widths,Y):
 s=len(widths)
 return F(sum((-1)**sum(e)*max(0,Y-sum(a*w for a,w in zip(e,widths)))**(s-1) for e in product((0,1),repeat=s)),factorial(s-1)*prod(widths))
def hit(widths,phase,q=7):
 # phase of lower endpoint in q-scaled sum; real modulo 1 after scaling.
 return F(1,q**(len(widths)-1))*sum(rho(widths,q*j-phase) for j in range(floor(phase/q),ceil((phase+sum(widths))/q)+1))
for s in (3,4):
 for widths in combinations_with_replacement(range(1,3),s):
  if gcd(*widths)!=1:continue
  v=[hit(widths,p)-F(1,7**s) for p in range(7)]
  print(widths,'corr min max',min(v),max(v),'hist',v)
# all |k_i|<=4 primitive, sector mass sums exactly to one over all phase residues
n=0
for s in (3,4):
 for widths in combinations_with_replacement(range(1,5),s):
  if gcd(*widths)!=1:continue
  v=[hit(widths,p) for p in range(7)]
  assert sum(v)==F(1,7**(s-1))
  assert min(v)>=0;n+=len(v)
print('rank-one phase checks',n)

```

## Replay C: general slopes (save replay A as box307.py)
```python
from box307 import B2,cuts_for
from fractions import Fraction as F
from math import floor,lcm
from itertools import combinations
from collections import defaultdict
import random
def generalized(p,ds,boxes,q=7):
 W=[(i,F(c,q*a),F(d,a)) for i,(a,d) in enumerate(zip(p,ds)) for c in range(q*a)]
 cuts={F(0),F(1)}
 for i,h,d in W:cuts.update(cuts_for(h,d))
 for (i,h,d),(j,k,f) in combinations(W,2):cuts.update(cuts_for(h-k,d-f))
 cuts=sorted(cuts);mu=F(0);rows=[]
 for a,b in zip(cuts,cuts[1:]):
  x=(a+b)/2;groups=defaultdict(list)
  for i,h,d in W:groups[(h-d*x)%1].append((i,h,d))
  ys=sorted(groups);flags=[]
  for k,y in enumerate(ys):
   z=ys[(k+1)%len(ys)]+int(k==len(ys)-1);m=(y+z)/2
   hit=all(floor(q*((v*m+d*x)%1)) in B for v,d,B in zip(p,ds,boxes))
   flags.append(int(hit))
   if hit:mu+=(b-a)*(z-y)
  for k,y in enumerate(ys):
   jump=flags[k]-flags[k-1]
   if jump:
    i,h,d=groups[y][0];assert all(D==d for j,K,D in groups[y]);rows.append((d,h,a,b,jump))
 return mu,rows
def error(t,rows):
 return sum(d*j/(2*t*(t+d))*(B2((t+d)*b-h)-B2((t+d)*a-h)) for d,h,a,b,j in rows)
def actual(t,p,ds,boxes,q=7):
 v=[a*t+d for a,d in zip(p,ds)];P=q*lcm(*v)
 cut=sorted({k*P//(q*w) for w in v for k in range(q*w+1)})
 return F(sum(b-a for a,b in zip(cut,cut[1:]) if all(q*w*(a+b)//(2*P)%q in box for w,box in zip(v,boxes))),P)
random.seed(307)
n=0
for _ in range(40):
 p=[random.randrange(1,4) for i in range(3)]
 d=[random.randrange(-5,6) for i in range(3)]
 B=[set(random.sample(range(7),random.randrange(1,7))) for i in p]
 mu,rows=generalized(p,d,B)
 for t in (7,19,31):
  assert actual(t,p,d,B)==mu+error(t,rows);n+=1
print('general slope exact checks',n)

```
