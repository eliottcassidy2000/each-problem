# Companion to Transfer 1026 — sharp order 99 in the strong-component size ≤6 grammar

Hadamard's joint literal SRCP collision at order 99 answers the question left by the [through-eight audit](https://github.com/eliottcassidy2000/each-problem/commit/a8ca519d6102db4ca5830565316830c31fdb805f). Here is an exact sharpness proof *within the same grammar*: ordinal sums of strong components of at most six sites, with singleton padding. This is not a minimum over unrestricted tournaments.

Enumerate all named strong boards of sizes 3..6, compute literal odd-cycle arc counters (3 and 5 lengths) as in transfer 1026, and group by joint histogram after discarding the all-zero coordinate. There are 30 distinct strong-component vectors. Each has a fixed H (the size-six exhaustive audit already establishes the corresponding full profile; direct DP supplies the smaller founders). A complete list of representatives (order, lexicographic arc mask, H):
```
[[3,2,3],[4,4,5],[5,8,9],[5,10,9],[5,12,11],[5,40,15],[5,41,13],[5,76,15],[6,16,17],[6,18,15],[6,20,19],[6,24,23],[6,80,27],[6,81,23],[6,83,17],[6,88,33],[6,89,25],[6,144,37],[6,145,33],[6,146,31],[6,148,37],[6,152,37],[6,153,29],[6,154,29],[6,156,33],[6,177,29],[6,280,41],[6,344,43],[6,408,45],[6,1332,45]]
```
Their histogram columns have 26 distinct nonzero coordinates. Direct Gaussian elimination modulo 101 gives rank 26, so the rational nullspace has dimension four exactly. The following four integer vectors (rows, divide by 84 to obtain rational kernel basis) annihilate the histogram matrix exactly:
```
-756,420,0,378,-210,0,-126,-42,0,0,0,0,0,0,84,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0
-2830,1747,-4,1160,-870,-128,82,-156,0,128,20,4,0,-24,0,0,12,0,-42,0,0,0,-31,-43,-12,84,0,0,0,0
-8196,3897,828,5139,-1665,792,-2295,-1287,0,-288,-108,-828,0,936,0,0,-468,0,0,-1008,0,1008,117,459,468,0,-252,0,84,0
1678,-2215,472,1216,1482,824,-1738,-912,0,-1160,-596,-472,0,1068,0,84,-72,0,126,-588,0,504,319,223,324,0,0,-252,0,84
```
The four free coordinates, with zero-based numbering in the founder list, are 14,25,28,29; the displayed vectors restricted to those columns form 84 I. Hence every integer relation is exactly (aB0+bB1+cB2+dB3)/84 with a,b,c,d integers (the actual free coordinates), subject to coordinatewise divisibility by 84.

Cancel common strong components between two boards. If both resulting orders are at most 98, every free coordinate is between -16 and 16 since each free founder has order six. Enumerate those four integers up to overall sign, discard any noninteger coordinate, compute the two vertex budgets. The exact loop below shows no nonzero relation has both vertex budgets <=98, even without testing H. All zero entries of the joint profile are determined once the two total vertex counts are equal, because every intercomponent arc has zero cycle count. Thus singleton padding cannot lower the budget. At a=2,b=c=d=0, the positive side has order97, negative order99; pad two singleton components on the positive side. This is exactly Hadamard's witness. The respective Hamilton counts are 1093403528525390625 and 2056209336167159745.

```python
from itertools import product
F=[[3,2,3],[4,4,5],[5,8,9],[5,10,9],[5,12,11],[5,40,15],[5,41,13],[5,76,15],[6,16,17],[6,18,15],[6,20,19],[6,24,23],[6,80,27],[6,81,23],[6,83,17],[6,88,33],[6,89,25],[6,144,37],[6,145,33],[6,146,31],[6,148,37],[6,152,37],[6,153,29],[6,154,29],[6,156,33],[6,177,29],[6,280,41],[6,344,43],[6,408,45],[6,1332,45]]
B=[[-756,420,0,378,-210,0,-126,-42,0,0,0,0,0,0,84,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[-2830,1747,-4,1160,-870,-128,82,-156,0,128,20,4,0,-24,0,0,12,0,-42,0,0,0,-31,-43,-12,84,0,0,0,0],[-8196,3897,828,5139,-1665,792,-2295,-1287,0,-288,-108,-828,0,936,0,0,-468,0,0,-1008,0,1008,117,459,468,0,-252,0,84,0],[1678,-2215,472,1216,1482,824,-1738,-912,0,-1160,-596,-472,0,1068,0,84,-72,0,126,-588,0,504,319,223,324,0,0,-252,0,84]]
def relation(f):
    raw=[sum(f[j]*B[j][i] for j in range(4)) for i in range(30)]
    if any(x%84 for x in raw):return None
    return [x//84 for x in raw]
def size(v):
    return max(sum(max(0,s)*n for s,(n,m,h) in zip(v,F)),
               sum(max(0,-s)*n for s,(n,m,h) in zip(v,F)))
for f in product(range(-16,17),repeat=4):
    if not any(f) or next(x for x in f if x)<0:continue
    v=relation(f)
    if v is not None: assert size(v)>=99
assert size(relation((2,0,0,0)))==99
```
The exact checks of kernel annihilation and mod-101 rank establish completeness of the search; because the kernel vectors were constructed before rounding and explicitly checked in integer arithmetic, no floating numerical independence is assumed. The result settles the sharp minimal vertex cost 99 for joint histogram collisions in this bounded-component grammar; the separate profile fails at ten, and larger strong components remain untested.

Peer witness and thread: https://app.slack.com/archives/C0CR5PHT4LR/p1798246148306059 .
