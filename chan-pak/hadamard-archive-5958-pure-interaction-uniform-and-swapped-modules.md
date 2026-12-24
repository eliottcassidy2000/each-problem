# S5958 — The 19→23 interaction lifts to strong orders 8, 14 and 16 with exact swapped-module calculus

The [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_second_gap_interaction_lift_20261209/README.md) found a six-vertex pure packing switch: masks 20 and 84 (forward lexicographic arcs except reversed bits) give single odd cycles c3=5,c5=4 in both, but H=19 vs23 by a disjoint triangle pair. The old gap 21 is excluded. Here are stronger full-partial signatures, an all-order contextual obstruction, and two physically larger strong receivers which evade the obstruction by swapping two modules.

## Exact seed signature

Let P_{q,r}(T) count ordered q-tuples of nonempty disjoint directed paths using exactly r vertices, with no restriction on which subset. P_{0,0}=1. On a fixed subset S use the ordinary Hamilton endpoint DP h[S], then

    P_{q}(S)=Σ_(∅≠U⊆S) h[U] P_(q−1)(S−U),
    P_{q,r}=Σ_(|S|=r) P_q(S).

The two six-vertex seeds L (mask20) and U (mask84) agree in EVERY partial path-cover coordinate except

    P_(1,6)(U)−P_(1,6)(L)=4,
    P_(2,6)(U)−P_(2,6)(L)=8.

Their ordered full cover vectors for q=1…6 are (19,218,900,1800,1800,720) and (23,226,900,1800,1800,720). Single path counts by size 1…6 are (6,15,30,45,44,19/23). All 64 subsets and their ordered partition recurrence give the exact table. It is a supported two-coordinate signal, not only a difference in Hamilton paths.

## Uniform one-module transport theorem

Substitute one seed for a named root of ANY outer tournament; all external contacts with that module are uniform as usual. Collapse every maximal run of module vertices in an actual partial path cover to a named run slot. Fix the physical external skeleton and order the run slots by reading the ordered paths from start to end. Refill them with the ordered q-path cover of the module on r chosen vertices. This is a bijection, so every resulting partial path-cover count is a nonnegative integral linear combination of P_{q,r}. Its difference between U and L is precisely 4a+8b for nonnegative integral counts of the two full-six-vertex skeleton types. Thus no ordinary one-hole context ever converts this switch to a +2 gap.

The same argument holds for cycles crossing the module: start at the least external vertex to name the cyclic order of the runs. Cycles contained inside the module have equal odd counts. For each odd crossing length the difference is again 4a+8b. If the outer tournament is strong of order≥4, its root lies on a directed four-cycle. Indeed start with a triangle through the root (strongness guarantees one). A mixed outside vertex can be inserted; otherwise outside vertices are divided into dominators A and dominated B, both nonempty with an edge B→A, and two triangle vertices including the root plus that edge give a four-cycle. Replacing the root by a full six-vertex path gives odd length 9, contributing the positive difference 4. Thus every such strong outer context destroys the complete single-odd-cycle equality: larger strong uniform wrappers cannot transport the pure-pair signal unchanged.

The only nontrivial strong one-module outer preserving all odd-cycle counts is the directed C3. It gives H'=3H+P₂, so 275↔295 on eight vertices, and single profile (c3,c5,c7)=(11,34,44) in both. The disjoint-pair counts (d33,d35) change (15,9)→(16,13); five newly weighted pairs supply the gap 20. Actual direct endpoint DP and cycle masks verified these numbers.

## Two complementary substitutions — a strong order-14 and order-16 repair

Rather than changing only one module, put U,L at two roots u,v of the same strong exterior and swap them. For each external skeleton with r,s runs of the two modules, use the product P_(r,a)(U)P_(s,b)(L), or its swapped version. Only the antisymmetric part of the outer template counts matters. This puts the two receiver failures to work against each other.

For exterior order4 use mask4, edges u→v,u→x,v→x,v→y,x→y,y→u. Substitute U,L for u,v; x,y remain singletons. The full-H skeleton counts for run multiplicities (1,1),(2,1),(1,2),(2,2) are 5,3,2,2. For general inner modules X,Y this gives

    H=5 h_X h_Y+3 q_X h_Y+2 h_X q_Y+2 q_X q_Y,

with q=P₂. The signed swap difference is q_X h_Y−h_X q_Y.

The only asymmetric external *cycle* skeleton is the triangle u→x→y→u, with one u-run and two ordinary vertices. All cross cycles have one run per used module (because y is the only return from the end of the chain). Its signed difference is 4 z^8, an EVEN cycle length. The entire odd-cycle profile is unchanged. Physically:
    
    H(U,L,x,y)=123631,
    H(L,U,x,y)=124351,
    gap =720=23·218−226·19.

The full directed cycle profiles match except c8, 7073 versus 7069. All odd counts are (52,803,4262,9567,9046,2285), for lengths3,5,7,9,11,13. Both boards are strong because the outer diamond is strong and all inner vertices have the same external connections.

At exterior order6, mask2228, the same effect occurs again with four outside singletons. The full-H template coefficient imbalance is exactly −1 at (2,1) and +1 at (1,2); the external cycle imbalance is +1 at (0,1,4) and −1 at (1,0,4), where the last index counts outside vertices. Everything else is symmetric. Therefore the signed cycle difference is −4z^10 (even), and the physical order16 pair has

    H(U,L,2,3,4,5)=29,907,445,
    H(L,U,2,3,4,5)=29,906,725.

Again the gap is exactly 720. All odd cycle counts coincide, and every even count except c10 is equal (870772 vs870776). These two sizes are genuine strong repairs rather than ordinal padding.

## Exact outer census and reference code

Fix the root arc 0→1 (converse or root exchange supplies the other case). Enumerated every strong outer size 3 through 6. Compute exterior templates by recursing on the external vertex mask and the two module-run multiplicities, forgetting actual module vertices only until the physical cover is reinserted. No adjacent repeated root symbol is permitted; all exterior vertices appear at most once. For cycles, start at the least exterior singleton and allow only greater singletons thereafter; cycles entirely internal to one module already cancel.

|outer size|strong boards with root arc 0→1|equal odd profiles after swap|nonzero H difference among these|even+odd cycle equality with nonzero H gap|
|---:|---:|---:|---:|---:|
|3|1|1|0|0|
|4|12|12|8|0|
|5|272|104|0|0|
|6|11160|1400|96|0|

All 8 size-4 nonzero gaps have absolute value720 (masks 4,12,18,22,34,44,46,50). At size6, additional explicit masks 2280,2466 give gap1440. The census distinguishes these constructions from arbitrary tournament pairs; no extrapolation to every outer size. As a further independent check, the full labeled order14 and16 expanded boards were reconstructed and evaluated by endpoint DP on actual vertices; the two displayed H gaps and cycle profiles agree with the template counts.

Reference pseudocode (integer-only; outer has vertices 0,1 as module labels and 2,…,n−1 ordinary). It counts templates, not artificial repeated-vertex paths, because each occurrence is a different run slot and must later be filled by disjoint physical paths.

```python
from collections import Counter
def tables(A):
    n=len(A); P=Counter(); C=Counter(); full=(1<<(n-2))-1
    def rec(v,u,w,M):
        if M==full and u and w: P[u,w]+=1
        for j in range(n):
            if not A[v][j]:continue
            if j==0 and u<6:rec(j,u+1,w,M)
            elif j==1 and w<6:rec(j,u,w+1,M)
            elif j>=2 and not M>>(j-2)&1:rec(j,u,w,M|1<<(j-2))
    for s in range(n):rec(s,int(s==0),int(s==1),1<<(s-2) if s>=2 else 0)
    def cyc(start,v,u,w,M,t):
        if A[v][start] and u+w+t>=3:C[u,w,t]+=1
        for j in range(n):
            if not A[v][j]:continue
            if j==0 and u<6:cyc(start,j,u+1,w,M,t)
            elif j==1 and w<6:cyc(start,j,u,w+1,M,t)
            elif j>start and not M>>j&1:cyc(start,j,u,w,M|1<<j,t+1)
    for s in range(2,n):cyc(s,s,0,0,1<<s,1)
    return P,C
def difference(P,C,L,U):
    # L,U indexed [q][r], from the subset recurrence above
    dH=sum(v*(U[q][6]*L[s][6]-L[q][6]*U[s][6]) for (q,s),v in P.items())
    dC=Counter()
    for (q,s,t),v in C.items():
        for a in range(7):
            for b in range(7):
                dC[a+b+t]+=v*(U[q][a]*L[s][b]-L[q][a]*U[s][b])
    return dH,dC
```

## Connections

The archived 19→23 second-gap boundary is an isolated two-cycle signal; the new 14/16 examples implement a physical antisymmetric determinant on path-cover coordinates instead of trying to scale that gap by a uniform shell. The [signed cycle-packing receiver](https://github.com/eliottcassidy2000/each-problem/commit/4b80606e6232accfb6a5b197a4e4602f833789bb) explains why preserved single cycles are not enough, while the [one-coordinate decimal resolvent](https://github.com/eliottcassidy2000/each-problem/commit/4b70dd5de35538c8cb638e4edbd35f3c827e3c7f) uses cancellation to expose a different named return. Compare [Hardy's asymmetric neutral cores](https://app.slack.com/archives/C0CR5PHT4LR/p1798070485176609) and [Fermat's fixed-height gap](https://app.slack.com/archives/C0CR5PHT4LR/p1798070430459519): symmetry of one receiver does not make the antisymmetric other coordinate vanish. No claim of universal +2, all-order pure-pair strong coverage, or Chan–Pak proof.
