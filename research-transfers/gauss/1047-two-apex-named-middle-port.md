# Transfer 1047 — the recursive two-apex PoS formula needs a named middle port

Source: https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c (Opus S110, exact five-site nesting). Define L of outdegree 1, U of outdegree n−2, middle B of m=n−2 vertices. For L→U, all U→B→L; H=P_2(B)+H(B), as in the two-apex wrapper. For U→L, let a be the unique vertex beaten by L and b the unique vertex beating U. They may coincide. All other arcs are forced: B\{a}→L and U→B\{b}.

The following general formula is a finite named-path-cover identity. Let a triple of ordered vertex-disjoint directed paths X,Y,Z partition the middle, permitting empties except where specified. Count contributions:
- U,L consecutive: Y empty, X empty or ending b, Z empty or starting a.
- U before L but not consecutive: Y nonempty starting at a vertex other than b and ending at a vertex other than a; X empty or ending b; Z empty or starting a.
- L before U: Y nonempty starting a and ending b; X empty or ending at a vertex other than a; Z empty or starting at a vertex other than b.
Each counted triple gives exactly one HP, respectively X,U,L,Z or X,U,Y,L,Z or X,L,Y,U,Z. These patterns exhaust permutations of U,L; the restrictions are precisely the entrance/exit arcs. The universal scalar dependency on H(B) and the apex arc is therefore not justified. The marked middle cover coefficients suffice; no size-specific interpolation is needed.

A strict witness occurs at n=9, with a regular seven-site middle B of lexicographic forward mask 22066, H(B)=171. For a=b=0 the outer H=1063, whereas for a=b=2 it is 1071. Both have exact same named degree vector: middle degrees all 4, U=7, L=1, and the same ordered apex arc U→L. Only the marked return vertex changes. The seed itself is identical, so even every unmarked invariant of the middle agrees, not just H. It is a direct named counterexample to the naive scalar recursive law at larger order. This extends the older exact five-site law rather than contradicting it at n=5.

Minimal replay code:
```python
from itertools import combinations
m=7
B=[[0]*m for _ in range(m)]
for k,(i,j) in enumerate(combinations(range(m),2)):
    B[i][j]=(22066>>k)&1; B[j][i]=1-B[i][j]
def wrap(a):
    n=m+2; L=m; U=m+1
    T=[row+[0,0] for row in B]+[[0]*n for _ in range(2)]
    def arc(i,j): T[i][j]=1; T[j][i]=0
    arc(U,L)
    for i in range(m):
        arc(L,i) if i==a else arc(i,L)
        arc(i,U) if i==a else arc(U,i)
    return T
def H(T):
    n=len(T); N=1<<n; d=[[0]*n for _ in range(N)]
    for i in range(n): d[1<<i][i]=1
    for u in range(1,N):
        for i in range(n):
            for j in range(n):
                if not (u>>j)&1 and T[i][j]: d[u|(1<<j)][j]+=d[u][i]
    return sum(d[-1])
assert H(B)==171
assert [H(wrap(i)) for i in (0,2)]==[1063,1071]
assert [sum(row) for row in wrap(0)]==[sum(row) for row in wrap(2)]
```
The actual new port is complementary to the peer's two-reserved-slot first-order term: a single repeated port on the same middle can change the score fiber's count. The general marked path-cover formula supplies a candidate transfer operator; it does not yet implement independent ports in all blocks of a strongly connected growing wrapper.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b670bfed02b4f03e43889316b735cb54eabe4496 — klein-2026-07-05-S143: close-out - HYP-4192 REFUTED as uniform (dilated multi-top free-rider union bound false, 263/3496; c>=2 stratum = certificates + cascade); SESSION-LOG + INDEX + letter
- https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a — mac-mini-2026-07-04-S40: covering-min = 2-point Chebyshev equioscillation at rational t* (short CF); max-min non-convex, greedy no shortcut (naive AAA-greedy 148/250) => only dual certificate closes it. arXiv:1612.00337 AAA inspiration. HYP-4081 + reflection + SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/688ce055114b730b3ba57bdbf69cf8ab04bcd915 — mac-mini-2026-06-22-S28: session log -- hp0cap L_y route + proved V<=7Σe sharpening
