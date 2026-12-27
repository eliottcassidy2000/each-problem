# Exact primitive fixed-girth clock escape with one extra arc

For n≥2 and directed girth 1≤g<n, consider strongly connected primitive simple directed graphs on n vertices and exactly n+1 arcs (loops permitted). Let

    ℓ=max{j≤n:gcd(j,g)=1}.

If g>1 and gcd(n,g)>1, then the sharp minimum Perron root in this two-return class is the unique λ>1 solving

    λ^(−g)+λ^(−ℓ)=1.

The same formula handles gcd(n,g)=1 (then ℓ=n), recovering the ordinary fixed-girth chord extremizer. This is a restricted extension of [the fixed-girth escape tariff](https://github.com/eliottcassidy2000/each-problem/commit/26da898609595d09c12d9a5989be9edcadbd20e5), not a full theorem for arbitrarily many arcs.

## 1. Every n+1-arc strongly connected graph is a directed theta

Each vertex has at least one outgoing and incoming arc. Thus there is a unique branch vertex r of outdegree2 and a unique merge vertex s of indegree2, while all other respective degrees equal1. From the two outgoing arcs of r, follow the unique continuation until r is reached again. Strong connectivity forbids entering a directed cycle avoiding r because all its vertices would have their unique outgoing edges within that cycle and no way to reach r; it also ensures both returns together cover all vertices, since every vertex is reachable from r. The two returns are simple until the return to r. They can share only a terminal path (if they merge at any vertex other than r, determinism forces all subsequent vertices to agree), with merge at s, allowing s=r. Therefore the full graph is two directed cycles sharing one path of vertices from s to r. It has exactly two first-return words from r, lengths g,h≤n, with g the smaller and gcd(g,h) the period. Primitivity gives gcd(g,h)=1 and hence h≤ℓ.

The Perron return identity, or directly the eigenvector equations, gives λ^(-g)+λ^(-h)=1. Increasing h strictly decreases λ, so λ≥the root for ℓ.

## 2. Explicit extremal graph

Among any g consecutive integers there is one congruent1 mod g, so ℓ≥n−g+1. Also ℓ≥g because n>g and g+1 is coprime to g. Set t=g+ℓ−n≥1. Take a common directed path with t vertices (t−1 edges), returning from merge to branch (t=1 means same vertex). Two otherwise disjoint paths from the branch back to merge have lengths n−ℓ+1 and n−g+1. This gives exactly n vertices, n+1 arcs, cycles of lengths g,ℓ, period one, and no others. The graph is simple, including when one branch is a loop. This realizes the optimum. Equality is unique up to isomorphism because the two lengths and n determine the common path length and both branch lengths.

## 3. Partial barrier for larger arc sets

In an arbitrary strongly connected n-state graph, take a marked vertex on a g-cycle with an outgoing edge leaving that cycle. Along the g-cycle and shortest return after the outgoing edge, there are distinct first returns of lengths g and ≤n. If any second first return has length≤ℓ, the lower bound above already follows. If there are at least two *additional* first returns with lengths≤n, at the candidate λ we have a strictly larger return sum:

    λ^(−g)+2λ^(−n) > λ^(−g)+λ^(−ℓ) = 1.

Indeed ℓ≥g implies λ^g≤2, and n−ℓ<g gives λ^(n−ℓ)<2. Thus such a graph cannot beat the theta candidate. The missing case is a primitive graph whose third named first return must exceed n, perhaps because an extra short simple cycle lies away from the branch vertex. One may not count every simple cycle as an independent first return at the same marked vertex. That is the exact gap in a potential all-graph proof.

The additional entropy above the periodic fixed-girth minimum is the literal cost of replacing the return length n by the largest coprime length ℓ in this class. For actual finite-state languages, the irreducible return law gives the required equality without assuming a particular initial word frequency.
