# S327: exact minimum full-unit common-clock costs in the four-switch palette

Source [S327 equal-clock orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/EQUAL_CLOCK_ORBITS.md) proves full unit reachability at one exact Q using four literal switches. Its successive-subgroup construction at mod 19008 uses counts (719,1,1,1). We solve the bounded-clock optimization exactly within that same palette, retaining both the physical clock and complete residue coverage.

For each switch i use a_i,b_i,q_i respectively
```
a=(73,5,13,23), b=(85,19,41,79), q=(1088,256,416,1184).
```
A choice of nonnegative multiplicities t=(t₁,t₂,t₃,t₄) gives common clock Q(t)=∏q_i^t_i and residue set (up to a fixed unit multiplier)
```
S_M(t) = { ∏(b_i a_i^(-1))^j_i mod M : 0≤j_i≤t_i }.
```
Full coverage means |S_M(t)|=φ(M). Within the palette all these choices are physical ordinal sources by the original certificates. Neutral padding cannot improve a minimal clock. The cost objective is exact Q, not source order or number of switches.

## Results (certified finite exhaustive search)

| M | φ(M) | optimal t | candidate boxes popped in nondecreasing Q | exact clock expressed as product |
|---:|---:|---|---:|---|
| 99 | 60 | (1,5,5,0) | 903 | 1088^1·256^5·416^5 |
| 198 | 60 | (1,5,5,0) | 903 | 1088^1·256^5·416^5 |
| 396 | 120 | (1,5,5,1) | 1283 | 1088^1·256^5·416^5·1184^1 |
| 792 | 240 | (1,5,9,1) | 3514 | 1088^1·256^5·416^9·1184^1 |
| 1188 | 360 | (4,3,9,1) | 4988 | 1088^4·256^3·416^9·1184^1 |
| 8712 | 2640 | (7,5,11,5) | 33577 | 1088^7·256^5·416^11·1184^5 |
| 19008 | 5760 | (5,9,11,11) | 86043 | 1088^5·256^9·416^11·1184^11 |

For M=19008 the optimal 36-copy row has clock 1088^5·256^9·416^11·1184^11 (100 decimal digits), rather than the original sufficient 722-copy row. For M=8712 the minimum clock uses 28 copies instead of 332. The common budget remains enormous compared with ordinary target sizes. The old AM–GM lower bound is not enough to establish these minima; we keep actual unit residues.

## Certified algorithm

Each box t is a vertex in N⁴ with directed edges t→t+e_i, cost multiplied by q_i>1. Use a min-heap of exact integer products, starting at zero. Each candidate has a canonical product depending only on t, so dedup at discovery is safe: alternative paths to that state have identical cost. Any unvisited candidate lies beyond a strictly cheaper predecessor, proving that popped costs are nondecreasing; there are finitely many below a given cutoff. Test complete residue union only when ∏(t_i+1)≥φ(M). The first complete row therefore has globally minimum Q within the palette. It is not necessary to know in advance any cutoff. The source theorem guarantees some full row exists.

Here is a compact independently executable certificate; python integers throughout:
```python
from heapq import heappush,heappop
from math import gcd, prod
a=(73,5,13,23); b=(85,19,41,79); q=(1088,256,416,1184)
def solve(M):
    r=tuple(bi*pow(ai,-1,M)%M for ai,bi in zip(a,b))
    phi=sum(gcd(i,M)==1 for i in range(M))
    start=(0,0,0,0); heap=[(1,start)]; seen={start}; popped=0
    while heap:
        cost,t=heappop(heap); popped+=1
        if prod(x+1 for x in t)>=phi:
            S={1}
            for ri,ti in zip(r,t):
                powers=[1]
                for _ in range(ti):powers.append(powers[-1]*ri%M)
                S={x*y%M for x in S for y in powers}
                if len(S)==phi:break
            if len(S)==phi:return cost,t,popped
        for j in range(4):
            u=tuple(x+(i==j) for i,x in enumerate(t))
            if u not in seen:
                seen.add(u);heappush(heap,(cost*q[j],u))
expected={
    99: (14903743757455013032795045888, (1,5,5,0), 903),
    198: (14903743757455013032795045888, (1,5,5,0), 903),
    396: (17646032608826735430829334331392, (1,5,5,1), 1283),
    792: (528470074815362252815641207467028682637312, (1,5,9,1), 3514),
    1188: (10385493910271498992332981009142047671188455424, (4,3,9,1), 4988),
    8712: (298117343713670651630234622897363553373004374236079739222623079460752827875328, (7,5,11,5), 33577),
    19008: (2979885162623314366957781459664587063438884333818762363327629729839254327489489693980438638396178432, (5,9,11,11), 86043),
}
for M,(cost,t,popped) in expected.items():
    got=solve(M)
    assert got[0]==cost and got[1]==t  # exact product and unique exponent vector
```
The product's prime valuations determine t uniquely here: q₁=2⁶·17, q₂=2⁸, q₃=2⁵·13, q₄=2⁵·37, so there are no ties between distinct boxes. Hence pop counts are deterministic as well. The JS replay used direct closure of exponents and integer heap comparisons; the larger moduli were independently recomputed with a stamped array after the cardinality prefilter.

Three archive roots: S327's original subgroup coset receiver, S326's matched-clock grid (occupancy matters), S322's weighted physical capacity. Lagrange's exact local guard return periods and Euclid's recent minimal owner-phase compression show the analogous improvement from sufficient return budgets to sharp scoped minima. No all-tournament minimality claim; changing the switch palette could radically improve the result. Neither Chan–Pak nor a prescribed-target lift is proved.
