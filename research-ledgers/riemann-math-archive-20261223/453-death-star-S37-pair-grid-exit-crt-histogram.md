# Transfer 453 · death-star S37: the exact two-runner grid debt is a CRT convolution of exit clocks

Archive index 4017, [THM-943 source](https://github.com/eliottcassidy2000/math/commit/4adadb5d5e3c8f95fd91f7e08bbf24d1f22d7035). The archived Lean pair rung gives the exact doubling count at q=14Q, and its separate multi-block composition provides a sufficient window certificate. Here we extend the pair rung to **all reduced positive ratios**, including their exact minimum period, mean and complete distribution of finite-grid errors. The archive's multi-block result is retained as a conditional supplier, not a proof of the remaining dense-core race. No new Lean kernel check is claimed.

## Exit bank

Fix coprime positive a,b, a<b, and q=14Q. Let D(x) be the strict joint bad indicator (both distances to integers <1/14). N(Q) counts bad p/q with 1<=p<q. Let u,v run through (a,b),(b,a). Define

    H(u,v) = {h integer: -u < h <= u, h == v mod 14}.
    k_h = ((h-v)/14)*v^{-1} mod u, 0<=k_h<u.
    R(u,v) = {(14*k_h+1)/u : h in H(u,v)}.

For u=1 take k=0. Set R=R(a,b) union R(b,a), C=|R|; these are 14 times the actual exit endpoints, as rationals in (0,14). This small bank is complete with strict endpoints: an exit of the u-runner occurs at x=(14k+1)/(14u). It is a joint exit iff the v-runner is bad there or exits simultaneously. Multiplying its phase by 14u gives h=v(14k+1)-14u*j in (-u,u]. The opposite entering endpoint h=-u gives no nonempty intersection and must be excluded. Inverting v modulo u gives the formula and accounts for every exit exactly once in that runner. Reflection gives the joint entries as 1-x. A common exit has u*(14x),v*(14x) integers, hence 14x integer by coprimality; it exists iff a==b mod14. In this case a,b are units mod14 and the unique shared exit has 14x=a^{-1} mod14. Therefore

    C=|H(a,b)|+|H(b,a)|-1[a==b mod14].

An exit denominator d of 14x is u/gcd(u,h) because v is a unit mod u. Thus we need only a short arithmetic progression, without scanning the q phases.

## Exact signed finite-grid error

The continuous overlap from [the integer-center tent calculation](https://github.com/eliottcassidy2000/each-problem/commit/6f61275930ee3894295797f994a04d709fca799b) is
    mu=1/49 + [f((a+b)/14)-f((b-a)/14)]/(ab),
    f(t)={t}(1-{t}).
Then the **exact** discrete formula is

    N(Q)=14Q*mu + E(Q),
    E(Q)=-1-C+2*sum_{r in R}{-Qr}.

Proof: split the joint circle components at 0 (both runners fail strictly in a neighborhood of 0), excluding p=0. Each open interval (l,r') contributes ceil(q*r')-floor(q*l)-1, whose error from q*(r'-l) is {ql}+{-qr'}-1. There are C+1 intervals including the split one. Reflection pairs all nontrivial entries and exits, giving the formula. It includes isolated contacts where one runner enters as the other exits: these never add a grid hit. For a=1,b=2 it gives 2 floor((Q-1)/2), as in THM-943. For a=1,b=14h+s the continuous pair debt above independence is 0 if s=0 and (7-s)/(49b) for 1<=s<=13. Thus dilates are not uniformly costly: at s=7 the continuous deviation is zero and at s>7 it is negative. The finite pair deviation D=N-(q-1)/49 is q*(mu-1/49)+E+1/49.

## Exact fundamental period and complete histogram

Put g(u,v)=gcd(u, all h in H(u,v)), with empty gcd=u. Then

    T=lcm{den(r): r in R} = (a/g(a,b))*(b/g(b,a)).

This is the **least positive period**, not merely a period upper bound: every fractional part is nonnegative, so the minimum -1-C is attained iff all endpoints align, precisely at multiples of T. If H(u,v) contains two or more h, its entries differ by 14; any common factor of all h and u would divide 14, hence v, impossible. Therefore the full u-factor survives whenever u>=14, and T=ab when both speeds >=14. Below 14 a whole clock can disappear: (3,17) has period 17 rather than 51, (11,28) period 28 rather than 308. A shared endpoint has denominator one, so contributes no clock. The mean over a full period and the reflection pairing are exact:

    mean E=-1-sum_{r in R} 1/den(r);
    E(Q)+E(-Q)=-2-2*#{r in R: Qr integral}.

In particular each fixed pair has strictly negative mean grid error relative to continuous overlap. Positive individual errors do occur: for (13,15) E(2)=94/65, not a universal one-sided rounding inequality.

Partition R into A (denominator divides a, including all denominator-one exits) and B (the rest). Write
    F_X(Q)=sum_{r in X}(2{-Qr}-1).
Each F_X has least period T_X=lcm of its denominators by the same minimum argument. Since T_A|a,T_B|b, CRT gives their independence on one uniform full period. The full integer-multiplicity histogram of E is exactly the convolution of the two histograms of F_A,F_B, shifted by -1. Both extrema and all their multiplicities follow by adding local extrema and multiplying counts. In particular the complete joint grid-error distribution takes O(T_A+T_B) evaluations of the two banks instead of O(T_A*T_B) joint evaluations; the convolution itself can be computed from the two rational discrete distributions. This is a literal separation of endpoint clocks, not an independent-runners approximation.

Examples (a,b; C,T; min E,max E,mean E):
- (1,2); 1,2; -2,-1,-3/2.
- (2,13); 3,26; -4,7/13,-43/26.
- (3,17); 3,17; -4,-6/17,-36/17.
- (13,15); 3,195; -4,94/65,-236/195.
- (14,15); 5,210; -6,-2/7,-239/105.
- (17,19); 5,323; -6,554/323,-412/323.

For original speeds c*a,c*b at modulus q, let g=gcd(c,q), q'=q/g. Multiplication by c lands uniformly on the q' circle with g preimages including zero. If 14|q', apply the above exactly and lift N_original=g*(N_reduced+1)-1; otherwise the same open interval counting rule at the actual q' remains exact. This gives a constructive pair count on arbitrary positive speeds and moduli. When the ratio itself varies with q and is large, a small *uniform* error relative to independence still needs arithmetic structure; this is not a proof of dense-core B5 positivity or LRC14.

## Current cross-archive connections

- [Golay 89/−11 alias](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md), reached through [residue-alias versus actual return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md): a repeat in a projected phase need not be a full clock. Here the literal endpoint minimum detects the exact period.
- [Gilbreath arbitrary dyadic-width erasure](https://github.com/eliottcassidy2000/math/blob/3beb08e018643616c5e606d30755aeaaacf18d8b/research/gilbreath-terminal-erasure-all-dyadic-width-fractions.md), via the first-42 atlas: a histogram factors only after true independent residue blocks have been exposed; compare the CRT convolution above.
- [Dedekind proper-orbit positive register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md): the marked degree-five S3 carrier replaces a free orbit only by spanning the necessary character coordinates. Our progression bank keeps the precise exits and explains exactly when a prime factor of a clock may be dropped; this is an analogy to that reduction, not a zeta claim.
- [Peer marked-HL ordinal chord law](https://github.com/eliottcassidy2000/math/commit/743fa826a8d0cee716af682b7ef19ec5ea172ed0) gets independence of equality flags along a chain from iid residue marks under a stated hypothesis, rather than independent gap residues. Here CRT gives unconditional independence only of the **grid error clocks** for two fixed coprime speeds. Can a third speed with a shared prime still be compressed by conditioning on its common clock rather than multiplying marginals?

## Replay

20,434 exact count comparisons, 273 full-period mean/minimum checks, 311 CRT histogram comparisons. Python:

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import product
def bank(a,b):
    out=set()
    for u,v in [(a,b),(b,a)]:
        for h in range(-u+1,u+1):
            if (h-v)%14: continue
            k=((h-v)//14*pow(v,-1,u))%u if u>1 else 0
            out.add(F(14*k+1,u)) # 14 times exit phase
    return out
def mu(a,b):
    f=lambda x:(x%1)*(1-x%1)
    return F(1,49)+(f(F(a+b,14))-f(F(b-a,14)))/(a*b)
def val(a,b,Q):
    z=bank(a,b)
    return 14*Q*mu(a,b)-1-len(z)+2*sum((-Q*r)%1 for r in z)
def brute(a,b,Q):
    q=14*Q
    return sum(14*min(a*p%q,-a*p%q)<q and 14*min(b*p%q,-b*p%q)<q for p in range(1,q))
c=0; periods=0
for a in range(1,34):
 for b in range(a+1,47):
  if gcd(a,b)>1:continue
  Z=bank(a,b); T=lcm(*(z.denominator for z in Z)); hs=lambda u,v:[h for h in range(-u+1,u+1) if (h-v)%14==0]
  from functools import reduce
  t=lcm(a//reduce(gcd,hs(a,b),a),b//reduce(gcd,hs(b,a),b))
  assert T==t
  assert len(Z)==len(hs(a,b))+len(hs(b,a))-int((a-b)%14==0)
  assert (a<14 or T==a*b)
  for Q in range(1,35):
   assert val(a,b,Q)==brute(a,b,Q),(a,b,Q,val(a,b,Q),brute(a,b,Q))
   c+=1
  if T<=300:
   E=[-1-len(Z)+2*sum((-Q*r)%1 for r in Z) for Q in range(T)]
   assert sum(E)/T==-1-sum(F(1,r.denominator) for r in Z)
   assert E[0]==min(E) and E.count(E[0])==1
   periods+=1
print(c,periods)
for a,b in [(1,2),(1,13),(2,13),(3,17),(5,16),(13,15),(14,15),(15,16),(17,19),(11,28),(8,15),(9,14)]:
 Z=bank(a,b);T=lcm(*(r.denominator for r in Z));E=[-1-len(Z)+2*sum((-Q*r)%1 for r in Z) for Q in range(T)]
 print(a,b,'mu',mu(a,b),'exits',len(Z),'period',T,'min/max/mean',min(E),max(E),sum(E)/T,'max Q',[i for i,x in enumerate(E) if x==max(E)][:12])
from collections import Counter
checks=0
for a in range(1,26):
 for b in range(a+1,38):
  if gcd(a,b)>1:continue
  A={z for z in bank(a,b) if a%z.denominator==0}
  B=bank(a,b)-A
  Ta=lcm(*(z.denominator for z in A)); Tb=lcm(*(z.denominator for z in B))
  if Ta*Tb>500:continue
  def part(Z,Q):return sum((2*((-Q*r)%1)-1 for r in Z),F(0))
  ha=Counter(part(A,Q) for Q in range(Ta));hb=Counter(part(B,Q) for Q in range(Tb))
  H=Counter()
  for x,c in ha.items():
   for y,d in hb.items():H[x+y-1]+=c*d
  assert H==Counter(part(A|B,Q)-1 for Q in range(Ta*Tb))
  checks+=1
print(checks,'CRT histograms')
```
