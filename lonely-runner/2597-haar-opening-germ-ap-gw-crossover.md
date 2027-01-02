# Transfer 2597 — strict-Haar opening germ and AP/GW mass crossover

Actual S145 [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_borel_baire_haar_anyangle_codex_s145.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_borel_baire_haar_anyangle_codex_s145.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-borel-baire-haar-anyangle-carrier-codex-s145.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69914). The original strict/closed split at 1/14 distinguished the AP/GW boundary rows from other low-gap rows. Here we give the exact *opening derivative*, independent of the source's scalar Haar-zero read, and compute an exact crossover of the actual AP/GW mass functions.

## General opening law

For finite positive integer speeds V, write f(t)=min_v ||vt||, M=max f, and H(δ)=Haar{t:f(t)>δ}. This lower envelope is continuous piecewise-linear with slopes nonzero on every affine segment, so its maxima are finite and H is continuous piecewise-linear with knots among the heights of actual envelope kinks.

At a maximum t_i let u_i>0 be the incoming slope and −v_i<0 the outgoing slope. Then for all δ sufficiently close to M from below,

    H(δ)=(M−δ) Σ_i (1/u_i+1/v_i).

Proof: each maximum has a left affine segment of slope u_i and right segment of slope −v_i; at levels above the next strictly lower kink height L the two segments supply disjoint neighborhoods of widths (M−δ)/u_i and (M−δ)/v_i. All other regions have f≤L. Continuity extends the identity to δ=L. This is a literal marked support/active-slope formula and recovers the normalized limiting conditional distribution across maxima, with weights proportional to 1/u_i+1/v_i. For the symmetric half-domain, reflect interior maxima; a maximum at 1/2 is counted only once, with left/right slopes opposite. A finite strict open set has nonempty interior iff positive Haar mass; the archived phrase that nonempty open is stronger than positive measure in this finite-arc setting is thus an equality of predicates, not a strict implication.

### Exact enumeration without sampling

For a literal t=p/q in lowest terms, compute all v p mod q, their distances to multiples of q, and the minimum a. Among active v (distance a), the incoming derivative of the envelope is the *maximum* of their left tent derivatives, the outgoing derivative the *minimum* of their right derivatives. At an individual zero the derivatives are (−v,+v), at an individual half-peak (+v,−v), otherwise they coincide with ±v. An envelope kink occurs exactly when the two derived slopes differ. All possible kinks occur at fractions with denominator dividing 2v, v+w, or |v−w|, since the linear pieces have integer intercepts. **Include unreduced grid fractions and reduce them**, rather than discarding unreduced pairs. The latter shortcut missed the actual extra maximum t=24/125 in the 240-clock six-swap row, arising from denominator 240+10=250. This failure was caught and corrected by independent exact union checks.

## Exact germs of original S145 rows

H(δ)=K(M−δ) at L≤δ≤M:

| row | M | L | K |
|---|---|---|---|
|AP|1/14|1/15|23324/6435|
|GW 12→24|1/14|2/29|23324/6435|
|near 12→36|3/41|1/14|41/90|
|petal10→20|2/27|1/14|27/70|
|petal13→26|2/27|1/14|27/13|
|splice 10,12→20,24|2/27|1/14|27/70|
|splice 10,12→20,36|2/27|3/41|27/70|

The two tight rows have identical top germ, maxima at 1,3,5 over 14 and reflected, incoming/outgoing slopes (1,13),(5,9),(3,11). They first differ below δ=2/29: GW has an additional maximum 2/29 at 12/29 and its reflection, active slopes (5,24), so H_GW−H_AP=(29/60)(2/29−δ) on [1/15,2/29]. Petal10 and both two-swap rows share a germ, but their next kink heights separate some of the splices.

The **complete signed comparison** of AP and GW is unexpectedly not monotone. The difference H_GW−H_AP is:
- strictly negative for 0<δ<6791/167219;
- exactly zero at δ=6791/167219;
- strictly positive for 6791/167219<δ<2/29;
- identically zero on [2/29,1/2] (above 1/14 both vanish).

Proof: evaluate the original source's exact rational arc unions at all 30 distinct candidate kink levels of the two rows (including the 0 and 1/14 endpoints). The difference is linear on every intervening interval. Thirteen negative and fourteen positive levels are obtained, plus the three zeros 0,2/29,1/14. The unique change of sign is between 1/25 (difference −213/125125) and 1/24 (+11/3744); linear interpolation gives 6791/167219. Thus at small radius AP has larger strict mass, at intermediate radius GW does, then both agree at the top. Equal maximin is not dominance in safe measure.

## Extension to the unrestricted 75-row six-swap bank

Apply the opening theorem to each of the [75 rows through 2/25](https://github.com/eliottcassidy2000/each-problem/commit/83790ebfbcb30546d6efd110f920105f3edc7a6c). Summary:

| M | number | distinct K | minimum stability width M−L |
|---|---:|---:|---:|
|1/13|8|8|1/351|
|18/229|1|1|72/53357|
|19/241|3|1|76/59045|
|3/38|1|1|1/494|
|5/63|1|1|13/3339|
|25/313|2|1|11/11894|
|2/25|59|12|1/4075|

All eight tied minima at 1/13 are separated by their opening slopes: sorted values
    247/360, 86021/27720, 35503/6930, 77831/13860, 16003/2772, 20254/3465, 163033/27720, 81731/13860.
The exceptional non-AP founder with speed72 has the smallest germ derivative 247/360 (its half-turn maxima are 5/26 and 25/78); the even-AP+7 row has the largest 81731/13860. Conversely the 59 rows at 2/25 include a 40-fold tie at K=25/57. So slope is genuinely more informative at one level, not a universal decoder at all levels.

Full slope histogram for M=2/25:
    175/1482:2, 25/72:2, 25/57:40, 1775/2964:2,
    6575/10659:1, 3275/4284:1, 1000/1197:1, 1475/1656:1,
    8335/8568:1, 25/24:3, 214275/120428:1, 25/12:4.

### Replay

Exact code below computes the germ on any positive integer row. Use the seven named S145 rows and the complete 75-row bank from the linked proof. 131,933 candidate times were examined in total. For each of all 82 rows independent execution of the original S145 interval union code confirmed the opening law exactly at (M+L)/2, (2M+L)/3, and L (246 checks). This independent verification caught the missing unreduced-denominator problem described earlier.

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
from collections import defaultdict
def germ(V):
 D={2*v for v in V}|{a+b for a,b in combinations(V,2)}|{abs(a-b) for a,b in combinations(V,2)}
 ts={(0,1),(1,2)}
 for q in D:
  if q:
   for p in range(1,q//2+1):
    g=gcd(p,q);ts.add((p//g,q//g))
 levels=defaultdict(list)
 for p,q in ts:
  zs=[v*p%q for v in V];a=min(min(z,q-z) for z in zs)
  L=max(-v if z==0 or 2*z>q else v for v,z in zip(V,zs) if min(z,q-z)==a)
  R=min(v if 2*z<q else -v for v,z in zip(V,zs) if min(z,q-z)==a)
  if L!=R: levels[F(a,q)].append((F(p,q),L,R))
 M=max(levels);nextM=max(z for z in levels if z<M);K=0
 for t,u,v in levels[M]:
  if t==F(1,2):K+=F(2,u)
  elif t!=0:K+=2*(F(1,u)-F(1,v))
 return M,nextM,K,levels[M]
```
For the AP/GW comparison, compute the source's strict Haar mass at the union of their candidate level banks (include all max-gap values at the same rational grid and level zero). Linear interpolation on consecutive levels gives the stated exact crossover.

Three archive lenses: [first supporting ledger](https://github.com/eliottcassidy2000/math/commit/476d846f89d7de3db0942eb86258582da710f367), [moving deadline clipping](https://github.com/eliottcassidy2000/math/commit/a59f1469643077faec9e53b117d033eab99e8874), [physical pair tariffs](https://github.com/eliottcassidy2000/math/commit/34f32bd11c4e4d4eef4ff6719934f6449c550ab0). The new observable is the local germ of a physical Haar front, including exactly which endpoint slopes carry it. This is a finite-bank result and a general elementary identity, not a classification of all LRC14 boundary-only rows.
