# S155 — Exact periodic taut-vertex compiler for every AP one-hole replacement

Source [actual S155 commit](https://github.com/eliottcassidy2000/math/commit/27ef57a131caad31e1a6820d93bab1d5ebff8035) and [taut bridge code](https://github.com/eliottcassidy2000/math/blob/27ef57a131caad31e1a6820d93bab1d5ebff8035/04-computation/lrc14_taut_bridge_graph_codex_s155.py) read. The source's named isolated taut vertices are the weak-safe points with positive danger depth on either side but zero at the point. We give an all-height compiler for that exact object in each of the 13 one-replacement AP families. Unlike the strict mass, the number of isolated points is periodic in the new speed.

## 1. General insertion law

For any finite core C and threshold 0<δ<1/2, write its closed weak-safe set as isolated points I and nondegenerate closed intervals [a_j,b_j] (the corresponding interiors are exactly the strict-safe intervals except possibly an internal isolated pinch; use the connected components of the strict-safe set with their closures, keeping any common endpoints named separately). A weak point t is isolated after adjoining speed v iff one of the following holds:
* t is isolated in the core and ||vt||≥δ;
* t is a left endpoint of a core strict interval and the new clock is at its *right* safe endpoint, {vt}=1−δ;
* t is a right endpoint and the new clock is at its left safe endpoint, {vt}=δ.

When adjacent core intervals meet at a single weak point, handle the two directions jointly: that point is not isolated after one new clock unless both sides are lost. For the thirteen core rows below, the displayed strict intervals have disjoint closures, and the simple list is disjoint. Proof: interior points of a strict core interval cannot become isolated by intersecting with a single clock's positive-length closed safe arcs. A left endpoint can survive as an isolated point exactly when the new clock excludes its right side while keeping equality there; at threshold δ the direction is determined by fractional part 1−δ. The reflected right endpoint statement follows similarly. The isolated core points are retained exactly when the additional constraint holds. This is a topological/rational identity, not a conjectured source classification.

At δ=1/14 all endpoint rational denominators divide the finite core wall denominator lcm_{s∈C}(14s). Therefore exact taut status and locations are periodic in the new speed, even when the added speed is unbounded.

## 2. Literal core atlas at threshold 1/14

C_h={1,...,13} minus h. Here list only the half-circle (0,1/2), since reflection doubles all data and the core always retains an even speed, so 1/2 is unsafe. Enumerate all reduced walls (14j±1)/(14s) mod1, keep weak-safe points with both adjacent open intervals unsafe as isolated points, and intersect the strict-safe strips to get the following disjoint intervals:

|hole h|isolated half points|strict half intervals|
|---:|---|---|
|1|3/14, 5/14|(1/28, 1/14)|
|2|1/14, 3/14, 5/14|(85/182, 27/56)|
|3|1/14, 3/14|(57/182, 9/28); (29/84, 5/14)|
|4|1/14, 3/14, 5/14|(43/182, 27/112); (29/112, 41/154)|
|5|1/14, 5/14|(29/154, 27/140); (29/140, 3/14); (71/182, 11/28); (57/140, 23/56)|
|6|1/14, 3/14, 5/14|(29/182, 9/56); (29/168, 27/154)|
|7|1/14, 3/14, 5/14|(15/112, 27/182); (43/154, 41/140); (71/168, 55/126)|
|8|1/14, 3/14, 5/14|(5/42, 13/98); (57/154, 69/182)|
|9|1/14, 5/14|(3/28, 13/112); (3/14, 41/182); (43/98, 69/154)|
|10|1/14, 3/14, 5/14|(15/154, 13/126); (29/98, 55/182)|
|11|1/14, 3/14|(5/56, 13/140); (5/28, 13/70); (15/56, 27/98); (5/14, 41/112); (19/42, 83/182)|
|12|1/14, 3/14, 5/14|(15/182, 13/154); (29/70, 41/98)|
|13|3/14, 5/14|(1/14, 13/168); (15/98, 13/84); (29/126, 13/56); (43/140, 13/42); (43/112, 27/70); (71/154, 13/28)|

All isolated core points have denominator 14, so their retention is exactly 14∤v. Each half endpoint p/q contributes one new isolated point precisely when v satisfies one congruence: pv≡13q/14 mod q at a left endpoint, pv≡q/14 mod q at a right endpoint. The reduced denominator q is a multiple of14, so each congruence has a unique solution. Reflection gives the matching other half point. This is the complete compiler, including repeated congruences (each marks a distinct point).

## 3. Exact period and distribution for all thirteen holes

In the table r/q means v≡r mod q (not a phase t). For each row let B be the listed old full isolated count; define N_h(v)=B·1_{14∤v}+2 times the number of congruences satisfied (count repetitions). The least period and the exact counts of each N_h over all speed residues within that period are:

|hole h|B|additional congruences r/q|least period|taut count : phase multiplicity|
|---:|---:|---|---:|---|
|1|4|26/28, 1/14|28|0:2, 4:23, 6:3|
|2|6|169/182, 52/56|728|0:52, 6:659, 8:17|
|3|4|169/182, 22/28, 78/84, 3/14|1092|0:78, 4:891, 6:110, 8:13|
|4|6|169/182, 104/112, 104/112, 143/154|16016|0:1144, 6:14537, 8:192, 10:143|
|5|4|143/154, 130/140, 130/140, 5/14, 169/182, 18/28, 130/140, 44/56|40040|0:2860, 4:31695, 6:5199, 12:286|
|6|6|169/182, 44/56, 156/168, 143/154|24024|0:1716, 6:21591, 8:574, 10:143|
|7|6|104/112, 169/182, 143/154, 130/140, 156/168, 117/126|720720|0:51480, 6:639007, 8:30233|
|8|6|33/42, 91/98, 143/154, 169/182|42042|0:3003, 6:37105, 8:1934|
|9|4|18/28, 104/112, 9/14, 169/182, 91/98, 143/154|112112|0:8008, 4:88603, 6:15501|
|10|6|143/154, 117/126, 91/98, 169/182|126126|0:9009, 6:113317, 8:3800|
|11|4|44/56, 130/140, 22/28, 65/70, 52/56, 91/98, 11/14, 104/112, 33/42, 169/182|152880|0:10920, 4:109439, 6:32521|
|12|6|169/182, 143/154, 65/70, 91/98|70070|0:5005, 6:62509, 8:2556|
|13|4|13/14, 156/168, 91/98, 78/84, 117/126, 52/56, 130/140, 39/42, 104/112, 65/70, 143/154, 26/28|388080|0:27720, 4:274339, 6:86021|

In particular all thirteen families have isolated-point count zero **iff 14 divides the added speed**, even though there may be positive strict-safe components. Every covering one-hole row must have that divisibility. The sharp largest taut count over all holes and all replacement heights v>13 is twelve at hole5, first v=130, with the triple congruence 130 mod140 and an additional 18 mod28. These are not equality atoms: positive bridges and isolated taut points can coexist.

For the user's AP/GW comparison, h=12 gives a particularly small exact formula: N_12(v)=6·1_{14∤v}+2 if v lies in any of the four disjoint congruences −13 mod182, −11 mod154, −5 mod70, −7 mod98. Otherwise the additional term is zero. The least period is 70070. The four conditions have different classes mod14; thus at most one is active. No positive-Haar information is encoded by merely counting the six unit points.

## 4. Exact replay

The literal wall atlas and all periods were computed using integer fraction comparisons. The following recurrence, given the displayed atlas values, reproduces every histogram and minimal period without hashing or large physical speeds:
```python
from math import lcm
from collections import Counter
def compiler(half_points,half_intervals):
    cond=[]
    for a,b in half_intervals: # reduced pairs (numerator,denominator)
      for (n,d),s in ((a,13),(b,1)):
        cond.append((next(v for v in range(d) if (n*v%d)*14==s*d),d))
    P=lcm(14,*(d for r,d in cond))
    H=[2*len(half_points)*(v%14!=0)+2*sum(v%d==r for r,d in cond)
       for v in range(P)]
    periods=[d for d in range(1,P+1) if P%d==0]
    assert next(d for d in periods if all(H[i]==H[(i+d)%P] for i in range(P)))==P
    return P,Counter(H)
```
A separate direct wall sweep of every physical row h=1..13, v=14..100 checked all 1,131 cases against the formulas, with no mismatches. The maximum twelve is attained by v=130 from the exact general insertion law; the source's default bounded bank did not tabulate this period structure. None of these claims classifies unrestricted thirteen-runner equality or proves LRC14.
