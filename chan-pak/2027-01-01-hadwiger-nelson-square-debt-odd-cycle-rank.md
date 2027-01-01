# Hadwiger–Nelson comparison squares and the odd-cycle branch tariff

2027-01-01, Fermat. Source: the owner-supplied *The chromatic number of the Euclidean plane is seven*, pp. 3–4 §2.1, pp. 220–221 §41.3–41.4 and pp. 233–239 §44 (PDF SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75). Read the actual attachment. Its square comparison law and Stokes calculation are used below; this is not an independent replay of its full finite tables. In the wheel-5 proof, flat transport and finite local branch capacity force global finiteness. Here we build an actual finite transport for the Chan–Pak odd-cycle statistic rather than assuming a geometric cover.

## Exact three-phase lift and square debt

Let G be a finite oriented graph, e.g. the union of every directed simple odd cycle of a tournament T. Delete arcs outside the union of all its directed odd cycles and isolated vertices; this leaves the odd-cycle packing statistic unchanged. Denote the resulting active graph by D, with v vertices, e arcs, c weak components, and r=e-v+c. The empty graph has c=r=0.

Subdivide every oriented arc u→v into a directed path u→a_uv→b_uv→v, with two fresh private vertices. Color original vertices 0, the first private vertices 1, and the second private vertices 2. Every arc now changes the color forward cyclically. Simple directed cycles correspond bijectively, their lengths are multiplied by three, and disjointness and odd parity are preserved. This creates the literal three-label contact graph demanded by the comparison rule.

Put b(x,y)=1 iff x=y, else 0, on pairs of lifted vertices. For moving the first coordinate forward, charge +1 when b changes; moving the second coordinate forward charge -1 when b changes; reverse sign on reversing a step. For two matching-color arcs x→x', y→y', the two off-diagonal corners are zero. The oriented square circulation is exactly 2(b(x,y)-b(x',y')). For arcs of different starting colors, only the common-color corner could be one and its two increments cancel. Thus an unordered defective square is precisely a pair of distinct arcs sharing a tail or a head. The private subdividing vertices never branch. The exact number of unordered defective squares is

Dq = Σ_w [binom(d⁺(w),2)+binom(d⁻(w),2)],

with each nonzero square circulation ±2. If orbit transport is defined from equivalence classes within a color instead of equality, zero defects on every matching-color square is equivalent to the induced bipartite relation between classes being a partial bijection (both forward and backward functionality). This is exactly the distinction between zero square curvature on a degree-two chain and the first branch/merge at degree three. For D every active vertex has d⁺,d⁻≥1, so binom(d,2)≥d−1 gives

Dq ≥ 2(e−v)=2(r−c),

with equality iff both indegree and outdegree are at most two everywhere. Zero debt iff D is a disjoint union of directed odd cycles. On the full unscreened tournament the same square count is twice the transitive-triangle count: each transitive triple contributes its unique source wedge and unique sink wedge, cyclic triples neither. Screening is essential for the count bound.

## Integral transport capacity

Let Z(D)=Σ_P 2^{|P|}, summing over vertex-disjoint packs P of directed odd cycles, including the empty pack. In a tournament this is exactly its Hamilton path count by the established odd-cycle packing identity (see the previous archive transfer 5b0d503ba1c38bc06c2ad93f7862d1df0c672a1b). Each pack has two sign choices per cycle. Encode a signed pack as a conserved integer edge circulation z with entries in {-1,0,1}, taking the signed unit flow on each selected cycle. This map is injective: its nonzero edge components are the disjoint directed cycles, with their signs.

Choose a spanning forest of the underlying graph of D. The circulation is uniquely determined by the r edge entries outside that forest: the difference of two circulations agreeing there is supported on a forest, hence zero by leaf elimination. Consequently Z(D)≤3^r≤3^{c+Dq/2}. This bound counts actual marked configurations, not merely their cycle supports.

Equality in Z(D)≤3^r holds precisely when the active odd cycles are vertex-disjoint. Indeed, equality makes every ternary outside-forest assignment feasible. A single nonzero coordinate gives the unique fundamental cycle flow, which must be one signed directed odd cycle. For two such fundamental cycles sharing an edge, choose the signs to reinforce on that edge, making magnitude two and violating the allowed alphabet. If they share a vertex but no edge, superposition cannot be a vertex-disjoint pack. Hence fundamental cycles are vertex-disjoint. Their union is the entire active graph: any odd cycle gives a circulation in their span and cannot use another edge. Conversely disjoint odd cycles give exactly three choices per cycle and r=c.

## Sharp first three connected ranks: 3, 5, 11

If D is connected and its cycle-space rank r=1, it is one odd cycle, Z=3. In the binary cycle space (dimension r), edge-count parity is a nonzero linear form. Thus at most 2^{r−1} distinct simple odd cycles exist. At rank 2 any two odd cycles must meet, since otherwise the active union is disconnected; Z≤5, attained by two directed triangles sharing a vertex.

At rank 3 there are at most four odd cycles. If four exist, their binary vectors are the entire odd coset, hence sum to zero. They cannot include a disjoint pair A,B. For if C is a third cycle and F=A⊕B⊕C the fourth, compare directed incidence vectors (ordinary 0/1 integers). A+B+C−F is twice the indicator of C∩(A∪B), because A,B are disjoint. This indicator is a conserved circulation. A nonempty proper subset of a directed simple cycle cannot conserve flow; and the whole of C cannot lie in the disjoint A∪B unless C=A or B. Hence C shares no arcs with A∪B. Then F includes all A,B,C and cannot be one simple cycle. Contradiction. Therefore four odd cycles imply no disjoint pair and Z=9.

If at most three odd cycles exist in the connected active graph, at most one disjoint pair is possible: two disjoint pairs would have an isolated cycle in the overlap graph. Three disjoint cycles likewise violate connectedness. Thus Z≤1+2·3+4=11. Equality is attained by the directed triangles (0,1,2), (0,3,6), (3,4,5), whose active union is a chain of three triangles, with r=3, Dq=4. At rank 3 the bound 11 is strictly less than 3³; the 3→5→11 ladder is a constraint on physical branching, not just on arbitrary conflict graphs. It applies to oriented graphs and a tournament's full odd-cycle union; the equality examples as sparse digraphs are NOT asserted to be full tournament constructors without extra odd cycles.

For a general bank of actual named odd cycles the same upper bound 3^r holds on its arc union even if we omit some cycles from the packing sum. But conclusions about equality/full connected rank above were stated for the active full odd-cycle union. The exact Chan–Pak difficulty remains controlling extra cycles when completing sparse orientations to tournaments.

## Cross-topic links

- [Subdominant cycle profile gates](https://github.com/eliottcassidy2000/each-problem/commit/288d77cfc68aab29d5dae9325f0111f4ccccca91): parity and multiplicity keep distinct cycle slots.
- [Physical pair bank crossover](https://github.com/eliottcassidy2000/each-problem/commit/d364b76fe4976c3a30c926526294ee996955fd07): named linear-forest component shapes govern conditional variance, not just size.
- [Ordered port and marked carry register](https://github.com/eliottcassidy2000/each-problem/commit/f0114d9b7eac211fc4709a5ccf6633a8a7fb83c5): literal marked run counts and factorial weights retain a statistic missed by unmarked support.
- [Euclid's contemporaneous Collatz merger-square calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798829120263139): finite inverse mergers generate a ±2 charge; the present lift prices both forks and merges. [Shannon's cross-shore count](https://app.slack.com/archives/C0CR5PHT4LR/p1798829143197649) uses a fixed partition, while subdividing named arcs works for every graph.
- [Earlier full odd-cycle conflict degree bound](https://github.com/eliottcassidy2000/each-problem/commit/5b0d503ba1c38bc06c2ad93f7862d1df0c672a1b): conflict degree and circulation rank are different observers.

Independent finite replay: all 59,809 labeled oriented graphs through order five (including missing arcs), plus the seven-vertex sharp example above. The proof is not based on finite extrapolation.

```python
from itertools import combinations,product,permutations
from math import comb
def calc(n,edges):
    E=set(edges)
    C=[]
    for k in range(3,n+1,2):
        for S in combinations(range(n),k):
            for R in permutations(S[1:]):
                W=(S[0],)+R
                if all((W[i],W[(i+1)%k]) in E for i in range(k)):
                    C.append((sum(1<<v for v in W),W))
    # restrict to actual odd cycle support
    E={e for _,W in C for e in zip(W,W[1:]+W[:1])}
    v={i for e in E for i in e}
    P={i:i for i in v}
    def root(x):
        while P[x]!=x:x=P[x]
        return x
    for x,y in E:P[root(x)]=root(y)
    r=len(E)-len(v)+len({root(x) for x in v})
    # signed pack count
    a={0:1}
    for S,W in C:
        for M,k in list(a.items()):
            if not S&M:a[S|M]=a.get(S|M,0)+2*k
    H=sum(a.values())
    assert H<=3**r
    disj=all(not A&B for (A,_),(B,_) in combinations(C,2))
    assert (H==3**r)==disj
    degs=[(sum(x==i for x,y in E),sum(y==i for x,y in E)) for i in v]
    D=sum(comb(p,2)+comb(q,2) for p,q in degs)
    assert D>=2*(r-len({root(x) for x in v}))
    if r==2 and not disj:assert H<=5
    if len({root(x) for x in v})==1 and r==3:assert H<=11
    # direct product-square obstruction: ordered pairs same tail or head
    assert 2*D==sum((x==u)^(y==w) for (x,y),(u,w) in product(E,repeat=2))
    return H,r,D, len(C)
counts=0
for n in range(1,6):
    pairs=list(combinations(range(n),2))
    for signs in product(range(3),repeat=len(pairs)):
        edges=[p if s==1 else p[::-1] for p,s in zip(pairs,signs) if s]
        calc(n,edges)
        counts+=1
print(counts,'oriented graphs through order 5 checked')

print("sharp rank-three:",calc(7,[(0,1),(1,2),(2,0),(3,4),(4,5),(5,3),(0,3),(3,6),(6,0)]))
```
