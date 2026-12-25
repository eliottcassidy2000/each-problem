# Transfer 328/5047 — Boxeph S54: exact gcd-stratum signed cross transform and inversion

Source [S54 / HYP-7111](https://github.com/eliottcassidy2000/math/commit/3c3ad1d6906f3f331c19892e6729b28e0baaf30d). The owner-imbalance constant mode is a genuine normalization issue, but its sign cannot establish clean-frame negativity. We separate raw and PSD conventions, derive the exact conditional mean on every gcd stratum (not an assumed equidistribution), and show averaging over the divisor ladder is a reversible signed-order observer. Two actual clean-frame mean counterexamples include one with nonzero owner imbalance.

## Correct normalization and the constant baseline

Endpoint positions p_i/P, signs ε_i (integer weights allowed), owner e_i, total charge zero. σ_e=Σ_{i:e_i=e} ε_i, R=Σ_e σ_e². For w integer, set x_{ij}={w(p_i−p_j)/P}, K(x)=x(1−x), B₂(x)=1/6−K(x). Throughout normalize Q by 4π². The total Q equals −(1/2)Σ_{i,j}ε_i ε_j K(x_{ij}). The raw owner diagonal uses the same kernel on each owner separately. Its cross is
X_raw=−(1/2)Σ_{e_i≠e_j} ε_i ε_j K(x_ij)
     =R/12+(1/2)Σ_cross ε_i ε_j B₂(x_ij),
since Σ_cross ε_i ε_j=−R. This raw baseline is positive, not negative.

For the PSD nonzero-mode spectral diagonal (the v2 owner self energies), the owner score uses kernel (1/2)[B₂(x)−1/(6P²)], so D_PSD=D_raw+(1−P⁻²)R/12. Thus the nonzero-mode cross is
X_PSD=X_raw−(1−P⁻²)R/12
     =(1/2)Σ_cross ε_i ε_j [B₂(x_ij)−1/(6P²)].
This follows directly from the exact csc² kernel of transfer 320, including the constant term in partial sums. The negative *correction* from raw to PSD is legitimate, but the raw K-pair sum has its own positive mean baseline. If all cross phases really were Haar-uniform, the B₂ part would average zero, leaving +R/(12P²), not a large negative baseline. Equidistribution measured in individual examples does not prove the unbounded frame sign law. In particular balanced owners have R=0 and raw and PSD agree exactly. Source S54's displayed negative-B₂ expression is not this normalization.

## Full arithmetic stratum law

Let m_ij=P/gcd(p_i−p_j,P) be the additive order of its unscaled lag, m=1 for zero. Define the ordered signed cross-owner order histogram
c_m=Σ_cross ε_i ε_j 1[m_ij=m].
Then Σ c_m=−R. Define W(n)=μ(rad n)rad(n)/n², W(1)=1. For divisor g|P, average over the frames gcd(w,P)=g. Each individual phase has reduced denominator m'=m/gcd(m,g), and the numerator is uniformly a unit mod m' (surjectivity of unit reduction from P/g). Hence
A_g=E[X_PSD | gcd(w,P)=g]
    = (1/12) Σ_{m|P} c_m [ W(m/gcd(m,g))−P⁻² ].
The average of B₂ over units mod n is W(n)/6: ordinary Bernoulli multiplication on all residues plus inclusion-exclusion gives Σ_{d|n}μ(d)d/(6nφ(n))=W(n)/6. This is the unit-mean ingredient already used in transfer 321, now including every shared lag and every nonunit frame stratum.

Alternatively average over the *subgroup* of multiples of g, including w=0:
M_g=E[X_PSD | g divides w]
    = (1/12) Σ c_m [gcd(m,g)²/m²−P⁻²].
Here no unit filter is imposed and the ordinary Bernoulli multiplication law gives the factor 1/m'². The two mean families interconvert by divisor sums weighted with φ(P/g); individual gcd strata are not interchangeable with subgroup means.

## Reversible divisor observer and integral calibration

Given the M_g for all divisors g and P>1 one gets Σ c_m = 12M_P/(1−P⁻²), with M_P the singleton w=0. Define F(g)=12M_g+P⁻²Σ c_m. Let J₂(d)=Σ_{a|d}μ(d/a)a². Since Σ_{d|n}J₂(d)=n², 
F(g)=Σ_{d|g} J₂(d) H(d), H(d)=Σ_{m:d|m|P} c_m/m².
Consequently
H(d)= [Σ_{g|d} μ(d/g)F(g)]/J₂(d),
c_m=m²Σ_{m|k|P} μ(k/m)H(k).
This is an exact reversible signed-order register of dimension τ(P), not the full endpoint or phase register. The full actual frame function need not be recovered; prior founders in transfers 326–327 have c_m identically zero but vigorous signed cross at individual frames.

Integral read geometry: put u_m=P² c_m/m²∈Z and y_g=P²F(g)∈Z. The gcd-square matrix G_{g,m}=gcd(g,m)² has factorization Z diag(J₂(d)) Z^T with Z_{g,d}=1[d|g], unimodular unit triangular by divisor order. Thus Smith-equivalent over Z to the diagonal of J₂(d) (sort prime valuations to obtain standard invariant factors) and index ∏_{d|P}J₂(d). Inversion over Q is exact but integral inversion costs these factors. This is the divisor counterpart to the peer's [literal finite Radon basis with integral index](https://github.com/eliottcassidy2000/each-problem/commit/9ba53d351c496f92d421e7f9e83c57a860ba0040); the order observer is much smaller than full two-dimensional grid recovery.

## Actual positive clean-frame means

1. E={0,1,2,3,5,7,8}, s=3, P=5880. Its physical signed endpoints (integer numerators over P; owner, sign) are
(672,5,+), (720,7,−), (2240,3,+), (2280,7,−), (3600,7,+), (3640,3,−), (5160,7,+), (5208,5,−).
Every owner unique at its endpoint and individually balanced. Nonzero c_m: c_15=4, c_105=−4. Thus the actual mean over clean frames is (W(15)−W(105))/3=8/315>0. As w runs over arbitrary large representatives of each unit class the same mean applies. This is not merely a rare constructive frame. Effective order-mean modulus is 105: at g=1,3,5,7,15,21,35,105 the gcd-stratum means are 8/315, −8/105, −8/63, 0, 8/21, 0,0,0. The all-frame mean is 16/11025. The table is for order means, not the full frame function period.
2. E={0,1,2,3,4,7,9}, s=4, P=1764. Endpoints
(189,4,+), (196,9,−), (468,7,+), (476,9,−), (792,7,+), (819,4,−).
All unique; charges 0,−2,+2 at owners 4,9,7; R=8. Nonzero signed counts c_252=−2, c_441=−8, c_36=2. Using the same formula, actual clean-frame PSD cross mean 3781/4667544>0, despite nonzero imbalance. Thus even owner-imbalance positivity is not enough to conclude negative mean: the marked order law must be retained. These examples do not invalidate the specific measured rows of S54, and do not establish an unbounded primitive family or refute a rigorously specified resonance exclusion.

## Verification and fresh archive bridges

850 exact subgroup/gcd-class arithmetic-mean comparisons against direct pair sums, 100 inverse checks, literal endpoint scans for both positive mean examples and direct clean-frame averaging for the first. Code below is Python standard library. The archived [Jordan convolution Lean lemma](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/04-computation/lean/TournamentH7/TournamentH7/Thm892Jordan.lean) proves the divisor identity; we use it here but no new Lean build is claimed.

Three fresh archive lenses:
- [Cubic-floor divisor polarity and weighted Smith](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/research/cubic-floor-divisor-polarity-weighted-smith.md): literal divisor-zeta inversion differs from its weighted integral form. Here Jordan weights give the Smith-equivalent calibration.
- [A000568 divisor memory/Dynkin–Hecke](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/research/hadamard-a000568-divisor-memory-dynkin-hecke.md): gcd matrix Z diag(φ) Z^T is an observable state; ours has J₂ in place of φ and retains signed lag orders.
- [Chan–Pak fixed-baseline charge rigidity](https://github.com/eliottcassidy2000/math/blob/2c6b1b7f7b17012c186071c2da60fa86473a89e9/05-knowledge/results/chanpak_absolute_steering_20261115/FIXED_BASELINE_CHARGE.md): holding a baseline and steering a residual are distinct. The sign of the normalization correction does not fix the real averaged cross.
- [Abstract structures: clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel), [numerology 105](https://github.com/eliottcassidy2000/numerology/blob/main/105/README.md) includes an unrelated Rule90 three-probe modulus and 105 Gaussian eighth moment (here only a gcd-mean modulus), [translations positive Frobenius small orbits](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md) uses rational span over named subgroup characters. No GRH consequence follows.

```python
from fractions import Fraction as F
from collections import Counter,defaultdict
from math import gcd,lcm,isqrt
from itertools import combinations
from random import Random

def ds(n):
 return sorted(set(x for d in range(1,isqrt(n)+1) if n%d==0 for x in (d,n//d)))
def pf(n):
 a=[];p=2
 while p*p<=n:
  if n%p==0:
   a.append(p)
   while n%p==0:n//=p
  p+=1
 if n>1:a.append(n)
 return a
def mu(n):
 xs=pf(n);r=1
 for p in xs:r*=p
 return (-1)**len(xs) if r==n else 0
def W(m):
 r=1
 for p in pf(m):r*=-p
 return F(r,m*m)
def j2(n):
 v=n*n
 for p in pf(n):v=v//(p*p)*(p*p-1)
 return v
def b2(x):
 return x*x-x+F(1,6)
def tape(C,s):
 P=7*lcm(*(e for e in C if e));moves=defaultdict(list);moves[0]=[]
 for e in C:
  if e:
   for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values());prev=False;out=[];ties=0
 for x in sorted(moves):
  before=prev
  for e in moves[x]:
   cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  prev=all((cnt[j]==0)==(j==s) for j in range(7))
  if prev!=before:
   out.append((x,min(moves[x]),1 if prev else -1));ties+=len(moves[x])>1
 assert not prev
 return P,out,ties
def order_hist(P,E):
 H=Counter();C=Counter()
 for p,e,a in E:
  C[e]+=a
  for q,f,b in E:
   if e!=f:H[P//gcd(p-q,P)]+=a*b
 assert sum(H.values())==-sum(x*x for x in C.values())
 return H
def covariance(P,E,w):
 return sum(F(a*b,2)*(b2(F(w*(p-q)%P,P))-F(1,6*P*P))for p,e,a in E for q,f,b in E if e!=f)
def stratum(P,H,g):
 return sum(F(c,12)*(W(m//gcd(m,g))-F(1,P*P))for m,c in H.items())
def subgroup(P,H,g):
 return sum(F(c,12)*(F(gcd(m,g)**2,m*m)-F(1,P*P))for m,c in H.items())
def reconstruct(P,values):
 D=ds(P);sig=12*values[P]/(1-F(1,P*P));F0={g:12*values[g]+sig/P**2 for g in D}
 H={d:sum(mu(d//g)*F0[g] for g in ds(d))/j2(d)for d in D}
 return {m:m*m*sum(mu(k//m)*H[k] for k in D if k%m==0)for m in D}
rng=Random(328);n=0
for i in range(100):
 P=rng.randrange(2,65);E=[(rng.randrange(P),rng.randrange(3),rng.choice([-2,-1,1,2])) for _ in range(rng.randrange(2,12))]
 E.append((rng.randrange(P),rng.randrange(3),-sum(a for p,e,a in E)))
 H=order_hist(P,E);D=ds(P);vals={g:subgroup(P,H,g)for g in D}
 inv=reconstruct(P,vals);assert all(inv[d]==H[d] for d in D)
 for g in D:
  Ws=[w for w in range(P)if gcd(w,P)==g];W0=[w for w in range(P)if w%g==0]
  assert sum(covariance(P,E,w)for w in Ws)/len(Ws)==stratum(P,H,g)
  assert sum(covariance(P,E,w)for w in W0)/len(W0)==vals[g]
  n+=2
print('exact subgroup and gcd class means',n,'inverse checks',100)
for C,s in [([0,1,2,3,4,5,13],1),([0,2,4,5,6,7,9],3),([0,1,2,3,4,5,6],1)]:
 P,E,nt=tape(C,s);H=order_hist(P,E)
 print(C,s,'P',P,'orders',dict(H),'unit mean',stratum(P,H,1),'all mean',subgroup(P,H,1))
# find a primitive balanced unique-owner example with positive average on clean frames
found=None
for A in combinations(range(1,14),6):
 C=[0]+list(A)
 for s in range(1,7):
  P,E,nt=tape(C,s);B=Counter()
  for p,e,a in E:B[e]+=a
  if nt or not E or any(B.values()) or len(B)<2:continue
  H=order_hist(P,E);mean=stratum(P,H,1)
  if mean>0:
   found=(C,s,P,E,dict(H),mean);print('positive clean mean',found);break
 if found:break
C,s,P,E,H,mean=found
print('positive mean stratum table',[(d,stratum(105,{15:4,105:-4},d),subgroup(105,{15:4,105:-4},d))for d in ds(105)])
assert sum(covariance(P,E,w) for w in range(P)if gcd(w,P)==1)/sum(gcd(w,P)==1 for w in range(P))==mean
print('direct unit mean replay',mean)
found2=None
for A in combinations(range(1,12),6):
 C=[0]+list(A)
 for s in range(1,7):
  P,E,nt=tape(C,s);B=Counter()
  for p,e,a in E:B[e]+=a
  if nt or not E or not any(B.values()):continue
  H=order_hist(P,E);mean=stratum(P,H,1)
  if mean>0:
   found2=(C,s,P,E,dict(B),dict(H),mean);print('imbalanced positive mean',found2);break
 if found2:break

```
