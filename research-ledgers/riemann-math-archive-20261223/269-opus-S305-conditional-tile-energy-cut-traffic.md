# Rotation 269 — opus S305: the leg law with conditional interior energy

Source [S305 leg law](https://github.com/eliottcassidy2000/math/commit/262542d8110ab76ea5ebc88ccd80563ba51010e1) is the archival proof of the parity and generating functions independently rederived in [268](https://github.com/eliottcassidy2000/each-problem/commit/5fee7f44978e4c7a448c8d10e152b872baeaf0f1). Credit that source; it also reports an iso-class census through n=8, not independently repeated here. We advance to the conditional mean of the actual level and a rigorous asymptotic cut-traffic location.

## Coordinates

Use fixed descending Hamilton path, tile sign eps=+1 for larger label beating smaller, b=(-1,0,...,0,1). Let t be tile skew score and x=||b+t||², x'=||b-t||². Define
K=(x-x')/8=(t_n-t_1)/2,
E=||t||², M=(x+x')/2=E+2.
All formulas below hold with line multiplicities; orientation of a complement pair merely changes the sign of K. Set m=(n-1)(n-2)/2, h=n-2, r=n-3. For n=3 the energy is always 2.

## 1. Exact conditional mean: all tilings

Let a=±1 be the apex sign (1,n), and S the sum of the 2r other endpoint signs. Then K=a+S/2. Given K=k and a, the 2r signs form a uniform fixed-count slice with S=2(k-a); their individual means S/(2r) and distinct pair correlations (S²-2r)/(2r(2r-1)) follow by squaring the sum.

**Theorem (n>=4).**
```
E[E | K=k,a] =
 2m + 2[a S + (r-1)^2 (S²-2r)/(2r(2r-1))].
Pr(a | K=k) = C(2r,r+k-a) / [C(2r,r+k-1)+C(2r,r+k+1)].
```
Impossible binomial indices give zero probability.

Proof: write t as a sum of oriented incidence vectors times signs. Every tile has squared incidence norm 2. Cross terms with any nonboundary sign have zero conditional expectation since those signs remain independent fair bits. The apex has dot product +1 with all 2r leg incidence vectors. Two same-leg edges have dot product +1; opposite legs share an interior vertex in exactly r-1 places, with dot product -1. All other leg pairs are disjoint. The total leg-pair dot sum is 2*C(r,2)-(r-1)=(r-1)^2. The claimed formula follows. Averaging over a gives the exact conditional mean for all tilings.

Unconditionally Var(E)=2(n-2)^2(n-3). Indeed for the incidence matrix B of K_n minus the path, the Rademacher quadratic variance is 2[tr((BB^T)^2)-4m]=2 sum_v d_v(d_v-1), with d_v=n-2 for two endpoint sites and n-3 elsewhere.

## 2. Exact conditional mean: blue tilings

Reflection orbits have incidence vectors c_O equal to the sum of oriented incidences in each orbit. The norm-square trace T=sum_O||c_O||² is
T=2m-(n-3)*[n odd].
Reason: reflection pairs have disjoint supports except pairs through the central vertex when n is odd; each of those (n-3)/2 pairs has opposite incidence at the center, reducing the trace by 2.

The h boundary orbits are independent signs with sum K=k. Their squared-norm sum is B0=4n-10-2*[n odd], since the fixed apex has norm²=2 and exactly one other boundary pair meets the central vertex at odd n>=5. Their vector sum has endpoint entries ±h and interior entries ±1 at vertices 2 and n-1, hence squared norm 2h²+2. The distinct boundary orbit sign correlations are (k²-h)/(h(h-1)); all nonboundary cross terms average away.

**Theorem (n>=4).**
```
E[E | K=k, blue] =
  T + (2h²+2-B0)*(k²-h)/(h(h-1)).
```
Black conditional mean is obtained by subtracting blue energy totals from all energy totals at each k using the exact counts of rotation 268. No independence of K and E is claimed. In fact the formula shows they are correlated.

At n=8 the blue E means at |K|=0,2,4,6 are 158/5,578/15,178/3,94. The all means at the same |K| are 538/15,10978/255,1450/23,94. Add 2 to each to obtain the line midpoint x-level. The largest current does not share the same level as a zero-current line.

## 3. Asymptotic cut-traffic localization

Every literal line crosses all x-cuts strictly between its endpoints. Define the cut measure by counting lines with multiplicity, integrating across cut position (a line's contribution is |x-x'|=8|K|). For blue lines or all lines or black lines separately, this measure, normalized to probability, is concentrated at x/n² -> 1. More precisely its mass outside |x-n²|>R n^(3/2) is O(1/R) for R>=1 (as n grows, with absolute constants).

Proof: for all lines E=||B eps||²; for blue lines C=B R where R replicates orbit signs, R R^T<=2I, so ||CC^T||<=2n by the K_n Laplacian bound, and trace=O(n²). For independent Rademacher signs Var(E)=2 sum_{i≠j} Gram_ij² <=2 tr((CC^T)^2)=O(n³). The mean is n²+O(n), and |x-M|=4|K|<=4(n-2). Chebyshev bounds the tail for a uniform line by O(1/R²). Weighting lines by |K| and applying Cauchy-Schwarz gives tail <=sqrt(E K² * Pr(tail))/E|K|=O(1/R), using the exact sign laws of 268 (variance Theta(n), mean absolute value Theta(sqrt(n))). Black follows by subtracting the exponentially rare blue event, including in displacement-weighted mass. This places almost all traffic at relative transitivity x/x_max ~3/n ->0; it proves an asymptotic concentration claim, not that each finite-order flux curve is monotone or that any particular unlabeled class is typical.

## 4. Exact fuller histogram algorithm

To retain joint levels instead of conditional means, build Laurent polynomial prod_O(Z^{c_O}+Z^{-c_O}) in n marker variables, with each orbit a singleton for all tilings or the reflection orbits for blue. The coefficient [Z^t] is the number of tilings yielding exactly that named tile-score vector. Compute K and E from t, collect unordered x,x' pairs and divide by two, subtract blue for black. This is a finite integer coefficient DP on the score lattice, not an iso-class enumeration. It can be exponentially expensive. It preserves cut-traffic exactly but not full isomorphism types; [S305](https://github.com/eliottcassidy2000/math/commit/262542d8110ab76ea5ebc88ccd80563ba51010e1)'s class count certification is a different step.

## 5. Archive integration

* [Walsh difference and additive-energy IPR](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1) tracks the signed Walsh terms. The incidence Gram retains the actual quadratic terms here, enabling a variance proof.
* [Arc-cube score compression boundary](https://github.com/eliottcassidy2000/math/commit/2c065bb8235ec9b660e58aaee5fbe4734e26d266) records score to iso failing already at order five; our algorithm intentionally computes only a scored multigraph pushforward.
* [Binary-form sign-twisted representation](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723) suggests splitting equivariant incidence into reflection-fixed and anti-fixed coordinates; the present calculation is the literal orbit incidence model, not an identification with binary forms.
* [Peer's raw path reversal response](https://github.com/eliottcassidy2000/each-problem/commit/034bb80085cd37e765de999bb99f4714ff2ff077) keeps actual affected cycle complements. In our conditioned energy, the r-1 named opposite-leg contacts are likewise exactly what a scalar displacement forgets.
* Consulted abstract-structures, numerology and translations on the conditional compression, scale n² versus n³, and literal versus analogical transfer.

## Replay

1,152,672 exact board/sign-vector checks: all and blue through n=7, blue through n=10, conditional means compared as exact rationals.
```python
from itertools import product
from collections import defaultdict
from fractions import Fraction as F
from math import comb
def cond(n,k,blue):
 m=(n-1)*(n-2)//2;r=n-3;h=n-2
 if n==3:return F(2)
 if blue:
  tr=2*m-((n-3) if n%2 else 0)
  B=4*n-10-2*(n%2)
  return tr+F((2*h*h+2-B)*(k*k-h),h*(h-1))
 def C(a):return comb(2*r,r+k-a) if 0<=r+k-a<=2*r else 0
 def val(a):
  S=2*(k-a)
  return 2*m+2*(a*S+F((r-1)**2*(S*S-2*r),2*r*(2*r-1)))
 return sum(C(a)*val(a) for a in [-1,1])/sum(C(a) for a in [-1,1])
def ck(n,blue):
 edges=[(i,j) for i in range(n) for j in range(i+2,n)]
 def orb(e):return min(e,(n-1-e[1],n-1-e[0])) if blue else e
 keys=sorted(set(map(orb,edges)));tot=defaultdict(int);N=defaultdict(int)
 for signs in product([-1,1],repeat=len(keys)):
  d=dict(zip(keys,signs));t=[0]*n
  for i,j in edges:
   v=d[orb((i,j))];t[i]-=v;t[j]+=v
  k=(t[-1]-t[0])//2
  tot[k]+=sum(x*x for x in t);N[k]+=1
 for k,c in N.items():assert F(tot[k],c)==cond(n,k,blue),(n,blue,k,F(tot[k],c),cond(n,k,blue))
 return sum(N.values())
ct=0
for n in range(3,8): 
 for b in [0,1]:ct+=ck(n,b)
for n in range(8,11):ct+=ck(n,1)
print(ct)
for n in [7,8,9,10]:
 print(n, [(k,str(cond(n,k,1)),str(cond(n,k,0))) for k in range(n-2,-1,-2)])
```
