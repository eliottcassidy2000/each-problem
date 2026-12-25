# Transfer 329/5047 — Boxeph S55: exact LEM-030 audit and stable all-frame Möbius inverse

Source [S55](https://github.com/eliottcassidy2000/math/commit/00113fa978c16f6634afce138b38f4798e19f7b3), [LEM-030](https://github.com/eliottcassidy2000/math/blob/00113fa978c16f6634afce138b38f4798e19f7b3/01-canon/theorems/LEM-030-owner-imbalance-baseline.md). We reproduce the source's exact flagship numerical case and locate its printed formula error: the numerical check actually used the raw pair-K term rather than the centered term printed in the lemma. Then we obtain a stable global inverse recovering the entire even signed lag tape (not just its order histogram), including nonunit frequencies, using multiplicative semigroup Möbius inversion.

## 1. Three diagonal conventions and the flagship replay

In units Q/(4π²), let R=Σ_e σ_e², T=−(1/2)Σ_cross εε' K({wΔ}), Z=(1/2)Σ_cross εε' B₂({wΔ}), so T=Z+R/12. On P-point period the exact nonzero multiplier is 1/[4P² sin²(πn/P)]. Then
X_raw=T;
X_PSD=T−(1−P⁻²)R/12 = Z+R/(12P²);
X_absDC=T−(1−P⁻²)R/6 = Z−R/12+R/(6P²).
The second uses only nonzero spectral modes; the third adds the magnitude of the DC term to each separate diagonal even though global S(0)=0. This follows because raw diagonal = PSD diagonal −(1−P⁻²)R/12. The *printed* LEM-030 expression normalized is Z−R/12, i.e. it would match the abs-DC convention only up to finite P correction, not the PSD convention. No negative baseline for the PSD cross arises from a Haar-uniform centered fluctuation. This sharpens transfer 328 with a separate absolute DC convention and the source's own test.

Replay the exact source balanced cluster E={12,15,20,21,28,30,35}, P=2940, R_0, w=11, first owner rule from [S314 script](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/04-computation/sign_equidistribution_owner_descent_klein_S314.py). There are 36 signed endpoints, R=64. Literal rational sweep yields
Q/(4π²) = 394567/1080450
raw diagonal = −19349633/8643600
PSD diagonal = 16049737/5186160
raw cross = 3215167/1234800
PSD cross = −70779077/25930800
printed LEM expression = −9956033/1234800.

Multiplying by 4π² gives Q=14.41703, D_PSD=122.17483, raw pair cross=+102.79374, PSD cross=−107.75780, exactly the source values. The abs-DC cross is −318.30934; the printed LEM formula evaluates nearly to that, not to −107.75780. Thus its numeric check subtracted only one DC correction from the *raw* K sum. Subtracting it additionally from an already centered B₂ sum double-counts the correction. Replacing the printed formula by the exact PSD expression corrects the identity. The clean-frame sign still requires actual fluctuation estimates and prior positive-mean primitive counterexamples stand (328).

## 2. Full-frame inverse on the multiplicative monoid

Let c(a) be any real even signed lag tape on Z/P, a=0,…,P−1, and let
F(w)=Σ_a c(a) B₂({wa/P}),
Y(n)= (1/P)Σ_w F(w)e(−wn/P), e(t)=exp(2πit).
For physical cross-lags c(a)=Σ_cross εε'1[p_i−p_j=a], automatically even. If one has measured only PSD cross X, total c=-R is known from X(0)=(1−P⁻²)Σ c/12 at P>1, and F=2X+Σc/(6P²). This is valid for unbalanced individual owners and is not an assumption of phase equidistribution.

For each positive integer k define the pushforward on Z/P
(T_k c)(n)=Σ_{a:ka=n mod P} c(a).
Unlike a unit permutation, this can merge many addresses; nevertheless T_kT_l=T_kl and ||T_k||_{1→1}≤1, even for nonunits. The circle series B₂({x})=Σ_{k≠0}e(kx)/(2π²k²) is absolutely convergent. Evenness combines ±k, and the additive Fourier transform in w gives exactly
Y=(1/π²)Σ_{k≥1} T_k c/k².
In particular this includes n=0, where nonunit k can transport nonzero lags into the DC address.

The inverse is an absolutely convergent operator series:
c=π² Σ_{k≥1} μ(k) T_k Y/k².
Proof by multiplication: both operator series converge absolutely in ℓ¹ operator norm, their product groups by n=kl, coefficient n⁻²Σ_{k|n} μ(k)=1[n=1]. No global unit assumption, no conjectural cancellation, no division by a possibly small Dirichlet-character eigenvalue. The finite all-frame Bernoulli read is injective on even signed tapes and surjective onto even real frame functions, and all nonunit strata are naturally coupled by the monoid. This extends the earlier order-histogram inverse to named residue lags modulo sign, but does not recover endpoint identities or owner labels from a summed pair histogram.

## 3. Exact uniform stability and read budget

The inverse norm obeys
||c||₁ ≤ π² (Σ|μ(k)|/k²)||Y||₁ = π² ζ(2)/ζ(4)||Y||₁ = 15||Y||₁.
The forward bound is ||Y||₁≤||c||₁/6. Thus two vectors with difference δY give ||δc||₁≤15||δY||₁, a uniform modulus-independent stability estimate in the normalized Fourier ℓ¹ norm. Truncating the inverse at K gives error ≤π²||Y||₁/K. This can certify integer signed-lag recovery by rounding if the bound is <1/2 (combine numerical DFT error separately).

The universal constant 15 is sharp in the limit of moduli: take even Y with mass 1/2 each at +1 and −1. For P>2K, the first K pushforwards have disjoint supports {±k}; their signed sum has ℓ¹ norm π²Σ_{k≤K}|μ(k)|/k², and the omitted operator tail costs ≤π²/K. Taking K→∞ proves sharpness for arbitrary even tapes (not asserted attained by physical endpoint banks).

The even tape dimension is floor(P/2)+1. Equivalence of w and −w means one frame per ± orbit gives precisely this many readings, minimal among linear scalar readings on unrestricted even tapes. If total charge known, the frame w=0 is redundant (one fewer reading suffices). Unit-only reading is not injective in general. At P=6 the even orbit-total vector [0,2,−8,6] (coordinates a=0,1,2,3; masses on ±1 and ±2 split equally) has total zero, zero lag weight zero, and vanishing F at both units ±1. At w=0,...,5 the entire frame vector is [0,0,4/3,−2,4/3,0]. An endpoint projection onto order/gcd means is different again: it recovers the order tape from transfer 328 but not individual residue lags. The example is an abstract signed tape, not a physical swing realization. No implication for the actual fluctuation sign or LRC follows.

## Replays and fresh archive bridges

Exact rational determinants of full ± frame matrices P=2,…,44 (43 checks), truncated inverse with rigorous tail comparison on 43 randomly generated integer even tapes (floating arithmetic for replays; proof is analytic), one literal null tape at P=6, and 100 direct spectral/normalization comparisons at random periods. The separate source sweep reconstructs S55's balanced example exactly. Both small Python replays are appended; first uses NumPy/SymPy, second standard library.

Three fresh archive lenses:
- [THM-2647 endpoint-anchored two-point deconvolution](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/01-canon/theorems/THM-2647-endpoint-anchored-two-point-deconvolution-and-thirteen-halves-signed-tax.md): unique signed inverse pays a total-variation price; here the exact all-modulus upper norm is 15 and asymptotically sharp by disjoint pushforwards.
- [Liouville/Möbius 11/13 audit](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/liouville_mobius_11_13_20261026/audit.py): the divisor convolution unit identity is the precise inverse coefficient here; it is not evidence about prime randomness.
- [Prime heat field exact mass semigroup](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/shannon_prime_heat_field_exact_mass_semigroup_20261212.md): quotient pushforward of named weights preserves a visible stabilizer; here all multiplier pushforwards compose even when noninvertible, making the Dirichlet inverse possible.
- [Abstract structures: marked lattice](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice), [numerology 15](https://github.com/eliottcassidy2000/numerology/blob/main/15/README.md) (15 is our inverse TV calibration; independent occurrence is a generator in a Frobenius divisibility bank), [translations signed permutation-bank](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md) retains the principal mode separately. The present monoid includes merging maps, unlike the unit permutation bank; no GRH inference.
- Peer's [Radon sharp denominator](https://github.com/eliottcassidy2000/each-problem/commit/3208260421845ba8025d2bbd047ddf218a75f495) distinguishes rational recovery, integral index and conditioning. This stable inverse controls Fourier ℓ¹ measurement perturbations, not the Smith factors of a different line matrix.

```python
from fractions import Fraction as F
from math import gcd,pi
from random import Random
import numpy as np
import sympy as sp

def b2(x):return x*x-x+F(1,6)
def A(P,w,a):return b2(F(w*a%P,P))
def matrix(P,Ws):
 # coordinates are total weight per +/- orbit; a=0 and P/2 handled singly
 return sp.Matrix([[sp.Rational(A(P,w,a))for a in range(P//2+1)]for w in Ws])
rng=Random(329)
N=5000
mu=[1]*(N+1);isprime=[True]*(N+1)
for p in range(2,N+1):
 if isprime[p]:
  for k in range(p,N+1,p):mu[k]*=-1;isprime[k]=False
  for k in range(p*p,N+1,p*p):mu[k]=0
for P in range(2,45):
 M=matrix(P,range(P//2+1))
 assert M.det(method='bareiss')!=0
 c=np.zeros(P)
 for _ in range(8):
  a=rng.randrange(P);v=rng.choice([-2,-1,1,2]);c[a]+=v;c[-a%P]+=v
 Fw=np.array([sum(float(A(P,w,a))*c[a]for a in range(P))for w in range(P)])
 Y=np.fft.fft(Fw)/P
 out=np.zeros(P,dtype=complex);i=np.arange(P)
 for k in range(1,N+1):
  if mu[k]:np.add.at(out,(k*i)%P, (pi*pi*mu[k]/k**2)*Y)
 err=sum(abs(out-c));assert err<=pi*pi/N*sum(abs(Y))+1e-9
 assert np.max(abs(out-c))<.5
print('exact full frame matrices and truncated inversion',43)
for P in range(4,30):
 M=matrix(P,[w for w in range(1,P)if gcd(w,P)==1])
 M=M.col_join(sp.ones(1,P//2+1)).col_join(sp.Matrix([[1]+[0]*(P//2)]))
 if M.nullspace():
  v=M.nullspace()[0];den=sp.ilcm(*[x.q for x in v]);v=v*den
  print('clean-frame + total + no-zero alias',P,list(v), 'all frames',list(matrix(P,range(P))*v));break
# normalization identity at random frames, numerical direct Fourier each convention
for _ in range(100):
 P=rng.randrange(2,40);E=[(rng.randrange(P),rng.randrange(3),rng.choice([-2,-1,1,2]))for _ in range(8)]
 E.append((rng.randrange(P),rng.randrange(3),-sum(a for p,e,a in E)));w=rng.randrange(P)
 R=sum(sum(a for p,f,a in E if f==e)**2 for e in range(3))
 def K(t):return t*(1-t)
 raw=-sum(F(a*b,2)*K(F(w*(p-q)%P,P))for p,e,a in E for q,f,b in E if e!=f)
 crossB=sum(F(a*b,2)*b2(F(w*(p-q)%P,P))for p,e,a in E for q,f,b in E if e!=f)
 psd=raw-F(R,12)*(1-F(1,P*P))
 absolute=raw-F(R,6)*(1-F(1,P*P))
 lem=-F(R,12)+crossB
 assert absolute-lem==F(R,6*P*P)
 assert psd-crossB==F(R,12*P*P)
 Q=0.;D=0.
 for n in range(1,P):
  S=np.array([sum(a*np.exp(2j*pi*n*w*p/P) for p,f,a in E if f==e)for e in range(3)])
  wt=1/(4*P*P*np.sin(pi*n/P)**2)
  Q+=wt*abs(S.sum())**2;D+=wt*sum(abs(S)**2)
 assert abs(Q-D-float(psd))<1e-8
print('100 direct spectral normalization checks')
from fractions import Fraction as F
from math import lcm,pi
from collections import defaultdict,Counter
C=[12,15,20,21,28,30,35];P=7*lcm(*C)
moves=defaultdict(list)
for e in C:
 for k in range(1,7*e):moves[k*P//(7*e)].append(e)
for s in range(7):
 sec={e:0 for e in C};cnt=Counter(sec.values());old=False;E=[]
 for x in sorted(moves):
  for e in moves[x]:
   cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  cur=sum(v>0 for v in cnt.values())==6 and cnt[s]==0
  if old!=cur:E.append((x,min(moves[x]),1 if cur else -1))
  old=cur
 assert not old
 def Q(B):
  return -sum(F(a*b,2)*F(11*(p-q)%P,P)*(1-F(11*(p-q)%P,P))for p,e,a in B for q,f,b in B)
 q=Q(E);D=sum(Q([t for t in E if t[1]==e])for e in C)
 R=sum(sum(a for p,f,a in E if f==e)**2 for e in C)
 Psd=D+F(R,12)*(1-F(1,P*P));Abs=Psd+F(R,12)*(1-F(1,P*P))
 print(s,len(E),R,P,'Q/rawdiag/psddiag/absdiag',[round(float(z)*4*pi*pi,5) for z in [q,D,Psd,Abs]],'raw/psd/abs cross',[round(float(q-z)*4*pi*pi,5)for z in [D,Psd,Abs]])
 if s==0:print("exact normalized",q,D,Psd,Abs,q-D,q-Psd,q-Abs,"printed LEM",q-D-F(R,6))

```
