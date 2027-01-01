# Sharp interpolation of the planted-observer vertex tariff by arboricity

January 1, 2027. Building on the [uniform wedge tail and Gaussian criterion](https://github.com/eliottcassidy2000/each-problem/commit/1c669998e0dd4163f3cb7862b9fdfc59d53da129), consider simple observed graphs G with wedge count W and L=sqrt(W) tending to infinity. Let b_j be the decreasing subsequential limits of the positive eigenweights of (B^t B-2I)/(2L), with B the oriented incidence matrix. The centered-square/Gaussian mixture has atomic weights b_j and diffuse variance 1-2 sum b_j^2.

**Theorem.** Fix a positive integer a. Among graphs which are unions of at most a edge-disjoint forests, a finite limiting vertex budget n/L for a prescribed profile exists iff 2 sum b_j^2=1 and sum b_j<infinity. The exact least limiting budget is
[
 C_a=2\max\{b_1,\;a^{-1}\sum_j b_j\}.
]
Connected simple graphs attain the same bound. In particular a=1 recovers the tree tariff, while at any fixed a diffuse variance remains impossible at finite budget. The unconstrained simple-graph tariff can have diffuse variance, so the limit a→infinity of the fixed-a theorem does not commute with changing the profile.

## Necessity

Write m=|E|. The forest decomposition gives m<=a(n-1). For n=O(L), the adjacency norm <=sqrt(2m)=o(L). Nonzero eigenvalues of B^t B agree with graph Laplacian eigenvalues, and Weyl's bound against the degree diagonal identifies b_j=lim d_j/(2L) at each fixed j (the shift by 2 is negligible). The squared degree tail beyond J obeys
[
 \sum_{i>J}d_i^2/L^2\le (d_{J+1}/L)(2m/L).
]
Since b_{J+1}→0, no diffuse mass survives. Indeed sum d_i^2=2W+2m. Thus 2 sum b_j^2=1. For each fixed J, the top J degrees sum to at most m+binom(J,2), since only edges with both ends in that set are counted twice. Consequently 2 sum_{j<=J} b_j <= a liminf n/L, and taking J→infinity gives summability and the second lower bound in C_a. The first follows from d_1<=n-1.

## Sharp construction, keeping the children literal

Set C=C_a. Take J=floor(sqrt(L)), N=ceil(CL) shared reservoir sites, and one hub for each j<=J with d_j=floor(2Lb_j)>=2. The demand sum is <=2L sum b_j<=aN; each individual demand is <=N. In increasing hub order allocate d_j consecutive reservoir sites on a cyclic list of length N, continuing from the preceding hub's last allocated site. No hub repeats a neighbor because d_j<=N. Each reservoir site receives at most a incidences because the total length of the consecutive allocations is <=aN.

This is a bipartite simple graph, and the reservoir vertices have degree <=a. Color each reservoir vertex's incident edges distinctly with colors 1,...,a; each color class is a forest of stars, because each reservoir vertex has at most one edge of that color. Thus the construction has arboricity <=a without invoking a decomposition theorem. The hub wedges satisfy
[
 L^{-2}\sum_{j\le J}\binom{\lfloor2Lb_j\rfloor}{2}\longrightarrow2\sum_j b_j^2=1.
]
The rounding loss is O(L sum b_j+J); the reservoir wedge contribution is O(a^2 N)=O(L). After discarding unused reservoir vertices there cannot be a positive fraction of unallocated sites, because either the first hub demand approaches N or the total demand divided by a approaches N. Equivalently, one may simply keep all N sites, including isolated ones.

For connectivity, the nontrivial components each contain a hub. Join these components by at most J-1 extra edges between hubs from different components, distributing the new edges along a chain of components, so that each hub receives at most two new incidences. Join any isolated reservoir vertices to the chain through a path. The latter are o(L) by the preceding saturation observation. Add all connecting edges to the first forest color: as they join distinct original graph components in a tree, they cannot create a cycle in that color. The additional wedges are O(J L)+o(L)=o(L^2); vertex count is unchanged. Hence W/L^2→1, n/L→C, hub degrees have the required normalized limits, and every reservoir degree is O(a+2). The Frobenius estimate for adjacency again transfers these limits to the eigenweights. This proves attainability.

All larger finite C can be attained by adjoining a path of the desired number of extra sites to a low-degree reservoir vertex; its O(L) additional wedges do not change the profile or the forest decomposition bound.

## Finite allocation checks

For any finite bank of nonnegative integer demands d_j and N children, the cyclic construction works iff max d_j<=N and sum d_j<=aN. These are also necessary. Thus fixed capacity a is an exact physical interpolation of sum-cost and max-cost, not just a numerical fit. The comparison with the [shared-height register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) and [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) is literal at the incidence level: a finite per-child capacity is the extra invariant. It is not the unrestricted Chan–Pak count-realizing constructor or a proof of deterministic Hamilton extremality.
