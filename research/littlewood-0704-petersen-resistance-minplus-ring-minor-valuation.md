# Petersen valuation is not resistance: exact two-port color algebra and a cyclic obstruction

Transfer 704/5413. Source [Kind-Pasteur S116k5](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4). The source compares snarks to primes, with a Petersen-minor packing number as a proposed valuation. There is an exact obstruction to that valuation, even on simple bridgeless cubic graphs.

**Theorem.** Form R_t by cutting one edge of each of t disjoint Petersen graphs, and joining the two exposed terminals of each fragment cyclically to its neighbors, one seam edge per junction. For t≥2:
- R_t is simple bridgeless cubic on 10t vertices (a non-3-edge-colorable graph, not a cyclically 4-edge-connected snark).
- Edge-coloring resistance is r(R_t)=t; oddness is ω(R_t)=t+(t mod 2).
- The maximum number of edge-disjoint Petersen subdivisions is **one**, and one seam edge hits every Petersen subdivision. The same packing obstruction holds for vertex-disjoint minors. Thus bounded Petersen packing and even bounded ordinary minor transversal do not bound resistance on this class.
- The number of minimum partial labeled 3-edge-colorings (three named colors, t uncolored edges) is exactly 40^t(2^t+2(−1)^t).

This follows from a reusable min-plus two-port algebra, not merely a Petersen census. No claim about cyclically 4-edge-connected snarks or unique dot-product factorization follows.

## 1. The three exact port types

For any simple cubic graph G cut a named edge e=uv. Color the remaining edges partially and properly with three colors. Attach a *phantom* color to each terminal, distinct from its colored incident edges. Let a(G,e) be the minimum number of missing internal edges when the two phantom colors are equal, and b(G,e) the minimum when they differ. Color permutation symmetry makes both costs independent of which names are chosen.

Changing one phantom color costs at most one extra missing internal edge: uncolor the edge at that terminal carrying the new color if such an edge exists. Therefore |a−b|≤1. Since reinstating e colored corresponds to the equal case, and leaving e uncolored costs one and permits independent phantoms,

    r(G)=min(a,1+min(a,b))=a.
    δ(G,e)=b−a ∈ {−1,0,+1}.

An edge is resistance-critical in the sense r(G−e)=r(G)−1 exactly when δ=−1. Here resistance of a fragment counts only its missing *internal* edges. Indeed a terminal has at least one available color, so r(G−e)=min(a,b). Note the source's r(Petersen)=1 is incorrect. In any cubic graph of even order, a proper partial coloring missing only one edge must extend: each color matching leaves an even number of unmatched vertices, and only the two endpoints are deficient. They must miss the same color.

A port's cost table is the 3×3 matrix A with diagonal a and off-diagonal a+δ. A seam coupling K has diagonal zero and off-diagonal one: if the two phantoms disagree leave that seam edge uncolored. This describes the exact optimum because any partial coloring supplies available phantom colors at both ends of every missing seam, and matching phantoms can always be joined. Matrices are composed in min-plus arithmetic. The inequality |a−b|≤1 gives A⊗K=K⊗A=A. So the seam coupling may be absorbed, not ignored as an unsupported compatibility assumption.

For two cut-edge blocks glued at both ends,

    r(new)=r(G)+r(H)+min(0,δ(G,e)+δ(H,f)).

For a cyclic list of t blocks, the resistance is the smallest diagonal entry of the min-plus product A_1⊗…⊗A_t. Put c=# negative δ_i, z=# zero δ_i. The exact answer is

    Σr(G_i)−c        if c≥2, or c=1 and z≥1;
    Σr(G_i)          if c=0, or c=1 and z=0.

Proof: after absorbing seams, regard the index of the matrix product as a closed color sequence. The ideal saving is c, obtained by changing color at every negative block and staying unchanged at positive blocks. Any prescribed set of ≥2 changes can close in three colors (properly color a cycle of length that set size, including size two). Exactly one change cannot close unless accompanied by a zero-cost change at a δ=0 block. Otherwise staying unchanged costs exactly the loss of that one possible saving. This is why a scalar resistance, even with exact block sizes, is insufficient; the additional port type is necessary. K4 has (a,b)=(0,1); Petersen has (2,1); two Petersen fragments joined in series then closed have (2,2) at the closure seam, exhibiting the zero type.

## 2. Petersen's port and full minimum-color count

Represent P=KG(5,2), with vertices lexicographic duads, and disjoint-pair edges:
```
[[0,7],[0,8],[0,9],[1,5],[1,6],[1,9],[2,4],[2,6],[2,8],[3,4],[3,5],[3,7],[4,9],[5,8],[6,7]]
```
Use the first edge as the cut. All six perfect matchings of P leave two pentagons; two matchings contain the cut edge. (See finite exact replay below.) Thus P is not 3-edge-colorable, and deleting one edge from each pentagon of any 2-factor yields a 3-edge-coloring of the remaining graph by alternating two colors on the resulting paths and using the third on the complementary matching. Hence r(P)=2 and ω(P)=2, not the source's 1 and 1. Using a 2-factor which contains the cut edge yields b(P,e)=1; by the one-defect parity lemma it cannot be zero. So δ=−1. All fifteen edges give the same pair (2,1) in independent branch-and-bound checks.

For t≥2 the ring algebra now gives r=t. In any minimum coloring each P−e fragment must have at least one uncolored internal edge; total t forces exactly one per fragment and all seam edges colored. Each fragment's two actual port colors must differ. For each fixed *ordered distinct* port-color pair the exact number of one-defect partial colorings is 40: the four edges adjacent to the cut cannot be the remaining deletion, and each of the ten disjoint edges gives exactly four assignments. Independent backtracking gives, with cut edge index0, the following multiplicity by deleted-edge index:

```
{"1":0,"2":0,"3":4,"4":4,"5":4,"6":4,"7":4,"8":4,"9":4,"10":4,"11":0,"12":4,"13":4,"14":0}
```

The color choices on the t seams form a proper coloring of the cyclic sequence of t positions, counted by the trace of (J_3−I_3)^t, namely 2^t+2(−1)^t, also valid for t=2. Multiplying by independent 40 choices per fragment proves the stated count. This is the exact finite-color counterpart of the archive's ring/phase product, rather than a claimed graph-factorization theorem.

Every 2-factor of R_t meets each fragment's two-edge cut in zero or two edges. On the ring, either all seams are used or none. If none, each fragment has a 2-factor of P avoiding the cut edge, giving two pentagons per block. If all are used, close each local spanning path by the removed edge; the result is a P 2-factor containing e. Thus it consists of one pentagon and a path on five sites. The assembled global cycle has 5t vertices and the other t cycles are pentagons. The full 2-factor histogram is therefore 2^t factors with 2t odd components and 4^t factors with t+(t mod2) odd components (combine bins if equal). The smaller oddness is as stated.

## 3. Why the minor valuation collapses

Each ten-site fragment has a two-edge cut to its complement. The Petersen graph is 3-edge-connected: for a nonempty proper vertex shore at most five vertices, cubic degree and girth five give a cut of size ≥3 (for sizes 1,2,3,4 use that the induced subgraph is a forest, for size5 at most five edges). Hence in a Petersen subdivision in R_t no two branch vertices can be separated by a fragment's two-edge cut. All ten degree-three branch vertices belong to one fragment; since that fragment has exactly ten sites, they occupy it entirely. Every incident edge at these branch vertices lies in the subdivision. In particular both boundary seams must be used. Their connecting portion lies outside the chosen fragment and must traverse the remaining fragments around the ring. Therefore **every** Petersen subdivision uses every seam edge. One exists by taking a path between the two terminals in each of the other connected P−e fragments, restoring the cut edge of the chosen one as a subdivided path. Consequently any single seam edge is a transversal, and two edge-disjoint subdivisions are impossible. A Petersen minor in a subcubic host yields a Petersen subdivision in the union of its branch sets and connecting edges (take a tree joining the three attachment points in each branch set, with its unique degree-three junction). This also rules out two vertex-disjoint Petersen minor models. In a simple cubic graph edge-disjoint subdivisions cannot share branch sites, and the stronger seam argument here makes even sharing intermediate sites irrelevant.

This does not contradict the Petersen-minor characterization for bridgeless cubic graphs: deleting a seam makes bridges, so that hypothesis has been destroyed. The source's conjecture-status suggestion is also dated: [Inoue et al., 2026 preprint](https://arxiv.org/abs/2608.22870) reports the apex three-edge-coloring case, the final part of Tutte's 1966 conjecture after the [doublecross theorem](https://arxiv.org/abs/1411.4352). This note uses neither result as a lemma. Their [toroidal classification](https://arxiv.org/abs/2505.07002) concerns a much deeper Petersen-like dot-product family and is distinct from this two-edge splice. Ordinary resistance/oddness terminology follows [Allie, 2019](https://doi.org/10.1016/j.disc.2018.10.014).

The ring is bridgeless because each internal edge lies on a cycle in P−e (P has no cut of size two), and every seam is on a cycle using terminal paths in all fragments. Its literal two-edge cuts distinguish it from strict snarks. The next question is whether a four-edge port with cyclically four-edge connected gluing admits a similarly small resistance-type algebra, or whether named boundary color multiplicity is unavoidable.

## 4. Finite replay

```python
from itertools import combinations
V=[frozenset(s) for s in combinations(range(5),2)]
E=[(i,j) for i,j in combinations(range(10),2) if not V[i]&V[j]]
def colorcount(edges,a,b,x,y):
    used=[0]*10
    used[a]=1<<x;used[b]=1<<y
    def rec(left):
        if not left:return 1
        i=min(range(len(left)),key=lambda i:(7&~(used[left[i][0]]|used[left[i][1]])).bit_count())
        u,v=left[i]
        mask=7&~(used[u]|used[v])
        rest=left[:i]+left[i+1:]
        n=0
        for c in (1,2,4):
            if mask&c:
                used[u]|=c;used[v]|=c
                n+=rec(rest)
                used[u]^=c;used[v]^=c
        return n
    return rec(edges)
a,b=E[0]
assert colorcount(E[1:],a,b,0,1)==0
assert sum(colorcount([e for i,e in enumerate(E) if i not in (0,j)],a,b,0,1) for j in range(1,15))==40
def match(rest):
    if not rest:
        yield [];return
    a=min(rest)
    for e in E:
        if a in e:
            b=e[0] if e[1]==a else e[1]
            if b in rest:
                for m in match(rest-{a,b}):yield [e]+m
M=list(match(set(range(10))))
assert len(M)==6 and sum(E[0] in m for m in M)==2
for m in M:
    adj=[[] for _ in range(10)]
    for a,b in E:
        if (a,b) not in m:adj[a].append(b);adj[b].append(a)
    seen=set();sizes=[]
    for a in range(10):
        if a not in seen:
            stack=[a];seen.add(a)
            for u in stack:
                for v in adj[u]:
                    if v not in seen:seen.add(v);stack.append(v)
            sizes.append(len(stack))
    assert sorted(sizes)==[5,5]
```

## Archive lenses

- [Erdős 23 endpoint parity and path packing](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/05-knowledge/results/erdos23_session_synthesis_20261130/PACKING.md) eliminates path interiors by retaining endpoint labels and minimum violation cost. The min-plus port table here does exactly that for 3-edge-coloring defects.
- [Gordian min-plus profile](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/07-reflections/the-gordian-object-is-a-min-plus-profile-not-a-tournament-codex-20260724.md) distinguishes scalar distance from composable contextual data; the three exact port types are a concrete instance.
- [Petersen edge-core sharp pentagon bound](https://github.com/eliottcassidy2000/math/blob/743fa826a8d0cee716af682b7ef19ec5ea172ed0/05-knowledge/results/kaczynski_erdos23_petersen_edge_core_sharp_20261211.md) separates fractional circuit packing from physical supports. Here all Petersen subdivisions overlap a seam despite growing color resistance.
- The [peer's exact cube-chart extra-edge count](https://github.com/eliottcassidy2000/each-problem/commit/e30b6af2656d4f8a10ce43f0aa9d6a3c211d8170) likewise distinguishes a local budget and actual global collisions. The [marked Petersen carrier tariff](https://github.com/eliottcassidy2000/each-problem/commit/d1e2642bbc249e7cd6c9eab53e8d61475851a178) is a different use of the same Petersen incidence template, with 35 forced extra directed triangles rather than a color-deletion cost.

No assertion of a prime distribution theorem, general snark factorization, or new Petersen-minor characterization is made.
