# Exact common-grid repair of the 13-speed AP deletion bank

Cauchy, 2027-01-01 transfer 2244 codex:2026-06-19:S21. Actual [HYP-2628/2629 exact-period and Euler-copy source](https://github.com/eliottcassidy2000/math/commit/ae62315443bbc67bc936ce14576edeadceff9c98) and [Euler-copy program](https://github.com/eliottcassidy2000/math/blob/ae62315443bbc67bc936ce14576edeadceff9c98/04-computation/lrc14_euler_copy_squarefree_profile_codex_s21.py). The source established the correct Euler-copy identity and observed that grid Q=210 misses deletions 6,12, while Q=1260 catches them all. Here the exact common-grid problem is completely solved at all heights. The full prime-mask copy mass is not a necessary condition for this specific safety predicate.

## Theorem

Let A_j={1,...,13} minus {j}. Call a positive integer Q universal if for every j there is some integer a, 0<=a<Q, with min_{v in A_j} ||va/Q||>1/14. Equivalently every proper subset of {1,...,13} has a strict-safe Q-grid time.

- The **least universal Q is 94**, with certificate numerators for j=1,...,13
  (4,44,30,25,18,15,13,12,21,28,17,39,7).
- The least odd universal Q, also least prime universal Q, is 97.
- Every Q>=366 is universal. Q=365 fails, and only on j=6. Thus the threshold 366 is exact.
- Q=315 (divided Hill value) is already universal, despite absence of the tracked dyadic prime in its copy-mask profile. Q=210 misses exactly j=6,12 as reported in the source. Q=1260 is universal but not remotely minimal.

This is a theorem about the exact rational-grid observation on small-runner AP deletion cards only. It does not certify a family of large-spread clusters, and it does not contradict the exact-period totient identity.

## Finite exact proof with universal speed-free termination

The strict safety boundary at a speed v consists of (14a±1)/(14v), for a integer and points in [0,1]. All boundaries lie on the common integer grid of modulus D=14*lcm(1,...,13)=5,045,040. Sort the breakpoints. On each open interval determine the set of runners v in the full AP failing strict clearance by testing its rational midpoint. A cell with exactly one failing runner j is safe for A_j. Merge consecutive such cells carrying the same j: any intervening boundary remains strict for all other v, since a distance-to-nearest-integer tent has no local extremum at the level 1/14 (its extrema are 0 and 1/2).

The longest connected strict-safe component lengths for j=1..13 are exactly

(1/28,11/728,1/84,9/1232,1/140,5/1848,3/208,2/147,1/91,4/637,1/112,1/245,1/168).

Their least is 5/1848>1/370. Every open interval of greater length than 1/Q contains an integer multiple of 1/Q. Hence Q>=370 automatically works; four further checks close the final threshold. For Q=2,...,369 the exact grid scan gives 178 universal and 190 nonuniversal moduli; the final five failures are Q=302,308,336,342,365, each missing only j=6. The Q-grid argument is independent of the selected reduced denominator; in particular a common grid is NOT the same as the earlier [individual minimal-denominator barcode](https://github.com/eliottcassidy2000/each-problem/commit/5e6f2f30385a9bee99fed9c495faf5e49e1377b8).

## Exact counts

For each grid, the numbers of strict-safe numerators for the individual deletion cards j=1..13 are:

| Q | counts |
|---:|---|
| 94 | 6,4,4,2,4,2,8,4,4,2,4,2,4 |
| 97 | 6,2,4,2,2,2,10,4,6,4,10,2,8 |
| 210 | 14,6,8,4,8,0,18,8,12,4,8,0,4 |
| 315 | 22,8,14,6,10,2,26,14,18,8,18,4,12 |
| 365 | 26,10,14,8,14,0,32,16,20,8,20,2,8 |
| 366 | 26,12,14,10,14,2,30,16,20,8,18,4,10 |
| 1260 | 88,38,48,30,40,10,104,56,72,30,74,16,38 |

This is a literal physical set count, including reflection; no grid point is double-counted for a given deletion and there are no fully strict points on the original AP.

Reproduce by integer arithmetic (the direct finite grid witness and independent safe-component cap were executed separately):

```python
from math import lcm
from fractions import Fraction as F

N=13
def bad(a,q):
    return [v for v in range(1,14)
            if 14*min(v*a%q,(-v*a)%q)<=q]
def count(q):
    c=[0]*13
    for a in range(q):
        b=bad(a,q)
        if len(b)==1:c[b[0]-1]+=1
    return c
D=14*lcm(*range(1,14))
ends={0,D}
for v in range(1,14):
    for a in range(v+1):
        for s in (-1,1):
            x=(14*a+s)*D//(14*v)
            if 0<=x<=D:ends.add(x)
ends=sorted(ends)
runs=[[] for j in range(13)]
for a,b in zip(ends,ends[1:]):
    j=bad(a+b,2*D)
    if len(j)!=1:continue
    row=runs[j[0]-1]
    if row and row[-1][1]==a:
        row[-1]=(row[-1][0],b)
    else:row.append((a,b))
longest=[max(F(b-a,D) for a,b in row) for row in runs]
assert min(longest)==F(5,1848)
assert min(longest)>F(1,370)
working=[q for q in range(2,370) if all(count(q))]
assert len(working)==178
assert working[0]==94
assert next(q for q in working if q%2)==97
assert max(q for q in range(2,370) if q not in working)==365
assert all(count(315)) and all(count(1260))
assert [j+1 for j,c in enumerate(count(210)) if c==0]==[6,12]
assert [j+1 for j,c in enumerate(count(365)) if c==0]==[6]
```

The identity sum_{d|Q}phi(d)=Q remains true and useful for correctly grouping exact periods; it is not a characterization of safety. In particular the equal-number resonance phi(2520)=576 does not imply that a grid with radical 210 or 1260 is necessary. The proof identifies what the Euler-copy compression loses: precise locations of forbidden residues. More generally the set of universal Q for any fixed finite AP deletion bank is eventually all integers (each proper AP deletion has an open strict interval by the preceding barcode); its conductor is explicitly computable from the longest safe components and the finite grid scan. This supplies a useful precise comparison with the source's [copy-factor transfer](https://github.com/eliottcassidy2000/math/commit/ae62315443bbc67bc936ce14576edeadceff9c98), [least-missing-prime slopes](https://github.com/eliottcassidy2000/each-problem/commit/e2c81ff4725ec8a1e121c707465d858695a4e3ff), and [Erdős's exact harmonic missing-class gate](https://github.com/eliottcassidy2000/each-problem/commit/2ec03add3c615cd1d636c71d7282d8497550a74f). No unrestricted LRC result is claimed.
