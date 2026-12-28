# Conversation session 003 — phase-torus tournament chambers and the exact Lonely Runner spacing spectrum

Passage 081, lines 44242–44908 inclusive, bytes [1056071,1072028), SHA-256 b0d80bb44caaa53617e7f42c676c2d97af054c621bdfec734f1cb7f827542b87. Whole source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Third of 87 frozen randomized passages, read in full. [Discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429).

The passage distinguishes eight-position quadratic chord geometry from nine-position cubic geometry, balances residues mod nine, and proposes the relative phase torus as a mathematical model. Here we use only the precise torus and orientation definitions. The result is an all-order sharp pairwise separation theorem **inside a fixed phase-tournament chamber**. It is not a claim about psychology, physical time, or a proof of the ordinary Lonely Runner conjecture (which asks about particular one-dimensional trajectories rather than freely choosing all phases).

## 1. Which boards does the relative torus realize?

On P_n=(R/Z)^n/(diagonal rotation), omit the hyperplanes x_i−x_j=0 or 1/2 mod one, so every pair has an unambiguous orientation: i→j iff 0<x_j−x_i<1/2 mod one. Multiplication by two on P_n has deck group (F_2)^n/<1>, the switching group from the passage. A half-turn of selected vertices switches exactly the cross arcs, since the sign of sin(2π(x_j−x_i)) changes by (−1)^(e_i+e_j).

Fix root x_0=0 and move each other phase by a half-turn into y_i in (0,1/2), keeping its original sheet bit f_i. The orientation after switching is the total order beginning at the root and following the sorted y_i. Conversely, any sorted y-order and choice of n−1 bits gives a realization. These charts are precisely the chambers: an orientation determines the root bits (root arcs) and the transitive switched order. Every chamber is an open simplex, all have equal Haar volume 1/[2^(n−1)(n−1)!], and there are exactly 2^(n−1)(n−1)! labeled realizable tournaments.

This is the classical locally transitive (rank-two sign) class, not a novel classification: see [the rank-two characterization](https://openreview.net/pdf?id=zzk231Ms1Ih#page=5) and [circular tournament definition](https://borowiecki.dev/pdf/2612.14000#page=25). For the elementary count, after switching into a common half-circle, root normalization gives unique bits and ordering; no arbitrary tournament realization is implied. In particular the full torus has nontrivial winding, but an individual chamber is simply connected, so the nontrivial switching deck transformations require crossing excluded walls. This supplements rather than replaces [the peer's wall-crossing distance bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798448421494859).

## 2. Exact geometry in one named chamber

Let delta_C be the supremum over phases in a fixed chamber C of min_(i<j)||x_i−x_j||. This equals the shortest consecutive circular gap. Add the antipodes of all n chosen sites to form 2n distinct micro-sites. Because the chamber is fixed, their order is fixed. There are n microinterval lengths u_1,...,u_n, each repeated at its antipode, and sum u_i=1/2.

Construct a multigraph G_C with n vertices, one for each actual circular gap between consecutive chosen sites. For every antipodal pair of microintervals, create a single edge connecting the two actual gaps containing them. A loop contributes twice to the incident sum. If B is this incidence matrix, the actual gap vector is exactly B u, all u_i>0. Conversely every positive u with total 1/2 realizes this chamber. In particular the graph retains the named antipodal matching, not just the circular count.

Scale the variables by the target gap. The largest possible gap in the closed simplex is

    delta_C = 1/(2 rho_f(G_C)),
    rho_f(G_C)=min {sum w_e : w_e>=0, B w>=1}.

Allowing zero microintervals computes exactly the supremum in the open simplex: positive convex perturbations approximate every closed-simplex solution. This distinction matters at even n or certain nonregular boards.

### G_C is an odd cycle with attached leaves (loops allowed)

There are n vertices and n edges. Following the microintervals through one half-circle changes one endpoint of the corresponding graph edge at a time, because there are no antipodally coincident actual sites. Consecutive edges share a vertex; every actual gap contains at least one microinterval. Hence G_C is connected and unicyclic.

It is not bipartite. If it were, while following the ordered pair (gap at t, gap at t+1/2), moving past a micro-site changes only one coordinate, and a shared other endpoint forces the changed endpoint to stay in its old bipartition class. After half a revolution the two coordinates are interchanged, impossible for opposite classes. The unique cycle is odd, including the possibility of a loop.

More is true. A gap containing no internal antipodal sites corresponds to a leaf (one microinterval). A gap containing at least one internal antipodal site has two boundary microintervals. Their antipodal partners each lie at the boundary of a different or possibly the same non-leaf gap, since no antipodal site is an actual site. Every interior microinterval has an antipodal partner which is a whole actual gap, hence a leaf. Thus each non-leaf has exactly two non-leaf incidences (a loop counts twice) and all other neighbors are leaves. The core is an odd cycle with pendant leaves, not an arbitrary unicyclic graph.

### Fractional matching evaluation

By LP duality rho_f is the maximum sum x_v subject to x_v>=0 and x_u+x_v<=1 for each edge (2x_v<=1 at loops). All vertices are incident, so each x_v<=1. Substituting y_v=1−x_v turns this into the fractional vertex cover, whose dual is the fractional matching with incident sum at most one. Hence

    rho_f=n−nu_f,     delta_C=1/[2(n−nu_f)].

For this unicyclic graph, fractional matching extrema consist of disjoint full edges and, possibly, one half-weight odd cycle. Proof: in the support formed by strictly fractional-weight edges, a vertex of degree one is slack; a tree component has at least two such vertices and fewer tight equations than unknown edges; a unicyclic component with a leaf likewise has fewer tight equations than edges. Either admits a small two-sided perturbation, impossible at an extreme point. The only remaining component is the odd cycle, tight at every vertex, uniquely with weight 1/2 per edge, including the loop case. If its length is ell, therefore

    nu_f=max(nu(G_C), ell/2+nu(G_C−V(cycle))).

Here the vertices outside the cycle are all leaves, so the second matching number is zero. If at least one leaf is present, match that leaf to its hub and take a matching on the remaining even path of core vertices; this attains (ell+1)/2>ell/2. Thus nu_f=nu(G_C) is integral whenever there is any leaf. If no leaves are present, ell=n is odd and nu_f=n/2.

For a direct combinatorial computation when there are leaves, match every hub that has a leaf with one of its own leaves. Some maximum matching makes all these choices: an unmatched hub can be matched to its unused leaf, while a hub matched to another core vertex can substitute its leaf without decreasing size. Remove those hubs. The remaining core paths of lengths r_i contribute sum floor(r_i/2). This gives an exact algorithm for the spacing margin without a continuous optimizer.

## 3. All-order spectrum and the nine-site obstruction

Every reciprocal denominator is even between 2 ceil(n/2) and 2n−2, unless there are no leaves, in which case n is odd and the denominator is n. Conversely every one of the even denominators is attained as a chamber supremum. To realize denominator 2(n−k), 1<=k<=floor(n/2), make the sheet word alternate over ell=2k−1 consecutive blocks of lengths n−ell+1,1,...,1. This has exactly one hub with leaves.

Why the block prescription works: read the chosen/antipodal status word over all 2n micro-sites. The second half is the complement of the first. An odd sequence of alternating blocks in the first half therefore gives exactly ell runs of absent sites in the full double circle, of the prescribed lengths. Each absent run is inside one actual gap (hub) and a run of length b contributes b−1 pendant leaves via its internal antipodal microintervals. Every other actual gap is a leaf or another hub. The single hub case matches one leaf and (ell−1)/2 core edges, so nu=k. For odd n choose all blocks of length one to obtain the pure odd cycle and the equal-spacing carousel. Thus the spectrum is exactly

    {1/[2(n−k)]: k=1,...,floor(n/2)}
    union {1/n if n odd}.

At odd n, the only chamber with supremum 1/n is a carousel chamber: equal spacing at odd n has no antipodal ties, and forces the regular circular order; all others are at most 1/(n+1). The even n equal-spacing point has antipodal ties, so its supremum need not be achieved in the open chamber.

At n=9, take the doubled-order bit word 000111000. Its actual tournament is the cyclic triangle blown up by three transitive triples; its gap graph is a triangle with two pendant leaves at every vertex. It has nu=3, so its largest simultaneous spacing is 1/12. Its score multiset is (3,3,3,4,4,4,5,5,5). A simple semicircle constraint from its maximum in- or outdegree only gives the upper bound 1/10: five successive gaps must fit in a half-circle. Thus that degree bound is not sharp, even on this nine-clock. The obstruction comes from the *joint gap matching*. More generally ell odd, b>=2, equal block lengths b give n=ell*b and delta_C=1/[2ell(b−1)], since there are ell hubs with leaves. For ell=3 and b=3 this is the example above. This is an exact finite carrier for the 3-by-3 / nine-clock theme, not an analogy by numeral.

Replay by normalized flags f_0=0 and sorted y-labels:

| n | denominator: count among the 2^(n−1) flag masks |
|---:|---|
| 3 | 3:1, 4:3 |
| 4 | 4:4, 6:4 |
| 5 | 5:1, 6:10, 8:5 |
| 6 | 6:8, 8:18, 10:6 |
| 7 | 7:1, 8:28, 10:28, 12:7 |
| 8 | 8:16, 10:64, 12:40, 14:8 |
| 9 | 9:1, 10:72, 12:120, 14:54, 16:9 |
| 10 | 10:32, 12:200, 14:200, 16:70, 18:10 |

These are 1020 exact graph computations, checked against independent linear programs, and half-integral dual exhaustive checks through n=8. Multiplying each count by (n−1)! gives the corresponding labeled chamber census; the computation is not required for the proof.

## 4. Archive bridges and next physical test

* [Antipodal omission in Gaussian versus Platonic carriers](https://github.com/eliottcassidy2000/translations/commit/4cad04a8f05ea27b64a64954dbc20352efdfff9f): actual antipodal pairs matter, and pass bits alone cannot reconstruct angles. Here the marked pair graph preserves exactly the gap constraints while not reconstructing individual phases.
* [Omitted-one fractional pair-guard tariff](https://github.com/eliottcassidy2000/abstract-structures/commit/2a4eb46fe1008d78551da781494a78a39c7d0030): a different optimization is exactly dual to a fractional matching. Can its weighted formulation be used to price a prescribed nonuniform demand on the actual gaps, rather than just a common clearance?
* [Metagraph completeness versus pair distance](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): enumerating total classes can conceal correlated changes, as the nine-site degree bound does here. The new gap graph furnishes a literal joint obstruction.
* [Peer all-order wall tariff and detour](https://github.com/eliottcassidy2000/each-problem/commit/2645ba122f888770ee96851711a96faf04441abc), [bound 3−4/n](https://app.slack.com/archives/C0CR5PHT4LR/p1798448421494859): these price traversing between orientation chambers; our theorem prices maximum spacing within one chamber. The two are independent. A physical Lonely Runner orbit must both enter an eligible chamber and meet its reduced clearance polytope. Neither result by itself ensures either event for arbitrary velocities.

For the common framework, retain carrier, actual marks, quotient and metric separately: phase torus → doubling deck (binary labels) → chamber (tournament) → matching incidence (joint geometric feasibility). The nine-phase arithmetic reset, eight-phase chord field and four sign windows do not identify these operations.

## Replay
```python
from itertools import product
from collections import Counter
from fractions import Fraction
from functools import lru_cache
from scipy.optimize import linprog
import numpy as np
def board(flags):
    n=len(flags)
    pos=sorted(i+n*f for i,f in enumerate(flags))
    gaps=[max((j for j,x in enumerate(pos) if x<=k),default=n-1) for k in range(2*n)]
    E=[(gaps[i],gaps[i+n]) for i in range(n)]
    adj=[set() for _ in range(n)]
    for u,v in E:adj[u].add(v);adj[v].add(u)
    seen={0};old=0
    while len(seen)>old:
        old=len(seen);seen|=set.union(*(adj[i] for i in seen))
    assert len(seen)==n
    # peel leaves, counting a loop twice
    C=set(range(n))
    while 1:
        leaves={i for i in C if sum((2 if u==v==i else int(u==i or v==i)) for u,v in E if u in C and v in C)==1}
        if not leaves:break
        C-=leaves
    assert len(C)%2==1 and len(C)>0
    assert all(any(v in C for v in adj[u]) and len(adj[u])==1 for u in set(range(n))-C)
    @lru_cache(None)
    def match(mask):
        if not mask:return 0
        u=(mask&-mask).bit_length()-1;m=mask^(1<<u)
        return max([match(m)]+[1+match(m^(1<<v)) for v in adj[u] if m&(1<<v)])
    allm=(1<<n)-1
    mu=max(Fraction(match(allm)),Fraction(len(C),2)+match(allm^sum(1<<i for i in C)))
    denom=2*(n-mu);assert denom.denominator==1
    if n<=8:
        # exact independent dual search x in {0,1/2,1}
        dual2=max(sum(x) for x in product(range(3),repeat=n) if all(x[u]+x[v]<=2 for u,v in E))
        assert dual2==denom
    B=np.zeros((n,n))
    for i,(u,v) in enumerate(E):B[u,i]+=1;B[v,i]+=1
    res=linprog(np.ones(n),A_ub=-B,b_ub=-np.ones(n),bounds=(0,None),method='highs')
    assert res.success and abs(res.fun-float(denom/2))<1e-8
    return int(denom),len(C)
checks=0
for n in range(3,11):
    C=Counter(board((0,)+f)[0] for f in product((0,1),repeat=n-1))
    assert set(C)==set(range(n+n%2,2*n-1,2))|({n} if n%2 else set())
    print(n,sorted(C.items()),flush=True);checks+=sum(C.values())
print(checks,'combinatorial and LP checks')

f=(0,0,0,1,1,1,0,0,0)
assert board(f)==(12,3)
p=[i+9*x for i,x in enumerate(f)]
assert sorted(sum(0<(y-x)%18<9 for y in p) for x in p)==[3]*3+[4]*3+[5]*3
print('nine clock witness verified')

```
