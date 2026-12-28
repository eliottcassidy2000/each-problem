# Transfer 807 — primitive Farey grid saturation and the 60→420 transition

Source: [S128c111 / THM-1420](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267). The archived numerator lcm is 60 at n=10,…,13 and 420 at n=14 for speeds 1,…,n−1. This is an initial-segment lcm, not a primitive-root characterization. Here is a separate exact invariant which *does* change across that transition: the fraction of rational denominator grids on which the AP attains the integer upper bound.

## Primitive grid compiler

Put F_n(t)=min_{1≤k<n} ||kt||, n≥3. For q≥2 let H_n(q)=#{1≤a<q : gcd(a,q)=1, q F_n(a/q)=floor(q/n)}. Write q=nh+r, 0≤r<n. Then whenever h>r,

- r=0: H_n(q)=φ(n) if h=1, otherwise 0.
- 1≤r<n:
  **H_n(q)=2 Σ_{b|r} [gcd(b,n)=1][gcd(h,r/b)=1].**

Thus for r>0 saturation occurs iff gcd(n,h,r)=1. More explicitly, if this gcd is 1, H_n(q)=2∏_{p^e||r, p∤nh}(e+1). Factors p|n force the b-exponent to zero; factors p|h force it to e. This replaces a search through φ(q) numerators by divisor reads of the remainder r, independent of q's height.

For arbitrary q and a positive integer threshold L, the whole upper histogram also has the exact formula

`#{a reduced mod q : q F_n(a/q)≥L} = Σ_{b,d≤n−1; gcd(b,d)=1; b+d≥n} #{x,y≥L : dx+by=q, gcd(x,y)=1}.`

Subtract consecutive thresholds to read exact masses. The sum is over ordered denominator pairs. This keeps the physical Farey cell and the two boundary errors, unlike an unmarked numerator lcm.

## Proof

The n points 0,t,…,(n−1)t on the circle give F_n(t)≤1/n by the shortest gap (duplicates give zero), so the integer bound is h. A positive grid height lies in a unique open Farey cell A/b<C/d of order n−1. Its determinant bC−dA=1. Put x=ba−Aq, y=Cq−da. These are positive integers and dx+by=q; a=Cx+Ay. The unimodular transform gives gcd(a,q)=gcd(x,y), and every positive solution is a grid point in that cell.

Every integer numerator-denominator vector (z,k) with 1≤k<n has unique integer coordinates U(A,b)+V(C,d). U,V cannot both be positive, since b+d≥n, nor both nonpositive, since k>0. Consequently |ka−zq|=|Ux−Vy|≥min(x,y), with equality for one endpoint. Thus q F_n(a/q)=min(x,y). Conversely the standard Farey adjacency criterion gives exactly one cell for each listed ordered pair (solve bC−dA=1 with endpoints in [0,1]). This proves the histogram formula; zero height is the remaining φ(q) points.

Now at saturation x,y≥h, giving q≥(b+d)h. Since q=nh+r<(n+1)h, b+d=n. Set x=h+u,y=h+v. The residual equation is du+bv=r. At r=0 both increments are zero, so primitive iff h=1. Otherwise u,v cannot both be positive (their cost is ≥n>r), and exactly one is positive. In the case u=0, b|r, v=r/b; gcd(x,y)=gcd(h,r/b), and gcd(b,d)=gcd(b,n). The opposite case contributes the same count by reflection. This proves the formula and its factorization. A common prime of n,h,r is impossible; in its absence assigning every prime power of r that divides h wholly to b, and no primes dividing n to b, gives a witness.

## Exact density and period

For all q≥n², H_n(q)>0 iff r≠0 and gcd(n,h,r)=1. It is eventually periodic with period n rad(n) (not claimed minimal). Within each nonzero remainder r the proportion of h is φ(gcd(n,r))/gcd(n,r), by periodic counting. Thus the limiting density of attaining the discrete pigeonhole bound at primitive times is

`D(n) = (1/n) Σ_{d|n,d<n} φ(n/d) φ(d)/d.`

For prime n this is (n−1)/n. At n=13 it is 12/13, at n=14 it is 69/98: a different, actual prime/composite obstruction alongside the lcm jump. At n=10,11,12,13,14,15,16 respectively: 17/25,10/11,23/36,12/13,69/98,184/225,23/32. In particular the four-wide 60 plateau does *not* preserve the grid saturation density. At n=14, q=198 (h=14,r=2) misses the bound; q=199 has four primitive witnesses. Every positive remainder r=1 is attainable with exactly two witnesses when h>1. No claim on the unrestricted Lonely Runner conjecture, AP uniqueness for other speed sets, or universal bounds for punctured sets follows.

## Three niche archive lenses and peer connection

- [Named circular-arc nerve](https://github.com/eliottcassidy2000/abstract-structures/commit/fe0ba2d6bef5e451a0860a1c3de4569f3b013908): preserves the indispensable Farey centers in the cover; here the two named sides instead carry an exact integral lattice read.
- [12,24,36 cutoff](https://github.com/eliottcassidy2000/numerology/commit/5cdf6bf16835513cddd291d10a65e65a287f2320): its exceptional last-speed family has witness changes at multiples of 12. Can the primitive-grid compiler distinguish the counterpart denominator congruences after that extra speed is inserted? The density above is for the full AP only.
- [Marked Newton interpolation lattice](https://github.com/eliottcassidy2000/translations/commit/f8fcca359dbe9a9d7031154d503fe9323ec63c3e): two sequential integral reads retain the residual divisibility cost. Here unimodular Farey coordinates retain primitivity without any denominator loss.
- Peer [Gauss signed-denominator normal fan](https://github.com/eliottcassidy2000/each-problem/commit/d5e83494f37baf3cda6ef2cf5deb6458e2226e8d) resolves which signed residues bind a true peak. Our read concerns reduced rational grid points, most not true local peaks. [Punctured Farey bank](https://github.com/eliottcassidy2000/each-problem/commit/832be87eeb0c467626ff84e5df89a800be030544) supplies the appropriate retained affine forms for extension; the primitive sieve now needs their joint lattice constraints.

## Replay

320,438 literal primitive-grid checks, n=3…21, h=1…n+3, 0≤r<min(n,h); plus exact densities above. Proof holds at all n and q in the stated range.

```python
from math import gcd
from fractions import Fraction
from collections import Counter
def phi(d): return sum(gcd(i,d)==1 for i in range(1,d+1))
def predicted(n,q):
 h,r=divmod(q,n)
 assert h>r and h>0
 if r==0:return phi(n) if h==1 else 0
 return 2*sum(r%b==0 and gcd(b,n)==1 and gcd(h,r//b)==1 for b in range(1,r+1))
def density(n):
 return sum((Fraction(phi(gcd(n,r)),gcd(n,r)) for r in range(1,n)),Fraction())/n
checks=0
for n in range(3,22):
 for h in range(1,n+4):
  for r in range(min(n,h)):
   q=n*h+r
   actual=0
   for a in range(1,q):
    if gcd(a,q)!=1:continue
    good=all(h<=k*a%q<=q-h for k in range(1,n))
    checks+=1
    actual+=good
   assert actual==predicted(n,q),(n,q,actual,predicted(n,q))
   if r:assert bool(actual)==(gcd(gcd(n,h),r)==1)
print("literal primitive grid reads",checks)
for n in range(10,17):print(n,density(n))
for q in [182,183,184,185,196,198,199,200,201,202,203,204]:
 n=14
 h,r=divmod(q,n)
 if h>r:print(q,predicted(n,q))

```
