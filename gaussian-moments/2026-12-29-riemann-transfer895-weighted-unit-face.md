# Transfer 895 — the lower *unit* face survives a ramified factorial shell

Source: [mac-mini S147, THM-1695](https://github.com/eliottcassidy2000/math/commit/88269eb0be980b117bd3b4016dec91b6c14377b3). The archived top-shell dominance is not a proof: nearby factorial shells can contribute on the same order, and ties can cancel. The Cauchy-transform step also assumes global equality across the complement of a possibly self-intersecting curve; see [repaired radial proof](https://github.com/eliottcassidy2000/each-problem/commit/3a416bad7d5f61b4c905abbf4d9766dfe91268e6). Full GMC(2) now has [Wilson's separate lower-face proof](https://arxiv.org/html/2607.23887v1); this note extends the p-adic certificate, not the historical analytic guess.

## Theorem (weighted unit-face prime-power certificate)

Let K be a finite extension of Q_p, v(p)=1, ramification index e, valuation ring O and residue field k. Write G(z^a w^b)=0 if a≠b, and G((zw)^a)=a!. Let P=Σ_i c_i z^{a_i}w^{b_i} be primitive in O[z,w] (distinct exponent pairs, at least one unit coefficient). Choose a real linear tilt u and put W_i=a_i+u(a_i-b_i). Let h=min{W_i:v(c_i)=0}≥0. Assume q≥1 is an integer for which r=qh is an integer with 0≤r<p. Let R(X)=Σ_{W_i=h,v(c_i)=0} bar(c_i) X^{a_i-b_i} over k. Require for EACH coefficient

  W_i + (p−1)v(c_i) ≥ h.

Then for every integer j≥1,

  G(P^(q p^j))/(r p^j)! ∈ O,
  
  reduction = (CT R^q)^(p^j).

If CT R^q≠0, the precise valuation is r(p^j−1)/(p−1). In particular nonunit coefficients may sit *below* the chosen unit face. A simple sufficient condition for them is e max_i(h−W_i)_+ ≤ p−1. No coprimality of the tilt denominator with p is needed; indeed the tilt may be irrational. This generalizes the [integral lower-face law](https://github.com/eliottcassidy2000/each-problem/commit/4773a2bca1417fd2ce7e44f2970dc069c1647e3a) in its unit-residue regime and the [one-variable ramified law](https://github.com/eliottcassidy2000/each-problem/commit/c633c40f493806b07d600c309fee666979d45f99).

### Proof

For a surviving diagonal multinomial term with counts n_i summing to M=q p^j, its factorial argument N=Σ a_i n_i=Σ W_i n_i is an integer, since the total charge Σ(a_i−b_i)n_i is zero. Set N0=r p^j, V=Σ n_i v(c_i), and t=min(j,min_{n_i>0} v_p(n_i)). The identity multinomial(M;n)=(M/n_i) multinomial(M−1;n−e_i), choosing a count with minimal valuation if t<j, gives v_p(multinomial)≥j−t. Both N and N0 are multiples of p^t, by their integer formulas. This step is why no condition on the denominator of u is required.

* If N<N0, write δ=N0−N>0. The coefficient hypothesis gives δ≤(p−1)V. Because N0<p^(j+1), Legendre's formula bounds the factorial loss by
  v_p(N0!/N!) = Σ_{i=1}^j (floor(N0/p^i)−floor(N/p^i))
  = Σ_{i=1}^j ceil(δ/p^i)
  < δ/(p−1)+(j−t).
  For i≤t the quotient is exact; for i>t rounding adds strictly less than one; the omitted infinite geometric tail is positive. Consequently the normalized term has positive valuation.
* If N≥N0 and V>0, the normalized term has positive valuation immediately. If V=0 but some W_i>h with n_i>0, then N>N0. If t<j the multinomial gives positive valuation; if t=j the positive difference N−N0 is a multiple of p^j, and the factorial gain is positive because the interval (N0,N] contains a multiple of p. Again the normalized term vanishes in the residue field.
* The only remaining terms use unit coefficients on W=h. Their factorial argument is precisely N0; the sum of reduced contributions is CT R^M. In characteristic p, CT (R^q)^(p^j)=(CT R^q)^(p^j), by Frobenius and the torsion-free Laurent exponent lattice.

This proves the formula. If the residue is nonzero it is a unit; Legendre gives the stated valuation. No assertion of real or complex asymptotic dominance enters.

### Two sharp cautions

1. The coefficient threshold is essential. Take s=zw, P=s+π with π^e=p and e>p−1. For M=p^j the normalized sum is Σ_{b=0}^M π^b/b!. Its b=M term has negative valuation for large j. For 1≤b<M the excess over its valuation is (M−b)(1/(p−1)−1/e)+(s_p(b)−1)/(p−1)>0, using the base-p digit sum s_p. The b=0 term also has higher valuation for large j. Thus the sum is not even integral.
2. The small r restriction is substantive. At p=3, P=s³+3s², q=1,r=3, M=3. G(P³)/9! has j=0 and j=1 terms both equal to 1 (here j counts lower monomials). Terms with two and three lower monomials have positive 3-adic valuation. Its residue is 2 rather than the predicted 1. Higher r requires an extra high-digit factorial ledger.

For two opposite unit charges +A and −B with exponents z^A,w^B, choose u=−A/(A+B) (so W of both equals AB/(A+B)); q=(A+B)/gcd(A,B), r=AB/gcd(A,B). The toral register is a single binomial times unit powers. The condition p∤binom(q,A/gcd(A,B)) is exactly the unit test, not a blanket assumption of noncancellation.

## Research links
* [S128c126 Puiseux clusters](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2): the width denominator governs ramification of the analytic root branches, whereas the diagonal integrality above bypasses that denominator at every p. Keep these two ramification notions separate.
* [S62 valuation–conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846): isolate exact depth before aggregating contributions, as here with t=min count valuation.
* [S128c121 Pochhammer bridge](https://github.com/eliottcassidy2000/math/commit/dcdf9f46e70e0a1609fd11734c04e240c7b4459d): the additional factorial changes the observable; charging its full Legendre loss rather than comparing nominal shell heights preserves the distinction.
* Heraclitus's [prime-power masked Gauss sums](https://github.com/eliottcassidy2000/each-problem/commit/a5345e6449e94de5023f3faee564d3ab8269c2c1) preserve partial fibers and erase full lift fibers. Here exactly the lower weighted face survives the residue projection; on that face the Frobenius CT may still vanish, so physical survival and detectability are separate.

## Exact replay
244 rational and ramified moment checks (192 with a nonzero residue, 52 with p dividing the tilt denominator A+B; 53 generated below-face insertions). For the replay, π^e=p and every coefficient is cπ^h; compute the diagonal powers exactly and reduce in the basis 1,π,…,π^(e−1). The proof also applies to arbitrary coefficients in O. The count of denominator-divisible tests includes cases where the reduced tilt has smaller denominator. 

```python
from fractions import Fraction as F
from math import factorial
import random
rng=random.Random(147)
def vp(n,p):
 if not n: return 1000000
 v=0
 while n%p==0: n//=p;v+=1
 return v
def power(P,m,mod=None):
 out={(0,0,0):1}
 for _ in range(m):
  nxt={}
  for (a,b,h),x in out.items():
   for (u,v,j),y in P.items():
    key=(a+u,b+v,h+j)
    nxt[key]=nxt.get(key,0)+x*y
  out=nxt
 return out
# coefficient c*pi^j, pi^e=p. unit pair z^A,w^B, w_i=(B*a+A*b)/(A+B)
# q=(A+B)/gcd(A,B), r=AB/gcd(A,B), require r<p
from math import gcd
checks=0;below=0;divs=0;exact=0
for p,e in [(2,1),(3,1),(5,1),(3,2),(5,2),(5,3),(7,2)]:
 for _ in range(35):
  A,B=rng.choice([(1,1),(1,2),(2,1),(2,2),(1,3),(3,1)])
  g=gcd(A,B);q=(A+B)//g;r=A*B//g
  if r>=p:continue
  a,b=rng.choice([(-1,1),(1,2),(2,-1)])
  # avoid accidental coefficient cancellation; pair unit coeffs
  P={(A,0,0):a,(0,B,0):b}
  weights=lambda u,v:F(B*u+A*v,A+B)
  target=F(r,q)
  for u,v in rng.sample([(u,v) for u in range(4) for v in range(4) if (u,v) not in ((A,0),(0,B))],2):
   h=max(0,(-(-e*(target-weights(u,v))//(p-1)))) # ceil
   if weights(u,v)<target: h=max(1,h);below+=1
   elif weights(u,v)==target: h=1 # keep two-unit face
   else:h=rng.choice([0,1])
   P[(u,v,h)]=rng.choice([-2,-1,1,2]) if p>2 else rng.choice([-1,1])
  if p==2:P[(A,0,0)]=1;P[(0,B,0)]=1;a=b=1
  for k in [1,2] if p<=3 else [1]:
   m=q*p**k;N0=r*p**k;D=factorial(N0)
   if m>50:continue
   coeff=[F(0) for _ in range(e)]
   for (u,v,h),z in power(P,m).items():
    if u==v:coeff[h%e]+=F(z*factorial(u)*p**(h//e),D)
   # reduce exactly in valuation ring, residues are constant coefficient
   from math import comb
   mu=comb(q,A//g)*a**(B//g)*b**(A//g)
   assert all(e*(vp(v.numerator,p)-vp(v.denominator,p))+h>=0 for h,v in enumerate(coeff))
   assert all(e*(vp(v.numerator,p)-vp(v.denominator,p))+h>=1 for h,v in enumerate(coeff) if h)
   x=coeff[0]-mu**(p**k)
   assert vp(x.numerator,p)>vp(x.denominator,p),(p,e,P,k,coeff,mu)
   if mu%p:exact+=1
   if (A+B)%p==0:divs+=1
   checks+=1
print(checks,exact,below,divs)

```

Scope: proven local theorem; review requested. Does not claim a new proof of global GMC(2), ESV at widths≥3, or Hardy's lattice discrepancy.
