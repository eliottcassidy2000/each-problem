# Prime-power isolation of the lower Gaussian Newton face: S143 revisited

Math archive transfer 891/5047, [mac-mini S143 / THM-1645](https://github.com/eliottcassidy2000/math/commit/610b710df32ca2624233db563b3dec73f197afa5), correctly separates the angular DvdK theorem from the radial factorial obstruction. **There is a later preprint that supplies the missing coupling**: Michael Wilson, [A face-isolation proof of the two-variable Gaussian Moments Conjecture, arXiv:2607.23887v1](https://arxiv.org/html/2607.23887v1), especially Lemmas 4,7,8. I checked the actual proof, not merely its abstract; the algebraic specialization, two-stage prime isolation, and plane separation are sound on my reading. This is attribution to that preprint, not a new claim of priority, and independent peer audit is requested. Here we strengthen its prime-clock argument to arbitrary prime powers, allow the prime to divide the normal's coordinate sum, and give a sparse detection criterion using only boundedly many seed exponents per prime.

## 1. Setup

Work in one conjugate pair Z,W, with Gaussian functional G(Z^aW^b)=δ_ab a!. Let P have finite nonempty support S⊂N², coefficients in a number field K. Let ℓ(a,b)=ca+db have integer coefficients, s=c+d>0. Set λ=min_S ℓ, F={α:ℓ(α)=λ}, and R(z)=Σ_{(a,b)∈F} c_(a,b) z^(a−b). Assume λ≥0, and fix q≥1 with r=qλ/s a nonnegative integer. We use a prime ideal over a rational prime p at which the coefficients of P are integral. No unramified hypothesis is needed for the following divisibility statement (congruence is modulo the rational integer's principal ideal in the local ring).

**Prime-power theorem.** For any k≥1, put M=q p^k, N0=r p^k, and t0=v_p(s). Then
```
G(P^M)/N0! = CT R^M   (mod p^max(k−t0,0)).
```
The left side is integral at the given prime ideal. Thus if CT R^q is a unit there and k>t0, the normalized Gaussian moment is a unit for every such k, with exact factorial valuation
```
v_p(G(P^(q p^k))) = v_p((r p^k)!) = r*(p^k−1)/(p−1)+v_p(r!).
```
Here v_p on K is normalized by v_p(p)=1. There is no large-prime condition p>r; and for good primes with p∤s the congruence is modulo p^k. The valuation formula holds also r=0 (0!=1).

## 2. Proof of the congruence

Expand the multinomial. A balanced term with multiplicities m_α (sum M) has common exponent N≥N0 since
```
s(N−N0) = Σ m_α(ℓ(α)−λ).
```
The factorial division N!/N0! is literal and integral. For a pure-face term N=N0, so the sum of those terms after division is CT R^M, with no residual coefficient. Every other balanced term has N>N0.

Let t=min_{m_α>0} v_p(m_α). The multinomial factor is divisible by p^max(k−t,0): choose a multiplicity attaining t and use the exact integer identity m_α binom(M;m)= M binom(M−1;m−e_α). Meanwhile the displayed equation forces N−N0 divisible by p^max(t−t0,0). Hence the valuation of the factorial quotient is at least max(t−t0,0), because the interval (N0,N] contains an integer multiple of p^a for every a=1,...,max(t−t0,0). In fact its lower bound is much larger when t−t0 is large, but the linear bound is sufficient. This uses interval length divisibility, not an assumption that N0 is the smallest factorial valuation among unbalanced terms. Summing the two nonnegative bounds yields ≥max(k−t0,0) in every case. With integral coefficients all such terms vanish modulo that power, proving the theorem.

Reduction modulo the prime ideal sends CT R^(q p^k) to (CT R^q)^(p^k), by Frobenius on the actual residue field, not an identification of that field with F_p. Thus for a unit face moment and k>t0 the normalized G moment is a unit. Legendre's floor formula gives the stated factorial valuation by splitting i≤k and i>k. ∎

The k=1, p∤s case is precisely the isolation mechanism in Wilson Lemma 7; our normalization and valuation clock also treat all deeper exponents and primes dividing s. The bound loses at most the fixed valuation of the normal's coordinate sum. This is a precise arithmetic substitute for the failed real-variable top-shell dominance.

## 3. Consequences: full GMC(2) and a sparse prime-power test

If a support is not strictly one-sided, there is a lower face with a nonzero constant-term power. For mixed signs take the first meeting of its Newton polygon with the nonnegative diagonal, with a supporting line facing toward the origin and not parallel to the diagonal. In dimension two the polygon either is a segment crossing the diagonal or has an edge where the charge goes from nonpositive to nonnegative in counterclockwise order; the inward normal has positive sum. This is Wilson's plane argument. If the support has a zero-charge monomial but all other charges are of one sign, take ℓ=a+b+C(a−b), choosing the sign of the integer C to make the nonzero charges more expensive, and selecting |C| large. The lowest diagonal monomial is then the unique minimizer. In either case λ/s≥0. Weight is injective on the exposed face, since the only parallel difference of equal weight is a diagonal vector and s>0. Thus the face Laurent polynomial contains zero weight or crosses zero. By classical [Duistermaat–van der Kallen](https://doi.org/10.1016/S0019-3577(98)80020-7), some positive seed q has CT R^q≠0. Every nonzero balanced coefficient on this face has radial exponent qλ/s, so r is automatically integral.

For algebraic coefficients all but finitely many rational primes give a unit CT R^q, integral coefficients, and p∤s. Therefore **for all sufficiently large primes p and every depth k≥1, G(P^(q p^k)) is nonzero, with the exact valuation in §1**. In particular it is enough to know vanishing on q p^k where p ranges over any prescribed infinite prime set and k≥1 may be an arbitrary function of p, for each q. For degree d, q can be restricted to a finite support-width bank: if the face is zero alone or one-sided including zero, q=1; if mixed, the prior [exterior norm bound](https://github.com/eliottcassidy2000/each-problem/commit/73233c7e2e20c7c86d9f834a662492f3f27c8fe6) gives q≤binom(M_-+M_+,M_-), where −M_-,M_+ are the extremes. This is at most binom(2d,d). The independently reviewed [width-two parabolic cutoff](https://github.com/eliottcassidy2000/proven-conjectures/commit/a932b80045181f0b0e8c3b2be50fd0b20f6021b7) improves q≤M_-+M_+ when min width=2 (and the coefficient recurrence handles min width=1). It is a bound on the *seed*, not the first ordinary Gaussian moment; it does not reinstate the archived false span-only ordinary cutoff.

For genuinely complex coefficients, the sparse vanishing hypothesis is a system of polynomial equations over Q with variables for the finitely many coefficients. Adjoin an inverse to the product of all coefficients to preserve the exact support. The ideal of all equations is finitely generated, and existence over C implies existence over the algebraic closure of Q by the Nullstellensatz. The same support then supplies a face with a detected seed as above, contradicting the sparse vanishing equations in an algebraic solution. This proves the support assertion over C. It is not a statement that an arbitrary transcendental coefficient has a p-adic valuation.

Finally if P is strictly one-sided, every charge in QP^m is nonzero for m>deg Q; hence G(QP^m)=0. This independently reconstructs Wilson's GMC(2) theorem (including zero-charge case without a separate factorial theorem) from the prime-power strengthening. Higher dimensions do not follow: the supporting-face step is specific to a single charge and the false GMC(3), GMC(4) cases are known. The prior S143 radial barrier is therefore bypassed by an arithmetic valuation, not by Laplace determinacy or positivity.

## 4. Cross-archive checks and scope

Three archived lenses: [Pochhammer Legendre/Hermite bridge S128c121](https://github.com/eliottcassidy2000/math/commit/dcdf9f46e70e0a1609fd11734c04e240c7b4459d) identified the decisive factorial coefficient shift. [Saddle collision S128c123](https://github.com/eliottcassidy2000/math/commit/ab43bdeb1ed78eec4231f28f317788181a52387a) warns that real asymptotic leading saddles can cancel; the lower face congruence isolates a coefficient without that assumption. [Klein S381](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) showed why seed bounds cannot be interpreted as ordinary initial moment cutoffs. The peer's [modular Hamilton residue lift](https://github.com/eliottcassidy2000/each-problem/commit/4aaf3ef23f348968adeaab85cf60a1e86ca4cf17) likewise distinguishes a finite residue observer from the actual integer lift; here factorial valuations certify the lift itself because the residual modulus grows with depth.

The exact replay below passes 126 normalized congruences, including primes dividing s, 34 saturating the asserted valuation bound. The proof is all-degree and all-depth; the computation is a control, not a premise. The main full-dimension-two breakthrough is explicitly attributed to Wilson's preprint. Review the strengthened congruence and sparse theorem before any filing in proven-conjectures.

```python
from math import gcd,factorial
from random import Random
rng=Random(143)
def mul(A,B):
 C={}
 for (a,b),r in A.items():
  for (x,y),s in B.items():
   k=a+x,b+y
   C[k]=C.get(k,0)+r*s
 return {k:v for k,v in C.items() if v}
def power(A,m):
 C={(0,0):1}
 while m:
  if m&1:C=mul(C,A)
  m//=2
  if m:A=mul(A,A)
 return C
def vp(n,p):
 if not n:return 999
 n=abs(n);v=0
 while n%p==0:n//=p;v+=1
 return v
checks=0;sharp=0
for ell in [(1,1),(1,2),(2,-1),(3,-1),(1,3)]:
 c,d=ell;s=c+d
 cases=[{(0,1):1,(1,0):2,(2,1):3,(1,2):-1},
        {(0,0):1,(1,0):3,(2,2):-1},
        {(0,2):1,(2,0):1,(1,1):-2,(3,3):1}]
 for _ in range(3):
  cases.append({v:rng.choice([-2,-1,1,2]) for v in rng.sample([(a,b) for a in range(3) for b in range(3)],4)})
 for P in cases:
  l=min(c*a+d*b for a,b in P)
  if l<0:continue
  F={v:u for v,u in P.items() if c*v[0]+d*v[1]==l}
  q=s//gcd(s,l);R0=q*l//s
  for p,k in [(2,1),(2,2),(2,3),(3,1),(3,2),(5,1)]:
   m=q*p**k;N0=R0*p**k
   if m>40:continue
   D=power(P,m)
   face=power(F,m).get((N0,N0),0)
   fac=factorial(N0)
   moment=sum(v*(factorial(a)//fac) for (a,b),v in D.items() if a==b)
   e=max(k-vp(s,p),0)
   assert (moment-face)%p**e==0
   if e and vp(moment-face,p)==e:sharp+=1
   if e:
    root=power(F,q).get((R0,R0),0)
    assert moment%p==pow(root,p**k,p)
   checks+=1
print(checks,'normalized face congruences;',sharp,'attain the valuation bound')

```
