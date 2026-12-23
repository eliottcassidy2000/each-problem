# June 26 S170 — exact fibbinary three-clock repair, all heights

Named rotation 2361. [Historical S170 lacunary automaton carrier](https://github.com/eliottcassidy2000/math/commit/66b090e575f2dc414bd1999bb01fa9d3eabe5ec2) measures first-13 fibbinary and Moser rows and insists that the automaton state must retain exact safe components rather than serve as a scalar certificate. The immediately preceding S178 transfer proved the Moser valuation-tree and two-clock bank. Here the larger fibbinary language is treated separately: two clocks really fail at 13, but the third uniformly repairs them for max valuation6.

Let a positive integer be fibbinary when n&(n>>1)=0, i.e. it has no adjacent binary 1s. Let V be any row of at most 13 such speeds and B=max v2(v). At threshold 1/14, a reduced odd numerator r at Q=2^a is safe exactly when 14 min(rv mod Q,Q-rv mod Q)>Q for all v. Equality is impossible at dyadic Q. Only the retained low bits matter, regardless of actual heights.

## Theorem

For EVERY fibbinary row of at most 13 distinct speeds with B<=6, at least one of the clocks 2^(B+1), 2^(B+2), 2^(B+3) has a strict safe unit numerator. For B<=5 the first clock alone suffices even at arbitrary cardinality. For B=6, the first two clocks admit exactly FOUR minimum simultaneous blocking sets of 13 residue classes modulo256; no smaller blocker. For all actual fibbinary lifts of those four sets to modulo512, the third clock has at least 22 safe odd numerators, sharply attained. Thus the 13-parameter obstruction is genuinely repaired, not just moved to an unbounded search.

### Low-depth full-language controls

At the first clock Q=2^(B+1), nonzero residues of all fibbinary speeds with max valuation B lie among all nonzero fibbinary residues modulo Q, and the top residue 2^B occurs. For B=0,1,2,3,4,5 the full-bank safe odd numerator sets respectively are

    {1}; {1,3}; {1,3,5,7}; {5,11};
    {5,11,21,27}; {5,27,37,59}.

These are direct integer checks on at most 20 residues and 32 odd numerators. In fact this proves the entire low-depth subclass, not just the named source's first13 examples.

### Two-clock joint exact cover at B=6

For Q=256 all allowed residues are the 53 positive fibbinary values <256 not divisible by128. Residue 64 is mandatory: an actual speed with valuation6 has low bit6 set and adjacent bit7 zero. Build a 96-bit receiver indexed by odd numerators below Q/2 (reflection representatives) for each of Q=128 and Q=256. A speed's mask contains the indices where it is dangerous (strictly <1/14). A simultaneous blocking inventory is exactly a set cover of the full mask including 64.

The exact cover algorithm below branches on an uncovered index with fewest available hitters. In each branch force one hitter and exclude all earlier hitters of that chosen index: each valid set has a unique first such hitter, so the branches are exhaustive and disjoint. If a family of uncovered indices has pairwise disjoint available hitter sets, any completion needs at least its cardinality; greedy disjoint packing gives a valid lower bound. No LP tolerances or probabilistic assumptions.

Run with budget12 total: 2,287 recursive nodes, no covers. Budget13: 19,204 nodes, exactly four covers. Sorted residue sets, exact number of third-clock lifts, min/max reflection-normalized safe counts:

    [1,5,8,40,41,42,64,65,69,72,129,133,146]: 1024 lifts, min 11, max 29
    [1,5,8,21,64,65,73,74,81,129,144,161,168]: 512 lifts, min 15, max 26
    [1,8,21,64,65,73,74,81,82,129,144,161,168]: 512 lifts, min 15, max 26
    [1,8,21,64,65,73,74,81,129,144,161,168,169]: 256 lifts, min 15, max 27

Since fewer than 13 classes cannot block both clocks, any actual row of <=13 speeds blocking both must use each class in one of the four inventories exactly once. Every lift mod512 of a class v is either v itself or v+256 if bit7 is zero; adding bit8 when bit7 is one violates the language. Both retain valuation6 constraints unchanged. This gives exactly 2304 lift choices (1024+512+512+256); no high bits lost can change the 512-clock receiver. Literal checks give the sharp minimum11 reflection representatives, hence22 odd numerators. One minimizing lift is [1,8,40,41,42,64,129,133,146,261,321,325,328].

### Complete replay (Python integers, exact)

```python
def fib(v): return not (v & (v>>1))
def danger(v,r,q):
    x=v*r%q
    return 14*min(x,q-x)<q
V=[v for v in range(1,256) if fib(v) and v%128]
U=[(q,r) for q in (128,256) for r in range(1,q//2,2)]
M=[sum(1<<j for j,(q,r) in enumerate(U) if danger(v,r,q)) for v in V]
H=[sum(1<<i for i,m in enumerate(M) if m>>j&1) for j in range(len(U))]
full=(1<<len(U))-1
allv=(1<<len(V))-1
first=V.index(64)
def find(budget):
    out=[]; nodes=0
    def dfs(left,avail,k,chosen):
        nonlocal nodes
        nodes+=1
        if not left:
            out.append(tuple(sorted(V[i] for i in chosen)))
            return
        if not k: return
        rows=[]
        for j,h in enumerate(H):
            if (left>>j)&1:
                h &= avail
                if not h: return
                rows.append((h.bit_count(),j,h))
        rows.sort()
        bank=0; need=0
        for _,j,h in rows:
            if not (bank&h):
                bank|=h; need+=1
        if need>k: return
        h=rows[0][2]
        opts=[i for i in range(len(V)) if (h>>i)&1]
        opts.sort(key=lambda i: (-(M[i]&left).bit_count(),i))
        for i in opts:
            avail &= ~(1<<i)
            dfs(left&~M[i],avail,k-1,chosen+[i])
    dfs(full&~M[first],allv&~(1<<first),budget-1,[first])
    return sorted(set(out)),nodes
none,n12=find(12)
covers,n13=find(13)
assert not none and len(covers)==4
assert (n12,n13)==(2287,19204)
from itertools import product
counts=[]
for C in covers:
    values=[]
    for R in product(*[[v] if v&128 else [v,v+256] for v in C]):
        values.append(sum(all(not danger(v,r,512) for v in R)
                          for r in range(1,256,2)))
    counts.append((len(values),min(values),max(values)))
assert sum(x[0] for x in counts)==2304
assert min(x[1] for x in counts)==11
```

This is an exact finite proof for an *unbounded-height* family because each clock depends only on finitely many low bits. The proof does not extrapolate to B>=7 or general LRC14. The two-clock failure already occurs in actual 13-speed rows (any of the four residue sets as a literal speed set); it is not a counterexample to the conjecture.

## Structural links

[S172 worldline sheet cost](https://github.com/eliottcassidy2000/each-problem/commit/13a74cdc6b9ea5c7f509d9baa35c18c8d436d60e) shows why dropping a sheet loses a named predicate: each residue has one or two genuine lifts at the next clock. [S178 Moser two-clock strict family](https://github.com/eliottcassidy2000/each-problem/commit/ed3e9c5a26fad10e78217612e7badf551e61b7be) proves a narrower base4 digit family cannot block the first two clocks until 19 residue classes at B=8; fibbinary is strictly larger and the exact cost13 demonstrates the difference. [S169 gap-d carry normal form](https://github.com/eliottcassidy2000/each-problem/commit/ce8f988aa767d268bca12f9b1dc34113ea07028c) gives the fundamental path-independent-set language but cannot identify the lifted physical cover. Peer [Opus S221 sector pairwise rigidity](https://github.com/eliottcassidy2000/each-problem/commit/886b65cde88eeec4464720a6a6635f73c357ebb6) distinguishes named labels from pair probabilities; our two-clock inventory similarly must be the SAME residue set. [Hadamard S212 feedback-two maxima](https://github.com/eliottcassidy2000/each-problem/commit/9864e8f3cb66382cb4639591ea1412cc3d18d871) retains physical segment colors instead of formal capacities. No general LRC or automatic-sequence proof follows. Next: B=7 combined receiver, or exploit low-depth exclusion to force a small number of named high-level repairs.
