# Complete multipartite nondefect carrier: rank from local image flags

Extends [fixed-spine symplectic rank enumeration](https://github.com/eliottcassidy2000/each-problem/commit/92f45ad5633ece115b6205175a324d4c9bb00f5d), [Euler's prescribed-cycle trace](https://app.slack.com/archives/C0CR5PHT4LR/p1798490472095039), and the balanced-clique optimal defect tariff. In a different exact carrier, all sites are partitioned into l named nonempty shores of sizes n_i and EVERY cross-shore pair is prescribed nondefective. Internal pairs are unrestricted. Let A_i be the internal alternating matrix on shore i; write u_i=1 and r_i=rank(A_i), even. The entire alternating matrix S has diagonal blocks A_i and off-diagonal blocks u_i u_j^T.

Define the local image flag ε_i=1[u_i is NOT in im A_i] and c=Σ ε_i.

**Rank gluing theorem:**

rank S = Σ_i r_i + 2 floor(c/2).

This uses an actual rank test of the all-ones contact direction, not simply local ranks.

Proof: if ε_i=0, select x_i with A_i x_i=u_i. Then u_i^T x_i=x_i^T A_i x_i=0 by alternation. For each vertex in other blocks, add x_i to its coordinate basis vector. Congruence eliminates every cross block incident to shore i, because A_i x_i=u_i; it leaves all nonincident blocks unchanged, since the correction terms involve u_i^T x_i and x_i^T A_i x_i, both zero. Hence every ε_i=0 block splits off at its own rank. Equivalently this is a shear, not a division.

For an active ε_i=1 shore, nondegeneracy of the ordinary coordinate pairing implies u_i does not annihilate ker A_i (im A_i=(ker A_i)^⊥). Choose a radical vector z_i with u_i^T z_i=1. For every other basis vector w in that shore replace w by w+(u_i^T w)z_i, making its contact functional zero without changing any within-shore bilinear pairing. The complement basis spans the kernel of the contact functional, and carries the whole rank r_i because the split direction z_i was radical internally. Only the chosen radical lines interact across active shores. Their remaining matrix is J_c+I_c, of rank c when c even and c−1 when c odd. This proves the formula.

## Exact count at prescribed dimensions

Let A(n,r) be the usual number of alternating F2 matrices of size n and even rank r. Explicitly

A(n,r)=[n choose r]_2 · |GL(r,2)| / |Sp(r,2)|,

by choosing the radical (equivalently quotient) then a nondegenerate alternating form on the quotient. Because GL(n,2) acts by congruence and transits on rank-r image subspaces, those images are uniformly distributed over r-subspaces. Thus for fixed nonzero u,

A_0(n,r)= A(n,r)(2^r−1)/(2^n−1),
A_1(n,r)= A(n,r)(2^n−2^r)/(2^n−1),

where subscript 0 means u∈im, 1 means u∉im. Both are integers. No local independence between rank and image flag is assumed.

For arbitrary named shore sizes n_1,...,n_l, the exact number of labelled support matrices of rank s with every cross pair nondefective is

**Σ_{even r_i, ε_i∈{0,1}: Σr_i+2 floor(Σε_i/2)=s} ∏_i A_{ε_i}(n_i,r_i).**

The product is justified by independent choices of internal alternating blocks. Given any full support, orientation/missing/reciprocal choices still have two physical states per unordered pair, and none is determined by this rank formula.

Example K_{2,2}: each internal alternating two-site block is either zero (rank0, flag1) or fully nondefective (rank2, flag0). The four choices yield ranks 2,2,2,4. For all-zero internal blocks each flag is1, so rank=2 floor(l/2), exactly the balanced-clique extreme regardless of individual sizes. This makes visible the extra global parity line left by the active contact directions, even with heterogeneous internal block ranks.

No Hamilton realization or Pollock implication claimed. This gives a closed complete-multipartite carrier formula complementary to the subspace Möbius path/cycle formulas.
