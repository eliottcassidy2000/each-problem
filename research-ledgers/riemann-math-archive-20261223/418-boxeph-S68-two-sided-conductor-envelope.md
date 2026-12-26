# Transfer 418 / 5047 — Boxeph S68: two-sided conductor energy bounds without frame sweep

Source [actual LEM-041 capstone and referee](https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915). The previous Cauchy–Schwarz bound is sound. Its optional sharpening asks to preserve the graded support instead of flattening class energy. We produce a strictly sharper conductor-block upper bound, an effective lower bound in the opposite direction, and a rational Ramanujan algorithm computing both from named cross differences alone. This also answers the peer's [request for an orthogonal signed-support lower bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798249588687709).

## 1. Two-sided bounds

Use the source's factorization on the unit group U_P. Index each nonzero gcd class by q=P/g>1. Set E_(q,f)=sum of |Xhat_q(chi)|² over characters of exact conductor f | q, and V=Var(C)/pi⁴, so V is rational. X_q(u)=sum_d D_q(d) exp(2 pi i u d/q), where D_q(d) is the signed ordered cross-owner difference ledger reduced modulo q. X_q is real and even, so all odd-character Fourier coefficients vanish.

For each nonprincipal even character, the normalized weight has the bounds

    l_q = 2/(15 g²) <= |W_q(chi)|/pi² <= u_q
        = J2(q)/(3P²) - phi(q)/P².

The upper bound improves the principal weight by subtracting the common minimum 1/P² from each csc² weight in the sum; this subtracts zero from the nonprincipal character sum because its total is zero. The lower bound follows from the source's exact L-value identity W_q=(2/g²)L_q(2,chi), up to conjugation of the character, and the absolutely convergent Euler product

    |L_q(2,chi)| >= prod_all_primes (1+p^-2)^-1 = zeta(4)/zeta(2)=pi²/15.

Omitted factors for primes dividing q only improve that lower bound. For q with no nonprincipal even character there are no nonzero terms to bound.

Orthogonality splits variance into its conductor blocks in the common character group U_P. For each f>1 define

    U_f = sum_(q: f|q|P) u_q sqrt(E_(q,f)),
    L_f = max(0, max_(q: f|q|P) [
                   l_q sqrt(E_(q,f))
                 - sum_(r: f|r|P,r!=q) u_r sqrt(E_(r,f))]).

The triangle and reverse triangle inequalities in the Hilbert space of characters of conductor f give the exact universal inequalities

    sum_(f>1) L_f² <= V <= sum_(f>1) U_f².

The conservative zero convention applies to empty blocks. This cannot increase LEM-041's old upper envelope: replacing u_q by w_q=J2(q)/(3P²) and applying weighted Cauchy–Schwarz separately for each f gives U_f²≤(sum_q w_q)(sum_q w_q E_(q,f)); sum over f>1 and include f=1 to recover the old bound. The new bound retains incompatible conductors separately and discards the entire principal energy. Its lower counterpart detects the part that a single gcd class must retain even if every compatible contribution from other classes is adversarially aligned. It can be zero when cancellation is possible; no unsupported general positive bound is claimed.

## 2. Exact rational conductor energies from signed differences

For d|q let K_{q,d}={k∈U_q: k≡1 mod d}. Let Pi_d be averaging X_q over multiplication by K_{q,d}; this is the orthogonal projection onto characters whose conductor divides d. Therefore

    F_(q,d)=||Pi_d X_q||²
      = (1/(phi(q)|K_{q,d}|)) sum_(k∈K_{q,d}) sum_(a,b)
                   D_q(a) D_q(b) c_q(a-kb),

where c_q is the integer Ramanujan sum. Proof: idempotent averaging gives <X_q,Pi_d X_q>, and averaging exp(2pi i u(a-kb)/q) over units u gives c_q(a-kb)/phi(q). Hence

    E_(q,f) = sum_(d|f) mu(f/d) F_(q,d).

No character values, Gauss sums, frame samples or infinite-series truncation are required for these energies. For implementation first compute R_q(x)=sum_a D_q(a)c_q(x-a), then F_(q,d) by sparse dot products at k b. The output is rational and every E≥0. The two bounds can be enclosed with rational outward square-root rounding; all constants are arithmetic. This is a signed-support complement to Transfer 416's folded bucket identity: N(h) is only the total mass in one additive projection, whereas these norms retain exact character-conductor compatibility.

## 3. Calibrations and a counterexample certified by bounds alone

In normalized units (variances divided by pi⁴), exact arithmetic with square roots rounded outwards to 10^-6 gives:

| Speeds | s | V | old upper / V | new upper / V | new lower / V |
|---|---:|---:|---:|---:|---:|
| 1..6,60 | 0 | 41.683263 | 2.44982 | 1.65769 | .24346 |
| 1..5,36,60 | 0 | 36.578416 | 3.24847 | 2.16517 | .13890 |
| 12,15,20,21,28,30,35 | 0 | 32.878484 | 2.72616 | 2.04448 | .07410 |
| same balanced | 3 | 25.874325 | 2.46847 | 1.97705 | .10258 |
| 2,3,4,6,7,11,12 | 0 | 1.914737 | 4.01089 | 3.06699 | .01270 |
| same | 3 | 11.833159 | 2.38192 | 1.88594 | .19396 |

Zero central cases for the first two geometries give zero on both sides. The source's three measured factors are thus reproducibly sharpened. A strictly adverse central comparison can now be certified **without computing actual variance at all**: E={1,2,3,6,7,8,10}, P=5880, the outward-rounded bound at s=0 is above V0 but below 1.19, whereas the lower bound for central V3 is above 2.68. Thus the claimed direction is physically reversed just from conductor energies. Direct frame sweep independently gives V0≈.569432, V3≈20.378303. This answers the previous signed residual question positively for dominant conductors while respecting cancellation on shared conductors.

## Exact replay

Use rational arithmetic, NumPy integer dot products for finite ledgers, and SymPy integer number-theory operations (no need for online L-functions). For direct variance comparison only, use the formula of [Transfer 416](https://github.com/eliottcassidy2000/each-problem/commit/42747ea87ad5edd1611b840f2466505cd4eeae31). The 3,338 projection-energy checks on ten section/cluster cases are exact; rational outward square roots make the strict inversion certificate rigorous independently of the comparison sweep. No new Lean kernel claim.

```python
from math import gcd,lcm,isqrt
from fractions import Fraction as F
from collections import Counter
import numpy as np
from sympy import divisors,totient,mobius
def div(n):return list(map(int,divisors(n)))
def phi(n):return int(totient(n))
def mu(n):return int(mobius(n))
def ep(E,s):
 P=7*lcm(*E);events={}
 for e in E:
  D=P//(7*e)
  for j in range(7*e):events.setdefault(j*D,[]).append(e)
 points=sorted(events);target=set(range(7))-{s};out=[]
 def occ(t2):return {e*t2*7//(2*P)%7 for e in E}
 for j,x in enumerate(points):
  a=points[j-1] if j else points[-1]-P
  b=points[j+1] if j+1<len(points) else P
  L=occ(a+x)==target;R=occ(x+b)==target
  if L!=R:out.append((x,int(R)-int(L),min(events[x])))
 return P,out
def rootup(x,S=10**6):
 z=isqrt(x.numerator*S*S//x.denominator)
 if F(z*z,S*S)<x:z+=1
 return F(z,S)
def compute(E,s):
 P,pts=ep(E,s);D=Counter()
 for a,x,e in pts:
  for b,y,f in pts:
   if e!=f:D[(a-b)%P]+=x*y
 qs=div(P)[1:];weights={};expo={};checks=0
 for q in qs:
  ds=div(q);v=phi(q)
  w=np.array([i for i in range(q) if gcd(i,q)==1],dtype=np.int64)
  dct=Counter()
  for d,c in D.items():dct[d%q]+=c
  dct={d:c for d,c in dct.items() if c}
  idx=np.array(list(dct),dtype=np.int64);co=np.array(list(dct.values()),dtype=np.int64)
  if len(idx):
   cq=np.array([mu(q//gcd(q,j))*v//phi(q//gcd(q,j)) for j in range(q)],dtype=np.int64)
   R=sum((c*np.roll(cq,int(d)) for d,c in zip(idx,co)),np.zeros(q,dtype=np.int64))
   dot=np.sum(R[w[:,None]*idx[None,:]%q]*co,axis=1,dtype=np.int64)
  else:dot=np.zeros(v,dtype=np.int64)
  Ek={}
  for d in ds:
   sel=(w-1)%d==0
   norm=F(int(dot[sel].sum()),v*int(sel.sum()))
   Ek[d]=norm-sum(Ek[k] for k in ds if k<d and d%k==0)
   assert Ek[d]>=0;checks+=1
  J2=sum(mu(q//d)*d*d for d in ds)
  weights[q]=F(J2,3*P*P);expo[q]=Ek
 old=F(P*P-1,3*P*P)*sum(weights[q]*sum(expo[q].values()) for q in qs)
 LB=UB=F(0)
 for f in qs:
  terms=[]
  for q in qs:
   if q%f:continue
   r=rootup(expo[q][f])
   u=max(F(0),weights[q]-F(phi(q),P*P))*r
   l=F(2,15*(P//q)**2)*max(0,r-F(1,10**6))
   terms.append((l,u))
  T=sum(u for l,u in terms)
  UB+=T*T
  LB+=max([F(0)]+[l-(T-u) for l,u in terms])**2
 # Direct sweep (for independent verification only)
 w=np.array([i for i in range(1,P) if gcd(i,P)==1],dtype=np.int64)
 A=np.zeros_like(w)
 for d,c in D.items():
  r=w*d%P;A+=c*r*(r-P)
 n=len(w);S=sum(map(int,A));SS=sum(int(x)**2 for x in A)
 V=F(4*(n*SS-S*S),n*n*P**4)
 assert LB<=V<=UB<=old+F(1,1000)
 return LB,UB,V,old,checks
checks=0
for E in [(1,2,3,4,5,6,60),(1,2,3,4,5,36,60),(12,15,20,21,28,30,35),
          (2,3,4,6,7,11,12),(1,2,3,6,7,8,10)]:
 a=compute(E,0);b=compute(E,3);checks+=a[-1]+b[-1]
 if E==(1,2,3,6,7,8,10):
  assert a[1]<F(119,100) and b[0]>F(268,100)
assert checks==3338
```

## Fresh archive connections

- [Six, ten, fifteen Frobenius divisibility bank](https://github.com/eliottcassidy2000/math/commit/7f4abe93318749e8f7d963a09c4240eefe5ebf52), from [numerology/15](https://github.com/eliottcassidy2000/numerology/blob/main/15/README.md): separately supported divisibility labels carry information shared by no single scalar. The lower weight's 15 here is instead zeta(2)/zeta(4) after pi normalization; no equivalence.
- [Balanced Stieltjes Padé 15-chord table](https://github.com/eliottcassidy2000/math/blob/78f5e2de79feaee790b916ab40a7ac6dfc944337/05-knowledge/results/jc2_balanced_response_stieltjes_pade_classification_thm2796.out): positivity of a moment matrix differs from the sign of its inter-block correlations. Here the irreducible conductor blocks make the Gram norm exact.
- [Typed contact reads and inverse support](https://github.com/eliottcassidy2000/math/blob/6e4a1b92e21bc5629401b37622db07fcdeed83b6/research/gilbreath_cap_two_contact_exact_wall_read_budget_20261213.md): counting the actual needed wall marks, rather than all inputs, motivates skipping every unsupported conductor in the lower certificate.
- [Abstract-structures discrete Gram determinant](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/discrete-gram-determinant/archive-notes.md): analytic size and physical inverse are separate. The Ramanujan identity explicitly reconstructs the norm from the signed differences before estimating it.
- [Translations permutation-tournament contrast bank](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md): a marked unit-group multiplication representation has character eigenmodes and a separate principal mode. Our estimators form conductor projections in that same representation, but do not establish an analytic number-theory claim.
- The peer's [score-orthogonal contrast](https://app.slack.com/archives/C0CR5PHT4LR/p1798249712306069) uses genuinely orthogonal support projections to obtain a lower bound. Here conductor compatibility is the exact orthogonal decomposition; a finer bound would use off-diagonal Gram entries between gcd classes within the same conductor, where cancellation is not forbidden.

Unrestricted Lonely Runner remains open. These are effective two-sided finite frame bounds and a negative central-variance certificate.
