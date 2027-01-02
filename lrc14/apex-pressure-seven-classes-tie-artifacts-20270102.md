# S148 — Complete six-unit apex-pressure quotient and artificial tie cycles

Source: [actual S148 code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_ap_gw_derived_boundary_tournament_codex_s148.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_ap_gw_derived_boundary_tournament_codex_s148.out), reflection and log L48035 read. The source found four classes for single AP mutations. We close the entire quotient for arbitrary integer-speed banks and distinguish genuine majority cycles from the ordered tie convention.

## 1. Three signed coordinates are complete

Let A={1,13}, B={3,11}, C={5,9}. A speed v gives exactly the same distance numerator to both members of each antipodal pair. The signed votes for A vs B, A vs C, B vs C depend only on v mod14, with v and 14−v identical. Explicitly:
```
residue     AB AC BC
0,7          0  0  0
1,13         +  +  +
2,12         +  +  −
3,11         +  −  −
4,10         −  +  +
5,9          −  −  +
6,8          −  −  −
```
These are precisely the six transitive strict rankings plus a neutral voter. Sum their three signed vectors to get margins x,y,z. Their sign triple completely determines the source's 15 arcs: each nonzero comparison yields a uniform directed complete bipartite block, and each zero comparison (including intra-pair) uses the fixed order A B C C B A. Hence at most 27 labelled outputs, not the 2^15 arbitrary arc patterns. Moreover all 27 occur: to set a single signed coordinate independently use two strict rankings putting the chosen pair in the same orientation and the third item first in one ranking, last in the other. Concatenate at most six votes and fill remaining positions with neutral multiples of seven. Distinct positive representatives of every residue are available, so exactly thirteen distinct speeds already suffice.

## 2. Exactly seven isomorphism classes over all banks

Enumerate the 27 sign triples, orient according to the preceding recipe, canonicalize over the 720 permutations. The sorted outdegree sequence already distinguishes the seven outputs. The complete census is:

| increasing score word | sign triples | directed triangles | Hamilton paths | first exact AP replacement radius |
|---|---:|---:|---:|---:|
| 012345 |15|0|1|0|
| 013344 |1|2|5|1|
| 022335 |2|2|5|1|
| 112245 |1|2|5|1|
| 023334 |3|4|11|2|
| 122235 |3|4|11|2|
| 222333 |2|8|45|2|

The last class occurs only at (−,+,−) and (+,−,+), i.e. genuinely cyclic strict majority. It is the cyclic three-type blowup by transitive pairs. The other ten nontransitive sign states have at least one zero coordinate. Every partial orientation of three types without a fully oriented cycle admits a topological order; break its ties by that order with whole antipodal pairs kept together, and the resulting six-vertex tournament is transitive. Thus **five of the six cyclic isomorphism classes are artifacts of the fixed nested tie path**, not robust majority obstructions. If all margins are odd (equivalently, the number of nonneutral votes is odd), there are no zero coordinates and only the transitive and cyclic blowup classes are possible.

## 3. Sharp two-replacement saturation

AP 1..13 has exactly two votes of each strict ranking and one neutral, so its margin is zero. For r exact replacements choose r distinct removed sites from 1..13 and any multiset of r new residues in 0..13 (realize with distinct speeds >13). Subtract removed vote vectors and add replacement vote vectors. Exhaustive integer counts by increasing score word:

| score | r=0 | r=1 | r=2 | r=3 |
|---|---:|---:|---:|---:|
|012345|1|150|6790|134856|
|013344|0|8|242|3404|
|022335|0|16|484|6808|
|112245|0|8|242|3404|
|023334|0|0|144|4536|
|122235|0|0|144|3576|
|222333|0|0|144|3576|
|total|1|182|8190|160160|

Every one of the 27 sign triples occurs at radius at most two. Eight signs first occur at radius two: (−,+,−), (0,+,−), (−,+,0), (−,0,−), (+,−,+), (+,0,+), (+,−,0), (0,−,+). The rest occur in the first radius or at AP. Counts here include same-residue replacement and residue zero, unlike the source's 156 single mutations; restricting r=1 to its given bank gives the archived 124,8,16,8 counts.

For witness examples, replacing {1,3} by residues {2,6} gives score 023334; replace it by {2,4} for 122235; replace it by {0,2} for the cyclic blowup 222333. Choose representatives 16,20; 16,18; 14,16 respectively.

Exact replay (no graph package):
```python
from itertools import combinations,combinations_with_replacement,permutations,product
U=[1,3,5,9,11,13]; R=[0,1,2,2,1,0]
sign=lambda x:(x>0)-(x<0)
pairs=list(combinations(range(6),2)); perms=list(permutations(range(6)))
def vote(v):
    d=[min(v*a%14,(-v*a)%14) for a in (1,3,5)]
    return (sign(d[1]-d[0]),sign(d[2]-d[0]),sign(d[2]-d[1]))
def adj(s):
    a,b,c=s; M=[[0,a,b],[-a,0,c],[-b,-c,0]]
    return [[int(i!=j and (M[R[i]][R[j]]>0 or
             M[R[i]][R[j]]==0 and i<j)) for j in range(6)] for i in range(6)]
def word(A): return ''.join(map(str,sorted(map(sum,A))))
lookup={}
for s in product((-1,0,1),repeat=3):
    A=adj(s); w=word(A)
    can=min(tuple(A[p[i]][p[j]] for i,j in pairs) for p in perms)
    C=sum(A[i][j]*A[j][k]*A[k][i]+A[j][i]*A[k][j]*A[i][k]
          for i,j,k in combinations(range(6),3))
    H=sum(all(A[p[i]][p[i+1]] for i in range(5)) for p in perms)
    lookup[s]=(w,can,C,H)
assert len({v[0] for v in lookup.values()})==len({v[1] for v in lookup.values()})==7
for r in range(4):
    h={}
    for D in combinations(range(1,14),r):
      for E in combinations_with_replacement(range(14),r):
        s=tuple(sign(sum(vote(e)[i] for e in E)-sum(vote(d)[i] for d in D))
                for i in range(3))
        w=lookup[s][0];h[w]=h.get(w,0)+1
    print(r,sorted(h.items()))
```

## 4. Limits of the filter

All six weak U14 unit witnesses survive every row without a speed multiple of seven, regardless of the apex-pressure ranking. The ranking does not directly measure the open safe intervals. At fixed threshold 1/14, append speeds 15 and 17 to AP: the common strict-safe set remains empty because AP already has none. Both new speeds are nonmultiples of seven, so all six weak unit witnesses remain. The new margins are (+2,0,0), with two directed triangles solely from ordered ties. This counterexample has fifteen speeds, not thirteen; it establishes that the cyclic filter is not an arity-free consequence of Haar-zero and weak unit survival. No assertion about the uniqueness of AP/GW in the original thirteen-speed problem, or any Chan–Pak count-realization result, follows.

A more invariant next register is the three signed margins with explicit pair ties; retain the physical endpoint profile before imposing any tie convention. The 3→6 blowup is a genuine structural origin of the apparent seven-class census.
