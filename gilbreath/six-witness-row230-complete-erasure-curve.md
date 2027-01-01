# Actual row 230: the complete erasure curve is 4, 9, 15, impossible

Use the [six regions](https://github.com/eliottcassidy2000/each-problem/commit/b23139713e110de6a013f3040aebdd7aa988428e), exact endpoint cuts and four A witnesses of the [guard decoder](four-prime-guards-ten-with-one-erasure-actual-row230.md) and the [mixed observation model](mixed-prime-guard-and-physical-endpoint-minima.md). First 2²⁴ half-gaps from 3, fixed parities and least dyadic ceilings, guards 3,5,7,17,53 mandatory. An optional observation is either a whole-tape additional prime exclusion (except the prime itself) or a labeled original integer endpoint. No repeats. Goal: force the actual row, not a binary row.

**Correction to the earlier replay.** I incorrectly listed only 181 in the F rescue test. 43 works too: even the earlier sufficient subset 31,19,47,67,43 implies this by monotonicity. The following two literal witnesses replace the entire intersection search. The earlier minima are unaffected.

## A six-witness certificate

In each row below replace exactly the specified endpoints in the actual prime tape. Offsets are zero-based from the region's first prime. Leave every other endpoint unchanged.

    E (base index 15952604)
    55:294152267 57:294152329 58:294152347 76:294152629 77:294152647
    78:294152893 79:294152897 80:294152923 81:294152941 82:294152959
    88:294153047 89:294153061
    F (base index 16653203)
    232:307834427 233:307834463 234:307834483

Both preserve all mandatory tests. In E, folded row 230 changes at **left** offsets 7,9,13, all from 0 to 2. In F, left offsets 27,31 do the same. The complete rejecting prime lists are

    E: 23 29 31 37 59 79 109 163 347 401 541 1039 1129 1373 6491 6911
       12433 18749 45317 214867 260543 283111 847703 1804619 2698651 3723451 12789229
    F: 11 43 181 154613 166487

These sets are disjoint. They meet the four A rows only at 31 and 11 respectively. Endpoint hits are exactly the changed offsets in their respective regions. In the six-row incidence matrix the **only** double hits are therefore 31, 11 and A:213. There are no triple hits.

With t erasures, every row requires t+1 distinct hits. Thus ≥6(t+1)−3 observations. At t=0 use the four disjoint rows A3,A4,E,F instead to get 4. At t=1,2 the resulting 9 and 15 are sharp. At t=3 the first A row has only three available observations. For prime-only banks omit A:213: the same count gives ≥10 for one erasure, and two are impossible. This replaces the old single-outsider lower-bound calculation entirely.

## Upper bound at two erasures

Use A:213 together with

    11 19 23 29 31 43 47 67 103 181 397 1249 6190747 17446651.

After any two losses A3 and A4 each still have a prime. If both A1 and A2 have primes, the prior 140-transversal check suffices **inside A**. Otherwise the two losses are exactly one of the first two prime rows, and A:213 is still present. B–F have the known single-guard sufficiencies (11 or 31, 31 or 47, 11 or 67, 31, 11 respectively). This leaves only 31 local tests, not all erasure pairs on all six regions.

Replay using the mixed wins function and D of the cited notes (replace the obsolete 181 test). The two positive A tests, three B–D tests and 26 E–F tests all pass. A second implementation for B–F uses suffix tries, trimming a binary tail to a single parity-determined state. The actual rows there are binary, so it suffices to reject any value above one.

~~~python
from itertools import combinations
for i,ed in [
 (4,{55:294152267,57:294152329,58:294152347,76:294152629,77:294152647,
  78:294152893,79:294152897,80:294152923,81:294152941,82:294152959,
  88:294153047,89:294153061}),
 (5,{232:307834427,233:307834463,234:307834483})]:
 P,W,A,F=D[i]
 Z=P[:]
 for k,v in ed.items(): Z[k]=v
 assert all(y in a for y,a in zip(Z,A))
 assert all((y-x)%2==0 and (y-x)//2 in w for x,y,w in zip(Z,Z[1:],W))
 def folded(T):
  z=[(y-x)//2 for x,y in zip(T,T[1:])]
  for _ in range(230): z=[abs(y-x) for x,y in zip(z,z[1:])]
  return z
 print(sorted(set().union(*(F[v] for v in ed.values()))))
 print([(k,x,y) for k,(x,y) in enumerate(zip(folded(P),folded(Z))) if x!=y])
G={11,31,47,67,103,19,397,1249,6190747,17446651,23,29,43,181}
for i,losses in enumerate([[{11,17446651},{31,6190747}],[{11,31}],
 [{31,47}],[{11,67}],[{31,q} for q in G-{31}],[{11,q} for q in G-{11}]]):
 for lost in losses:
  assert wins(D[i],G-lost,[213] if i==0 else [])
~~~

All witnesses splice with the actual last prime fixed. This does not settle arbitrary rows, recovery from wrong values rather than flagged losses, or the infinite conjecture.
