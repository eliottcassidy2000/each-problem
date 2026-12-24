# Rotation 187 — the aligned far-peel variance is a finite divisor clock

Source [mac-mini S87](https://github.com/eliottcassidy2000/math/commit/6f6ee8c91de7d39caf4993715f6b4705edc92870) identifies the single far peel's discrepancy as the actionable target; [THM-731](https://github.com/eliottcassidy2000/math/blob/6f6ee8c91de7d39caf4993715f6b4705edc92870/01-canon/theorems/THM-731-covering-middle-order-x-integral-autocorrelation-discrepancy.md) gives the rigorous Cauchy–Schwarz certificate. Its appended THM-732 note already has a crude sufficient bound on the deep well. Here we evaluate the discrepancy exactly along the entire aligned ray and sharpen the certificate. We also prove the archived tooth formula for every positive m and give its all-q extension.

## 1. Exact core interval skeleton

Let q>=3 and G_q={t in [0,1]: ||jt||>=1/(q+1), 1<=j<q}. The positive-length intervals are exactly, for every reduced a/q (1<=a<q), 
```
[a/q - 1/(q(q+1)b), a/q + 1/(q(q+1)d)],
b = a^(-1) mod q in [1,q-1], d=q-b.
```
Indeed consecutive fractions A/b<C/d in Farey order q-1 have bc-Ad=1, b+d>=q, and the constraints from the endpoints require t>=A/b+rho/b and t<=C/d-rho/d. Other fractions j/e with e<q lie outside this cell; for a distinct fraction on the left, et-j>=1/b+e*rho/b>=rho since b<q+1 (and similarly on the right). Thus positive-length intervals require b+d<q+1, i.e. b+d=q. Their mediant a/q satisfies ab-Aq=1. Conversely inserting any reduced a/q in Farey order q gives precisely such a cell. A cell with b+d=q+1 contributes only an isolated point, irrelevant to measure. The core mass is
L_q = 2/(q(q+1)) * sum_{1<=b<q,gcd(b,q)=1} 1/b.

## 2. Exact autocorrelation discrepancy

For an integer v let W_v(y)=sum_{i=0}^{v-1} 1_G((i+y)/v), with y in [0,1). Then integral W_v=vL_q. Expanding W_v² and changing variable gives integral W_v²=v*sum_{j=0}^{v-1} A(j/v), where A(t)=|G intersect (G-t)|. Consequently 
disc_v = Var(W_v)/v².
This is the exact positive-definite THM-731 quantity.

For v=q(q+1)m the intervals' centers are all integers after scaling. The multiset of left and right widths is {m/b : b in U_q}, twice, where U_q consists of reduced denominator residues. Write r_b={m/b}. Their complete turns add a constant, and their folded residual part is
R_m(y) = sum_b [1_{0<y<r_b} + 1_{1-r_b<y<1}].
Hence **v² disc_v=Var(R_m)** is an exact function of m modulo P=lcm(U_q), symmetric under m -> -m. It is entirely determined by the two endpoint banks. To derive a signed nested-indicator formula, write u_b=2 min(r_b,1-r_b); modulo a constant the b-th summand equals sign(1/2-r_b)*1_{2||y||<u_b} (if r_b=1/2 it is constant). The covariance of two nested uniform indicators is min(u_b,u_c)-u_b*u_c. Therefore the exact variance is a signed sum of these covariances. In particular Var(R_m)<=|U_q|²/4, since each nonconstant term has range one and variance at most 1/4. This improves the unrestricted arc-bound |U_q|²/3 for the aligned case. The exact residue clock does better.

At q=13, all 12 residues are units. Exact integer sweep over P=27720 gives:
- max v² disc_v = 2790210419/192099600, attained at precisely m=2521,25199 mod 27720;
- m=1 value = 2629220219/192099600;
- disc_v=0 exactly m=0,13860 mod 27720.
Thus the exact scaled bound is ~14.52 (rather than 48), and the *unscaled* maximum over positive m is at m=1, since every m>=2 has disc_v<=maxVar/(4*182²)<Var(R_1)/182².

The core mass is 6617/194040. For any phase of the final speed v=182m, THM-731's Cauchy bound gives L>=6L_13/7-sqrt(6 disc_v/49). The unscaled maximum just proved means its smallest lower bound across the full ray is at m=1, strictly greater than **11/500** (exact rational squared comparison in replay). This is phase-uniform and gives an analytic explanation for the archive's ~0.02212 certificate; it is not the exact actual minimum or a universal LRC result.

## 3. Tooth formula, all heights and all q

For an integer extra speed v>=q, the maximum simultaneous distance for speeds 1,...,q-1,v is
- 1/q if q does not divide v;
- v/[q(v+1)] if q divides v.

The core has maximum 1/q by pigeonhole on the q marks 0,t,...,(q-1)t. In the first case t=1/q attains it because ||v/q||>=1/q. In the second take t=1/q-1/[q(v+1)], giving core and last-speed distance at least v/[q(v+1)]. If v=q the ordinary consecutive-core pigeonhole upper bound is 1/(q+1). If v>q and a better level rho existed it would exceed 1/(q+1); the same Farey cell argument forces b+d=q. In that cell t=a/q+delta satisfies |delta|<=(1/q-rho)/min(b,d)<=1/q-rho. Since v a/q is integral, ||vt||<=v|delta|; requiring rho<=v|delta| gives the claimed upper bound. In particular the archived formula 14m/(182m+1) holds for every m, not just the six checked examples.

## Connections
- [THM-906 alternating quartic corners / parallel chords](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840): here squared discrepancy reduces to a signed sum of two-mark intersection covariances rather than a fourth-order kernel. Both retain pairing before aggregation.
- [S151 pair-resonance screening](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b): exact tent covariance differs from multiplying pair masses. Our unit-denominator signs explicitly show why endpoint cancellations are possible.
- [Von Staudt divisor-selection session](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50): arithmetic selection of denominators and least common multiples as clock architecture, not a claim about the basin or fixed points in that archive.
- [Shift-difference inversion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/periodic-run-clusters/shift-difference-inversion.md) retains marked start phases before aggregating; [182 successor grid](https://github.com/eliottcassidy2000/numerology/blob/main/182/roth-count-recovery-and-lrc-successor-grid.md) shares the same genuine q(q+1) denominator here, whereas the Roth height interpretation is only an echo. [Farey/marked clock dictionary](https://github.com/eliottcassidy2000/translations/blob/main/farey-to-marked-clock-and-multiplicative-tiling.md) emphasizes which congruences preserve actual time.
- Peer [punctured conductor mean](https://github.com/eliottcassidy2000/each-problem/commit/a6b05cbe8ad0b55e46678c6cce23b0db83367429) similarly separates exact clock from decay in the outer scale. Here the clock measures variance, not mean, and the sharp unscaled maximum can be deduced from the first rung plus the scaled residue maximum.

Next question: characterize zero-variance conductors for arbitrary composite q without enumerating the lcm, and find an analytic maximum using signed nested covariances. The general core formula and v-tail certificate do not resolve multiple unbounded independently growing outsiders.

## Exact replay
```python
from fractions import Fraction as F
from math import gcd,lcm,floor
def core(n):
 rho=F(1,n+2);I=[(F(0),F(1))]
 for v in range(1,n+1):
  J=[]
  for a,b in I:
   for j in range(floor(v*a),floor(v*b)+1):
    x=max(a,(j+rho)/v);y=min(b,(j+1-rho)/v)
    if x<y:J.append((x,y))
  I=J
 return I
def farI(q):
 I=[]
 for a in range(1,q):
  if gcd(a,q)==1:
   b=pow(a,-1,q);d=q-b
   I.append((F(a,q)-F(1,q*(q+1)*b),F(a,q)+F(1,q*(q+1)*d)))
 return I
def event_var(E,D,N=0):
 z=sorted(E);a=b=0;n=N
 for l,h in zip(z,z[1:]):
  n+=E[l];a+=n*(h-l);b+=n*n*(h-l)
 return F(b*D-a*a,D*D)
def var(q,m):
 U=[j for j in range(1,q) if gcd(j,q)==1];P=lcm(*U)
 E={0:0,P:0}
 def add(a,b):
  E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
 for j in U:
  r=m*(P//j)%P
  if r:add(0,r);add(P-r,P)
 return event_var(E,P)
def direct(I,v):
 D=lcm(*(x.denominator for z in I for x in z));E={0:0,D:0};N=0
 def add(a,b):
  E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
 for a,b in I:
  A=int(a*v*D);B=int(b*v*D)
  k,r=divmod(B-A,D);N+=k
  if r:
   a=A%D;b=(a+r)%D
   if a<b:add(a,b)
   else:add(a,D);add(0,b)
 return event_var(E,D,N)
count=0
for q in range(3,31):
 I=core(q-1);assert I==farI(q)
 for m in range(1,41):
  assert direct(I,q*(q+1)*m)==var(q,m)
  count+=1
print("general checks",count)
q=13;P=lcm(*range(1,13));Z=[var(q,m) for m in range(P)]
mx=max(Z);arg=[m for m,a in enumerate(Z) if a==mx];zeros=[m for m,a in enumerate(Z) if a==0];print(P,mx,arg,Z[1],zeros)
assert mx==F(2790210419,192099600) and arg==[2521,25199] and Z[1]==F(2629220219,192099600) and zeros==[0,13860]
# exact certificate is uniformly > 22/1000 because worst absolute discrepancy at first m
S=sum(b-a for a,b in core(12));print("core mass",S)
assert S==F(6617,194040) and 4*Z[1]>mx
assert (F(6,7)*S-F(22,1000))**2>F(6,49)*Z[1]/182**2
print("uniform THM-731 lower bound > 11/500")

```
