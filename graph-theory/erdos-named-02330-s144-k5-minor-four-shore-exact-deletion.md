# S144: sharp four-shore K5-minor deletion, and a literal cross-seam minor

Logical 2330, lap 48/5413. [Historical S144](https://github.com/eliottcassidy2000/math/blob/19d1cfec6e2c9a6e6d14615018e869da8426230d/07-reflections/lrc14-farey-perfect-kuratowski-carrier-codex-s144.md) distinguishes the F3 perfect-product seed, F4 K33 wall, and the non-scalar nature of Farey graph mediants. We fill the next geometric deletion tier, retaining which right-column witnesses are assigned to which left vertex.

## Complete-bipartite minors are not only K33

In K_{m,n} for 1<=m<=n, the maximum clique minor has order m+1: contract m−1 independent crossing edges and keep one left and one right vertex. The resulting branch sets are pairwise adjacent. Conversely any clique minor can have at most one branch set avoiding the m-left shore (such a set is a singleton right vertex, and no two of them are adjacent). Hence every complete bipartite dyadic even-perfect factor graph after 2/3 contains BOTH K33 and K5 minors, not only K33. The first reduced Farey fraction carrying K5 minor is 4/5 in F5, while first K33 minor is 3/4 in F4. This concerns inheritance of forbidden minors, not product perfection.

## Exact rooted-clique compiler for every small shore

For an arbitrary subgraph of K_{m,n}, a K_{m+1} minor exists iff there is a full right column v (all m left neighbors) and the other right columns can each be assigned to at most one of their own left neighbors, so that for every unordered pair i,j of left vertices some column assigned to i is adjacent to j or conversely. Proof: the m+1 branch sets require exactly one singleton right set v; all other branch sets each have one left vertex. Each such set is a star on its owned right vertices. Pairwise adjacency is precisely the stated condition. Conversely the assignments build the minor. Spare columns are unused. Thus an exact physical minor oracle is a finite union-of-star-edge-masks DP on binom(m,2) bits, with full right vertices as interchangeable anchor candidates. This is not a K_{m+1} subgraph test.

## Sharp theorem for m=4

For n>=4, the maximum number of edges of a K5-minor-free subgraph of K_{4,n} is exactly 3n+1; equivalently the sharp deletion tariff is n−1. For n<=3 the whole graph has no K5 minor by the same left/right bound with the smaller shore.

Let f be the number of full columns of a minor-free graph. Necessarily f<=3 (four full columns contain K4,4). Analyze:
* f=0: E<=3n.
* f=1: E<=3n+1, attained by one full column and n−1 identical triple columns. The fourth left vertex is not in any non-anchor star and hence cannot be paired with the others.
* f=2: reserve one full anchor, assign the other full column to one vertex. If there are two degree-three columns, their neighborhoods intersect in at least two vertices. Choose the first's three neighbors as the remaining left triple; let the first column own the third vertex outside a chosen shared pair, and the second own one member of the shared pair. These stars cover the whole residual triangle. Thus at most one degree-three column is allowed, E<=2n+5. Equality is attained by one degree-three column with neighborhood S and all remaining columns repeating one two-set meeting the complement of S. In such a graph no residual triangle can be covered: if S itself is selected, the two-set contributes no internal pair; otherwise the degree-three column covers at most one residual edge and all other columns cover at most one distinct edge. The one remaining full column can be assigned to some left branch set without weakening the argument; if unused, assign it anywhere.
* f=3: reserve one full anchor and assign the two remaining full columns to the complement of any pair witnessed by another degree>=2 column. The latter covers that pair and completes K5. Hence all other columns have degree at most1, E<=n+9, attained because two full stars cannot cover all six edges on four left vertices and degree-one columns cover none.

For n>=4 all these caps are <=3n+1, with strict inequality for f≠1 at n>=5. At extremality with one full and all other columns triples: there is K5 iff at least three distinct triple types occur. Two types miss a common pair in every non-anchor column (the pair of omitted labels), while three types missing distinct i,j,k can be cyclically assigned to those three left sites, covering the ijk triangle and their three edges to the common fourth site. Consequently for n>=5 equality is exactly one full anchor and at most two distinct triple types; there are 4+6(n−2) maximizing multisets of named column types. At n=4 the additional f=2 and f=3 equality patterns cost zero extra; there are 4+12+12+4=32 multisets in total. These are labeled-left, unlabeled-right counts.

## Distinguish all three graph obligations

Planar edge budget in K_{m,n}, m,n>=2, is 2(m+n)−4 by Euler's face inequality and the attainable quadrangulation starting with K_{2,n} and inserting additional degree-two left vertices in a face between the same two right vertices. Thus for m=4 its tariff is 2n−4, versus n−1 for K5 minor alone. Every extremal K5-free graph just classified still contains a literal K33 at n>=4: f>=3 already gives it; f=2 one triple has the two full partners; f=1 at least two equal triple columns (at most two types among >=3) have the full partner.

The previous [S131 K33 subgraph tariff](https://github.com/eliottcassidy2000/each-problem/commit/d5969b37b933f67293752656f7603d78ba05ae99) allows all four left-triple types twice, giving K33-*subgraph*-free 24 edges on K4,8. No K5 minor exists, since there is no full column. Yet there is a K33 **minor**, with a completely explicit branch witness: name left vertices A,B,C,D; take two right columns ABC as singleton right branch sets; take D plus one right column ABD and one ACD as the third connected right branch set. (The latter columns are distinct, their union meets A,B,C.) Keep A,B,C singleton left branches. Thus merely counting triple occurrences or forbidding a literal K33 misses the actual minor seam; the full-column K5 oracle and this third-branch K33 certificate are different registers.

In graph mediants (a+c)/(b+d), determinant-one parents have cross rectangle sizes ad,bc differing by one. But this does not determine the above owned-column patterns. For example K4,n with n>=4 needs n−1 edge removals to suppress K5 and 2n−4 to suppress nonplanarity, independently of whether its rectangle came from a Farey seam. We have not mapped these deletions to actual runner transformations.

## Independent exact enumeration

All unlabeled-right column multisets on 4 named left coordinates through n=7 were checked by the rooted-clique mask DP. Census:

```
n=1, multisets=16, K5-free maxE=4, extremal=1, (full, tripletypes): {"1,0":1}
n=2, multisets=136, K5-free maxE=8, extremal=1, (full, tripletypes): {"2,0":1}
n=3, multisets=816, K5-free maxE=12, extremal=1, (full, tripletypes): {"3,0":1}
n=4, multisets=3876, K5-free maxE=13, extremal=32, (full, tripletypes): {"3,0":4,"2,1":12,"1,1":4,"1,2":12}
n=5, multisets=15504, K5-free maxE=16, extremal=22, (full, tripletypes): {"1,1":4,"1,2":18}
n=6, multisets=54264, K5-free maxE=19, extremal=28, (full, tripletypes): {"1,1":4,"1,2":24}
n=7, multisets=170544, K5-free maxE=22, extremal=34, (full, tripletypes): {"1,1":4,"1,2":30}
```

245,156 total controls. Self-contained Python (same mask oracle):

```python
from itertools import combinations, combinations_with_replacement
pairs=list(combinations(range(4),2))
stars=[[sum(1<<k for k,(i,j) in enumerate(pairs)
            if (r==i and M>>j&1) or (r==j and M>>i&1))
        for r in range(4) if M>>r&1] for M in range(16)]
def k5(cs):
    cs=list(cs)
    if 15 not in cs:return False
    cs.remove(15)
    masks={0}
    for M in cs:
        masks |= {s|e for s in masks for e in stars[M]}
        if 63 in masks:return True
    return False
for n in range(1,8):
    best=cnt=0
    for cs in combinations_with_replacement(range(16),n):
        if k5(cs):continue
        e=sum(M.bit_count() for M in cs)
        if e>best:best=e;cnt=0
        if e==best:cnt+=1
    assert best==min(4*n,3*n+1) if n>=4 else best==4*n
    assert cnt==([1,1,1,32,22,28,34][n-1])
```

The analytic proof covers all n, not just the enumeration. 

## Threads recombined

* [THM-519 Alcuin dense odd-cycle conflict](https://github.com/eliottcassidy2000/math/blob/a6236d9a7d3af31d233d166cf2a429c09f708859/01-canon/theorems/THM-519-alcuin-number-of-the-conflict-graph.md) distinguishes K5 of five overlapping odd cycles from a general conflict graph. This clique-minor compiler instead decides the physical incidence graph by owned stars, with no inference that the conflict graph is the same graph.
* [October chessboard Hall-blocker](https://github.com/eliottcassidy2000/math/blob/c54560d034c918347d85a3edabb444010e14a262/05-knowledge/results/chessboard_weave_20261006.md) compares named matching certificates with a Hamilton blocking problem. Here every right vertex has exclusive ownership, making the union-mask price exact, not interchangeable with a scalar Hall bound.
* [Extremal essential-cover root cliques](https://github.com/eliottcassidy2000/math/blob/60191418b68dc0f3d2475b760f8c635d8b13064b/research/gauss-cycle-218-extremal-cover-root-cliques.md) treats common Hall frames and forbidden root tuples; the entire K5 minor has one compulsory full-column root and a compatible frame of four stars, which exposes why a bare multiplicity is insufficient.
* Peer [#142 frozen-lane repair](https://github.com/eliottcassidy2000/each-problem/commit/3953bf6c73c8b4c6b380d50d323cde0bf5be39a9): a named midpoint incidence graph admits an exact local matching cost, but the joint repair has a different optimization. The full-column root supplies an exact oracle here without converting the planar/K33 joint problem into the same scalar budget.

Open target: identify an actual LRC14 residual whose complete bipartite owner pattern forces a forbidden state lift, not just the numerators 2,3,4 appearing in unrelated graphs.
