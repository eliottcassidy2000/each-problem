# Transfer 301/5047 — exact shared-dither slice Gram

Source session: boxeph:2026-07-16:S27 (manifest index 3865), [renumber receipt](https://github.com/eliottcassidy2000/math/commit/9a9892292d6b7222dff3a16ce0544ece1f01e); substantive [THM-888](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-888-closed-form-comb-certificates.md), blob d4206113ece3959d96ab74e55d98417592823540, and [replay](https://github.com/eliottcassidy2000/math/blob/main/04-computation/lrc14_sharp_offresonance_boxeph_S27.py). Status: exact finite all-observer identity, proved below; numerical independent replay, not a uniform LRC bound.

## What transfers and what changes

THM-888 folds csc² weights exactly but pays the supremum of the Fourier amplitude throughout an entire distance slice. It explicitly leaves slice-interior Parseval open. The *weighted* slice is not the plain mean square. We can retain the fractional positions by a finite common random grid shift and get every slice and every cross term exactly. No LCM-period scan is necessary. The common shift is an auxiliary integration variable, not a claim of random runner motion.

Take finite real signed measures L,R on the circle (for source owner e, atoms at j/(7e)); absorb observer w by mapping positions x to wx modulo 1, even if w is nonunit. Set S_L(n)=sum_x L_x exp(2πinx), similarly R. For d>=1 define E_r(L,R)=sum_{n!=0,n≡r mod d} S_L(n) conjugate(S_R(n))/n². These are sesquilinear in the real signed atom data and positive semidefinite as a bank in the owner labels. Total Q of the source is sum E_r of the sum of owners; since total jump mass is zero, it equals the source's -2π² sum sign products {wΔ}(1-{wΔ}). The infinite sum is just the exact finite csc² folding: for common period P, weight π²/P² csc²(πj/P) when j!=0, and π²/(3P²) at j=0, excluding n=0. Keeping the zero-frequency residue's latter contribution is necessary for an individual owner of nonzero mass although it cancels for the whole jump measure.

## The shared grid formula

For u uniform in [0,1), assign each endpoint x to b_u(x)=floor(dx+u) mod d. Let F_L(r,u)=sum_x L_x exp(2πir b_u(x)/d). For 1<=r<d,

E_r(L,R) = [π²/(d² sin²(πr/d))] integral_0^1 F_L(r,u) conjugate(F_R(r,u)) du.

For r=0, instead use E_0(L,R)= (2π²/d²) sum_{x,y} L_x R_y B₂({d(x-y)}), where B₂(t)=t²-t+1/6. All formulae hold for complex coefficient conjugation too. This is a *common* Gram factorization and not merely a diagonal bound: identical u is used for every owner.

Proof: write K_r(z)=sum_{n≡r mod d,n!=0} exp(2πinz)/n². This converges uniformly. For nonzero r, K_r(0)=π²/d² csc²(πr/d), and its second derivative in distributions is -4π² times the periodic Dirac comb with phase exp(2πirk/d) at knots k/d, divided by d. Consequently K_r is affine on each open knot interval. Its endpoint values follow from K_r(z+1/d)=exp(2πir/d)K_r(z). For dz=k+θ, 0<=θ<1, it is K_r(0) exp(2πirk/d)[(1-θ)+θ exp(2πir/d)]. Independently, floor(dx+u)-floor(dy+u) is k or k+1 with probabilities 1-θ,θ when d(x-y)=k+θ. Expand the grid Gram, insert this identity, sum the finite atoms. For r=0 the usual absolutely convergent Fourier series of B₂ proves the formula directly. No assumption on coprimality or signs.

Computationally the integral changes only at u={-dx}; sweep that ordered event bank. For a single r, maintain every owner amplitude by one addition and subtraction per crossing, integrating products over rational lengths; costs O(M log M) sorting plus O(M) amplitude updates for a fixed pair, not a scan of the period. If d=e and endpoints have denominator 7e, exactly seven equally weighted offset states suffice, regardless of w. Seven length-e cyclic DFTs give all nonzero slices in O(e log e + M) arithmetic (FFT model). E_0 is a rational multiple of π², computable by merging, sorting and prefix moments of folded positions {dx}, or directly by the formula. More generally if all owner grids share denominator qe for d=e, q common shift states suffice; for arbitrary owners the event sweep uses at most M+1 intervals. The PSD Gram and exact cross products are retained, with nonzero r paired with d-r to obtain the real total. For the total Q alone the earlier B₂ sorted endpoint computation is already better; this new bank resolves the **marked slice** question rather than claiming a faster scalar algorithm.

## A sharp warning on plain Parseval

For one owner x=j/(qe), put d=e. Write j=qk+c and let A_c(r)=sum_k L_{qk+c} exp(2πirk/e). The plain average over q teeth of |S(r+he)|² is exactly sum_c|A_c(r)|², by q-point Parseval (the extra phase exp(2πir c/(qe)) does not change squared norms). The exact effective weighted slice mean is the average of |sum_c ζ_e^[floor((c+v)/q)r] A_c(r)|² over v=0,...,q-1. Thus it is <=q times the plain mean, not necessarily <=the plain mean. The factor q is sharp even with signed zero-total atoms: take e even, put +1 at j=0,...,q-1 and -1 at j=qe/2,...,qe/2+q-1; at r=1 the q lane amplitudes are all 2, and the ratio tends to q as e→∞ because the phase shifts approach 1. This construction is for general signed atoms, not necessarily a realized binary occupancy jump measure. The geometric source battery itself has ratios above one, up to 4.5253 in these tests. So simply substituting unweighted Parseval into the old csc²-fold is not sound.

## Replay and numerical results

2,760 mixed signed random slices (different denominators 7d and 5d) and 1,979 actual owner slices (five archived families; all listed observers including the nonunit 64) independently matched the finite csc² sum, at relative tolerance 1e-7. Identity is mathematically exact, the comparison is floating-point. For the first family {1..6,60}, w=11, M=42, total Q/M=.49809477; exact diagonal Cauchy upper/M=5.16946916. For {1..5,36,60}, w=37, Q/M=1.60996874 and diagonal upper/M=8.22086613. Across the entire battery, exact diagonal upper/M ranges 5.16947 to 31.06994; no numerical claim about every off-resonant cluster. At e=20,100,500 the sharp-factor signed example ratios are 6.88812918,6.99548966,6.99981953. This closes a finite identity in THM-888 rather than the uniform off-resonance constant. Remaining: use actual occupancy structure to bound the shared-shift Gram on entire unbounded families, or charge its rare spectral spikes to named resonances.

## Active cross-archive translations and questions

- [S116m8 fractional bits and aliasing](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6): the archive draws speculative analogies between projection and forbidden values. Here the error is literal: floor difference has two possible integer outputs, and the discarded fractional bit determines their probabilities. Could an analogous randomized rounding on a tournament cut preserve its pair Gram instead of just its score?
- [S342 checkerboard/quincunx recursion](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750): interleaved physical subsampling preserves diagonal information only when the refinement is retained. The q shift states are a one-dimensional analog, preserving pair phases in the Gram. Could a two-dimensional seam use a common pair of shifts, recovering mixed finite differences instead of a single radial energy?
- [S39 Sylvester/Ostrowski and positive polynomial certificates](https://github.com/eliottcassidy2000/math/commit/08fa11d1f9ea929e952d80624041bab02b63ade1): the positive-polynomial issue is the direction of the bound. We now have a positive Gram representation but that does not prove a positive safe-time bound. Can a restricted occupancy Gram admit a positive-polynomial certificate with a uniform tariff?
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): exact finite factorization of partial perspectives using a shared named latent variable (u), not independent diagonal averages. [Translations](https://github.com/eliottcassidy2000/translations): the map from endpoint list to marked spectral Gram preserves each slice exactly, not the full endpoint list; rotation and homometric collisions remain. [Numerology](https://github.com/eliottcassidy2000/numerology): seven physical section residues and seven grid shift states coincide here for a mathematical reason (one denominator 7e); the six-site [6,4] code of the peer has an unrelated integer 7/6 context, not an inference.
- Peer comparison: [Hardy's six-site rational switch](https://app.slack.com/archives/C0CR5PHT4LR/p1798183735873549) separates common spectral compatibility from the physical count constraint; the same caution applies to plain Parseval vs. the actual weighted slice. [Klein's named matching bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798183790027209) separates stationary sums from moving differences. Ask whether there is a minimal common shift bank for several owner grids, with an exact cost analogous to contact code compatibility. This result does not prove any open global conjecture.

## Reproducible check (Python 3, NumPy)

```python
from math import pi,sin,lcm,gcd,floor
from fractions import Fraction as F
from collections import defaultdict
from cmath import exp
import random,numpy as np
def points(E,s):
 P=7*lcm(*E)
 cuts=sorted({j*P//(7*v) for v in E for j in range(7*v)}|{P})
 vals=[int(len(o:= {7*v*(a+b)//(2*P)%7 for v in E})==6 and s not in o) for a,b in zip(cuts,cuts[1:])]
 D=defaultdict(list)
 for i,x in enumerate(cuts[:-1]):
  z=vals[i]-vals[i-1]
  if z:
   e=min(v for v in E if 7*v*x%P==0)
   D[e].append((F(x,P),z))
 return D
def K(x):
 x=x%1;return x*x-x+F(1,6)
def zero(L,R,d):return float(2*pi*pi/d**2)*float(sum(a*b*K(d*(x-y)) for x,a in L for y,b in R))
def fold(L,R,d):
 # sum over transition intervals, common offsets
 cuts=sorted({F(0),F(1)}|{(-d*x)%1 for x,z in L+R})
 out=np.zeros(d,complex)
 for u,v in zip(cuts,cuts[1:]):
  t=(u+v)/2;a=np.zeros(d);b=np.zeros(d)
  for x,z in L:a[floor(d*x+t)%d]+=z
  for x,z in R:b[floor(d*x+t)%d]+=z
  out+=float(v-u)*np.fft.ifft(a)*np.conj(np.fft.ifft(b))*d*d
 return out
def direct(L,R,d):
 P=lcm(d,*(x.denominator for x,z in L+R));a=np.zeros(P);b=np.zeros(P)
 for x,z in L:a[int(x*P)%P]+=z
 for x,z in R:b[int(x*P)%P]+=z
 z=np.fft.ifft(a)*np.conj(np.fft.ifft(b))*P*P;r=np.zeros(d,complex)
 for k in range(P):
  W=pi*pi/(P*P)*(1/sin(pi*k/P)**2 if k else 1/3)
  r[k%d]+=W*z[k]
 return r
def replay(L,R,d):
 f=fold(L,R,d)
 f[0]=zero(L,R,d)
 for r in range(1,d):f[r]*=pi*pi/(d*d*sin(pi*r/d)**2)
 g=direct(L,R,d)
 assert max(abs(f-g))<1e-7*max(1,max(abs(g))), (f,g,d)
 return len(f)
random.seed(301);counter=0
for d in range(2,22):
 for k in range(12):
  L=[(F(random.randrange(7*d),7*d),random.choice((-2,-1,1,2))) for _ in range(8)]
  R=[(F(random.randrange(5*d),5*d),random.choice((-2,-1,1,2))) for _ in range(7)]
  counter+=replay(L,R,d)
print('random signed cross slices',counter)
tests=[([1,2,3,4,5,6,60],(11,59,61,127,187)),([1,2,3,4,5,36,60],(11,37,71,109)),([1,2,3,4,5,56,84],(11,253,113)),([12,15,20,21,28,30,35],(11,421,61)),([8,9,10,12,14,15,18],(11,64,2521))]
c=0
for E,ws in tests:
 D=points(E,0)
 print('family',E,'owners',[(e,len(L)) for e,L in D.items()])
 for w in ws:
  dd={e:[((w*x)%1,z) for x,z in L] for e,L in D.items()}
  allL=sum(dd.values(),[]);tot=sum(direct(allL,allL,1)).real
  owner=[sum(direct(L,L,e)).real for e,L in dd.items()]
  cs=sum(x**.5 for x in owner)**2
  M=len(allL);rmax=0
  for e,L in dd.items():
   c+=replay(L,L,e)
   a=np.zeros(7*e)
   for x,z in L:a[int(x*7*e)%len(a)]+=z
   spec=np.abs(np.fft.ifft(a)*len(a))**2
   mean=spec.reshape(7,e).mean(axis=0)
   f=fold(L,L,e).real
   for r in range(1,e):
    if mean[r]>1e-8:rmax=max(rmax,f[r]/mean[r])
  print('w',w,'M',M,'Q/M',tot/M,'exact diagonal CS/M',cs/M,'max ratio to plain mean',rmax,flush=True)
print('actual slices',c)
for d in (20,100,500):
 L=[(F(t,7*d),1) for t in range(7)]+[(F(7*(d//2)+t,7*d),-1) for t in range(7)]
 a=np.zeros(7*d)
 for x,z in L:a[int(x*7*d)]+=z
 mean=(np.abs(np.fft.ifft(a)*len(a))**2).reshape(7,d).mean(axis=0)
 print('sharp',d,fold(L,L,d)[1].real/mean[1])

```
