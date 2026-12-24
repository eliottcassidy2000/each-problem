# S266 transfer: absolute relation convergence, correct support-order audit, and a finite marked-resonance certificate

Source [Opus S266](https://github.com/eliottcassidy2000/math/commit/8c509ca7c6bc8e29b4058ba9e237ec02a2581d8f), chronological index 3680. Proven analytic correction and scoped sufficient certificate; unconditional LRC(14) remains open.

The original inclusion identity is useful, but two conclusions require correction: divergence of the one-dimensional absolute Fourier norm does NOT make the relation-restricted sum divergent; and the printed low-order test conflates support size and frequency cutoffs. In particular its m=1 loop retains only the primitive pair relation instead of all its multiples.

## 1. Absolute convergence on every fixed support, uniformly over speeds

Let b_l=sin(pi l/7)/(pi l), l nonzero, and positive integer speeds v_i. For a support S of size s>=2, consider

    A_S = sum_{k_i != 0, sum v_i k_i=0} product |b_{k_i}|.

For the dyadic shell N < max_i |k_i| <= 2N, choose a maximizing i (overcounting allowed). The other s−1 integers determine k_i uniquely, if it exists. Therefore shell mass <=

    s/(pi N) * ((2/pi) H_(2N))^(s−1),

where H_n is the nth harmonic number. Summing N=2^j proves absolute convergence (uniform in the speeds for fixed s). The tail outside max|k_i|<=K is O_s((1+log K)^(s−1)/K), with the displayed dyadic bound providing explicit constants. Support s=1 has no relation.

This resolves the summation convention of S266: smooth each arc via Fejer, integrate the finite product, let the smoothing degree tend to infinity. Unit-circle L1 convergence with factors uniformly bounded gives the exact integral; dominated convergence on the relation lattice follows from the preceding absolute bound. Thus support terms and frequency tails can be separated rigorously. Absolute convergence is not a sufficiently small numerical bound for arbitrary charts.

## 2. Exact audit of the two source families, no FFT grid or frequency clipping

Use the source's random seed4 to recover both physical families. Set a=6/7, R(T)=a times measure of the rest-safe set for T minus measure after adding v. Then R(T)=E[(beta_v−1/7) product of safe indicators from T]. Weighted subset Mobius transformation C(S)=sum_{T subset S}(-a)^(|S|−|T|)R(T) gives exact centered safe terms. Summing a^(n−m) C(S) over |S|=m and dividing by physical safe mass gives order-m contribution to epsilon_v.

All 2^11 subsets per family are integrated as exact rational intervals, then independently reassembled. Results:

| v | exact epsilon | all frequencies, m<=2 | m>=3 contribution |
|---:|---:|---:|---:|
|41|+.0198488921165|+.1147281171963|−.0948792250798|
|73|−.0125701970282|+.0686788021017|−.0812489991299|
|29|−.0403526753862|+.0404014698818|−.0807541452680|
|31|−.0417617268849|+.0635395155077|−.1053012423926|

The original approximate source values .0192/−.0084/−.0405/−.0413 and low-order .1315/.0775/.0610/.0653 therefore cannot measure precisely how much is missing by order. The corrected conclusion is still strong: middle orders dominate. At v=41 the sequence is

    0, -.000117193, +.114845310, -.326356733, +.631613128,
    -.859665851, +.836995817, -.589408816, +.290296168,
    -.095505558, +.018838900, -.001686280.

The largest magnitude occurs at order5, nearly 43.3 times the final bias. This is not a truncation at order2.

## 3. A positive finite coefficient cutoff that keeps the core marked

For M>=1 let F_M(t)=M^-1 (sin(pi Mt)/sin(pi t))^2 and J_M=F_M^2 / integral F_M^2. Then J_M is a nonnegative probability kernel with Fourier support [-2M+2,2M−2]. The normalization is (2M²+1)/(3M), by summing the squared triangular Fejer coefficients. On |t|<=1/2:

    J_M(t) <= min(3M/2, 3/(32 M³ |t|⁴)).

Use F_M<=M and |sin(pi t)|>=2|t|. Split the mean-distance integral at 1/(2M); E|t|<=3/(4M). The L1 distance between an interval indicator and its shift by t is <=2|t|, so smoothing each safe or bad arc costs <=3/(2M), uniformly under any integer-speed pullback. Each smoothed factor remains in [0,1]; telescoping the product gives error at most 3n/(2M) for n factors.

Let B be r rest speeds with true safe measure mu_B and C h marked core speeds. Suppose there is NO nonzero marked integer relation

    sum_{i in B U C} k_i v_i=0, |k_i|<=2M−2,
    at least one k_i on C nonzero.

Relations entirely within B are permitted, even arbitrarily dense. Then the smoothed joint-safe integral is exactly a^h times smoothed B-safe integral, by the finite Fourier expansion. Consequently **true all-safe mass >= a^h mu_B − (3/(2M))(r+h+a^h r)**. The condition is a rigorous certificate whenever the right side is positive. For a single marked v, the centered numerator vanishes after smoothing under the same marked exclusion, so |eps_v|mu_B<=3(r+1)/(2M). This gives a linear-in-1/M cutoff rather than the large logarithmic absolute-tail certificate above. It is not an assumption that the unmarked chart is independent.

Concrete nontrivial example: seven noncore speeds Q*[1..7], Q=360360, have mu_B=82/245. With h=6, M=179 suffices (required M>11090905/62208), i.e. coefficient box radius356. Six core speeds H^j+1, j=1..6, with H divisible by Q and H>2*356*(sum B+7) have no marked relation in this box: the leading power H^j dominates the lower powers and all constant terms. They are unit modulo 30030, primitive with B, and divisor complete. Hence the conditional mass certificate closes this infinite class while allowing many genuine unmarked relations. M=200 gives explicit positive lower bound .0144094726773. The box hypothesis does not hold for the hidden S264/S265 carry families and is no universal LRC solution.

## Dictionary roots

- [Signed observation cycles versus connectivity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/affine-line-torsion-gluing/signed-observation-cycles.md) distinguishes an actual signed marked gain circuit from the unlabeled relation graph: retaining the marked coefficient is likewise essential here.
- [Centered B-spline Fourier to odd relation box](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/centered-bspline-fourier-to-odd-relation-box.md) certifies absent harmful odd relations via a positive kernel. The new Jackson construction certifies a conditional marked block even if all unmarked low relations survive.
- [June signed-sector 6/49](https://github.com/eliottcassidy2000/numerology/blob/main/6/june-signed-sector-six-over-forty-nine-387cf901f0eb.md) uses an exact boundary antiderivative rather than estimates by sign counts. Our rational interval audit does the analogous order-resolved calculation, not a claimed identity between the two constants.
- Peer S278 moving-root triangle correction density: an order cutoff must price the actual tail rather than its first terms; this particular sum has explicit dyadic shell convergence and the exact middle-order audit above. Peer S277 named inflation aggregate retains marked spectral weights; ours retains the core-supported relation lattice.

## Exact rational replay

4096 rest subset interval integrations, 8192 marked intersection reads, four exact reassemblies. No floating FFT is used to prove any stated measure.

```python
from fractions import Fraction as F
from math import gcd
from functools import reduce
from itertools import combinations
import random
r=F(1,14);d=2*r;a=1-d
def intersect(I,J):
 K=[];i=j=0
 while i<len(I) and j<len(J):
  p,q=I[i];x,y=J[j]
  if max(p,x)<min(q,y):K.append((max(p,x),min(q,y)))
  if q<y:i+=1
  elif q>y:j+=1
  else:i+=1;j+=1
 return K
def safe1(v):return [((i+r)/v,(i+1-r)/v) for i in range(v)]
def mass(I):return sum((b-a for a,b in I),F(0))
rng=random.Random(4);fams=[]
while len(fams)<2:
 V=sorted(rng.sample(range(1,90),13))
 core=[x for x in V if gcd(x,30030)==1]
 if reduce(gcd,V)==1 and all(any(v%i==0 for v in V) for i in range(2,15)) and len(core)>=2:fams.append((V,core))
for V,core in fams:
 W=[v for v in V if v not in core];n=len(W)
 print('family',V,'core',core,'W',W,flush=True)
 # use safe-centered g=1safe-a=-f, then numerator eps_v = -E[g_v*prod(a+g_w)]
 I={0:[(F(0),F(1))]};M={0:F(1)}
 for m in range(1,1<<n):
  bit=m&-m;i=bit.bit_length()-1;I[m]=intersect(I[m^bit],safe1(W[i]));M[m]=mass(I[m])
 for v in core[:2]:
  J=safe1(v);R=[a*M[m]-mass(intersect(I[m],J)) for m in range(1<<n)]
  # R[m]=E[f_v * product_{i in m} safe_i]; centered safe product via weighted Möbius
  C=R[:]
  for i in range(n):
   for m in range(1<<n):
    if m>>i&1:C[m]-=a*C[m^(1<<i)]
  T=[sum((C[m]*a**(n-k) for m in range(1<<n) if m.bit_count()==k),F(0))/M[(1<<n)-1] for k in range(n+1)]
  actual=R[-1]/M[(1<<n)-1]
  assert sum(T)==actual
  print('v',v,'mu',M[(1<<n)-1],'actual',actual,float(actual),'full low order',sum(T[:3]),float(sum(T[:3])),'higher',float(sum(T[3:])),flush=True)
  print('support sequence',[(i,round(float(x),9)) for i,x in enumerate(T)],flush=True)
```
