# Row normalization can save exactly one logit rank

For a tournament T on n≥2, let 2r be the minimum rank of a real skew-symmetric matrix whose off-diagonal signs give T. Let s be the minimum rank of a real M whose row-softmax has strict pairwise comparisons giving T, in the [same convention as the holonomy note](https://github.com/eliottcassidy2000/each-problem/commit/9771dd3ab415f957b2e757e0e3eeaacc1fe328f0). Then max(1,r−1)≤s≤r. In the raw comparison rule sign(M−Mᵀ), the exact minimum is r instead.

Lower bound: for g_i=log Σ_j exp M_ij, the skew log-odds matrix is M−Mᵀ+1gᵀ−g1ᵀ, of rank at most 2s+2. A zero-rank M produces all ties. Omitting the normalization term gives the raw lower bound r.

Upper bound: take a skew sign-realization S of rank 2r. Write S_ij=ω(z_i,z_j) using a nondegenerate alternating form on R^(2r). Choose a symplectic basis so that z=Σ z_i has zero coordinates on the second Lagrangian half: if z≠0, start with z as the first basis vector and extend by splitting off its symplectic partner; if z=0 any basis works. Write z_i=(u_i,v_i) in that basis, with ω(z_i,z_j)=u_i·v_j−u_j·v_i. Thus Σv_i=0 and B_ij=u_i·v_j has rank at most r and zero row means. Its skew difference is S, proving the raw upper bound. For M=εB, row log-normalizers are log n+O(ε²) at ε=0, so the normalized log-odds are εS_ij+O(ε²). There are finitely many strict arcs, hence small positive ε preserves them all.

The saving is attained by a source over a directed triangle (and its converse). With source 0 and triangle 1→2→3→1, the three terms S_01 S_23 − S_02 S_13 + S_03 S_12 of the Pfaffian are all positive. Thus every skew realization has rank 4, the raw minimum is 2, yet the following exact witnesses show normalized logit rank 1. In fact ALL four tournaments on four vertices have normalized minimum 1.

Set M_ij=u_i log b_j. The signs are the signs of b_j^(u_i) Z_j − b_i^(u_j) Z_i, where Z_i=Σ_k b_k^(u_i). All are rational tests. Here the out-neighbors of vertices 0,1,2,3 are given in that order, concatenating labels within a group.

| Class | u | b | Out-neighbors |
|---|---|---|---|
| Source above triangle | (0,−2,3,−1) | (1,3,1,2) | 2 / 0 / 1 / 012 |
| Sink below triangle | (−2,3,1,2) | (2,5,4,2) | 13 / empty / 01 / 12 |
| Strong | (2,−1,1,−3) | (1,4,2,4) | 2 / 03 / 13 / 0 |
| Transitive | (1,0,1,2) | (2,2,3,2) | 23 / 023 / empty / 2 |

The tests can be replayed exactly by computing each b_j^(u_i) as a fraction. This is an existence and rank comparison, not a claim about trained attention, and does not classify which higher-order patterns save a rank.
