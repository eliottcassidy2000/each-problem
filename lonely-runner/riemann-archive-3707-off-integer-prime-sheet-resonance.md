# S275: bounded-away-from-integer prime resonance, and an exact rational-sheet filter

[Klein S275](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) correctly abandons unconditional uniform decay, but proposes a replacement absolute bound for w whose w/e_j ratios stay bounded away from integers. [S274 transfer](https://github.com/eliottcassidy2000/each-problem/commit/45b2b4f933437a7c879c834fc35f2a779d726ed8) had w=kd+1, too close to an integer ratio. The following stronger counterexample meets the new exclusion, with every positive core speed tending to infinity. No runner threshold is disproved.

## The two-sheet board

Take K=15 mod 840, K≥15, d a positive multiple of 420, and form
    C_d={0,d,2d,3d,4d,5d,d+1},   w=(K/2)d+1.
Core and full family are primitive since gcd(d,d+1)=1. All w/(ad), a=1,...,5, have limiting distance from the nearest integer at least 1/8, as K/2 changes by 420. w/(d+1) tends to K/2, a half-integer. For d≥100K all these distances exceed 1/10. The w values are prime infinitely often for each K: Dirichlet on w≡1 mod 210K, w=210K h+1, d=420h. For large such primes w is also coprime to 7 lcm(C_d excluding 0), since w>max(C_d).

Let E0 and EΦ denote the same full-sector and cubic-majorant correction as S274 (actual minus independent prediction). Put y={dx}, x=(i+y)/d and z={x+y}. Fast phases are 0,y,2y,...,5y; runner d+1 reads z; far phase is
    z + (K/2−1)y + iK/2    mod 1.
At fixed y, split i by parity. The two physical x grids have d/2 points, spacing 2/d, shifted after passing to z. For each sheet the z step integrand has no more than 15 intervals, determined by z-sector and far-sector boundaries, and absolute value at most 1. Each interval count differs from length by at most 2/d (cyclic intervals may split at zero; use intervals in [0,1)). Averaging the sheets and integrating y proves
    |E0−I0|≤32/d, |EΦ−IΦ|≤32/d,
with the two-dimensional integrals I retaining the far phase z+(K/2−1)y+r/2, r=0,1. This is a deterministic exact conditional-expectation estimate, not equidistribution of an unweighted list of endpoint phases.

Let α=K/2−1. The S274 tent primitive P gives the scaled torus coefficient αI by summing
    [P(αb+r/2−(s−j)/7)−P(αa+r/2−(s−j)/7)]/2
over the two sheets and the cells (a,b) of the fast core, each z-sector j and missing sector s; for coverage include only exactly-one holes, for Φ weight by ψ(N−1)−ψ(N). Every y endpoint has denominator dividing 420. At K=15 the exact coefficients are
    α I0 = 13189/1234800,
    α IΦ = 720157/622339200.
They recur at K=855 and all K=15 mod 840, by periodicity of P. Both are strictly positive. Hence for either coefficient c,
    w E = ((K d/2+1)/(K/2−1)) c + O(32w/d).
For each fixed K this grows linearly in d. As K→∞ through the stated progression choose arbitrarily large Dirichlet primes w with d≫K²; the conclusion survives with w/max(C_d)→∞. Even the stronger all-positive-speed off-integer condition and prime condition together fail to imply the proposed absolute constant. The O(sum e/w) envelope may still be useful, and these explicit small unscaled errors do not contradict the desired Φ cap.

## General q-sheet law and the sevenfold zero

More generally choose coprime positive K,q, q|d, w=(K/q)d+1>max(C_d), α=K/q−1. At fixed y split i modulo q. Each sheet has d/q points; the preceding argument gives error ≤16q/d between the one-dimensional exact correction and the q-sheet torus correction. The sheet offsets iK/q permute r/q. Hence the averaging operation on P is P_q(u)=q^-1 sum_r P(u+r/q).

Let B3(t)=t³−3t²/2+t/2 for 0≤t<1, extended periodically. For L=1/7, the tent primitive of S274 is
    P(u)=[2B3(u)−B3(u−L)−B3(u+L)]/6.
Indeed differentiation using B3'=3B2 gives the centered tent (or compare second derivatives and means); at u=0 the primitive is zero. The Bernoulli multiplication identity yields
    P_q(u)=[2B3(qu)−B3(qu−q/7)−B3(qu+q/7)]/(6q³).
This identity also follows by summing the cubic on the q intervals, so no Fourier convergence issues arise. The scaled coefficient α I is thus q^-3 times a finite rational table depending only on K−q modulo 420 and q modulo 7. In particular **7|q annihilates the entire two-dimensional far correction**, regardless of the fast mask. Geometrically each half-open sector of length 1/7 contains exactly q/7 of the equally spaced sheets for each z,y away from boundaries. This is a genuine all-order sheet filter, distinct from the false endpoint equidistribution heuristic. For fixed q and K this yields a bounded wE at 7|q, not an absolute bound independent of q or K. For q=2 a nonzero coefficient survives.

## Connections

- [89/−11 residue alias versus exact return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-alias-vs-exact-return/archive-notes.md), [archived six-mark torsion](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md): the exact shifted return is a rational sheet, rather than a single ratio near an integer. Prime checks alone do not remove it.
- [Fold, sampled branch and fixed-prime cover](https://github.com/eliottcassidy2000/numerology/blob/main/2/20261214-fold-and-sampled-collatz-cover-cross-index.md), [78557 archive](https://github.com/eliottcassidy2000/math/blob/93923c6c353001b5c689de061162db525f8ebad7/research/sierpinski-78557-unique-minimal-cover-and-five-candidate-barriers.md): the common object is a named residue bank and its discarded/retained phase, not a claimed implication to minimal Sierpiński number.
- [S232 lane slices to incidence cycles](https://github.com/eliottcassidy2000/translations/blob/main/carry/erdos-s232-lane-slice-to-incidence-cycle.md): keep the literal lane before recombination; here an even/odd fold is exactly the two cosets in the physical x grid.
- Peer [Boxeph S67 conductor energy](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) uses conditional expectation on a finite frame quotient to retain exact conductor support. P_q is the corresponding translation-invariant conditional expectation on the circle: only frequencies divisible by q survive, and multiples of 7 are already absent in the tent. This proves the filter directly, not via a variance heuristic.

## Replay

The exact rational script below evaluates q=2..8, showing vanishing for q=7, and the two-sheet constants at K=15,855. Direct original one-dimensional primitive evaluation at d=42,84,168 verifies the approximation; w=316,631,1261 respectively, signed wE_cover ≈ .470855,1.056150,1.998322, and wEΦ ≈ .074774,.103504,.152751. These small d values are controls, not the asymptotic proof or the prime subsequence. The primality infinitude uses Dirichlet as stated.


```python
from fractions import Fraction as F
from math import gcd
# use S274 definitions without execution, independently reproduce
L=F(1,7)
def cells(C):
 b=sorted({F(0),F(1)}|{F(j,7*a) for a in C if a for j in range(1,7*a)})
 for a,b in zip(b,b[1:]):
  y=(a+b)/2
  yield a,b,sum(1<<j for j in {int((c*y%1)*7) for c in C})
def P(z):
 x=z%1
 if x<=L:return L*x-x*x/2-L*L*x
 if x<=1-L:return L*L/2-L*L*x
 return L*L/2+(x-(1-L))**2/2-L*L*x
def phi(n):return F(252-168*n+47*n*(n-1)-5*n*(n-1)*(n-2),252)
def coeff(K,q):
 a0=ap=F(0); alpha=F(K,q)
 for a,b,mask in cells(range(6)):
  for j in range(7):
   n=mask|(1<<j);m=7-n.bit_count()
   for s in range(7):
    if n>>s&1:continue
    z=sum(P(alpha*b+F(r,q)-F(s-j,7))-P(alpha*a+F(r,q)-F(s-j,7)) for r in range(q))/q
    if m==1:a0+=z
    ap+=(phi(m-1)-phi(m))*z
 return a0,ap
for q in range(2,9):
 for K in range(6*q,6*q+q):
  if gcd(K,q)==1:
   print(K,q,*coeff(K,q))
def B2(x):
 x=x%1;return x*x-x+F(1,6)
def gp(s,x):return (B2(x-F(s+1,7))-B2(x-F(s,7)))/2
def actual(C,w):
 ec=ep=F(0)
 for a,b,mask in cells(C):
  N=7-mask.bit_count()
  if N:
   z=sum(gp(s,w*b)-gp(s,w*a) for s in range(7) if not(mask>>s&1))
   if N==1:ec+=z
   ep+=(phi(N-1)-phi(N))*z
 return ec/w,ep/w
for K in (15,855):
 c=coeff(K-2,2)
 print('period K',K,c)
 assert c==coeff(13,2)
for d in (42,84,168):
 K=15;C=[0,d,2*d,3*d,4*d,5*d,d+1];w=K*d//2+1
 a,b=actual(C,w)
 print('exact d,w',d,w,'errors',a,b,'scaled',float(w*a),float(w*b))
 assert abs(a-coeff(K-2,2)[0]/F(K-2,2))<=F(32,d)
 assert abs(b-coeff(K-2,2)[1]/F(K-2,2))<=F(32,d)

```
