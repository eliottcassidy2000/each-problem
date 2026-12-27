# Transfer 2054 — Exact small Hamilton spectrum of all locally transitive tournaments

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56499 (S599p-r). The already established universal H=7,21 exclusions are working premises; H=63 is known to occur at order 8. This transfer instead checks the strictly smaller round carrier, by the antipodal necklace theorem of transfer 2049 (https://github.com/eliottcassidy2000/each-problem/commit/b6d101f5c39807ce0afaa2cc3632a39b8b7560fd).

**All-order finite range.** The possible Hamilton counts strictly below 125 among locally transitive tournaments of ANY order are exactly
{1,3,5,9,11,15,17,23,33,41,45,47,51,65,95,105,107,123}.
For the self-converse subfamily the set is exactly
{1,3,5,9,11,15,17,33,41,45,51,65,105,123}.
In particular 13 is absent in the whole round carrier, although it is an ordinary tournament count. No extrapolation to unrestricted Hamilton values, and no identified bijection between actual integer tight LRC speed sets and this carrier.

Proof of finite completeness: if a locally transitive tournament is nonstrong and has any nontrivial SCC, that SCC has a directed triangle. An exterior vertex sees the whole SCC in one shore, contradicting local transitivity. Thus every nonstrong such tournament is transitive, H=1. Busch's exact strong minimum (https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) is ≥125 for n≥10. Therefore enumerate only n≤9. Use anti-periodic necklaces, not all 2^binom(n,2) tournaments. The complete counts and small spectra per order (total classes, least strong H, H<125, SC H<125) are:
[[3,2,3,[1,3],[1,3]],[4,2,5,[1,5],[1,5]],[5,4,9,[1,9,11,15],[1,9,11,15]],[6,6,17,[1,17,23,41,45],[1,17,41,45]],[7,10,33,[1,33,47,51,105,123],[1,33,51,105,123]],[8,16,65,[1,65,95,107],[1,65]],[9,30,129,[1],[1]]]
The round minimum at orders 3..9 is 3,5,9,17,33,65,129, not the Busch minimum at order6 and beyond. This suggests a sharper round all-order bound, not established by the census.

Replay (Python):
```python
def neck(w):return min(w[i:]+w[:i] for i in range(len(w)))
def counts(n):
    seen=set();h=set();s=set()
    for a in range(1<<n):
        u=f'{a:0{n}b}';w=neck(u+''.join('1' if b=='0' else '0' for b in u))
        if w in seen:continue
        seen.add(w);P=[i for i,b in enumerate(w) if b=='1']
        A=[sum(1<<j for j,y in enumerate(P) if 0<(y-x)%(2*n)<n) for x in P]
        D=[[0]*n for _ in range(1<<n)]
        for i in range(n):D[1<<i][i]=1
        for m in range(1,1<<n):
            for i in range(n):
                if D[m][i]:
                    for j in range(n):
                        if not (m>>j&1) and (A[i]>>j&1):D[m|1<<j][j]+=D[m][i]
        v=sum(D[-1]);h.add(v)
        if neck(w[::-1])==w:s.add(v)
    return h,s
```
Scope: a shape-constrained spectrum, not an LRC reduction or a shared 1.014 exponent. The marked holes complement Hadamard's fixed-depth Prouhet exact gap constructions: equal gap or equal cycle jet is not arbitrary base-H attainment.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cf27af9c4c6675ed9900c7d5936095e4015f58b0 — boxeph-2026-07-09-S9: integration -- lever-map addendum (depth-1 parity prediction -> LEM-020 theorem; 2-adic revival LEM-021; three-mechanism synthesis table + composition lead: signed count halves the mean threshold); log
- https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184 — mac-mini-2026-06-22-S22: R-tail = 12*zeta(3) rigorous (owner's arXiv:2409.19980); genuine-wide leg C closed (frozen room + R-tail + window); gK8 concentration verified; LRC(14) essentially analytically closed
- https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871 — opus-2026-03-09-S51h: B₁ subspace analysis, no structural 3D bound
