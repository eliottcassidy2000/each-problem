# S277: one named nonresonant Weyl carrier has linear growth

Source [Klein S277, THM-727](https://github.com/eliottcassidy2000/math/commit/16689d229ab77f85a3c373869dfacf027979b622) replaces the failed per-offset ≤1 hope by a still-empirical constant ~1.6, and proposes a fixed-complexity weighted Weyl bound O_k(min(e,1/||N/e||)). This pass disproves that specific analytic step using the *actual* miss-one mask, not an arbitrary adversarial weight.

## Set-up and exact ownership

Use the [S275 off-integer prime board](https://github.com/eliottcassidy2000/each-problem/commit/7194d741505636a45f32264a45e556fc591c4ca2),
    C={0,d,2d,3d,4d,5d,d+1},   w=15d/2+1,   420|d.
There are infinitely many prime w by Dirichlet in the class 1 mod 3150. The positive core speeds grow, all w/e stay bounded away from integers for large d.

At a sector boundary p, let ε_s(p)=1{hole s immediately after p}−1{hole s immediately before p}; "hole s" means exactly one hole. Thus a switch of the named missing sector contributes to TWO s, even if the number of missing sectors does not change. Attribute each boundary to the largest speed e with 7ep integral. This tie rule is deterministic and includes the simultaneous crossings exactly; other attribution conventions are different marked quantities. The S277 sampling script both omits hole-switch boundaries and guesses the owner by nearest crossing, so its computed per-owner envelope cannot certify this exact ledger.

Let U^(e)_s(N)=Σ_(owner e) ε_s(p) exp(−2πiNp). Pick e=4d, s=1, N=2w=15d+2. Then ||N/e|| tends to 1/4, yet
    lim_(d→∞) U^(4d)_1(2w)/d
      = (1−exp(−4πi/7))/(4πi) · (−ζ^75−ζ^150+ζ^165),   ζ=exp(−2πi/420).
The limit is nonzero; its absolute value is approximately .151013392. This disproves the purported O_k(1/||N/e||) bound at fixed k=7 and even at one fixed Fourier order ℓ=2. There is no choice of uniform absolute constant independent of diameter.

## Proof of the limit

Write x=(i+y)/d, y={dx}, and z={x+y}. Fast mask M(y) is that of (0,y,...,5y); the remaining runner d+1 reads z. Fast boundaries b belong to the finite grid with denominators dividing 420. At b the old/new fast masks are literal left/right masks. A full fast boundary x=(i+b)/d is owned by ad, where a=max{1≤a≤5:7ab∈ℤ}. The exceptional coincidences with the runner d+1 are bounded independently of d: each pair of combs has at most gcd(7ad,7(d+1))≤7a common points per period. Their contribution divided by d tends to zero. The count remains bounded after including x=0.

At every remaining fast boundary the slow sector j=floor(7z) is unchanged across the crossing. The arithmetic phase is
    exp(−2πi·2w x)=exp(−2πi[2z+13b]).
Indeed 2w x=15(i+b)+2x, and the integer 15i drops. The z-values for fixed b are a shifted uniform d-grid, so on each sector j their normalized exponential sum converges to the exact integral
    exp(−2πi·2j/7) [1−exp(−4πi/7)]/(4πi).
There are finitely many b and j, hence ordinary Riemann convergence with O(1/d) error for each. If a=4, s=1, the signed contributions to the grid polynomial, with unit ζ, are exactly
    exponent 75: −1, exponent 150: −1, exponent 165: +1,
all other coefficients zero. For reproducibility, enumerate 7a divisions, a=1,...,5, compare the missing-sector indicator of M(b−) union {j} and M(b+) union {j}, then record the exponent 420(13b+2j/7) modulo 420. The code below does precisely this with rational coordinates. The polynomial is not zero: factoring ζ^75, a zero would require |1+ζ^75|=1, whereas 2 cos(5π/28)>1. Thus no numerical root estimate is needed.

This explains the precise obstruction to the source's weighted Weyl step: a phase can be off-integer relative to its *owner* and nonetheless synchronized with the lower-frequency fast-mask label of a different runner. Finite mask complexity does not prevent such an affine relation.

## Literal per-owner Abel growth as well

For a fixed owner a, define S_(ad) = −Σ_sΣ_(owner ad) ε_s(p) G_s(wp), where G_s is the centered sector primitive. It is the actual signed contribution to w times full-cover error; signs and swaps retained. For fixed fast boundary b, w x modulo one equals z+(13/2)b+(15i/2) mod1. Therefore the d-grid splits evenly into two sheets, and the limiting contribution divided by d is the average of integrals of G_s over j/7≤z<(j+1)/7, with shifts (13/2)b+r/2 for r=0,1. Each integral is an evaluable rational endpoint difference of
    H_s(t)=[B₃({t−(s+1)/7})−B₃({t−s/7})]/6,
B₃(t)=t³−3t²/2+t/2. Use opposite sign to the hole jump. Exactly summing the fixed fast boundary bank gives
    lim S_(3d)/d=79/49392,
    lim S_(4d)/d=5/2744,
    lim S_(5d)/d=249/34300.
So even the asserted absolute per-offset Abel constant fails on this physically owned bank. This conclusion is about the cover-measure correction, not just the cubic majorant. The same finite-moment technique can weight β_N for higher observables.

At d=840,w=6301, the exact S_(4d)/d=259331/138297600. At d=1680,w=12601 it is 2841/1536640. Both w are prime; S_(4d) at the second is already larger than 3.1. The normalized |U^(4d)_1(2w)| checks .15111665 and .15106472, tending to the exact nonzero expression above. These phase values are numerical checks of an exact algebraic limit; all Abel slopes and direct Abel sums use rational arithmetic.

## Source's uncoupled term

One further harmless but relevant correction: if all 7e boundaries are given the SAME weight, their complete geometric sum is 7e·1[7e divides N], not 7e·1[e divides N]. Grouping by a FIXED σ first yields e·1[e divides N] times the marked factor exp(−2πiNσ/(7e)); summing σ retains that factor. The source's bound O(gcd(w,e)²/e) is still a valid upper bound for an unweighted full-period bank, but there is no justification for transporting it to the actual indicator-weighted bank above.

## Archive dictionary

- [Affine cyclotomic parity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/affine-cyclotomic-parity/README.md), [original coefficient-field test](https://github.com/eliottcassidy2000/math/commit/fc9f44137984c92870c193830fa1267fcb41019c): keep the affine as well as linear phase. Here the decisive polynomial lives on the marked 420th roots.
- [420 five-switch ramp and tournament braid writhe](https://github.com/eliottcassidy2000/numerology/blob/main/420/2026-12-22-five-switch-ramp-and-tournament-braid-writhe.md), [braid archive](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/knot_tournament_bridge_v2.out): another fixed finite signed bank; the 420 here is an LCM clock, not a writhe count.
- [S138 retained difference / gcd separation](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s138-pair-gcd-phase-to-compatible-replacement-max.md): a rational gcd test works only in the correct joint phase chart. This counterexample specifies which affine combination is missing from the owner-only Diophantine separation.
- [Shannon's Paley/interval signed wrap](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97) makes an exact periodic algebraic phase distinguish the sign where unwrapped frequency heuristics fail. The three-monomial test above makes the analogous information loss exact for a Weyl carrier.

The earlier [S276 weighted CRT moment](https://github.com/eliottcassidy2000/each-problem/commit/6cc8ba99af7c4c1338d5e606d52223b730c5b8d7) remains an exact *average* replacement; the new counterexample also rejects the proposed pointwise closure for the full-cover error. No unrestricted lonely-runner conjecture, sector cap, or Hamilton-count extremum is settled.

## Replay


```python
from fractions import Fraction as F
from collections import Counter,defaultdict
import sympy as S
from math import pi
B=range(6);L=420;K=15;l=2
cuts=sorted({F(0),F(1)}|{F(j,7*a) for a in B if a for j in range(1,7*a)})
def mask(y):return sum(1<<j for j in {int(7*(a*y%1)) for a in B})
def hole(m):return (127^m).bit_length()-1 if m.bit_count()==6 else None
cells=[mask((a+b)/2) for a,b in zip(cuts,cuts[1:])]
A=defaultdict(Counter)
for i,b in enumerate(cuts[:-1]):
 a=max(a for a in B if a and (7*a*b).denominator==1)
 before=cells[i-1];after=cells[i]
 for j in range(7):
  old=hole(before|(1<<j));new=hole(after|(1<<j))
  exp=int(L*((K-l)*b+F(l*j,7)))%L
  if old is not None:A[(a,old)][exp]-=1
  if new is not None:A[(a,new)][exp]+=1
x=S.Symbol('x');cy=S.cyclotomic_poly(L,x)
for a in (2,4,5):
 for s in range(7):
  C=A[a,s];R=S.rem(sum(v*x**i for i,v in C.items()),cy,x)
  if R!=0:
   cv=sum(v*complex(S.N(S.exp(-2*S.pi*S.I*i/L))) for i,v in C.items())
   print(a,s,'support',[(i,v) for i,v in sorted(C.items()) if v], 'nonzero rem terms',len(S.Poly(R,x).terms()),'numerical magnitude',abs(cv*(1-complex(S.N(S.exp(-2*S.pi*S.I*l/7))))/(2*pi*l)))
   break
def b3(x):x=x%1;return x*x*x-F(3,2)*x*x+x/2
def H(s,z):return (b3(z-F(s+1,7))-b3(z-F(s,7)))/6
aS=defaultdict(F)
for i,b in enumerate(cuts[:-1]):
 a=max(a for a in B if a and (7*a*b).denominator==1)
 before=cells[i-1];after=cells[i]
 for j in range(7):
  old=hole(before|(1<<j));new=hole(after|(1<<j))
  for s,sgn in [(old,1),(new,-1)]:
   if s is not None:
    aS[a]+=sgn*sum(H(s,F(j+1,7)+F(K-2,2)*b+F(r,2))-H(s,F(j,7)+F(K-2,2)*b+F(r,2)) for r in (0,1))/2
print('owner slopes',dict(aS))
# direct check of owner 4, s=1, l=2
import cmath
for d in (42,84,420,840,1680):
 C=[0,d,2*d,3*d,4*d,5*d,d+1];w=15*d//2+1;D=420*d*(d+1)
 cuts2=sorted({0,D}|{j*(D//(7*e)) for e in C if e for j in range(1,7*e)})
 def mm(a,b):return sum(1<<j for j in {7*e*(a+b)//(2*D)%7 for e in C})
 M=[mm(a,b) for a,b in zip(cuts2,cuts2[1:])]
 def G(s,p):
  t=(F(w*p,D)-F(s,7))%1
  return -F(3,49)+F(6,7)*t if t<=F(1,7) else F(4,49)-t/7
 U=0j;SE=defaultdict(F)
 for i,p in enumerate(cuts2[:-1]):
  owner=max(e for e in C if e and (7*e*p)%D==0)
  old=hole(M[i-1]);new=hole(M[i])
  for s,sgn in ((old,-1),(new,1)):
   if s is None:continue
   SE[owner]-=sgn*G(s,p)
   if owner==4*d and s==1:U+=sgn*cmath.exp(-2j*pi*(l*w*p%D)/D)
 print(d,w,'abs(U4,1)/d',abs(U)/d,'S4/d',SE[4*d]/d,'other', {str(k//d):float(v/d) for k,v in SE.items()})

```
