# Transfer 2331 — fourth-moment sector gate: exact active-root tests and all staged rows

## Scope and priority

Read [codex June20 S59](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53049-L53106) and [true-wide gate script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_truewide_bonferroni4_gate_codex_s59.py). There are six inner sectors; p_t is the mass that exactly t are missed. Standard fourth-order Bonferroni U_4=p_0+p_5+5p_6 fails on some AP rows, leading to the proposed separate true-wide gate. The [parallel six-piece moment-envelope proof](https://github.com/eliottcassidy2000/each-problem/commit/058eb6e5f8e2d55c8cdb0a42ee5f8dc4d9eff56f) appeared during our independent calculation; credit that correction. We add a precise **three-inequality active-root certificate**, exhaustive all-row (not merely true-wide) audits of the source boxes, an expanded width20 bank, and a separate primitive width35 switch witness. This is finite source-specific progress rather than a new general moment LP theorem or a solution of LRC14.

## 1. The six-piece sharp upper bound

For M∈{0,...,6} with law p, suppose only S_r=E binom(M,r), r=0,...,4, are retained. The maximum compatible p_0 is the minimum expectation of a polynomial q of degree≤4 satisfying q(0)≥1 and q(t)≥0 for t=1,...,6 (finite LP duality). Rescale by q(0) to impose equality; the feasible polyhedron of dimension4 is pointed, since a line direction would vanish at 0,...,6 and have degree≤4. Bounded optimal objective is attained at a vertex. Four linearly independent active constraints then give four distinct roots, by Vandermonde. The polynomial is normalized quartic with positive leading coefficient; its negative intervals must have no intervening integer point, so its roots are two disjoint consecutive pairs. Exactly these six possibilities remain:

| roots | expectation minus p_0 |
|---|---|
| 1234 | p_5+5p_6 |
| 1245 | p_3/10+p_6 |
| 1256 | (p_3+p_4)/5 |
| 2345 | (p_1+p_6)/5 |
| 2356 | 2p_1/9+p_4/45 |
| 3456 | p_1/3+p_2/15 |

The second gate is especially economical:
```
U*=p_0+p_3/10+p_6 = 1−S_1+S_2−(9/10)S_3+(3/5)S_4.
```
It is an unconditional upper bound for any six-sector distribution, whether or not optimal. The correction of coefficients does not require knowing moments5 or6.

## 2. Exact active-vertex test and explicit extremizer

The kernel of the five moment reads through degree4 is spanned by the finite-difference vectors
```
v=(1,−5,10,−10,5,−1,0),
w=(0,1,−5,10,−10,5,−1).
```
They annihilate each polynomial of degree≤4 and the rank is5 by Vandermonde. To give equality for roots1245, the maximizing primal law must be supported on {0,1,2,4,5}, by complementary slackness, so it must kill p_3 and p_6. The unique adjustment is add (p_3/10+p_6)v+p_6 w. The resulting law has masses
```
p'_0=p_0+p_3/10+p_6,
p'_1=p_1−p_3/2−4p_6,
p'_2=p_2+p_3+5p_6,
p'_3=0,
p'_4=p_4+p_3/2−5p_6,
p'_5=p_5−p_3/10+4p_6,
p'_6=0.
```
Thus **1245 is optimal iff**
```
p_1 ≥ p_3/2+4p_6,
p_4+p_3/2 ≥ 5p_6,
p_5+4p_6 ≥ p_3/10.
```
These are necessary and sufficient, even at ties. If strict, the primal has positive remaining masses at1,4,5; the full six-candidate comparison disambiguates any other possible tie. The other candidates have their own two-missing-site finite-difference pivot. This is an exact test on literal distributions, not a guarantee that real runner profiles always satisfy the tests.

## 3. Full staged source boxes including AP and boundary

All primitive anchored rows with k total sites and max≤B, not simply the source's second-largest>14 stratum, were enumerated by a shared exact wall bank 7 lcm(1,...,18)=85,765,680, 714 open atoms. For each full-wall atom and each subset of positive speeds, union the six-bit hit mask, add integer atom length to its missed-count histogram. Check gcd1, the named k and B; multiply by integer denominators to compare all six objective values and the cap. Direct root-optimal comparisons and independent exact per-row replay agree:

| k | B | primitive rows | original U_4 cap failures | U* cap failures | max U* | maximizing row without anchor |
|---:|---:|---:|---:|---:|---|---|
|8|18|31,788|2|0|2633/7350|1,...,7|
|9|18|43,749|2|0|3259/7350|1,...,8|
|10|16|11,440|1|0|37/70|1,...,9|
|11|15|3,003|0|0|26603/44100|1,...,10|
|12|15|1,365|0|0|29287/44100|1,...,10,12|

In all **91,345** primitive rows the unique active root is 1245 according to the independent exact replay, with no cap equalities. The caps are 2243/5880,1979/4004,55/91,66/91,6/7 respectively. The independent replay also extended k8 and k9 to B20 (77,400 and125,925 primitive rows), still zero alternate minimizers, zero cap excesses, unchanged maxima. This wider bank contains the preceding smaller boxes and is not counted as an additional disjoint census.

For AP9 specifically old U_4=1621/2940>1979/4004, but U*=3259/7350<1979/4004. Thus **the finite AP-versus-true-wide separation is unnecessary at this degree after changing the dual**. Arithmetic remains exact; no decorrelation assumption.

Replay pseudocode (finite integer operations, executable Python):
```python
from math import gcd,lcm
from itertools import combinations
from functools import reduce
Bmax=18; D=7*lcm(*range(1,Bmax+1))
wall=sorted({j*(D//(7*e)) for e in range(1,Bmax+1) for j in range(7*e+1)})
atoms=[]
for a,b in zip(wall,wall[1:]):
    assert a<b
    row=[0]+[(1 << s)>>1 for e in range(1,Bmax+1)
             for s in [((7*e*(a+b))//(2*D))%7]]
    atoms.append((b-a,row))
roots=[(1,2,3,4),(1,2,4,5),(1,2,5,6),(2,3,4,5),(2,3,5,6),(3,4,5,6)]
from math import prod
caps=[(2243,5880),(1979,4004),(55,91),(66,91),(6,7)]
from fractions import Fraction
for (k,B),(cn,cd) in zip([(8,18),(9,18),(10,16),(11,15),(12,15)],caps):
    count=fail=0; vmax=0
    for E in combinations(range(1,B+1),k-1):
        if reduce(gcd,E)!=1: continue
        count+=1; h=[0]*7
        for length,row in atoms:
            u=0
            for e in E:u |= row[e]
            h[6-u.bit_count()]+=length
        assert sum(h)==D
        q=[Fraction(sum(h[t]*prod(r-t for r in R) for t in range(7)),
                    D*prod(R)) for R in roots]
        assert q[1]==min(q) and q.count(q[1])==1
        assert q[1]<Fraction(cn,cd)
        fail+=q[0]>Fraction(cn,cd)
        vmax=max(vmax,q[1])
    print(k,count,fail,vmax)
```
Our faster direct implementation computed all subset masks simultaneously at each atom via removal of the least bit; the independent replay used a distinct exact path.

## 4. Primitive width35 counterexample to universal active root

E={0,1,8,9,16,17,30,35} has gcd1 and second-largest30>14. Its exact full wall denominator is599760 with672 open atoms. Profile:
```
p=(3973/119952,22651/85680,226819/599760,26777/99960,
   25289/599760,1/98,1/245).
```
The third active-root inequality fails:
p_5+4p_6−p_3/10=−257/999600.
Indeed U_1234=7645/119952<U_1245=1411/22050, and all other four candidates are larger. The width35 obstruction was independently verified. This is a second actual primitive true-wide witness, complementary to the [parallel width40 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/058eb6e5f8e2d55c8cdb0a42ee5f8dc4d9eff56f), with no minimality claim. Both values still pass the sector cap. Thus U* remains valid everywhere but is not universally sharp. A universal proof of the upper cap via the six-piece envelope still requires real runner bounds; matching four moments alone supplies no such bound.

## 5. Transfer lenses

[Five-moment Hofstadter omission](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/erdos422-hofstadter-q-five-moment-omission-certificate.md) uses a different consecutive-root polynomial to improve Bonferroni in a lower-bound setting. [Sharp two-moment entropy](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/weil-crypto133-two-moment-entropy-frontier.md) constructs explicit primal extremizers rather than only a dual guarantee. [Keller simplex null moments](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-3303-keller-simplex-null-moments-force-a-boundary-collision.md) illustrates the separate burden of actual realizability after a moment identity, not a transfer of its geometry. [Sharp thinned-occupancy moment interval](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/heraclitus-erdos422-sharp-thinned-occupancy-moment-interval.md) also has a parameter-dependent optimal root family. Here the three literal inequalities characterize the switch for arbitrary six-sector histograms.

Open: can the exact physical phase bank prove one of the six upper bounds is below the cap for every primitive row, without an endpoint cutoff? Neither the finite staged checks nor optimality of the moment dual gives such a theorem.
