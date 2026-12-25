# Transfer 318 / 5,047 — boxeph S44: a finite signed owner bank replaces the multiscale triangle estimate

Source: [S44](https://github.com/eliottcassidy2000/math/commit/5bb61a5967b177bd4ea33f33307db28a399ab9b0) proposes closing the multi-owner fallback at 105 times vmax and treats the bounded-ratio remainder as finite. Our [S43 transfer](https://github.com/eliottcassidy2000/each-problem/commit/8a701a3081a0a9292f73c9192093f4981c6e5d21) already disproves the absolute band cap for general primitive cores. Bounded ratios alone do not bound primitive integer height. Here we obtain rigorous, oriented multi-owner constants for three actual observables on ALL anchored cores, not just the dominant-owner case. The use of a plateau slack is conditional on actually proving that slack on the intended family.

## Statement

Let C be any finite set of nonnegative integer speeds containing 0, and w>max C an integer. For sector mask P_C(x) (missing among the seven sectors), put N=|P_C(x)|. For any function f on {0,...,7} write V_f(C)=E f(N_C), and T f(n)=f(n)+(n/7)(f(n-1)-f(n)) (for n=0 take Tf=f). Thus E Tf(N_C) is the true uniform-independent new-phase baseline. Put Err_f=V_f(C+[w])-E Tf(N_C), S=sum_{e in C}e.

For the three relevant f the following universal bounds hold:

| f | lower bound on w Err_f / S | upper bound |
|---|---:|---:|
| J(n)=n(7-n) | -100/49 | 216/49 |
| cover(n)=1[n=0] | -36/49 | 20/49 |
| cubic q3(n)=1-2n/3+47n(n-1)/252-5n(n-1)(n-2)/252 | -24/49 | 153/686 |

The sharper bounds depend separately on gcd(e,w), via a 7-by-7 phase register per owner, and are given below. They are upper envelopes, not claimed sharp among jointly realizable cores. The J lower and q3 upper bounds are the required directions for the two THM-711/714 base rows; an absolute-value estimate wastes the asymmetry. The cover estimate is for the literal all-seven-hit event, not automatically the cubic observable.

## Exact joint primitive and ownership

For each sector s define the centered periodic primitive

    g_s(u)=clip({u}-s/7,0,1/7)-{u}/7-(3-s)/49.

Its derivative a.e. is 1_{I_s}({u})-1/7 and its circle mean is zero. For an occupied-sector mask M (a subset including sector 0), P its complement and n=|P|, put H_M(u)=(f(n-1)-f(n)) sum_{s in P}g_s(u). As before, the actual f-error when the new phase hits a missing sector is precisely the corresponding finite difference. Integrate within each constant mask interval, obtaining w Err_f as the sum over circular x-breakpoints of H_before(w x)-H_after(w x).

At a breakpoint, each moving speed e switches from sector s to s+1 mod7. If several speeds cross simultaneously, order those moves arbitrarily and telescope the mask differences, keeping all other speeds' currently occupied mask R. Anchored speed 0 ensures 0 in R throughout. Therefore every individual charge is one of H_{R union {s}}(u)-H_{R union {s+1}}(u). This also accounts for the circle wrap at x=0; using a mean-zero primitive does not discard that boundary.

On the phase grid u=j/7, the scaled primitive is exactly

    49 g_s(j/7) = 7·1[j>s]-j-3+s.

Take maxima over R containing 0 (64 masks), separately positive and negative, for each pair (s,j). Denote the 7-by-7 arrays by U_s(j) and L_s(j), in units 1/49. Each primitive is affine between seventh boundaries, so the linear interpolants of these tables bound the actual charge from above and below throughout the circle. Maxima over arbitrary R are conservative; nothing presumes independent ownership.

## Owner phase and Bernoulli reduction

For e>0, let d=gcd(e,w), h=e/d, p=w/d. The 7e jumps of e, k=0,...,7e-1, have old sector s=(k-1) mod7 and observed phase {wk/(7e)}. Group k by k mod7. Each s gives exactly h equally spaced observed phases, each repeated d times (because gcd(h,p)=1), with shift theta/h where theta=p(s+1)/7 mod1. Thus the upper charge for this owner is e/49 times the sum of seven h-grid averages of U_s; similarly for the lower charge using L_s.

For a periodic linear interpolant W_s of row j at grid 1/7, its derivative jumps are D_s(j)=7(W_s(j+1)-2W_s(j)+W_s(j-1)). Twice integrating its Fourier series by parts and using sum_{m!=0} exp(2pi i m x)/(4pi²m²)=B2({x})/2 yields the exact grid mean

    mean_h,theta W_s = mean W_s - (1/(2h²)) sum_j D_s(j) B2({h j/7-theta}).

Here B2(t)=t²-t+1/6. The Fourier series is absolutely convergent, including at the knots. Sum over s: the bound on one owner's charge is

    (e/49) [m + c_(h mod7,p mod7)/h²],
    m=(sum of 49 entries)/7,
    c=-(1/2) sum_{s,j} D_s(j) B2({(h j-p(s+1))/7}).

It needs only 49 residue addresses, with (h,p) both zero mod7 forbidden. In each address a positive c is maximized at the smallest positive h of that residue class; a negative c is bounded by the limit m. This proves the displayed constants from a literal all-residue finite bank, not an extrapolation. Maxima in scaled units for (J+,J-,cover+,cover-,q3+,q3-) are (216,100,20,36,153/14,24). For example J lower's maximizing row is h=1,p=4, with m=628/7 and c=72/7; J upper uses h=1,p=1. Cover upper uses h=3,p=4. The reduced owner orbit is the key reason that one may count its phase average rather than simply adding seven worst knots.

## Consequences for the source ledger

1. If an anchored seven-core has independently verified cubic plateau slack at least 1979/4004-40561/92610=1490639/26486460, its six nonzero speeds sum to at most 6D (D=max C). Then all w>=24D are safe for the q3 cap, since (153/686)*6/24=153/2744 is strictly below that slack. This is a conditional threshold, not a proof that all cubic plateaux enjoy the quoted margin. In particular the archive's consecutive value and independent plateau cannot be swapped.
2. An anchored eight-core J plateau needs slack >20/147 to consume w>=105D by the genuine one-sided estimate (100/49)*7/105=20/147. More generally w>(100/49) S/slack suffices. The J plateau slack must be checked in J units, not by the unrelated B4 or Phi margins.
3. [THM-897 level-5](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-897-level5-wall-triple-beat.md) describes a rational Bonferroni wall, additive/multiplicative resonances, and an open same-scale triple beat. No implication from general quintic nonsolvability to that wall has been identified. Our finite owner calculation is a periodic piecewise-linear extremum, not a quintic Galois obstruction. The actual multiscale frontier remains the plateau/admissibility estimates and residual ratio bands, not mere transcription.

## Three fresh archive lenses and active connections

* [Erdős151 signed rim fan holonomy](https://github.com/eliottcassidy2000/math/blob/main/research/kaczynski-erdos151-signed-rim-fan-holonomy-and-priced-odd-link-cuts.md): telescope signed intermediate boundary occurrences BEFORE pricing each named move. Our mask charge does the same at simultaneous walls. Peer [graphic cycle-rank 24](https://app.slack.com/archives/C0CR5PHT4LR/p1798193885173919) builds on a finite marked mixture rather than dropping constraints; the valid connection is finite certification after proved reduction, not a general #151 proof.
* [Odd-field Frobenius descent obstruction](https://github.com/eliottcassidy2000/math/blob/main/research/pgl2_odd_field_frobenius_descent_obstruction_sharp_dense_census_20261214.md): actual lift order controls the orbit count; here the gcd reduced owner orbit controls the sampled phase law. The two situations use different algebra.
* [Sunflower carry rank, Rule90 and K4](https://github.com/eliottcassidy2000/math/blob/main/research/weil-crypto207-sunflower-carry-rank-rule90-tournament.md): sharing a Boolean core defeats independent local predictions; here the 64 possible other-owner masks are kept explicitly before bounding.
* [105 wheel vs signed heptagonal count](https://github.com/eliottcassidy2000/numerology/blob/main/105/depth-three-wheel-and-signed-heptagonal-frieze.md): 105=3·5·7 is a genuine three-prime wheel and separately a cycle-packing height, while S44's 105 is an estimated ratio. Neither numerical echo proves the ratio.
* [Orbit multiplicity pays local valuation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/orbit-multiplicity-pays-local-valuation/README.md): repeated fine orbits carry the ratio factor before projecting. The factor d cancels h/e exactly in the owner average. [Marked endpoint to signed compositions](https://github.com/eliottcassidy2000/translations/blob/main/hardy-marked-endpoint-transfer-to-block-composition.md): orientation-specific sums must be taken before evaluating a scalar, analogous to our one-sided bounds.

## Exact replay

The script verifies the residue formula against 17 finite h values per admissible p residue for both orientations, and 1,050 random exact integral comparisons of all three observables. The proof uses the finite residue bank, not random evidence. No Lean run.

```python
from fractions import Fraction as F
from math import gcd
q=7
def g(s,j):return 7*(j>s)-j-3+s # /49
def table(f):
 def H(mask,j):
  n=7-mask.bit_count();return (f(n-1)-f(n))*sum(g(s,j) for s in range(q) if not mask>>s&1)
 hi=[];lo=[]
 for s in range(q):
  a,b=1<<s,1<<((s+1)%q)
  v=[[H(r|a,j)-H(r|b,j) for r in range(1,128,2)] for j in range(q)]
  hi.append([max(x) for x in v]);lo.append([-min(x) for x in v])
 return hi,lo
def B2(x):
 x=x%1;return x*x-x+F(1,6)
def coeff(rows,h,p):
 # Sum of averages of periodic piecewise-linear envelopes. /49 deferred.
 m=sum(sum(row) for row in rows)/7
 c=-sum(7*(row[(j+1)%7]-2*row[j]+row[(j-1)%7])*B2(F(h*j-p*(s+1),7))/2 for s,row in enumerate(rows) for j in range(7))
 return m,c
def lin(row,y):
 z=(7*y)%7;j=z.numerator//z.denominator;t=z-j
 return row[j]*(1-t)+row[(j+1)%7]*t
def direct(rows,h,p):
 return sum((lin(rows[(k-1)%7],F(p*k,7*h)) for k in range(7*h)),F(0))/h
def exact_bound(rows):
 vals=[]
 for h in range(1,8):
  for p in range(7):
   if h%7==0 and p%7==0:continue
   m,c=coeff(rows,h,p)
   vals.append((max(m,m+c/h**2),h,p,m,c))
 return max(vals)
fs=[('J',lambda n:F(n*(7-n))),('cover',lambda n:F(n==0)),('q3',lambda n:1-F(2*n,3)+F(47*n*(n-1),252)-F(5*n*(n-1)*(n-2),252))]
for name,f in fs:
 hi,lo=table(f)
 print(name,'upper',exact_bound(hi),'lower',exact_bound(lo))
 print('hi',hi,'lo',lo)
 for h in range(1,18):
  for p in range(7):
   if h%7==0 and p==0:continue
   # pick coprime representative modulo7
   pp=p
   while gcd(h,pp)!=1:pp+=7
   for rows in (hi,lo):
    m,c=coeff(rows,h,p)
    assert direct(rows,h,pp)==m+c/h**2
 print('validated')
from math import lcm
from random import Random
def avg(E,f):
 D=7*lcm(*(e for e in E if e))
 pts=sorted({0,D}|{j*D//(7*e) for e in E if e for j in range(1,7*e)})
 return sum(F(b-a,D)*f(7-len({(7*e*(a+b)//(2*D))%7 for e in E})) for a,b in zip(pts,pts[1:]))
rng=Random(318)
checks=0;rat={}; cache={}
for _ in range(350):
 C=[0]+sorted(rng.sample(range(1,28),rng.choice([6,7,8])))
 w=rng.randint(max(C)+1,130)
 upper=lower=F(0)
 for name,f in fs:
  hi,lo=table(f) if _==0 else tabs[name]
  # cache
  if _==0:
   if name=='J':tabs={}
   tabs[name]=(hi,lo)
  def B(rows):
   acc=F(0)
   for e in C[1:]:
    z=gcd(e,w);h=e//z;p=w//z
    key=(id(rows),h%7,p%7)
    if key not in cache:cache[key]=coeff(rows,h,p)
    m,c=cache[key];acc+=e*(m+c/h**2)/49
   return acc
  err=w*(avg(C+[w],f)-avg(C,lambda n:f(n)+F(n,7)*(f(n-1)-f(n))))
  assert -B(lo)<=err<=B(hi),(C,w,name,err,B(lo),B(hi))
  u0,l0={"J":(216,100),"cover":(20,36),"q3":(F(153,14),24)}[name]
  u=F(u0,49)*sum(C);l=F(l0,49)*sum(C)
  assert -l<=err<=u
  checks+=1
print('random exact checks',checks)

```
