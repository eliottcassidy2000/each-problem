# Transfer 303/5047 — the invariant mean needs an Euler-product factor

Source [boxeph S29 close-out](https://github.com/eliottcassidy2000/math/commit/1f58f54a9db21cc7bfb49d42d2d370bc84c70073), manifest index 3867; canonical theorem renumbered [THM-892](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md). Its exact Jordan-weighted mean is retained. The interpretation that the unit invariant mean is uniformly O(M) is **false, even for the actual source family {1,2,3,4,5,6,t}**, not merely for an artificial endpoint register. The correct general upper envelope contains a prime product, and the actual family attains its order. This is about the frame average, not a disproof of Lonely Runner.

## 1. Universal upper envelope

For a binary occupancy set R_s with M distinct unit jumps on period P, let S(m)=Σ_j ε_j exp(2πim x_j), so S(0)=0 and Σ_{m mod P}|S(m)|²=P M. By THM-892, with q_m=P/gcd(m,P), define W(q)=Π_{p|q}(1+1/p). Reindex the class sum to individual modes:

  E_{w∈U_P} Q_s(w) = (π²/(3P²)) Σ_{m=1}^{P−1} q_m W(q_m) |S(m)|².

This is exact because J₂(q)/φ(q)=q W(q). All terms are nonnegative. Since q_m≤P and W(q_m)≤W(P), Parseval gives **E Q_s(w) ≤ (π²/3) M W(P)**. For clustered endpoint weights replace M by the sum of squared combined jump weights. No bound on W(P) by an absolute constant exists: along factorial P the product diverges, by Euler's prime harmonic divergence (or comparison with Π(1−1/p)^−1 using the convergent Π(1−1/p²)). The question is whether actual occupancy prevents attainment of the product order.

## 2. Genuine one-fast family and sharp asymptotic

Use the exact source occupancy: E_t={1,...,6,t}, t>6; a phase x occupies labels floor(7v x) mod7. R_s contains points occupying exactly six labels and missing s. Take any sequence t→∞ with every fixed positive integer eventually dividing t (e.g. t=N!, N≥7). Then P=7t eventually.

Set D=420=7 lcm(1,...,6). For the slow frame on [j/D,(j+1)/D), its occupied set O_j is evaluated at (2j+1)/(2D). Define L_s(j,c)=1 iff |O_j∪{c}|=6 and s∉O_j∪{c}; define g_c(j)=L_s(j,c)−L_s(j,c−1 mod7). Extend g_c as a periodic step function. For an actual fast boundary x=(k+c/7)/t not coinciding with a slow boundary, its signed jump is exactly g_c(x). All errors from the finitely many slow boundaries and simultaneous events are O(D), uniform in t; alternatively all cuts already live on the 7t-grid for 60|t.

Let μ_s=(1/D)Σ_{c,j}|g_c(j)| and J_c(j)=g_c(j)−g_c(j−1), cyclic j. Then M/t→μ_s. For fixed a∈{0,...,6} and signed integer r,

  S(at+r)/t → Z_s(a,r) = Σ_c exp(2πiac/7) ∫_0^1 g_c(x) exp(2πirx) dx,

by Riemann sums (the term exp(2πia k)=1). For r≠0 the integral is −(2πir)^−1 Σ_j J_c(j) exp(2πirj/D). For r fixed nonzero, t eventually divisible by 7r and by every prime-power factor of r to higher exponent. Thus gcd(at+r,7t)=|r| and q_m W(q_m)/(7t W(7t))=1/|r| eventually. Indeed at+r=r(a t/r+1) and the second factor is coprime to 7t/r; removing |r| does not remove any prime from the period.

Partition all P modes as m=at+r mod P with a mod7 and −t/2<r≤t/2. For any r≠0, geometric summation on the finitely many constant runs of each g_c gives |S(at+r)|/t ≤ C/|r|, uniformly (sin(πr/t)≥2|r|/t in this range); the O(D) slow terms obey the same bound. The r=0 terms have q_m≤7 and |S|=O(t), so contribute O(1) to the mean, negligible divided by tW(P). Each remaining normalized mode is bounded by C′/r² since q_m/P≤1 and W(q_m)/W(P)≤1. Dominated convergence now gives

  **E Q_s /(t W(7t)) → C_s = (π²/21) Σ_{a=0}^6 Σ_{r≠0} |Z_s(a,r)|²/|r|.**

Use orthogonality on the seven values of a and integrate by parts to simplify the constant to

  C_s = (1/6) Σ_{r≥1} [Σ_{c=0}^6 |Σ_{j=0}^{419} J_c(j) exp(2πirj/420)|²]/r³.

The squared numerator is periodic modulo 420, so it is a finite bank of Hurwitz ζ(3, h/420) values, weighted by explicitly computable nonnegative algebraic coefficients; the residue-zero numerator is zero. This is the exact prime-product asymptotic for the actual family, not a fitted bound.

To prove positivity, near x=0 all slow labels equal 0 and the jump profile vanishes; for section 0, at x=121/840 the slow labels are exactly {1,2,3,4,5,6}, and g_0=−1. Thus at least one jump row is nonconstant, some positive frequency has nonzero Fourier coefficient, and C_0>0. The exact finite frame census also gives each of the seven μ_s>0 and a nonzero J_c for every s. Consequently

  E Q_s / M ~ (C_s/μ_s) W(7t) → infinity.

The archive's constant π²/3 remains a valid Parseval-flat baseline and the exact THM-892 two-term deviation identity remains true; the deviation is not uniformly bounded relative to M. Markov with the *actual* mean remains sound. In particular one cannot take a universal frame-average O(M) constant as proved even when a small finite corpus happens to be close to 3M.

## 3. Exact finite family data and asymptotic constants

μ in sections 0 through 6: 18/35,5/42,4/35,1/7,4/35,5/42,18/35.
C: 0.15073871918,0.05281303546,0.03050801662,0.02224984881,0.03050801662,0.05281303546,0.15073871918 (numerical sum through 200000, analytical truncation tail ≤1.66e−9, plus floating-point rounding). The leading mode a=1,r=1 is nonzero in every section: exact remainder of Σ_{c,j}J_c(j)X^(j+60c mod420) modulo Φ420 has leading coefficient/degree (1,94),(-2,94),(1,95),(1,95),(-3,95),(-1,95),(-1,95). For s=0, |S(t+1)|/t→approximately .0828768. These exact polynomial checks strengthen the positivity witness; they do not rely on approximating a tiny number.

For section0:
|t|M|W(7t)|Exact E Q/π²| E Q/(tW) numerically |
|---:|---:|---:|---:|---:|
|420|216|96/35|1284047/30870|.35636214|
|840|432|96/35|10467703/123480|.36313829|
|2520|1296|96/35|13977293/55566|.35917818|
|27720|14256|1152/385|16600165861/6112260|.32316579|
|360360|185328|2304/715|2694271698043/79459380|.28819268|

The last two rows are not the factorial subsequence; they illustrate very slow approach and are not themselves evidence of divergence. Exact rational means use signed subgroup coincidence counts with integer arithmetic and are cross-checked against the weighted FFT. At t=420 the full signed pair histogram independently agrees. The asymptotic for divisibility exhaustion above is the rigorous divergence proof.

## 4. Separate abstract witness (alternating jump pattern)

For any odd period P, take the binary cell word (1,0,1,0,...,1); its cyclic jumps are a_0=0, a_j=(-1)^j, j=1,...,P−1. M=P−1. Geometric sum gives |S(n)|²=tan²(πn/P). For odd q>1, Σ_{u∈U_q} sec²(πu/q)=J₂(q) (odd-q full half-shift cosecant multiplication, then Möbius), so the mean is

  E Q = (π²/(3P²))[Σ_{q|P} J₂(q)²/φ(q) − P²].

For odd squarefree P this becomes (π²/3)[P Π_{p|P}(1+1/p−1/p²)−1]. It gives another exact divergence family, independently of the actual runner realization in section 2, and checks the product upper envelope asymptotically up to constants. This synthetic alternating pattern alone would not have refuted the actual occupancy claim.

## 5. Cross-archive questions

- [S90cs perfect cuboid mod 42 and 168](https://github.com/eliottcassidy2000/math/commit/ea454f21f4d383dc13fdf52d8116426c1ac2eb9d) factors local admissible residue conditions into a product, but a product can accumulate diverging arithmetic weight even when finite initial moduli look benign. Could a normalized product separate the global square condition from the congruence-only sieve? No cuboid conclusion.
- [S20ax factorial web / Wallis](https://github.com/eliottcassidy2000/math/commit/0e64888570b0421dcec5614925b5e88cc4bf46fc) relates a factorial ratio to π. Here factorial is used for a distinct purpose: divisibility exhaustion makes each fixed marked frequency retain all prime factors. Could a tournament factorial statistic admit a comparable prime-weighted frequency read rather than a scalar asymptotic?
- [S178 dissociated Riesz margin](https://github.com/eliottcassidy2000/math/commit/359afa6d014d3fd0f559712c15fb9e972a1f4b81) distinguishes numerical evidence for a uniform certificate from a proof. A finite initial sample hides arbitrarily slowly diverging W(P). Can the additive-relation lattice control this exact Euler factor or select a class with bounded product?
- [Abstract structures marked-read atlas A02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md): exact, stable, efficient are separate; an exact average does not imply a uniform bound. [Numerology first 42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md): 420 arises as 7·lcm(1..6), not a coincidence with 42; the ζ(3) exponent comes from one Fourier integration squared and the surviving gcd weight. [Translations prime knots](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): a scalar normalization must retain a separate residual; here the residual is the centered Jordan-class imbalance and prime product, not a prime-gap theorem.
- Peer [ordered injection seam formula](https://github.com/eliottcassidy2000/each-problem/commit/e0f42734efbce6b7a4afb528822354ea49adbabe) conditions on a common isolated set before averaging. Its fixed-seam suppression and our fixed-mode limits both require a uniform summable tail to pass to the full observable. Our 1/r² majorant supplies that step in this setting, not their deterministic high-degree Walsh tail. Ramanujan's physical nine-site embedding of the previous transfer's signed clock cycle is a separate, constructive success; the present prime-product mean shows that even a fully gluable frame can carry large arithmetic bias.

## Reproducible check (Python 3, NumPy, SymPy)

```python
import numpy as np
from fractions import Fraction as F
from math import gcd,lcm,pi,prod
from sympy import Poly,cyclotomic_poly,symbols,factorint
from collections import Counter
D=420
def G(s):
 out=np.zeros((7,D),dtype=int)
 for j in range(D):
  occ={7*v*(2*j+1)//(2*D)%7 for v in range(1,7)}
  def live(c):
   n=occ|{c};return int(len(n)==6 and s not in n)
  for c in range(7):out[c,j]=live(c)-live((c-1)%7)
 return out
def cert(s):
 g=G(s);J=g-np.roll(g,1,axis=1)
 x=symbols('x');poly=Poly(sum(int(J[c,j])*x**((j+60*c)%D) for c in range(7) for j in range(D) if J[c,j]),x)
 rem=poly.rem(Poly(cyclotomic_poly(D,x),x))
 assert not rem.is_zero
 # sum over c and positive r; 1/6 * sum ||DFT J_c(r)||^2/r^3
 spec=np.sum(np.abs(np.fft.fft(J,axis=1))**2,axis=0)
 r=np.arange(1,200001);z=np.sum(spec[r%D]/r.astype(float)**3)/6
 tail=(np.abs(J).sum(axis=1)**2).sum()/12/200000**2
 print('frame',s,'mass',F(int(abs(g).sum()),D),'nonzero remainder leading',rem.terms()[0],'C',z,'tail',tail,flush=True)
 return z,abs(g).sum()/D
def one(t,s=0):
 P=7*t;j=np.arange(P,dtype=np.int64);mask=np.zeros(P,np.uint8)
 for v in [1,2,3,4,5,6,t]:
  mask|=(1<<((7*v*(2*j+1)//(2*P))%7)).astype(np.uint8)
 pop=np.array([i.bit_count() for i in range(128)])[mask]
 live=((pop==6)&((mask&(1<<s))==0)).astype(np.int64)
 a=live-np.roll(live,1);M=abs(a).sum()
 spec=np.fft.rfft(a)
 # Exact signed denominator histogram via subgroup counts, no FFT rounding.
 fac=factorint(P);qs=[1]
 for p,b in fac.items():qs=[q*p**i for q in qs for i in range(b+1)]
 qs.sort();H={}
 for q in qs:
  folds=a.reshape(q,P//q).sum(axis=0,dtype=np.int64)
  H[q]=int(folds@folds)-sum(v for d,v in H.items() if q%d==0)
 assert sum(H.values())==0
 if t<=420:
  at=np.flatnonzero(a);h=Counter()
  for i in at:
   for k in at:h[P//gcd(int(i-k),P)]+=int(a[i]*a[k])
  assert H=={q:h[q] for q in qs}
 val=sum(F(v*prod(-int(p) for p in fac if q%p==0),3*q*q) for q,v in H.items())
 W=prod(F(p+1,p) for p in fac)
 # cross-check direct spectral Jordan class formula (nonzero all frequencies)
 n=np.arange(1,P,dtype=np.int64);q=P//np.gcd(n,P);w=q.astype(float)
 for p in fac:w[q%p==0]*=1+1/p
 indices=np.minimum(n,P-n);num=np.dot(w,abs(spec[indices])**2)/(3*P*P)
 assert abs(num-float(val))<1e-8*max(float(val),1)
 print('t',t,'M',M,'Pprod',W,'mean/pi²',val,'Qmean/M',float(val)*pi*pi/M,'normalized',float(val)*pi*pi/(t*float(W)),'S_t+1/t',abs(spec[t+1])/t,flush=True)
for s in range(7):cert(s)
for t in [420,840,2520,27720,360360]:one(t)
# Pure odd alternating witness identity for small P
for P in range(3,60,2):
 a=np.array([0]+[(-1)**j for j in range(1,P)])
 assert np.max(abs(abs(np.fft.fft(a))**2-np.tan(pi*np.arange(P)/P)**2))<1e-8
 fac=factorint(P);qs=[1]
 for p,b in fac.items():qs=[q*p**i for q in qs for i in range(b+1)]
 for q in qs:
  if q==1:continue
  j2=q*q*prod(F(p*p-1,p*p) for p in factorint(q));phi=q*prod(F(p-1,p) for p in factorint(q))
  assert abs(sum(np.tan(pi*j/q)**2 for j in range(1,q) if gcd(j,q)==1)-float(j2-phi))<1e-8
print('odd alternating checks',29)

```
