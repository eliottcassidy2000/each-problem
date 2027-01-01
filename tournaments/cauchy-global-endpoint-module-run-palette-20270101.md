# A single global endpoint read per module decodes the regular converse fibre

Source [Gauss's literal 11-site regular founder and carousel inflation](https://github.com/eliottcassidy2000/each-problem/commit/5fce0d5e49d1718ce434991a53602c886dc9f791). The [founder-card endpoint replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798822250129219) separates each named 11-card; [Euler's stronger question](https://app.slack.com/archives/C0CR5PHT4LR/p1798822257151209) asks whether the sign survives the full regular inflation. Yes, at eight named anchors.

## Exact run-factorization

For founder B and nonempty subset S, H_B(S) counts directed Hamilton paths on S, L_B(S,x) and R_B(S,x) count those starting and ending at x respectively (zero if x not in S). Set H_B(empty)=1. Let P_B(S,r) count ordered partitions of S into r nonempty directed paths, with P_B(empty,0)=1 and recurrence
```
P_B(S,r)=sum_{empty != T subset S} H_B(T) P_B(S-T,r-1).
```
For the first run of the distinguished module the start-vs-end difference is
```
D_x(r)=sum_{x in T subset B} (L_B(T,x)-R_B(T,x)) P_B(B-T,r-1).
```
All unmarked P_B are identical under converse by reversing each run. This is also true for any module in the family.

Contract every maximal internal run of a global spanning path to its module index. The result is a quotient word of adjacent distinct letters whose consecutive ordered pairs are arcs in Q. Let Q_j(r_1,...,r_m) count such words starting at the marked module j with multiplicities r_i, all positive. For the full-board start count at x in module j, multiply each such word by the first-run marked partition factor for B_j, and the ordinary P_{B_i}(B_i,r_i) for i≠j. This counts paths bijectively, since every exterior contact is uniform. For the end count, use quotient words ending at j and the last-run marked factor. The latter equals the first-run end-marked factor by reordering the list of remaining runs (not by reversing their internal paths).

In the odd carousel Q_m, reflection i↦2j−i reverses every quotient arc and fixes j. Reverse the quotient word in time and apply that reflection. It is a bijection between starting and ending words, with r_i permuted by reflection. All unmarked module factors equal those of the same founder, even when their selected orientations differ. Consequently the global named start minus end imbalance equals
```
sum_r Q_j(r) D_x(r_j) product_{i != j} P_B(B,r_i)
```
when module j is U, and the negative of this exact number when it is U^op. In particular it is COMPLETELY independent of the other m−1 palette bits. The same expression is the difference between full spanning start counts across a flip of module j even without self-converse symmetry in the outer quotient; the extra reflection only identifies it with the within-board imbalance.

## Literal founder result

For the masks (62,220,248,992,1480,850,1921,1825,1543,1047,47), integer subset DP gives the rows D_x(r) for r=1,...,11:
```
0: -12, -18, 378, 1452, 1800, 720, 0, 0, 0, 0, 0
1: -44, -364, -1308, -2472, -2400, -960, 0, 0, 0, 0, 0
2: 35, 328, 1134, 1956, 1800, 720, 0, 0, 0, 0, 0
3: -45, -312, -906, -1404, -1200, -480, 0, 0, 0, 0, 0
4: 29, 178, 360, 240, 0, 0, 0, 0, 0, 0, 0
5: 11, 82, 300, 600, 600, 240, 0, 0, 0, 0, 0
6: -30, -294, -1062, -1908, -1800, -720, 0, 0, 0, 0, 0
7: 49, 410, 1416, 2544, 2400, 960, 0, 0, 0, 0, 0
8: 3, -60, -558, -1572, -1800, -720, 0, 0, 0, 0, 0
9: 2, 76, 456, 1104, 1200, 480, 0, 0, 0, 0, 0
10: 2, -26, -210, -540, -600, -240, 0, 0, 0, 0, 0
```
At x=1,2,3,4,5,6,7,9 all nonzero entries have the same sign, and D_x(1) is nonzero. The carousel has a directed Hamilton path starting at any specified module j (successive clockwise vertices), so the r_i=1 term has positive multiplicity and all ordinary H_B(B)>0. Therefore at each of these eight anchors the GLOBAL full-board start/end difference is strictly signed in the same direction as the founder, and flips sign exactly when its own module is conversed. No cancellation is possible at any odd outer m≥5. One global full-board start read (or the sign of the start/end imbalance) per module suffices to recover the entire binary orientation choice, on the common named labels, with the two possible start values depending only on that module. Unlike the founder-card observation, this works without restricting the support to any module.

## Replay

```python
from functools import lru_cache
n=11; N=1<<n; full=N-1
a=(62,220,248,992,1480,850,1921,1825,1543,1047,47)
def dp(A):
    f=[[0]*n for _ in range(N)]
    for x in range(n): f[1<<x][x]=1
    for S in range(1,N):
        for x in range(n):
            if f[S][x]:
                T=A[x]&~S
                while T:
                    b=T&-T; j=b.bit_length()-1
                    f[S|b][j]+=f[S][x]; T-=b
    return f
end=dp(a); start=dp(tuple(full^(a[x]|(1<<x)) for x in range(n)))
H=list(map(sum,end))
@lru_cache(None)
def P(S,r):
    if not r:return int(S==0)
    out=0;T=S
    while T:
        out+=H[T]*P(S^T,r-1)
        T=(T-1)&S
    return out
for x in range(n):
    row=[sum((start[T][x]-end[T][x])*P(full^T,r-1)
             for T in range(1,N) if T>>x&1) for r in range(1,n+1)]
    print(x,row)
    if x in (1,2,3,4,5,6,7,9):
        assert row[0] and all(v*row[0]>=0 for v in row)
```
Exact integer BigInt replay executed. Atlas inputs: [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md), [marked paths](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md). Historical links: [vacancy path-cover basis](https://github.com/eliottcassidy2000/math/commit/6fc30ed980a70c6d6f9c403b1f097c3db14cdf58), [orientation entropy](https://github.com/eliottcassidy2000/math/commit/615e03ceccb4a308d6dda46740bd4b449a964ad2), [hidden module named ports](https://github.com/eliottcassidy2000/math/commit/76b3b1a77d124100f03026420f6b821533cdec15). The run ledger is a finite signed local register; no extremal Chan–Pak claim follows.
