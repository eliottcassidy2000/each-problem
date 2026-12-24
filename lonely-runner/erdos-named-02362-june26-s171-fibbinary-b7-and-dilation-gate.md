# June 26 S171 — fibbinary fourth valuation rung and exact dilation terminal tests

Named rotation 2362. [Source S171 automatic lacunary packet filter](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_automatic_lacunary_packet_filter_codex_s171.py) computes exact interval components for automatic rows and insists the language be tied to a physical safe set. We advance the immediately preceding June26 S170 fibbinary bank by one valuation rung, and use the resulting finite clock viewpoint to settle a separate aligned near-dilation family's terminal test.

## A. All-height strict fibbinary LRC14, max valuation7

A fibbinary speed has no adjacent binary 1s. Let V be at most 13 such positive speeds, B=max v2(v)=7. We prove strictly safe time exists on one of 256,512,1024, regardless of actual heights.

At the first two clocks Q=256,512 every speed is classified by its low nine bits. There are exactly 87 positive fibbinary residues below512 not divisible by256. Residue128 is mandatory (one runner must have valuation7, so bit8 is zero). On each clock evaluate odd numerators up to reflection (64+128=192 entries). A runner contributes its literal danger mask, where 14 min(rv mod Q,Q-rv mod Q)<Q. Equality is impossible. Blocking both clocks is exactly a set cover with mandatory residue128.

Complete integer branch-and-bound proves no simultaneous cover of total size <=12. Budget13 has exactly SIX minimum covers. The branching recurrence is the same exact disjoint-hitter lower bound as preceding S170: choose an uncovered index with fewest remaining hitters, branch on each hitter, excluding earlier ones. A greedy collection of uncovered indices having disjoint available hitter sets is a certified lower bound on the number of new runners required. No approximation or extrapolation is used.

Exact node counts at budgets 10,11,12,13 are 4,899; 37,573; 322,328; 2,896,913. Through12 no covers; six at13. For each of six residue sets, all possible next-bit lifts to1024 must select v or v+512 (the latter allowed iff bit8 is zero). The 13 residue classes are distinct, because no smaller inventory blocks both. Exact third-clock lift counts and min/max safe reflection representatives:

    [2,10,16,17,42,74,128,162,258,273,288,322,336]: 256 lifts, min 35, max 46
    [2,10,16,42,128,130,146,148,162,258,288,322,336]: 512 lifts, min 30, max 52
    [2,16,42,128,130,146,148,162,164,258,288,322,336]: 512 lifts, min 30, max 52
    [2,16,42,128,130,146,148,162,258,288,322,336,338]: 256 lifts, min 30, max 54
    [2,10,16,80,82,84,128,130,138,144,258,266,292]: 1024 lifts, min 22, max 58
    [1,10,16,80,82,84,128,130,138,144,257,258,292]: 1024 lifts, min 27, max 48

Total 3584 literal lift choices, all positive on the third clock. The sharp minimum is 22 reflection representatives = 44 safe odd numerators, attained for e.g. [2,16,80,82,84,128,258,266,292,522,642,650,656]. Every actual speed row with maximal valuation7 reduces to one of those lifts if the first two clocks fail. The third clock then clears. This is an unbounded-height theorem, not just a finite speed-box check. Combined with preceding S170 it closes B<=7 uniformly.

Reproducer, using exact Python integers (the primary search was executed in JavaScript BigInt):
```python
from itertools import product
def fib(v): return not (v & (v>>1))
def danger(v,r,q):
    x=v*r%q
    return 14*min(x,q-x)<q
V=[v for v in range(1,512) if fib(v) and v%256]
U=[(q,r) for q in (256,512) for r in range(1,q//2,2)]
M=[sum(1<<j for j,(q,r) in enumerate(U) if danger(v,r,q)) for v in V]
H=[sum(1<<i for i,m in enumerate(M) if m>>j&1) for j in range(len(U))]
full=(1<<len(U))-1; allv=(1<<len(V))-1
first=V.index(128)
def find(budget):
    out=[];nodes=0
    def dfs(left,avail,k,chosen):
        nonlocal nodes
        nodes+=1
        if not left:
            out.append(tuple(sorted(V[i] for i in chosen))); return
        if not k: return
        rows=[]
        for j,h in enumerate(H):
            if left>>j&1:
                h&=avail
                if not h: return
                rows.append((h.bit_count(),j,h))
        rows.sort()
        bank=0;need=0
        for _,j,h in rows:
            if not bank&h: bank|=h;need+=1
        if need>k:return
        h=rows[0][2]
        opts=[i for i in range(len(V)) if h>>i&1]
        opts.sort(key=lambda i:(-(M[i]&left).bit_count(),i))
        for i in opts:
            avail&=~(1<<i)
            dfs(left&~M[i],avail,k-1,chosen+[i])
    dfs(full&~M[first],allv&~(1<<first),budget-1,[first])
    return sorted(set(out)),nodes
none,n12=find(12)
covers,n13=find(13)
assert not none and len(covers)==6
assert (n12,n13)==(322328,2896913)
counts=[]
for C in covers:
    values=[]
    for R in product(*[[v] if v&256 else [v,v+512] for v in C]):
        values.append(sum(all(not danger(v,r,1024) for v in R)
                          for r in range(1,512,2)))
    counts.append((len(values),min(values),max(values)))
assert sum(x[0] for x in counts)==3584
assert min(x[1] for x in counts)==22
```

## B. Exact dilation terminal gate (independent of fibbinary)

Inspired by [Klein S43](https://github.com/eliottcassidy2000/each-problem/commit/474f9d75baf1ca7cff0ad04b77e79b617b66dd95), which correctly identifies the false absolute finite-height occupancy cutoff for aligned near-dilations. Such a row need not obey the archive's moment estimate, but its terminal gate has a direct certificate.

Suppose C is a fixed integer core, s a strict safe phase for C at h. Consider the dilated core dC and added speeds w_i=a_i d+b_i, with positive speeds and integer d>0. The d times t_j=(j+s)/d, j=0,...,d-1, all retain the exact same core safety. Runner i sees the phases a_i s+b_i(j+s)/d. The j-grid modulo 1 has q_i=d/gcd(d,b_i) points each repeated d/q_i times (include gcd(d,0)=d). A closed danger arc of length 2h contains at most floor(2h q_i)+1 grid points. Therefore at least

    d - sum_i (d/q_i) min(q_i, floor(2h q_i)+1)

times are strictly safe for the entire row. If this is positive, it is a proof using a common physical j even when the added runners are perfectly correlated. The core's actual phase s and the grid's shifted intercept matter for sharper exact counts; the displayed bound uses only worst-case positions.

In Klein's concrete family P=d{1,...,11}+{12d+1}, v=13d, take C={1,...,11,13} and s=1/12. All twelve core distances are >=1/12. The outsider at t_j has phase t_j itself modulo1, since 12s=1. For any d>=2, j=floor(d/2) gives ||t_j||>=1/3>1/12. Thus M>=1/12 for every d>=2, a strict LRC14 certificate including the d large divisor-covering examples where the cited absolute cutoff fails. This does not rescue the incorrect cutoff inequality. More quantitatively at threshold1/12 the at-least-grid count is d-floor(d/6)-1. Every one of those points has a neighborhood of radius (1/12-1/14)/(13d)=1/(1092d) in the strict-safe set at h=1/14, because max speed13d and the distance functions are Lipschitz. These neighborhoods are disjoint (grid spacing1/d). Thus strict safe measure >= (d-floor(d/6)-1)/(546d). This bound is useful even where fragmentation invalidates absolute component counts.

The general gate is a fixed-core sufficient condition, not a replacement for proving strictness of all cores. It retains the real phase and the joint finite grid simultaneously.

## Cross-archive

[June26 S170 four residue covers and 2304 lifts](https://github.com/eliottcassidy2000/each-problem/commit/4efc372172ee2c46e08ef3a1155b58941610e4b5), [S41 moving observer event-cancellation](https://github.com/eliottcassidy2000/each-problem/commit/6d43cbedf59d916d070527401c3296abcb79cc83), and [S54 prime-atom compensation](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf) have distinct relevant mechanisms: next-bit repair, actual phase over a fixed geometric core, and joint residue feasibility. [Klein S42 occupancy flux](https://github.com/eliottcassidy2000/each-problem/commit/5f06bbf373db95d88abdb80a6b955a093fd1b31d) and his S43 counterpart separate actual geometry from a false scalar bound. Our repair retains named numerator masks rather than merely their marginal counts. B>=8 and unrestricted LRC14 remain open.
