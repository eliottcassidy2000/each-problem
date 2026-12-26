# Two transitive modules have an exact positive Newton cover table

Transfer 386/5415, archive session S186 at pinned math 7aa86d85a019c1b5744e217af7c38e608234b470. Source: [S186](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S186.md), its converse proof (C2), structure quartic proof and gate packet. The source already resolves homogeneous opposite-twin separation; this note extends that identity to all ranks of two blocks, not a general reconstruction theorem.

## Theorem

Fix a tournament quotient Q with distinct named vertices U,V. Replace U by an increasing transitive module u_0,...,u_(r-1), and V by v_0,...,v_(s-1); all other blocks may be arbitrary but fixed. Write T(r,s) for the result. Let C_ab count ordered spanning covers by two nonempty directed paths, first ending at a and second starting at b, irrespective of a->b. Define

    E(r,s)=C_(u_0,v_(s-1))(T(r,s)).
    C_(u_i,v_j)(T(r,s))
      = sum_{k=0}^i sum_{l=0}^{s-1-j}
          binom(i,k) binom(s-1-j,l) E(r-k,s-l).

Every Newton coefficient is a literal nonnegative integer. Thus all mixed forward finite differences in the coordinates i and s-1-j are nonnegative. In particular, a two-module register is a positive Pascal transform of a smaller-size boundary register, not an arbitrary matrix of pair counts.

Proof. For adjacent u_i->u_(i+1), swapping the names gives a bijection outside the covers in which the first path ends with that consecutive block. Contract the exceptional block; the merged vertex has rank i in the smaller module. Hence the forward difference in i equals C_(u_i,v_j)(T(r-1,s)). The analogous argument for the second path beginning with adjacent v_j->v_(j+1) gives the backward difference in j equal to C_(u_i,v_j)(T(r,s-1)), where the merged rank is j. In reverse rank s-1-j this is again exactly the ordinary forward difference with the smaller size. Contractions commute because the two modules are disjoint. Iteration gives each mixed difference of order (k,l) at the corner i=0,j=s-1 as E(r-k,s-l). Apply finite Newton interpolation in both coordinates. No division, spectral projection, or independence assumption is needed.

## One-anchor order recovery

For any known transitive module and fixed external w, sort each named vertex by K_i=C_(u_i,w)-C_(w,u_i). The adjacent increment equals C_(z,w)+C_(w,z) in the contracted tournament with merged rank i. The archived C2 positive cut-capacity theorem makes this sum a positive even integer, so all keys strictly increase and have gap at least two. Therefore 2r entries of the observable ordered cover matrix suffice to recover the exact internal order, independent of the ambient quotient. Key perturbations of magnitude <1 preserve the recovered order. This counts entries after tomography, not literal two-port queries. A single-anchor table need not recover the other arcs or even identify unknown module memberships.

## Exact replay (2664 identities)

For each quotient on 2,3,4 vertices, and r,s in {1,2,3}, enumerate every permutation of T(r,s). If it has zero bad consecutive adjacencies, each of its n-1 cuts contributes one cover. If it has precisely one bad adjacency, only that cut contributes; otherwise none. Store every matrix. Compare every named cross entry against the displayed binomial formula using the contracted size matrices. All 2664 comparisons agree. No random selection. Max order 8.

Cross-archive connections: S176 two-head marked decoder; S139 modular padding clocks (unit-triangular Newton profiles); S185 ordered-context exact port contraction. Peer [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) retains literal endpoint lines rather than a scalar spectrum; this retains rank-specific endpoints rather than summing the module. These are structural analogies, not a proof of Chan--Pak or the prime even hidden-converse residual.
