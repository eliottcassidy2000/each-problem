# Transfer 321 / 5,047 — boxeph S47: CRT cross-term cancellation is exact in a conditional average, not a uniform frame bound

Source: [S47](https://github.com/eliottcassidy2000/math/commit/c9728ad77a2abb42abda46c43913db64abf28a65), certificate v2 with 1.8–51x measured factors and residual Cauchy–Schwarz cross loss. The preceding [S46 transfer](https://github.com/eliottcassidy2000/each-problem/commit/091972721299dce6801698ae6416532e4570adb6) removes that loss for each **fixed** frame by an exact ordered-current sweep. Here we resolve the CRT refinement in a different direction: a simple closed form for conditional owner cross means, with quantitative transversality for independent prime clocks, and an explicit obstruction to promoting it to a bound on every frame. This distinguishes arithmetic mean from adversarial height, rather than assuming away resonance.

## 1. Compress the invariant mean to one Bernoulli factor

Write B2(u)=u²-u+1/6 on 0<=u<1, extended periodically. For a reduced phase a/q (gcd(a,q)=1), averaging B2({wa/q}) over unit w modulo a common multiple P of q is exactly

    E B2({wa/q}) = mu(rad(q)) rad(q)/(6q²).

The formula includes q=1. Indeed the map of unit groups to modulus q is surjective with equal fibre size, and multiplication by a permutes the units of q. Möbius inclusion gives

    sum_{u unit mod q} B2(u/q)
       = sum_{d|q} mu(d) sum_{v mod q/d} B2(v/(q/d))
       = (1/(6q)) prod_{p|q}(1-p).

Divide by phi(q). This is a compact endpoint form of the invariant mean in [THM-892](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md). Each signed pair is weighted by this rational factor in the Q score; it does not need the whole frame average or a Fourier spectrum evaluation. In particular phases with large reduced denominators are damped, subject to local prime degeneracies. No uniform O(M) mean claim follows without controlling the endpoint multiplicities.

## 2. Conditional two-prime owner formula

Let e,f be distinct primes other than 7, and j/(7e),k/(7f) two labeled endpoints. Call an endpoint unsynchronized when e does not divide j (respectively f does not divide k); remove synchronized endpoints before applying the following theorem. These include the ordinary full-size primitive cups, but synchronized charge is not assumed zero.

For A=j f-k e, unsynchronized endpoints imply gcd(A,ef)=1. Keep w ≡ r mod7, r in 1..6, and let w be otherwise uniform over the units of 7ef (or any common multiple). Then the exact conditional Bernoulli kernel is

    T_r(A) =
      [ B2({Ar/7})
       - e B2({Ar e^{-1}/7})
       - f B2({Ar f^{-1}/7})
       + ef B2({Ar (ef)^{-1}/7}) ] / [ef(e-1)(f-1)].

The inverses here are modulo 7, not rational reciprocals. To prove, include-exclude over divisors d of ef. The frames w≡r mod7 and d|w are w=d(v0+7l) for v0≡r d^{-1} mod7 and l modulo ef/d. The multiplication formula for periodic B2 collapses the sum to (d/ef)B2({A v0/7}). Divide by the number (e-1)(f-1) of admissible frames. No approximations and no primality of A modulo 7 are needed. The analogous sum over all squarefree d|N works for any N coprime to 7; simply replace the four terms by sum mu(d)d B2({Ar d^{-1}/7}), denominator N phi(N).

Thus T depends only on A mod7, and the conditional owner cross covariance is read from only seven signed tooth masses each:

    u_c = sum_{j≡c mod7} eps_j, v_d = sum_{k≡d mod7} eta_k,
    E Cross/(4pi²) = (1/2) sum_{c,d} u_c v_d T_r(c f-d e) - sigma_e sigma_f/(12P²).

Here the cross is the bilinear contribution before the factor 2 of expansion; P is the common endpoint period, and sigma denotes per-owner net charge. The subtracted constant is from the nonzero-net owner correction in transfer 320. The simple explicit bound on the covariance part is

    |E Cov(H_e,H_f)| <= M_e M_f * (e+1)(f+1) / [12 ef(e-1)(f-1)],

where M_e,M_f are total absolute unsynchronized weights. This uses |B2|<=1/6. In particular for M_e=O(e), M_f=O(f), the conditional cross average is O(1), not O(ef). Synchronized endpoints (e|j or f|k) must be charged separately; composite overlapping owner clocks also require their actual reduced denominator. This is an average statement, not a per-frame transversality lemma.

## 3. Even coprime unsynchronized owners can have macroscopic cross at one unit frame

For primes e,f distinct from 7, let n_e=floor(e/4) and put +1 endpoints j=1,...,n_e and -1 endpoints j=3e+1,...,3e+n_e on the e clock. Do likewise on the f clock. These abstract owner banks are balanced and every endpoint is unsynchronized. They have distinct endpoints within each owner, no artificial coincident opposite charges. At w=1 (a unit), each signed staircase H_e lies in [0,n_e], with mean (3/7)n_e, and both H_e,H_f equal their peak throughout [1/28,3/7]. Therefore

    Cov(H_e,H_f) >= (11/28 -9/49) n_e n_f = (41/196) n_e n_f.

This is macroscopic as both primes grow. Yet the formula above bounds their conditional means uniformly. Concrete exact normalized w=1 cross values e,f=(11,13),(17,19),(41,43),(101,103) are 9897/7007,3124/833,2017810/86387,74305150/509747, respectively; the corresponding conditional unit-frame means at r=1 are -59/70070,773/4558176,-46/86387,30089/5199419400. This is a counterexample to inferring pointwise orthogonality just from coprimality and unsynchronized labels. We do not claim that the banks are actual R_s section endpoints; realizing them or bounding actual owner patterns requires additional occupancy structure.

In particular it is unsafe to remove the S47 Cauchy–Schwarz inflation from universal estimates on the basis of CRT average cancellation. This is distinct from the exact finite-frame current evaluation already obtained. The uniform plateau and bounded-ratio analysis remain open, not merely an assembly job.

## Three fresh archive lenses and active translations

* [All Gilbreath wheel shifts and Petersen seam](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-all-wheel-shifts-and-petersen-joint-seam.md): CRT produces a full variance profile, but the half-turn extremizer is a different assertion from the averaged value. The same distinction is operative here.
* [Coprime radix-divider exact reward lattice](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-coprime-radix-divider-exact-reward-lattice.md): exact endpoint-conditioned covariance needs the shared remainder as a named coordinate; our shared r mod7 is retained throughout Möbius decomposition.
* [BSD dihedral-pencil cross-ratio](https://github.com/eliottcassidy2000/math/blob/main/research/bsd-degree-twice-prime-dihedral-pencil-cross-ratio.md): named bad directions may persist even as a field grows. This is an analogy to retained bad frames, not an implication about the BSD conjecture.
* [Orbit-twisted moment cancellation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclotomic-phase-fields/orbit-twisted-moment-cancellation.md) keeps the exceptional permuted phase, consistent with conditioning on r instead of merging all frame classes. [MRB gcd-gluing translation](https://github.com/eliottcassidy2000/translations/blob/main/mrb-periodic-observer-gcd-gluing-to-cyclotomic-rank.md) likewise requires the common gcd to be marked.
* [51 arithmetic band edge and runner bound](https://github.com/eliottcassidy2000/numerology/blob/main/51/arithmetic-band-edge-and-runner-carrier-bound.md) contrasts the actual integer threshold with S47's measured 51x certificate inflation. Numeric echo only.
* Peer [joint stock modulo every Q coprime to 6](https://app.slack.com/archives/C0CR5PHT4LR/p1798194584468689) rigorously separates modular steering from exact height. The present result isolates the same distinction in Fourier frame space; conditional mean is not worst-frame control.

## Exact replay

16,212 primitive numerator / residue cases and 180 signed conditional owner checks, plus four explicit macroscopic-frame witnesses. All computations below use integers and Fractions. No floating point or Lean verification.

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import product
from random import Random
def B2(z):
 z=z%1;return z*z-z+F(1,6)
def kernel(e,f,A,r):
 out=F(0)
 for d,sgn in [(1,1),(e,-1),(f,-1),(e*f,1)]:
  out+=sgn*d*B2(F(A*r*pow(d,-1,7),7))
 return out/(e*f*(e-1)*(f-1))
def avg(e,f,A,r):
 P=7*e*f
 us=[w for w in range(r,P,7) if gcd(w,P)==1]
 return F(sum(6*(w*A%P)**2-6*(w*A%P)*P+P*P for w in us),6*P*P*len(us))
checks=0
for e,f in [(2,3),(3,5),(11,13),(5,11),(13,19)]:
 for r in range(1,7):
  for A in range(7*e*f):
   if gcd(A,e*f)!=1:continue
   assert kernel(e,f,A,r)==avg(e,f,A,r)
   assert abs(kernel(e,f,A,r))<=F((e+1)*(f+1),6*e*f*(e-1)*(f-1))
   checks+=1
print('exact kernel cases',checks)
def bank(e):
 n=e//4
 return [(j,1) for j in range(1,n+1)]+[(3*e+j,-1) for j in range(1,n+1)]
def direct_cross(e,f,E,G,w):
 P=7*e*f
 return F(sum(a*b*(6*(w*(j*f-k*e)%P)**2-6*(w*(j*f-k*e)%P)*P+P*P) for j,a in E for k,b in G),12*P*P)
def coeff(e,f,E,G,r):
 u=[0]*7;v=[0]*7
 for j,a in E:u[j%7]+=a
 for k,b in G:v[k%7]+=b
 return sum(F(u[c]*v[d],2)*kernel(e,f,c*f-d*e,r) for c in range(7) for d in range(7))
rng=Random(321)
for e,f in [(5,11),(11,13),(3,5)]:
 P=7*e*f
 for _ in range(10):
  E=[(rng.choice([j for j in range(7*e) if j%e]),rng.choice([-1,1])) for _ in range(8)]
  G=[(rng.choice([j for j in range(7*f) if j%f]),rng.choice([-1,1])) for _ in range(8)]
  for r in range(1,7):
   W=[w for w in range(r,P,7) if gcd(w,P)==1]
   assert coeff(e,f,E,G,r)==sum(direct_cross(e,f,E,G,w) for w in W)/len(W)
print('180 signed cross bank checks')
for e,f in [(11,13),(17,19),(41,43),(101,103)]:
 E,G=bank(e),bank(f);ne,nf=e//4,f//4
 v=direct_cross(e,f,E,G,1);assert v>=F(11,28)*ne*nf-F(9,49)*ne*nf
 a=coeff(e,f,E,G,1)
 print(e,f,'frame1',v,'mean',a)

```
