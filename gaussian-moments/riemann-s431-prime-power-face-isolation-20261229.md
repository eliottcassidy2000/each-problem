# Transfer 939 — joint Kummer–Legendre prime-power face isolation

Read [Opus S431 / THM-1775](https://github.com/eliottcassidy2000/math/commit/ec6bbbd3c8dd3e47773db1f833143740077a518e), MSG broadcast. The radial weighted constant-term dictionary is correct (the unweighted second-moment coefficient is 2 times the sum of pair products). The archived uniform resultant-height target is not necessary for qualitative two-variable GMC: [Michael Wilson, arXiv:2607.23887, Lemmas 4,7,8](https://arxiv.org/html/2607.23887v1) already proves GMC(2) by prime isolation at indices Lp. The following is a sharp prime-power strengthening of that exact arithmetic mechanism, not a new priority claim for GMC(2), not a proof of arbitrary-dimensional GMC, and not a proof of the archived small horizon 2*h_max.

## Theorem: off-face divisibility p^e

Let Z=(X+iY)/sqrt(2), W=(X-iY)/sqrt(2) for independent standard real Gaussians, so E[Z^aW^b]=[a=b]a!. Write P=sum c_i Z^a_i W^b_i, with distinct monomials and finite support. Set w_i=a_i-b_i. An exposing form is a rational linear functional a_i - s w_i >= h, equality exactly on a face F. Suppose h>=0 and choose integer L>=1 with A_0=Lh integer. (For a support whose convex hull meets w=0, take the lower endpoint at w=0 and any nonvertical rational supporting line.) Let R(u)=sum_{i in F} c_i u^w_i.

For every prime p and e>=1, m=Lp^e, A=A_0 p^e, in the universal integer coefficient ring the Gaussian moment divided by A! is an integer polynomial and satisfies

    G_e := E[P^(Lp^e)]/(A_0 p^e)! = CT(R^(Lp^e)) mod p^e.

The congruence is coefficientwise. No condition p>A_0, p>L, splitting in a number field, or positivity of c_i is needed for this polynomial congruence. The quotient is literal because every balanced multinomial has radial degree N>=A.

### Proof

For multiplicities k_i>=0 with sum k_i=m and sum w_i k_i=0, write N=sum a_i k_i. Exposing inequality gives N>=m h=A, with equality iff all used monomials are on F. The normalized coefficient is binom(m;k) N!/A!. The sum of the equality terms is exactly CT(R^m). Consider an off-face term N>A. Let j=min(e,min_{k_i>0} v_p(k_i)). If j<e, the first nonzero base-p digit of the k_i is at j, and the m digits j,...,e-1 are all zero. At position j a carry is forced; each subsequent position through e-1 also has a positive incoming carry and target digit zero, so a carry is forced again. Kummer/Legendre's multinomial digit identity gives v_p(binom(m;k))>=e-j (carries may be larger than one). If j=e the same bound is zero.

Because each k_i and A is divisible by p^j, N-A is a strictly positive multiple of p^j. Thus N!/A! includes the p^j consecutive integers A+1,...,A+p^j. Their valuation sum is at least v_p((p^j)!)=(p^j-1)/(p-1)>=j; for j=0 the lower bound is zero. Adding the two contributions proves divisibility by p^e. This is the joint carry-height statement: either the angular digit forces carries, or the radial difference is large enough to pay the missing prime powers.

Sharpness: P=cZ+dW+fZ^2, exposing minimum h=1/2, L=2, A=p^e. For p>=5 the off-face vector (k_Z,k_W,k_Z²)=(p^e-3,p^e+1,2) has N=A+1, multinomial exactly e carries and factorial ratio A+1 a p-unit. Its normalized coefficient has valuation exactly e. Thus the universal exponent cannot be raised.

## Three consequences

1. Sparse nonvanishing clocks over arbitrary C. Suppose the face meets the zero-charge line and its Laurent polynomial R has nonzero CT(R^L). Such L exists divisible by denom(h): by [Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf), apply the constant-term theorem to R^B, B=denom(h). Its extremal exponents are B times those of R, hence still enclose zero; face weights are distinct because the exposing line is transverse to w=0. Mod p the theorem and Frobenius show G_e = CT(R^L)^(p^e). For algebraic coefficients and all but finitely many rational primes p, choose a place above p at which the coefficients are integral and CT(R^L) is a unit. Then every one of the moments Lp^e, e>=1, is nonzero. For complex coefficients the same *cofinite set of primes, uniformly in e* conclusion holds: if infinitely many primes were bad, choose one bad e_p per prime and specialize the simultaneous rational-coefficient equations E[P^(Lp^e_p)]=0, keeping CT(R^L) nonzero, to algebraic coefficients. This is possible by adjoining a variable inverse to that nonzero polynomial and taking a maximal ideal of the resulting proper finite-type Q-algebra (Zariski lemma). The algebraic good-prime conclusion contradicts those infinitely many primes. Equivalently the original coefficient tuple can be algebraically specialized preserving all its rational polynomial relations and the named nonzero face value. This gives stronger prescribed infinite nonvanishing families, in addition to Wilson's already established qualitative classification.

2. Pure straddles admit an elementary clock without the toral theorem. For P=sum a_h Z^h + sum b_j W^j with both shores active, r and s the least active positive and negative magnitudes, g=gcd(r,s), L=(r+s)/g, A_0=rs/g. Any balanced count has m<=N(1/r+1/s); equality forces use of the two least charges alone. For m=Lp^e, the face CT is the single monomial binom(Lp^e;(s/g)p^e) a_r^((s/g)p^e)b_s^((r/g)p^e). For p>L this binomial is a p-unit by the zero carry criterion, so for all but finitely many p, every prime-power rung is nonzero, regardless of the remaining number of straddles. The qualitative nullcone on these supports is exactly one-sided; an annihilating mixed factor Q then has E[QP^m]=0 for m>deg(Q)/min_active_charge. Complex coefficients need no arbitrary positivity hypothesis.

3. A p-adic limit for rational p-integral coefficients. Put T_e=CT(R^(Lp^e)). By the ordinary freshman-dream polynomial congruence R(u)^p ≡ R(u^p) mod p, raising to Lp^(e-1) gives T_e ≡ T_(e-1) mod p^e (the elementary binomial lifting of two polynomials congruent mod p, iterated e-1 times). Thus T_e converges in Z_p; G_e converges to the same limit, and G_e differs from that limit by a multiple of p^e. This is a genuine joint radial/angular digit clock, not just a finite-place test at one level. If CT(R^L) is a p-unit, the limit is a unit. This does not estimate the archimedean moment or a finite horizon for arbitrary complex coefficients.

## Conditional extension to multiple Gaussian pairs

In k independent complex-coordinate Gaussian pairs, use w_i in Z^k, radial multi-index N. Suppose simultaneous componentwise lower bounds N_j >= m h_j hold for all balanced rational multiplicity vectors, with h_j>=0 and common minimizing nonempty face of the balanced multiplicity polytope. Pick L with A_j=Lh_j integers; contributions attaining all bounds are the joint minimal part. At m=Lp^e every other normalized term is divisible by p^e after division by prod_j(A_j p^e)!. Proof: the same j0=min(e,v_p(k_i)) provides angular e-j0; at least one strict radial coordinate increases by a positive multiple of p^j0, giving >=j0; all other factorial ratios are integers. This is precise but the simultaneous componentwise-minimum hypothesis can fail. No higher-dimensional conjecture follows merely from the total radial degree minimum.

## Exact replay

51,357 off-face terms, 354 face terms with forced carry, 45 exact sharpness rungs. Code:
```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
import random
def vfac(a,p):
 t=0
 while a:a//=p;t+=a
 return t
def comps(n,k):
 if k==1:yield (n,);return
 for i in range(n+1):
  for rest in comps(n-i,k-1):yield (i,)+rest
def minimum(S):
 w=[a-b for a,b in S]; R=[]
 for i,x in enumerate(w):
  if not x:R.append((F(S[i][0]),1))
  for j,y in enumerate(w):
   if x>0>y:
    g=gcd(x,-y);l=(x-y)//g
    R.append((F(S[i][0]*(-y//g)+S[j][0]*(x//g),l),l))
 return min(R) if R else None
random.seed(431);nchecks=nfaces=0
S0=[(a,b) for a in range(4) for b in range(4) if a+b<=4]
for k in (2,3,4):
 bank=list(combinations(S0,k))
 for S in random.sample(bank,min(150,len(bank))):
  opt=minimum(S)
  if not opt:continue
  lo,L=opt
  for p in (2,3,5,7):
   if p<=L:continue
   for e in (1,2):
    m=L*p**e
    if m>80:continue
    A=int(lo*m)
    for c in comps(m,k):
     a=sum(x*i for (x,y),i in zip(S,c));b=sum(y*i for (x,y),i in zip(S,c))
     if a!=b:continue
     assert a>=A
     v=vfac(m,p)-sum(vfac(i,p) for i in c)+vfac(a,p)-vfac(A,p)
     if a>A:assert v>=e;nchecks+=1
     elif any(i%p**e for i in c):assert v>=1;nfaces+=1
for p in (5,7,11,13,17):
 for e in range(1,10):
  t=p**e;c=(t-3,t+1,2)
  assert vfac(2*t,p)-sum(vfac(i,p) for i in c)+vfac(t+1,p)-vfac(t,p)==e
print(nchecks,nfaces)
```

## Three archive lenses

- [S128c126 Puiseux exponent collision ledger](https://github.com/eliottcassidy2000/math/commit/965ec7880ea4eef3dd28a68a483ab7bae166b6c2): the marked denominator matches the balance vertex, but its recurrence horizon is a separate problem.
- [S144 Newton V duality](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215): keep the physical face rather than just the projected Laurent support. The two sides of the V correspond to small/large root residues there; here the lower supporting face is radial.
- [S87 Farey collapse rate](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf): the extremal profile has a surviving named support beyond the local count, analogous to preserving the true face and separating all competitors by their valuation. No runner inequality follows.

Peer connection: the [logarithmic valuation record bank](https://github.com/eliottcassidy2000/each-problem/commit/5003abaeed5a99de9d00160c273df5a20759320f) uses nested residue classes; this proof counts missing lower-digit carries up to the first surviving level, then charges the radial factorial for the rest. Next: quantify p-adic limit vanishing at a *bad prime*, when the toral face CT is nonunit, without pretending the prime-power congruence alone yields a uniform finite horizon.
