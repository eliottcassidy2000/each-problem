# Goddyn–Wong full high-clearance and maximizing phase law (transfer 582)

Source [opus July19 S409 trichotomy, proof-shaped gate and referee](https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943). The value trichotomy has already been established in repo work and Goddyn–Wong's result; see [prior full GW rail maximum and attribution](https://github.com/eliottcassidy2000/each-problem/commit/846afb4c392a71e2e71af2e1fd0785360b408c12). New output: precise complete phase-level sets and *all* maxima by a direct ghost inverse argument, in particular no off-grid maxima in the gated case. Builds [transfer579](https://github.com/eliottcassidy2000/each-problem/commit/070df6d548d043e17867a19f94642df64229faa7).

Let g>=4, V={1,...,g−1,g+1,2g}. For each M>1/(g+2), all phases with min_{v in V}||vt||>=M, modulo reflection, are exactly
    t=(r−f)/g,  u=r^(-1) mod g in {2,3},
    gcd(u,g)=1,
    M/2<=f<=(1−gM)/u.
If an interval is empty, omit it. Its maximum is 2/(2g+u), attained only at f=1/(2g+u). Consequently:
* g odd: maximum 1/(g+1), only reflected phase t=g/[2(g+1)] (r=(g+1)/2).
* g even, 3 does not divide g: maximum 2/(2g+3), one reflected phase from u=3 (r inverse of 3).
* 6 divides g: maximum 1/(g+2), with *exactly* the unit numerators t=a/(g+2), modulo reflection or all phi(g+2) phases before reflection.

Proof: Suppose M>=1/(g+2). By the core packing [1..g−1], M<=1/g. Let f=||gt||. If f>=M, all [1..g+1] have clearance >=M, so M<=1/(g+2). If equality holds in that packing, g+2 consecutive orbit points are precisely an evenly spaced grid; hence t=a/(g+2), gcd(a,g+2)=1.

Otherwise f<M. As in transfer579, reflect to t=(r−f)/g. If gcd(r,g)>1, the speed g/gcd(r,g) has clearance f/gcd(r,g)<M. Thus r is a unit. Nonzero f follows from 2g in V. For u its inverse in [1,g−1], the exact core clearance (1−uf)/g results from all b_j=jr mod g being distinct 1..g−1, and f<1/g. The doubled ghost gives 2f>=M (indeed 2f<1/2 for g>=4). Therefore M<=2/(2g+u), which forces u<4 under M>1/(g+2), and u<=4 at equality.

The u=1 branch is forbidden even at equality: r=1 and (g+1)t has displacement (1−(g+1)f)/g from its neighboring integer. Since M/2<=f<M, this absolute displacement is <M: 1−(g+1)M/2<gM by M>=1/(g+2), g>3, and (g+1)M−1<gM. This contradicts the added speed g+1.

Conversely for u=2,3 coprime to g, r is one of (1+kg)/u with 1<=k<u. For f in the displayed interval at M>1/(g+2), f<2/[u(g+2)] and f<M (because (1−gM)/u<M for u>=2). Then the core and 2g meet the threshold; the g+1 speed has fractional displacement (r−(g+1)f)/g modulo one. It lies between (g+1)/(u(g+2)) and (u−1)/u+1/(ug), and both distances to 0 and 1 are at least 1/g (for g>=4 and allowed units u=2 or3). Thus g+1 is harmless. This proves interval sufficiency. The exact core/far intersection gives the listed peak; u2 peak is strictly larger than u3, so all winning phases identified. For g odd, t=(r−1/(2g+2))/g=(g+2)/(2(g+1)); modulo reflection this is g/[2(g+1)] as stated. For g divisible6, u2,3,4 all nonunits, u1 excluded, so any equality phase must have f>=M and be an evenly spaced unit grid. Every such unit time works because all V-speeds are nonzero mod g+2. QED.

This also gives sharp high-level window lengths for each u:
    |I_u(M)|=((1−gM)/u−M/2)/g
in reflected clock time, if positive. Different available u charts cannot overlap modulo reflection: gt's shorter oriented gap selects r uniquely. Hence total uniform phase mass above a level M>1/(g+2) is twice the sum of these lengths (endpoints have zero mass). Unlike a bare gate for one candidate time, this is a complete physical phase classification.

## Exact replay
387,625 reduced phase checks for 4<=g<=60 and q<=4g+6, all 244 high phases match the formula and every predicted high phase is real.

```python
from math import gcd
from fractions import Fraction as F
checks=hi=0
for g in range(4,61):
 V=list(range(1,g))+[g+1,2*g]
 for q in range(2,4*g+7):
  for a in range(1,q):
   if gcd(a,q)!=1: continue
   z=g*a%q; f=min(z,q-z); a0=q-a if 2*z<q else a
   u=0
   if f:
    r=(g*a0+f)//q
    if gcd(r,g)==1: u=pow(r,-1,g)
   value=min(min(v*a%q,q-v*a%q) for v in V)
   pred=min(F(q-u*f,g),2*f) if u in (2,3) else 0
   high=value*(g+2)>q; ph=pred*(g+2)>q
   assert high==ph
   if high:
    assert value==pred
    hi+=1
   checks+=1
print(checks,hi) # 387625 244
```

S409 W1's exact integer power comparison certifies only a finite rational grid when theta is nonintegral; actual intersection times generally algebraic or transcendental. [Transfer581](https://github.com/eliottcassidy2000/each-problem/commit/9c57c6d52f8083f9d00e3718afea674b468ef392) uses genuine interval coverage instead. Cross-topic: [Gauss's same-named two-comb component bound](https://github.com/eliottcassidy2000/each-problem/commit/82ff7ed6c6d1b9e17b4f0575061254bb8eaf0a55) also distinguishes connected physical intervals from a finite address bank. No unrestricted LRC proof follows.
