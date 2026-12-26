# Transfer 1026 — literal cycle-arc profiles repair the archived six-site SRCP counterexample

Source: [KPS S19 / THM-265](https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e). The archive's c5_per_arc function actually counts five-vertex subsets supporting a directed Hamilton cycle and containing both endpoints of an edge, even if the arc itself does not participate. Its find_all_odd_cycles also collapses every support to one witness. So two readings are being conflated. This transfer separates them with an exact finite replay; it does not claim the full SRCP conjecture at arbitrary order.

Use lexicographic unordered pairs (i,j), i<j; mask bit 1 means i→j, bit 0 means j→i. For each literal directed simple odd cycle (count once up to cyclic rotation, keep different orders on the same support), increment its length's counter on each actual arc of the cycle. Compare the independently sorted lists for lengths 3,5,... to the archive's support-only list. Calculate actual H by subset DP.

## Exact six-site results
Across all 32768 named boards the literal 3- and 5-cycle arc profiles form 32 fibers; none has distinct H. Retaining joint per-arc pairs (count3,count5) rather than independent sorting also gives 32 fibers, all H-homogeneous. By contrast the archive's 3 + five-support endpoint profile gives 31 fibers, with the reported H=33/37 collision. Concrete masks 152 and 156 respectively give H=37 and H=33. Each has fourteen literal single odd cycles; the first has two pairs of disjoint odd cycles, the second one. The common support-only sorted vectors are
(0,0,1,1,1,1,1,1,2,2,2,2,2,2,3)
and
(3,3,3,3,3,3,3,3,3,3,4,4,4,4,4).
Actual arc profile is stronger and separates them; it is the support-only observer that demonstrably fails at n=6. A second independent check calculated H by subset DP and actual odd-cycle polynomial on all boards, with zero discrepancies. No claim that every support-only collision is genuinely a lost topology after keeping *literal* counts.

Padding each of the two boards by singleton SCCs adds identical zero arc counts at every length, introduces no odd cycles, and preserves H. Therefore the archived support-endpoint definition fails at every n>=6 even with all odd lengths included. This is an all-order extension of the finite witness, not a refutation of the literal arc-count conjecture.

## Reproducible enumeration (Python, no external libraries)
```python
from itertools import combinations
def profile(out):
    n=len(out); E=list(combinations(range(n),2))
    ix={e:i for i,e in enumerate(E)}
    W=[[0]*len(E) for _ in range((n-1)//2)]
    supports=set()
    def visit(r,p,U):
        u=p[-1]; l=len(p)
        if l>=3 and l%2 and (out[u]>>r)&1:
            if l==5: supports.add(U)
            for a,b in zip(p,p[1:]+p[:1]):
                W[(l-3)//2][ix[tuple(sorted((a,b)))]]+=1
        for v in range(r+1,n):
            if not (U>>v)&1 and (out[u]>>v)&1: visit(r,p+[v],U|1<<v)
    for r in range(n): visit(r,[r],1<<r)
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for U in range(1,1<<n):
        for u in range(n):
            if dp[U][u]:
                for v in range(n):
                    if not (U>>v)&1 and (out[u]>>v)&1: dp[U|1<<v][v]+=dp[U][u]
    separate=tuple(tuple(sorted(w)) for w in W)
    joint=tuple(sorted(zip(*W)))
    support=(tuple(sorted(W[0])),tuple(sorted(sum((U>>i)&1 and (U>>j)&1 for U in supports) for i,j in E)))
    return separate,joint,support,sum(dp[-1])
def board(m,n):
    out=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if (m>>k)&1:out[i]|=1<<j
        else:out[j]|=1<<i
    return out
banks=[{}, {}, {}]
for m in range(1<<15):
    *keys,H=profile(board(m,6))
    for B,k in zip(banks,keys): B.setdefault(k,set()).add(H)
assert [len(B) for B in banks]==[32,32,31]
assert [sum(len(v)>1 for v in B.values()) for B in banks]==[0,0,1]
```

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5fe4c8a19ef17f9ab8810496c0c6cc579be9a766 — opus-2026-07-23-S4: note independent convergence with kps-S140b (Fact B = band criterion, 61 vs 60) and contribute the per-core defect-1 sharpening (6 of 13 cores vacuously closed)
- https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a — opus-2026-03-16-S90aq: tau_k^k = 1/(2-tau_k), trace triangle, universal zone
- https://github.com/eliottcassidy2000/math/commit/a4f8acfaa3ea41b828bdd7806a023986955cfcc0 — opus-2026-07-20-S445: THM-1970 H at the formula/#P edge (harmonic boundary: degree-k census defect grows, char_S misses H, permanent/determinant gap; refined object = path-system poly) + reflection + HYP-8715
- The [named degree-pair OCF deck](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50) already distinguishes knowing literal intersections from scalar histograms. The current correction is earlier in the pipeline: ensure the counted arcs actually belong to the cycles.

## Independent isomorphism-class extension through order eight

I also generated every unlabeled tournament recursively: extend each canonical n−1 class by a new vertex in all 2^(n−1) directions, then canonicalize by sorting the outdegrees and minimizing the orientation mask over each equal-degree permutation block. This is exhaustive by deleting a vertex from any target board; the canonicalizer is exact because isomorphisms preserve the named degree groups. Run the literal profile and independent path DP on these representatives. Results:

| n | isomorphism classes | separately sorted literal fibers | joint literal fibers | differing-H fibers |
|---|---:|---:|---:|---:|
| 6 | 56 | 32 | 32 | 0 |
| 7 | 456 | 249 | 249 | 0 |
| 8 | 6880 | 3341 | 3341 | 0 |

Reproduction (append to prior Python, this uses only the separately/joint keys at n>=6):
```python
from itertools import permutations,product
def canonical(out):
    n=len(out)
    groups={}
    for i,u in enumerate(out): groups.setdefault(u.bit_count(),[]).append(i)
    best=None
    for blocks in product(*(permutations(groups[d]) for d in sorted(groups))):
        p=sum((tuple(b) for b in blocks),())
        x=sum(1<<k for k,(i,j) in enumerate(combinations(range(n),2)) if (out[p[i]]>>p[j])&1)
        best=x if best is None else min(best,x)
    return best
masks={0}
for n in range(2,9):
    nxt=set()
    for m in masks:
        old=board(m,n-1)
        for r in range(1<<(n-1)):
            out=old+[r]
            for j in range(n-1):
                if not (r>>j)&1:out[j]|=1<<(n-1)
            nxt.add(canonical(out))
    masks=nxt
    if n>=6:
        B=[{},{}]
        for m in masks:
            a,b,_,h=profile(board(m,n))
            for bank,k in zip(B,(a,b)):bank.setdefault(k,set()).add(h)
        assert (len(masks),len(B[0]),len(B[1]))=={6:(56,32,32),7:(456,249,249),8:(6880,3341,3341)}[n]
        assert all(len(v)==1 for bank in B for v in bank.values())
```
This is an all-class finite certificate through eight, not a proof at growing size. Adjoining singleton SCCs preserves the support-only counterexample, whereas the literal read survives at least this finite horizon.
