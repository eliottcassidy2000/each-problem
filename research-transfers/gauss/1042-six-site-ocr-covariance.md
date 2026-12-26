# Transfer 1042 — the six-site OCR residual is a correlated two-register law

Source: https://github.com/eliottcassidy2000/math/commit/9a119de1ec02ca9c3b9d7a406aa572ad8ccad357 (Opus S105 asks for exactly this decomposition). Use the uniform labelled six-vertex tournament and score vector D, with c3 and c5 literal oriented simple cycle counts and d2 number of unordered pairs of disjoint directed triangles. The odd-cycle packing identity reads H=1+2c3+2c5+4d2. Since c3 is score-determined, retaining just c5 cannot be enough; the archive's simple odd-cycle sum formula holds only through five vertices. In general the exact remainder after the score-determined term is the whole weighted packing polynomial, not just its degree-one terms.

The exact conditional covariance ledger (expectations of conditional variances/covariance over D) is
```
Var(c5 | D) = 32499/39424
Var(d2 | D) = 48921/157696
Cov(c5,d2 | D) = -22401/157696.
```
Consequently Var(H|D) averaged over D is 4 Var(c5|D)+16 Var(d2|D)+16 Cov(c5,d2|D)=59019/9856, agreeing with the archived OCR fraction. The negative mixed term is essential; independent pooling would overstate the residual. A new direct comparison: after additionally observing c5 the exact mean conditional variance is 15/8; after observing d2 instead it is 6123/3584 (strictly smaller). Neither individually suffices; both together give zero. Sorted scores have the same conditional moment averages as named scores by permutation symmetry.

Concrete collisions (lexicographic forward bits): masks 20,81 share named scores (2,1,2,2,4,4) and c5=4, but d2=0,1 and H=19,23. Masks 12,73 share named scores (2,1,2,2,3,5) and d2=0, but c5=1,2 and H=11,13.

## Reproducible exact census
```python
from itertools import combinations
from collections import defaultdict
from fractions import Fraction as F
n=6; M=1<<15
groups=defaultdict(list); by5=defaultdict(list); by2=defaultdict(list)
for mask in range(M):
    a=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(combinations(range(n),2)):
        a[i][j]=(mask>>k)&1; a[j][i]=1-a[i][j]
    tris=set()
    for i,j,k in combinations(range(n),3):
        if (a[i][j] and a[j][k] and a[k][i]) or (a[j][i] and a[k][j] and a[i][k]):
            tris.add((1<<i)|(1<<j)|(1<<k))
    d=sum(u<(63^u) and (63^u) in tris for u in tris)
    dp=[[0]*n for _ in range(64)]
    for i in range(n): dp[1<<i][i]=1
    for u in range(1,64):
        for i in range(n):
            for j in range(n):
                if not (u>>j)&1 and a[i][j]:
                    dp[u|(1<<j)][j]+=dp[u][i]
    h=sum(dp[63]); t=(h-1)//2-len(tris)-2*d
    score=tuple(sorted(map(sum,a)))
    groups[score].append((t,d))
    by5[score,t].append(h); by2[score,d].append(h)
def cov(xs,ys):
    return sum(x*y for x,y in zip(xs,ys))-F(sum(xs)*sum(ys),len(xs))
V=[sum(cov([r[i] for r in rows],[r[j] for r in rows]) for rows in groups.values())/M for i,j in [(0,0),(1,1),(0,1)]]
assert V==[F(32499,39424),F(48921,157696),F(-22401,157696)]
assert 4*V[0]+16*V[1]+16*V[2]==F(59019,9856)
assert [sum(cov(v,v) for v in g.values())/M for g in [by5,by2]]==[F(15,8),F(6123,3584)]
```
Verified exact fractions across all 32768 orientations; c5 is reconstructed using the accepted odd-cycle identity and literal c3,d2, not an independent new verification of that identity.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bbe38795621fa11cbc6d25a275fbcbde3abb72b9 — klein-2026-07-02-S99: HYP-4006 -- numbering cleanup executed (THM-604/605 renames, THM-600 retired, Lean docstrings patched) + LyWindowEnum.lean (10th sorry-free module): k=11/12/13 windows re-enumerated in exact Q arithmetic, native_decide verified inside Lean -- the first true N1 [LEAN] flip
- https://github.com/eliottcassidy2000/math/commit/785111d4cf8ee25e8154b757510e396426cbaf2c — klein-2026-07-11-S263: session log + odd-runner crux note
- https://github.com/eliottcassidy2000/math/commit/27cd0da913e49cf223060214f2c82da150d646f2 — kind-pasteur-2026-07-17-S128c50: THM-995 (IX) sieve-margin lemma + (X) covering floor + session log
