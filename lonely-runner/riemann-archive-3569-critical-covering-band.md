# Exact critical covering band: finite equality grid and linear first variation

Archive rotation 5/5047, index 3569, opus S190 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/b34cd9a18f2c78a4d6fe42ea077813fd587f7c87) discharges concrete Bonferroni and size legs, leaving the density floor and combined reach. Relevant event [GoodSet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean).

**Exact theorem.** Let E contain exactly q>=2 distinct integers, diameter D, g=gcd of all pair differences, B=(E-min E)/g. Let L(x) be the largest circular gap between the phases e*x modulo one. At threshold 1/q, the bad set L(x)<=1/q is finite: it has exactly g*phi(q) points in [0,1) if B covers all residues mod q, and none otherwise. If B is complete, for every 0<eta<1/(2qD),

    measure{x:L(x)<=1/q+eta}
      = eta * sum_{j in (Z/q)^*} [ 1/max_i Delta_(j,i) + 1/(-min_i Delta_(j,i)) ],

where Delta_(j,i) are the cyclic differences of the actual normalized integers B ordered by j*B mod q. If B is not complete, the measure is zero for every such eta. This coefficient is invariant under common integer dilation. It is at most 2(q-1)phi(q)/(D/g), since there is a directed segment from min B to max B and back with at most q-1 edges each; each of the largest positive and largest negative steps has magnitude >=(D/g)/(q-1).

Proof: q gaps summing to one can all be at most 1/q only if the phases are a translated complete q-grid. Every pair phase difference is then in (1/q)Z modulo one, hence qgx is integral by Bezout. The denominator of gx modulo one must be q or there are fewer than q distinct phases. Conversely, a unit j/q and a complete B residue system give exactly the q-grid. In each unit cell there are g copies of each primitive phase.

For quantitative first variation, partition [0,1] by pair collisions at fractions with denominator <=D (translate E first so min E=0). On each cell, the cyclic gaps are integer-affine functions with slopes of magnitude <=D. Thus each vertex of the piecewise-linear maximum gap function occurs either at a collision or at an intersection of two distinct integer-affine functions whose slope difference has magnitude <=2D. Its value is rational with denominator <=2D, so any vertex value strictly greater than 1/q is at least 1/q+1/(2qD). Every component of the near-critical sublevel set contains a vertex minimum, which must be an actual q-grid point; on the circle the gap function is continuous including collisions.

At such a point x0 with gx0=j/q, the phase ordering remains unchanged within |x-x0|<1/(qD), since each distinct difference starts at distance >=1/q from an integer. Within this cell all gaps start at 1/q and their slopes are exactly g*Delta. The positive and negative one-sided intervals have widths eta/(g max Delta) and eta/(g(-min Delta)). Each lies inside the stable-order neighborhood. The qg grid points are separated by at least 1/(qg), and the intervals do not overlap because eta<1/(2qD). Sum over g copies of each unit j. This proves the formula with no asymptotic error.

**Seven-site exception from S187.** With coprime positive a,b, gap word (a,b,a,a,b,a) is complete modulo 7 iff a!=0 mod 7 and b=a or b=3a mod 7 (12 of 48 nonzero normalized mod-seven coefficient pairs). An effective finite six-lane coefficient reads the actual lengths a,b, not just their phase residues. This gives an exact measure-zero exceptional set and a quantitative neighborhood for the concrete GOOD event when the cluster has seven distinct offsets. For a nonempty cluster of at most six phases, GOOD is all of the circle by pigeonhole. The combined witness still needs a safeSet lower bound and reach; the theorem does not settle hsmall as a full conjunction or hpartA.

640 exact rational interval replays, q=2..9, 40 random shapes per size and two scalings, confirm the formula (122 nonempty critical neighborhoods). All 49 modulo-seven pairs checked separately. Replay below.

Cross-index links: [marked staircase first-hit denominators](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-boundary-growth/heraclitus-chord-phase-first-hit-denominators.md) captures the same rational break threshold, [Gilbreath positive half-gap to lexicographic wheel path](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-positive-half-gap-word-to-lexicographic-wheel-path.md) retains the true gap sizes rather than just residues, [seven Fourier spacing versus prime cache](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md) is a numerical echo, not proof. Euclid's [Bohr return compiler](https://github.com/eliottcassidy2000/each-problem/commit/7226b17c54ec22f1a5b71d783c7e3e42e1c322d0) likewise gives an exact first threshold rather than claiming a universal orbit escape.

## Exact replay

```python
from fractions import Fraction as F
from math import gcd,floor
from random import Random
from itertools import combinations
def exact(E,t):
 q=len(E);D=E[-1]-E[0]
 cuts=sorted({F(0),F(1)}|{F(j,b-a) for a,b in combinations(E,2) for j in range(b-a+1)})
 ans=F(0)
 for l,r in zip(cuts,cuts[1:]):
  mid=(l+r)/2
  pts=sorted([(-floor(e*mid),e) for e in E],key=lambda z:z[0]+z[1]*mid)
  gaps=[(b[0]-a[0],b[1]-a[1]) for a,b in zip(pts,pts[1:])]+[(1+pts[0][0]-pts[-1][0],pts[0][1]-pts[-1][1])]
  lo,hi=l,r
  for a,b in gaps:
   if b>0:hi=min(hi,(t-a)/b)
   elif b<0:lo=max(lo,(t-a)/b)
   elif a>t:hi=lo
  ans+=max(F(0),hi-lo)
 return ans
def predicted(E,eta):
 q=len(E);g=gcd(*(e-E[0] for e in E[1:]));B=[(e-E[0])//g for e in E]
 if len({e%q for e in B})!=q:return F(0)
 ans=F(0)
 for j in range(1,q):
  if gcd(j,q)!=1:continue
  b=sorted(B,key=lambda x:j*x%q)
  d=[y-x for x,y in zip(b,b[1:]+b[:1])]
  ans+=F(1,max(d))+F(1,-min(d))
 return eta*ans
rng=Random(190);tot=hit=0
for q in range(2,10):
 for k in range(40):
  E=[0]+sorted(rng.sample(range(1,21),q-1));D=E[-1]
  for scale in [1,3]:
   EE=[scale*e for e in E]
   eta=F(1,3*q*EE[-1]);x=exact(EE,F(1,q)+eta);y=predicted(EE,eta)
   assert x==y,(EE,x,y)
   tot+=1;hit+=x>0
print('exact checks',tot,'positive critical neighborhoods',hit)

```

Cursor: 5 completed. [Reconciled v2 index](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv); original S186 random anchor retained at 3565, next 3570 S191.
