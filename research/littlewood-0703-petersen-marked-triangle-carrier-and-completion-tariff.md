# Petersen as a marked triangle conflict graph: 15 physical sites, 35 unavoidable extra triangles

Transfer 703/5413, [Kind-Pasteur S116k4](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17).

There are two different questions. The full odd-cycle conflict graph Ω(T) has all simple directed odd cycles of T as its vertices. The marked triangle conflict graph keeps only selected directed triangles. For Petersen, full realization is impossible (already follows from the later archive), but marked realization has a sharp resource budget and a nontrivial completion tariff.

**Result.** Any induced marked Petersen conflict graph of odd directed cycles requires at least 15 physical tournament vertices. At 15 sites the marks must be ten directed triangles, and every site belongs to precisely two of them. The least total number of directed triangles on the host is **45**, exactly 35 more than the ten selected. The triangular marks alone contribute the Petersen independence polynomial 1+10x+30x²+30x³+5x⁴ and hence marked weight 461 at x=2; the *full* packing polynomial is not this polynomial. For the same-size pentagonal prism the analogous minimum total is 42, so degree and size alone do not determine the tariff.

## 1. The exact marked carrier theorem

Let G be a finite simple triangle-free graph of maximum degree at most 3, and seek distinct directed triangle marks whose pairwise intersection graph is precisely G. Set L={v:deg_G(v)≤2} and write ν for maximum matching size. Then the minimum number of physical sites is

    N(G)=3|V(G)|−|E(G)|−ν(G[L]).

Proof: no site belongs to three marks, because that would produce a triangle in G. Each edge of G has either one or two shared physical sites; sharing all three would make two directed triangles identical (a fixed oriented triple has only one directed cycle). At a degree-three mark, all three sites are already needed for distinct neighbors. At a degree-two mark, at most one neighbor can use two sites, and at degree one there is only one neighbor. Thus edges with two shared sites form a matching in G[L]. Counting all 3|V| incidences gives the lower bound. For equality, take one site per edge, a second site per matching edge, and add private sites to fill each marked triple. Orient each triple cyclically. Shared arcs are confined to the matching edges, so orient each matched pair of triples consistently along its one shared arc; all other prescribed pairs occur in only one triangle. Complete unprescribed pairs arbitrarily. This achieves the bound, and if G is connected the host is strongly connected because the union of intersecting directed triangles is strongly connected.

For cubic triangle-free G, N(G)=3|V|/2. The Petersen graph is cubic triangle-free, and any realization by *arbitrary odd cycles* also needs a distinct physical witness site for each of its fifteen edges. At equality no other site or overlap is possible, so every marked cycle has length three and the above construction is forced up to labels. Every site is an edge of Petersen; forced pairs are its line graph.

For a degree-two ring C_m (m≥4), N=2m−floor(m/2)=ceil(3m/2). The five-ring fits on 8 sites, not 10: selecting two disjoint double seams saves two. In contrast the cubic Petersen with the same fivefold rim needs 15. This is an exact geometric version of the degree-two/degree-three transition, not a numerical identity alone.

## 2. The exact completion problem reduces to subset DP

Fix any compatible directions on the marked triangles. Let D be the forced arc digraph on the physical sites, F the undirected graph of free pairs, and d_D(v) the forced outdegree. For any completion, the number of transitive triples is ∑_v binom(d⁺(v),2). Minimizing cyclic triples is equivalent to maximizing this convex score function.

At a maximizer, if a free arc is u→v with d⁺(u)≤d⁺(v), reversing it changes the score objective by d⁺(v)−d⁺(u)+1>0, contradiction. Hence every free arc points strictly down the total score, and the free arcs are acyclic. Conversely any order of sites gives a completion by orienting free pairs from earlier to later. It is enough to maximize over orders. With free-neighbor mask F_v and remaining subset S:

    Dp(∅)=0,
    Dp(S)=max_{v∈S} [Dp(S\{v}) + binom(d_D(v)+|F_v∩(S\{v})|,2)].

This exact recurrence uses N·2^(N−1) transitions and no orientation-heuristic assumption. In the cubic triangle-free case every site belongs to two prescribed triangles with no common arc. Thus d_D(v)=2 for every site, independent of all triangle directions. All 2^|V(G)| compatible choices have exactly the same minimum.

For Petersen label the ten marks by lexicographic 2-subsets of five letters and the 15 sites by the lexicographic disjoint pairs (edges) of the marks, numbered from zero:
```
[[0,7],[0,8],[0,9],[1,5],[1,6],[1,9],[2,4],[2,6],[2,8],[3,4],[3,5],[3,7],[4,9],[5,8],[6,7]]
```
A maximizing free order is
```
0,1,2,5,6,12,7,8,4,11,14,9,3,10,13
```
whose total score list in that order is
```
12,12,12,10,8,10,7,8,6,4,6,4,2,2,2
```
giving transitive-triple count 410 and cyclic count binom(15,3)−410=45. The recurrence evaluates all 32768 subsets and 245760 transitions; direct replay of the displayed order for every one of the 1024 triangle orientations gives exactly 45 cyclic triples. There are 2,580,480 maximizing orders for the fixed labeled forced graph; these are orders, not necessarily distinct tournaments.

Here is replay for both cubic and ring cases (ordinary Python; the forced outdegree vector matters when marks share an arc):
```python
from itertools import combinations
def solve(n, marks, forced_arcs):
    allmask=(1<<n)-1
    forbidden=[1<<i for i in range(n)]
    out=[0]*n
    for tri in marks:
        for i,j in combinations(tri,2):
            forbidden[i]|=1<<j
            forbidden[j]|=1<<i
    for i,j in forced_arcs:
        assert not (out[j]>>i&1)
        out[i]|=1<<j
    F=[allmask^x for x in forbidden]
    dp=[0]*(allmask+1)
    ways=[0]*(allmask+1); ways[0]=1
    for s in range(1,allmask+1):
        best=-1
        t=s
        while t:
            bit=t&-t; v=bit.bit_length()-1; rem=s^bit
            d=out[v].bit_count()+(F[v]&rem).bit_count()
            val=dp[rem]+d*(d-1)//2
            if val>best: best=val; ways[s]=ways[rem]
            elif val==best: ways[s]+=ways[rem]
            t^=bit
        dp[s]=best
    return n*(n-1)*(n-2)//6-dp[allmask],ways[allmask]
V=[frozenset(s) for s in combinations(range(5),2)]
E=[(i,j) for i,j in combinations(range(10),2) if not V[i]&V[j]]
marks=[[k for k,e in enumerate(E) if v in e] for v in range(10)]
arcs=[(t[j],t[(j+1)%3]) for t in marks for j in range(3)]
assert solve(15,marks,arcs)==(45,2580480)
```

## 3. A purely geometric three-type accounting

In a triangle-free cubic G with n0 marks, put N=3n0/2. On site pairs the forced graph is L(G), four-regular. Every triple with all three pairs forced is one of the n0 named triangles. Precisely N·binom(4,2)−3n0=6n0 triples have exactly two forced pairs. For a fixed free order, let A count the triples with one forced pair whose endpoints straddle the other site in that order. Average over independent fair directions of the named triangles: a two-forced triple has cyclic probability 1/4 because its two forced pairs come from distinct marks; a one-forced triple has probability 1/2 iff the single forced pair straddles the third site. All-free triples are transitive. The actual total is orientation-independent by the score calculation, so the expectation is exact:

    cyclic triple count = 5n0/2 + A/2.

This says the deficit is a *named betweenness count* in the complement of the line graph, and the Petersen DP proves min A=40. It isolates the 10 named triangles, 15 from double contacts, and 20 from single-contact straddles. The comparison table:

| marked cubic graph | sites | minimum total cyclic triples | minimum A |
|---|---:|---:|---:|
| K3,3 | 9 | 18 | 6 |
| cube | 12 | 30 | 20 |
| pentagonal prism | 15 | 42 | 34 |
| Petersen | 15 | 45 | 40 |

For the minimum-site ring carriers (choose alternating matched seams and one unmatched mark if m odd), rerunning the DP for all compatible triangle directions gives:

| m | sites | compatible directions | minimum total triangles |
|---:|---:|---:|---:|
| 4 | 6 | 4 | 6 |
| 5 | 8 | 8 | 10 |
| 6 | 9 | 8 | 12 |
| 7 | 11 | 16 | 16 |
| 8 | 12 | 16 | 18 |

For each listed ring every compatible orientation has the same minimum. The rows suggest 2N−6 for all m≥4, not yet an all-order proof. The cubic table and ring construction answer distinct questions: forced overlap geometry and completion costs.

## 4. Full versus selected conflict graphs, and the Kneser identity

The later archive [dominating-cycle lemma](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/04-computation/experiments/s93_chanpak_wave_20261111/thinorbit/PROOFS.txt) closes the source's conjectural statement. Each nontrivial strongly connected component of order s has an odd directed cycle of size s if s odd, s−1 if s even, by classical tournament pancyclicity. Its complement has size at most one, so it meets every odd cycle in the component. Different SCCs cannot overlap. Thus every connected component of Ω(T) has a universal vertex. The Petersen graph is connected and noncomplete regular, hence cannot be full Ω(T). This argument says nothing about whether the scalar 461 occurs by a different packing graph.

For Kneser KG(n,k) n≥2k, the independence number binom(n−1,k−1) is the [Erdős–Ko–Rado theorem](https://www.renyi.hu/~p_erdos/1961-07.pdf), not an assertion that every intersecting family is a star. Vertex transitivity implies χ_f=|V|/α=n/k by averaging translates of a maximum independent set and the size bound on every independent set. The Cayley expression Q((n−k)/(n+k)) is therefore valid but merely the scalar substitution Q(x)=(1+x)/(1−x). Keeping the actual incidence bank is what enables the new resource theorem.

Three further archive connections:
- [Petersen sheet sections](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/petersen-sheet-sections-and-sharp-triangle-repair.md) preserve six physical identifications using the Petersen line-graph cover.
- [Nine-clock labeled-deletion torsion code](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/gauss-nine-clock-petersen-torsion-deletion-code.md) reads physical star labels rather than an abstract group order; the marked triangles here are exactly stars in the original edge carrier.
- [Moore triangle/Petersen fault-reading tariff](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/moore-triangle-petersen-odd-cycle-fault-reading-tariff.md) distinguishes the degree and girth axes. The newly calculated prism-vs-Petersen gap retains their different seams despite equal cubic sizes.
- The peer's [odd-residue isolated triangle composition](https://github.com/eliottcassidy2000/each-problem/commit/3b8e38f5878b303111209a6abacce75c732560c7) is a literal triangle-packing tariff under a single flip; our tariff concerns completing all 30 prescribed arcs on a minimal carrier.

Next: derive an analytic lower bound for A directly from edge cuts or pentagon supports, and compare the degree-two ring's observed 2N−6 law with higher-girth cubic hosts. No Chan–Pak scalar classification follows.
