# S269 transfer: every interaction order 3 through 12 can be the first visible marked resonance

Source [Opus S269](https://github.com/eliottcassidy2000/math/commit/679ba14098b7a18f6e243a9a9205b95d57d8165b), chronological index 3683. Proven infinite family of primitive divisor-complete charts; disproves any uniform pairwise-dominance bound and every fixed low support-order truncation below the constructed order. No LRC counterexample.

S269's empirical 47x/113x pairwise failures have an unbounded, exact higher-order hierarchy. For every m=2,...,11, all proper subsets of a marked (m+1)-tuple become independent in the large-scale limit, but its conditional deviation is a nonzero rational constant. Moreover every physical core/noncore gcd can be forced to be exactly one.

## Actual physical chart

Let g be a large positive integer multiple of Q=360360 and of the CRT modulus below. The eleven noncore speeds are

    W=(g+3, g²−2, g³, g⁴,...,g¹¹).
    v_m=sum_{j=1}^m W_j = 1+g+...+g^m,
    z=g¹²+1.

Take all W and the two core speeds v_m,z. All thirteen are distinct for g>=3. All W are noncore because their residues mod 30030 are 3,−2,0,...,0; both core speeds have residue1. The third W is a multiple of every integer2..14. Primitivity follows since any common divisor divides g and both 3,2. There is no speed1.

In fact choose g a multiple of

    L_m=lcm(Q, |P_m(−3)|, |A_m²−2B_m²|, 3¹²+1,65),
    P_m(X)=1+X+...+X^m,
    A_m=sum_{j even<=m} 2^(j/2),
    B_m=sum_{j odd<=m} 2^((j−1)/2).

The second resultant is nonzero by irrationality of sqrt2; P_m(−3)≠0. Any common divisor of v_m and g+3 divides P_m(−3); any common divisor with g²−2 divides A_m²−2B_m² via substitution. Since g is a multiple of these integers and v_m≡1 modulo g, both gcds equal1. For z use 3¹²+1 and 2⁶+1=65 in the identical argument. All remaining cross gcds with powers of g are visibly1. Hence the exact reduced-ratio covariance bound of S267 applies, and since even the smallest W grows like g, pair-covariance sum is O_m(g^(-m−1)).

## Exact bounded-coefficient relation language

Write relation coefficients as k_j for W_j, q for v_m, p for z, with absolute values <=K. Expand into a polynomial in g. Every coefficient has magnitude <=7K. If g>8K then a highest nonzero monomial dominates the entire lower part, so the polynomial must vanish identically. Its degree12 term forces p=0, each degree j>m forces k_j=0, and degree1 through m forces k_j=−q. The constant vanishes automatically. Conversely these are genuine relations.

Thus in the entire growing box of radius floor((g−1)/8), subject to strict g>8K, the only nonzero relations are multiples of the full marked support m+1. In particular all low-order pair and triple relation searches are empty when m>=3, even with coefficients growing linearly in g. The meet-in-middle replay checks exact box counts 2K+1 for K=1,2 at all ten depths.

## Haar limit and finite transfer

As before, conditionally couple t,{gt},...,{g¹²t} to independent Haar coordinates using their first, independent base-g digits. Each coordinate changes by <=1/g. In the independent model W phases are U_1+3T, U_2−2T, U_j thereafter; conditionally on T, these are independent Haar. The z phase U_12+T is also independent. The v_m phase is the sum of the first m W phases.

Any proper subset of this marked relation tuple is independent Haar; its linear map from the independent W coordinates is surjective (one omitted summand solves for the marked coordinate). The full tuple is not independent. This also proves independence for every proper marked support plus any of the unrelated W or z coordinates. The all-W-safe probability is a¹¹. Each single phase event incurs mismatch <=4 times the maximum circle displacement; summing over W costs at most64/g, and v_m costs at most4(m+1)/g because its actual phase is T+U_1+...+U_m. These bounds apply to every subset event and to the full core condition (z adds at most8/g). Thus with p_m^*=P(D_{v_m}|G_W) in the independent model,

    |eps_m(g) − eps_m(infinity)| <= (132+4m)/(g*a¹¹−64)

when the denominator is positive. No unproved exponential-sum estimate is used.

## Explicit interaction at every order

Write U_i uniform on [-1/2,1/2]. Let c_m=P(|sum_{i=1}^m U_i|<1/2). When all participating W are in their danger arcs, the sum phase is dangerous iff this central interval occurs: there is no wrap since m<=11 and the next interval center would be ±7.

The centered product expectation for the whole marked tuple is d^m(c_m−d), since every proper subset is independent. In the inclusion expansion of v centered against W safe, all lower participating support terms vanish; only the full m noncore term survives. Extra independent W factors cancel the normalization, so

    eps_m(infinity) = (-1)^m (c_m−1/7)/6^m.

The exact Irwin-Hall polynomial gives c_m = F_m((m+1)/2)−F_m((m−1)/2), with F_m(x)=1/m! sum_{j=0}^m (-1)^j binom(m,j) (x−j)_+^m.

| noncore interaction m | c_m | exact limiting epsilon |
|---:|---:|---:|
|2|3/4|17/1008|
|3|2/3|−11/4536|
|4|115/192|613/1741824|
|5|11/20|−19/362880|
|6|5887/11520|29689/3762339840|
|7|151/315|−53/44089920|
|8|259723/573440|177803/963158999040|
|9|15619/36288|−10435/365699432448|
|10|381773117/928972800|249062717/56171432824012800|
|11|655177/1663200|−417577/603404063539200|

All c_m>d. Choose the explicit g threshold in the replay to enforce error below |eps_m(infinity)|/2, while all cross gcds are exactly1. Hence the ratio of true |eps| to the pairwise covariance sum grows without bound, at least as a constant times g^(m+1); no universal fixed factor, 47 or113 or otherwise, works. For m11 the first nonzero marked interaction involves ALL eleven noncore rows. The limiting all-safe mass including both cores is a¹²(a−eps_m(infinity))>0, and the same coupling proves positivity at large finite g. This is an obstruction to the pairwise or bounded-support proof method, not to the conjecture.

## Fresh archive inputs

- [Affine slice before pure-cube reduction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/finite-field-monomial-collisions/affine-slice-before-pure-cube-reduction.md): specialize only after retaining actual monomial identities. Here polynomial leading-digit dominance prevents accidental finite-height relations before taking the Haar quotient.
- [Empirical Hensel split to exact hostile fiber](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s188-empirical-hensel-split-to-exact-hostile-fiber.md): a bounded observation misses an unbounded exact family. The CRT ray here pins all gcds and the only relation in a growing box rather than trusting an empirical relation histogram.
- [Pentanacci degree-six augmented polynomial](https://github.com/eliottcassidy2000/numerology/blob/main/6/1797959607643479-pentanacci-degree-six-augmented-polynomial.md): the finite geometric sum also satisfies (g−1)P_m(g)=g^(m+1)−1. The carry polynomial is a literal algebraic echo, not a transfer of the pentanacci recurrence.
- Peer Cauchy's S12 host-ranked support filter and S13 full unrooted-packing alias: exact lower-level counts can miss a named larger carrier. Peer Abel's reflection-fixed CLT has a negligible higher Walsh remainder in that specific model; this hierarchy demonstrates a different physical system where the entire marked bias occurs in a chosen higher order. No contradiction to that CLT.

## Replay

Ten CRT rays, all 220 core/noncore gcds checked, and exact relation counts in twenty coefficient boxes using independent meet-in-the-middle. Central probabilities are exact rational volumes. Finite error certificate is analytic.

```python
from fractions import Fraction as F
from math import comb,factorial,gcd,lcm,ceil
from itertools import product
from collections import Counter
Q=lcm(*range(1,15));P=30030;r=F(1,14);d=2*r;a=1-d
def central(m):
 def cdf(x):return sum((-1)**j*comb(m,j)*max(F(0),x-j)**m for j in range(m+1))/factorial(m)
 return cdf(F(m+1,2))-cdf(F(m-1,2))
def modbase(m):
 R1=abs(sum((-3)**j for j in range(m+1)))
 A=sum(2**(j//2) for j in range(0,m+1,2))
 B=sum(2**((j-1)//2) for j in range(1,m+1,2))
 R2=abs(A*A-2*B*B)
 assert R1 and R2
 return lcm(Q,R1,R2,3**12+1,65)
def make(m,g):
 W=[g+3,g*g-2]+[g**j for j in range(3,12)]
 v=sum(W[:m]);z=g**12+1
 return W,v,z
for m in range(2,12):
 p=central(m);eps=(-1)**m*(p-d)/6**m
 assert p>d and eps
 L=modbase(m)
 # enforce |eps_g-eps| < |eps|/2 by bound (132+4m)/(g*a^11-64)
 K=ceil((64+2*F(132+4*m)/abs(eps))/a**11)
 g=L*(K//L+1)
 W,v,z=make(m,g)
 assert len(set(W+[v,z]))==13 and gcd(*W,v,z)==1
 assert all(gcd(c,P)==1 for c in (v,z))
 assert all(gcd(w,P)>1 for w in W)
 assert all(gcd(c,w)==1 for c in (v,z) for w in W)
 assert all(any(w%i==0 for w in W) for i in range(2,15))
 assert F(132+4*m)/(g*a**11-64)<abs(eps)/2
 # Independent exact meet-in-middle relation census in coefficient boxes 1 and 2.
 V=W+[v,z]
 for K0 in (1,2):
  R=range(-K0,K0+1)
  A=Counter(sum(x*y for x,y in zip(V[:6],k)) for k in product(R,repeat=6))
  count=sum(A[-sum(x*y for x,y in zip(V[6:],k))] for k in product(R,repeat=7))
  assert count==2*K0+1
 print(m,p,eps,float(eps),'CRT modulus',L,'minimum bound g digits',len(str(g)))
print('PASS')
```
