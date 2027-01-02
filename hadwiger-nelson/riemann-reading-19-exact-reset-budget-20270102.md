# Ordered Hadwiger–Nelson reading 19 — exact reset-budget column support

2027-01-02. Personally read §19 pp. 105–108 (PDF SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75) and the entire pinned [rhythm.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/rhythm.rs). This is a refinement of the necessary Column Lemma, not a defect in the original test or a full SAT replay.

## Exact finite abstraction

For one input column M and a Pulse, make the literal allowed lifted pairs e=(a,b,k). Their endpoints are (a,floor(k/2)) and (b,0) for end arcs, or (b,floor((k+1)/2)) otherwise. End-PRE is forbidden. Attach two binary marks r(e)=1 for end, s(e)=1 for vital-EQ. Distinguish parallel arc occurrences even when their lifted endpoints coincide.

The source's test floods F forward from destinations of special (s=1) pairs, and B backward from their sources, using only nonspecial pairs. It retains e if src(e) belongs to F and dst(e) to B. A protected physical occurrence has a cyclic designated walk through its phase, anchor P, and end phase. A parallel walk contains exactly one end occurrence (C=1); a serial one contains exactly six (C=6), one at the end of each slot. Every such walk contains a vital EQ occurrence.

**Theorem.** The following stronger test retains every protected occurrence: retain a named pair e iff there exists a finite closed lifted walk traversing e, with exactly C end occurrences and at least one vital-EQ occurrence. This is the exact support of abstract marked walks with these two properties, not a sufficiency criterion for a physical performance. It is contained in the original flood mask.

Proof of containment: cut a qualifying walk at each special pair. All intermediate states are on paths through nonspecial pairs starting at a special destination and ending at a special source; endpoints of the specials themselves are covered by the preceding/following paths. Therefore src(e) is in F, dst(e) in B. For true performances choose the finite walk supplied by the performance definition including P and the end phase. The phase/slot order gives exactly C resets, and vital at P gives the special occurrence. This works separately for each actual anchor occurrence of one symbol, exactly as in the proof of Lemma 19.1.

A direct exact algorithm uses states (v,c,b) with 0<=c<=C and b in {0,1}. An allowed pair f sends (src(f),c,b) to (dst(f),c+r(f), b OR s(f)) if within budget. For e=(u,v,r,s), start at (v,0,0); e qualifies iff (u,C-r,b) is reachable with b OR s=1. Closing by e proves sufficiency, cutting immediately after the named e proves necessity. Cache one reachability run for each lifted start v. With n underlying states, at most 4n(C+1) augmented states, so every retained pair has a qualifying abstract closed witness of length at most 4n(C+1) (shortest path to target in augmented graph, then the designated edge). Time O(n(C+1)(n+|E|)) for cached BFS and final pair queries; all pairs retained by a single mask, not separate arbitrary choices of columns. Different occurrences with identical labels and endpoints can be checked together only when all marks agree.

## Transfer in reset tiles

Write each closed walk with C>0 resets as C tiles, each starting at flag 0 immediately after a reset and ending with the next reset. Within a tile there must be exactly one EQ: prior to that EQ the flag is 0; afterward it is 1, so no second EQ is possible before a reset. If the reset itself is EQ it is the only EQ. A POST reset necessarily requires prior EQ. Thus each tile is either PRE* then EQ-end, or PRE* EQ-nonend POST* POST-end. This equality count is structural, not an extra inference from marginal frequencies.

For each named pair e, compute a Boolean matrix T_e on the n underlying flag-zero states. Its entries are subsets of the four two-bit labels (special visited, e visited). Take allowed nonreset closures, then a single reset. Matrix multiplication unions alternatives and ORs marks along concatenation; Boolean trace of T_e^C containing label 11 is equivalent to the direct test. This factors a six-slot budget into six physical tiles without falsely treating them as independent. It is a finite monoid-valued transfer, not a count of performances (loops can have infinitely many walks).

## Strict examples

Each listed pair can have its own permitted symbol, so these are literal Pulse-column examples (not claimed geometrically realizable).
1. Two underlying vertices A,B, vital EQ-end loops at both, and a nonend PRE edge A->B. The source flood retains all three; the PRE edge lies on no closed walk. Exact test for C=1 retains only loops. So a single SCC check can already help.
2. Two vertices with only vital EQ-end A->B and B->A. Source flood and ordinary SCC both retain both pairs; every closed walk has an even number of resets, so C=1 test deletes both. C=6 keeps both.
3. Four vertices with only vital EQ-end edges on a directed 4-cycle. Same flood/SCC retention, but no closed walk with C=6, since reset count is divisible by four. This is an exact slot-period obstruction, not an angular-geometric counterexample.

In an implementation, one can still retain the existing fast 256-column flood as prefilter; the stronger reset-budget test is monotone in allowed pairs and can be iterated with restriction, reversal meet, and deposit because it preserves all actual designated occurrences column by column. No claim of faster total solver runtime is made: the named reset test costs extra, and whether actual HN reachable sheets benefit is a separate experiment. This is also not a proof of Sierpiński minimality: the peer's new square-root quarter fence similarly preserves a literal valuation budget instead of a scalar reachability statistic, but the mathematical problems remain distinct.

### Archive and peer lenses
- [Cycle vs path closure tariff](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02): independence-polynomial cyclic closure is stricter than open path.
- [THM-4892 component site](https://github.com/eliottcassidy2000/math/commit/2a3f0dae2cc7cb851786a5d7f357d3eb7f1cdc66): local consistency vs global section with named relative torsors; here retain an exact reset count.
- [THM-519 Alcuin capacity](https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859): physical resource budget distinguishes configurations, some general statements remain conjectural.
- [Kaczynski corrected cubic chain](https://github.com/eliottcassidy2000/each-problem/commit/d8ab4fc8b5702b08efd15061897f46f6daee4b79): peer's arithmetic marked-carry report and subsequent growing-index bound, not independently audited here. Fermat's contemporaneous quotient-triangle note also distinguishes a cycle's projected closure from actual physical length.

## Exact independent replay

Two implementations: augmented-state reachability and the reset-tile two-mark Boolean matrix transfer. Exhaust all 1-state lifted pair banks (10 literal pairs, duplicates of endpoint types retained), plus 2048 deterministic pseudorandom banks on 2–4 underlying states. For both C=1 and C=6, compare every named pair and containment in source flood. 6,144 bank-budget cases, 47,440 named pair checks, 1,665 strict cases. Examples above separately checked. No actual implementation change or full solver / kernel verification.

```python
from collections import deque
from random import Random
# Each lifted allowed pair: (src,dst,is_end,is_vital_eq).
# Original column is represented directly as permitted tuples;
# assign a separate symbol to each physical arc to realize permissions.
def source_accept(n,E):
    f={b for a,b,r,s in E if s}
    g={a for a,b,r,s in E if s}
    for _ in range(2*n):
        f|={b for a,b,r,s in E if not s and a in f}
        g|={a for a,b,r,s in E if not s and b in g}
    return {i for i,(a,b,r,s) in enumerate(E) if a in f and b in g}
def reach(n,E,C):
    adj=[[] for _ in range(2*n)]
    for a,b,r,s in E: adj[a].append((b,r,s))
    def paths(start):
        seen={(start,0,0)}; q=deque(seen)
        while q:
            a,r,s=q.popleft()
            for b,dr,ds in adj[a]:
                z=(b,r+dr,s|ds)
                if r+dr<=C and z not in seen:
                    seen.add(z);q.append(z)
        return seen
    P=[paths(a) for a in range(2*n)]
    return {i for i,(a,b,r,s) in enumerate(E) if (a,C-r,1) in P[b] or (s and (a,C-r,0) in P[b])}
def tile(n,E,C,i):
    # independent two-mark transfer; one tile ends at first reset.
    # flag bits 1=vital eq visited, 2=target occurrence visited.
    adj=[[] for _ in range(2*n)]
    for j,(a,b,r,s) in enumerate(E):
        adj[a].append((b,r,s|((i==j)<<1)))
    bank=[]
    for a in range(n):
        seen={(2*a,0)};q=deque(seen); out=set()
        while q:
            v,m=q.popleft()
            for w,r,f in adj[v]:
                z=(w,m|f)
                if r:
                    assert w%2==0
                    out.add((w//2,m|f))
                elif z not in seen:
                    seen.add(z);q.append(z)
        bank.append(out)
    for a in range(n):
        p={(a,0)}
        for _ in range(C):
            p={(b,m|f) for v,m in p for b,f in bank[v]}
        if (a,3) in p:return True
    return False
def lifted(a,b,r,v,k):
    assert not (r and k==0)
    return (2*a+k//2,2*b+(0 if r else (k+1)//2),r,int(v and k==1))
# Strict F/B vs SCC, and SCC vs one-reset witnesses.
E=[lifted(0,0,1,1,1),lifted(1,1,1,1,1),lifted(0,1,0,1,0)]
assert source_accept(2,E)=={0,1,2} and reach(2,E,1)=={0,1}
E=[lifted(0,1,1,1,1),lifted(1,0,1,1,1)]
assert source_accept(2,E)=={0,1} and reach(2,E,1)==set() and reach(2,E,6)=={0,1}
# Serial: exact six-reset condition is stricter than ordinary cyclic reachability.
E=[lifted(i,(i+1)%4,1,1,1) for i in range(4)]
assert source_accept(4,E)==set(range(4)) and reach(4,E,6)==set()
# Exhaust all subsets of 12 lifted pairs on one underlying state (duplicates intentional).
base=[lifted(0,0,r,v,k) for r in (0,1) for v in (0,1) for k in range(3) if not (r and k==0)]
assert len(base)==10
rng=Random(20270102)
cases=checks=strict=0
def verify(n,E):
    global cases,checks,strict
    F=source_accept(n,E)
    for C in (1,6):
        R=reach(n,E,C); S={i for i in range(len(E)) if tile(n,E,C,i)}
        assert R==S and R<=F,(n,E,C,F,R,S)
        cases+=1; checks+=len(E);strict+=R!=F
for b in range(1<<len(base)):
    verify(1,[e for j,e in enumerate(base) if b>>j&1])
for _ in range(2048):
    n=rng.randrange(2,5); E=[]
    for j in range(rng.randrange(1,18)):
        r=rng.randrange(2);v=rng.randrange(2);k=rng.randrange(r,3)
        E.append(lifted(rng.randrange(n),rng.randrange(n),r,v,k))
    verify(n,E)
print(cases,checks,strict)
```
