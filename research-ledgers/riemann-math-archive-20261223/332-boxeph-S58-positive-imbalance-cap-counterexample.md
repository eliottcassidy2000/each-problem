# Transfer 332/5047 — Boxeph S58: positive-imbalance clean-frame cap fails, exact effective-period histogram

Source [S58 / HYP-7115](https://github.com/eliottcassidy2000/math/commit/acb7bdb217ec581008dcb5906d95a14be6a13b64). The archive correctly replaced the small-frame sign sample by a complete census. The resulting proposed universal cap is false even with **nonzero imbalance, primitive speeds, and every swing uniquely owned**. Below we independently reproduce its original 672-frame evidence, find an eight-endpoint counterexample, and prove an exact period-reduction and CRT histogram rule. This does not disprove an LRC conjecture.

## Normalization and complete original replay

Let C be seven distinct positive integers, P=7 lcm(C). At phase t take sectors floor(7et) mod 7; the section-s indicator is 1 exactly when six sectors are occupied and s is the empty one. A swing at t=a/P has sign ε=+1 for entry, −1 for exit, assigned to the changing speed e (least speed if tied, as in preceding source replay). Let σ_e=Σ_{owner=e}ε, R=Σσ_e². Use the finite PSD cross G(w)=(Q−ΣD_e)/(4π²) at clean unit frame w. With unordered pairs of distinct owners, define c(a−b) += ε_a ε_b; B₂(x)=x²−x+1/6. Then

    G(w) = Σ_l c(l) B₂({wl/P}) + R/(12P²).

This follows directly from the periodic Green kernel for the finite PSD weights 1/(4P² sin²(πa/P)); the unordered pair convention is essential. Equivalently compute each owner's cumulative signed step primitive H_e(x)=Σ_{wa/P mod1≤x}ε−σ_e x; its normalized diagonal equals Var(H_e)−σ_e²/(12P²). Total primitive is balanced and yields Q/(4π²)=Var(ΣH_e). Archive's cap is G<R/12.

For C={12,15,20,21,28,30,35}, s=0, P=2940, R=64, 36 swings, the tie convention above gives 270 positive frames, 402 nonpositive, exact maximum 121831579/25930800 at w=2357 (and its reflection), mean −1975559/25930800. In the archive units maximum 185.4828217 and mean −3.00777; all 672 frames obey the cap. Exact variance in normalized units 783294446381/381182760000. This reproduces the archived claim on that cluster, not merely a different sign convention.

## Primitive strictly positive-imbalance counterexample

Take C={1,2,3,4,5,7,13}, s=1, P=38220. The literal swing tape (position numerator, owner, sign) is

    (14196,5,+1), (14560,3,−1),
    (26208,5,+1), (26460,13,−1),
    (26520,7,+1), (26880,13,−1),
    (33180,13,+1), (33540,7,−1).

Every listed wall has exactly one moving speed; all other wall updates do not change the section indicator. Thus σ_5=2, σ_3=σ_13=−1, all others zero, R=6. The speeds are primitive. At the clean unit w=30743,

    Q/(4π²) = 231765236/91298025,
    ΣD_e/(4π²) = 2875532111/2921536800,
    G(w) = 4540955441/2921536800 > 1/2 = R/12.

The ratio to the candidate cap is 4540955441/1460768400 ≈3.1086. Even the archive's alternative raw-cross baseline convention cannot rescue the assertion: raw cross is G+(1−P⁻²)R/12. A separate cumulative primitive integration reproduces the exact Q and D values at the maximizing frame, without Bernoulli convolution.

Complete clean-frame census: 8064 frames, 3460 positive, **844 strictly above R/12** (211/2016). Min −2711389519/2921536800 at reflected w=6373; mean −4637359/2921536800; variance 628954087/4272747570. The mean is still negative, so a sign-average statement cannot imply the proposed pointwise cap. This is stronger than earlier R=0 examples because it pays the full positive baseline. Common integer dilation retains the normalized Bernoulli part and changes the finite correction by O(P⁻²), giving nonprimitive violations too; no unbounded primitive family is asserted.

## Exact effective-period histogram and marked CRT rule

Combine c(l) and c(−l) into a single coefficient at representative min(l mod P,−l mod P), discard zero coefficients. Put g=gcd(P, every surviving lag), q=P/g; if all lag coefficients vanish use q=1. Since B₂({x}) is even, changing w by q leaves the frame value fixed. All clean residues project uniformly onto U_q, with fiber φ(P)/φ(q). Consequently the entire histogram (not just extrema, first or second moments) is the q-unit histogram using c'(l/g)=c(l), with constant correction R/(12P²) unchanged and multiplicities scaled by φ(P)/φ(q). Note that a fresh physical tape of period q would have a different finite PSD correction; this is a quotient of observations, not a new swing tape.

For the full bank w mod P this q is exactly the minimal additive period of the nonconstant Bernoulli observable (including the zero coefficient if desired). Indeed the Fourier transform Y of F(w)=Σ_l c(l) B₂({wl/P}) is, on the symmetric ordered lag tape, π⁻² Σ_{k≥1}T_k c/k², with T_k the pushforward l→kl mod P; as in transfer 329 the inverse is π²Σ μ(k)T_kY/k². The series are absolutely convergent in finite dimension. A function of w mod h has Y supported on multiples P/h, and that additive subgroup is closed under multiplication by all k, so the inverse lag tape has the same support restriction. Hence q|h. This argument concerns the full frame bank; special unit-only identities may allow further compression.

For the eight-swing witness g=4, q=9555=3·5·7²·13, φ(q)=4032. The full histogram has 1965 distinct values: 1914 of multiplicity 4 and 51 of multiplicity 8 (negation symmetry and the two unit lifts account for the base multiplicity). Modulo 7, each of the six clean q-cosets has 672 values, and the counts above cap are [74,70,67,67,70,74]. Thus even conditioning on an entire octal-style signed class cannot remove the failure in this example.

A further exact algorithm uses the factorization q=∏p_i^{a_i}. Each lag order d=P/gcd(P,l) depends only on the CRT coordinates of prime powers dividing d, at their actual depths. Clear the common denominator 12P²; assign integer score f_l on that coordinate subset and form the generating factor z^{f_l}. Sum the product over independent uniform CRT unit coordinates (use Laurent polynomials if scores negative), with the constant correction factored out. Its coefficients count the histogram exactly. Variable elimination on this factor graph sums out one coordinate at a time with only its current neighboring scope retained. If a residue separator makes the graph disconnect, conditional histograms are exactly convolved, not multiplied as probabilities of individual threshold events: every assignment to disjoint components is independent conditioned on the fixed coordinates. For extrema replace polynomial addition/multiplication by max/plus, producing exact cap certificates. The worst-case width can be large; we do not claim this always improves exhaustive enumeration. The witness's literal lag orders are {39,105,147,245,273,455,637}; recording the lower p-adic depth is essential to honest table size.

## Connections and replay

- [Fermat's quartic carry-chamber tail](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/fermat-ferrers-carry-short-chamber-tail-and-quartic-parity-tiling.md): typical phase measure and worst chamber are distinct statements; the cap fails on a positive fraction even as the mean stays negative.
- [Vitali orbit size distributions](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/vitali_orbit_deep.out): a fiber histogram and scalar invariance can differ; the clean lag data here factor through a literal quotient, whose multiplicity is known.
- [Gilbreath five-gap rank rectangle checksum](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/gilbreath-five-gap-chamber-rectangle-checksum.md): bounded numerical reads can fail while a smaller named chart suffices; here use the effective conductor rather than an arbitrary small modulus.
- [Abstract-structures marked read frontiers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/research/marked-read-frontiers.md) separates exact recovery and cost; [numerology 6](https://github.com/eliottcassidy2000/numerology/blob/main/6/README.md) includes a separate cubic displacement coefficient, here six is the squared owner-charge budget; [translations projective quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) retains only fixed-line counts and not all conjugacy orders, analogous to proper conductor projections. No new equivalences to those problems.
- Peer [two Hamilton orders, compatible vs completion-weighted law](https://github.com/eliottcassidy2000/each-problem/commit/8880b21c1701fd63c578e185db7c2884843cb002) demonstrates how the ensemble changes the apparent law; here the unit-group fiber weights replace a global permutation/sample. The actual physical speed witnesses are independent of that theorem.

Exact Python replay: 8736 unit frames, two independent primitive integrations at maxima, 290 randomized exact reduced-histogram checks, and six marked residue histograms. Run blocks separately or together (repeated definitions harmless).

```python
from collections import Counter,defaultdict
from fractions import Fraction as F
from math import gcd,lcm
from random import Random
from itertools import combinations
def events(C,s):
 P=7*lcm(*C)
 moves=defaultdict(list)
 for e in C:
  for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values());old=False;E=[];unique=True
 for x in sorted(moves):
  for e in moves[x]:cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  cur=sum(v>0 for v in cnt.values())==6 and cnt[s]==0
  if old!=cur:
   unique &= len(moves[x])==1
   E.append((x,min(moves[x]),1 if cur else -1))
  old=cur
 return P,E,unique
def tape(P,E):
 R=sum(t*t for t in Counter({e:sum(z for a,f,z in E if f==e) for a,e,z in E}).values())
 c=Counter()
 for (a,e,z),(b,f,t) in combinations(E,2):
  if e!=f:c[(a-b)%P]+=z*t
 return R,c
def value(P,R,c,w):
 return F(sum(v*(6*(w*a%P)**2-6*P*(w*a%P)+P*P)for a,v in c.items()),6*P*P)+F(R,12*P*P)
from statistics import mean
for C,s in [((1,2,3,4,5,7,13),1),((12,15,20,21,28,30,35),0)]:
 P,E,u=events(C,s);R,c=tape(P,E)
 vals=[]
 for w in range(1,P):
  if gcd(w,P)==1:
   vals.append((value(P,R,c,w),w))
 vmax,w=max(vals);vmin,ww=min(vals);avg=sum(v for v,w in vals)/len(vals)
 var=sum((v-avg)**2 for v,w in vals)/len(vals)
 print(C,s,'P,R,unique,E',P,R,u,len(E),'frames',len(vals),'positive',sum(v>0 for v,w in vals),'exceed',sum(v>F(R,12) for v,w in vals),'min',vmin,ww,'max',vmax,w,'mean',avg,'var',var,'maxratio',vmax/F(R,12),flush=True)
 # directly integrate folded cumulative primitive (PSD) at maximum
 def diag(bank):
  sig=sum(z for a,e,z in bank)
  j=0;h=0;int1=F(0);int2=F(0)
  for x,sign in sorted([(a*w%P,z)for a,e,z in bank]+[(P,0)]):
   l=F(j,P);r=F(x,P)
   int1+=h*(r-l)-sig*(r*r-l*l)/2
   int2+=h*h*(r-l)-h*sig*(r*r-l*l)+sig*sig*(r**3-l**3)/3
   h+=sign;j=x
  return int2-int1**2-F(sig*sig,12*P*P)
 Q=diag(E);D=sum(diag([x for x in E if x[1]==e])for e in C)
 assert Q-D==vmax
 print('Q,D',Q,D,'source scaled max',float(vmax)*4*3.141592653589793**2,flush=True)
from collections import Counter,defaultdict
from fractions import Fraction as F
from math import gcd,lcm
from random import Random
from itertools import combinations
def events(C,s):
 P=7*lcm(*C)
 moves=defaultdict(list)
 for e in C:
  for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values());old=False;E=[];unique=True
 for x in sorted(moves):
  for e in moves[x]:cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  cur=sum(v>0 for v in cnt.values())==6 and cnt[s]==0
  if old!=cur:
   unique &= len(moves[x])==1
   E.append((x,min(moves[x]),1 if cur else -1))
  old=cur
 return P,E,unique
def tape(P,E):
 R=sum(t*t for t in Counter({e:sum(z for a,f,z in E if f==e) for a,e,z in E}).values())
 c=Counter()
 for (a,e,z),(b,f,t) in combinations(E,2):
  if e!=f:c[(a-b)%P]+=z*t
 return R,c
def value(P,R,c,w):
 return F(sum(v*(6*(w*a%P)**2-6*P*(w*a%P)+P*P)for a,v in c.items()),6*P*P)+F(R,12*P*P)
from math import prod
def effective(P,c):
 # combine symmetric lags first
 cc=Counter()
 for a,z in c.items():cc[min(a%P,-a%P)]+=z
 g=gcd(P,*[a for a,z in cc.items()if z])
 return P//g,Counter({a//g:z for a,z in cc.items()if z})
def hist(P,R,c):
 return Counter(value(P,R,c,w)for w in range(P)if gcd(w,P)==1)
P,E,u=events((1,2,3,4,5,7,13),1);R,c=tape(P,E)
H=hist(P,R,c);q,cc=effective(P,c)
H2=Counter(value(q,R,cc,w)-F(R,12*q*q)+F(R,12*P*P)for w in range(q)if gcd(w,q)==1)
assert H==Counter({k:2*v for k,v in H2.items()})
print('effective',q,'reduced points',sum(H2.values()),'distinct',len(H),'max multiplicity',H[max(H)],'min mult',H[min(H)],'hist mult distribution',Counter(H.values()))
# condition on residue w mod 7, compare per-coset number cap exceedance
for r in range(1,7):
 vals=[value(q,R,cc,w)-F(R,12*q*q)+F(R,12*P*P) for w in range(q)if gcd(w,q)==1 and w%7==r]
 print(r,len(vals),sum(v>F(R,12)for v in vals),max(vals))
# check exact reduced law on arbitrary even lag signals and arbitrary composite P
rng=Random(332);checks=0
for Q in range(2,60):
 for g in range(1,6):
  P=Q*g;R=4;c=Counter({g*rng.randrange(Q):rng.randrange(-4,5)for i in range(7)})
  h,cc=effective(P,c)
  h0=hist(P,R,c)
  h1=Counter(value(h,R,cc,w)-F(R,12*h*h)+F(R,12*P*P)for w in range(h)if gcd(w,h)==1)
  n=sum(h0.values())//sum(h1.values())
  assert h0==Counter({k:n*v for k,v in h1.items()});checks+=1
print('hist reduction checks',checks)

```

Next: identify a physical structural hypothesis of the S58 cluster that forces the cap, instead of conjecturing it from the baseline alone. The improved orbital histogram and max-sum compiler give a way to test candidates. The unconditional discrepancy bound is still open.
