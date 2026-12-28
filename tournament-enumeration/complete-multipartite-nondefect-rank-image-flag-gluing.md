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


## General skeleton: exact weighted induced-rank polynomial

The same argument works for ANY simple graph G on the l named shores: prescribe every cross pair nondefective if ij∈E(G), every cross pair defective if ij∉E(G). Then the off-diagonal block is g_ij u_i u_j^T with g_ij the adjacency bit of G. In the inactive-block shear add x_i only to external basis vectors in shores adjacent to i. Every affected correction is still zero because u_i^T x_i=0 and x_i^T A_i x_i=0. In active shores split the radical contact lines as before. Their residual matrix is exactly Adj(G[C]), where C={i:ε_i=1}. Consequently

**rank S = Σ_i r_i + rank_F2 Adj(G[C]).**

Thus any uniform-contact skeleton, not just the complete multipartite case, admits an exact rank partition function. Let L_ε(n_i;z)=Σ_even_r A_ε(n_i,r) z^r. Then

Z_G(z)=Σ_(C⊆V(G)) z^(rank Adj(G[C])) ∏_(i∈C)L_1(n_i;z) ∏_(i∉C)L_0(n_i;z).

This is the ordinary induced-subgraph rank enumerator with site-dependent weights (equivalently a weighted interlace-polynomial evaluation). It is an exact two-state elimination of every entire internal shore, retaining just its local rank and the actual all-ones image flag. An arbitrary hierarchical uniform-contact construction may therefore be reduced at successive scales without making an unjustified scalar-rank approximation: the contact image flag is part of the required state.

A particularly sharp check is a skeleton path whose active set C splits into contiguous runs of lengths L_j: rank Adj(G[C])=Σ_j (L_j−[L_j odd]), by the path recurrence. For a complete skeleton this collapses to |C|−[|C| odd]. The path versus complete skeleton thus retains different named active-site geometry despite identical shore data.


## Exact inherited contact flag: the two-state reduction is compositional

For the same block matrix S and global all-ones vector u, define ε(S)=1[u not in im S]. Then

**ε(S)=1[1_C not in im Adj(G[C])].**

Proof: maintain the contact functional u under the previous congruences. In an inactive-shore shear, each external basis vector gets a copy of x_i with u_i^T x_i=0, so its contact value does not change. The split inactive block's own contact vector lies in its image by definition. In an active shore, the radical vector z_i has contact value one, and all complementary basis vectors have contact value zero. The residual contact functional is therefore literally the vector 1_C on the surviving skeleton directions. Under congruence, membership of the transformed contact vector in the transformed image is equivalent to original membership. Hence the displayed flag equation.

This proves hierarchical uniform-contact gluing needs ONLY the pair (rank, ε) of each child, with no other boundary data. The rank polynomial from the previous section can be made bivariate by multiplying each subset term by y^{1[1_C not in im Adj(G[C])]}, retaining the inherited flag for use at the next level.

For a complete skeleton the inherited flag is c mod2. For a path skeleton the active induced graph is a union of paths. On an even-length run its adjacency is nonsingular; on an odd-length run L its kernel is spanned by the vector 1 on odd-numbered positions and 0 on even-numbered positions. Its inner product with 1 is (L+1)/2 mod2. Thus the parent flag is 1 precisely when SOME active run has L≡1 mod4. This is an exact mod-four memory on top of the mod-two rank: an active run of length 1 and one of length 3 both have one null direction, but only the former obstructs the all-ones external contact.

The second flag is therefore indispensable for recursively gluing the first rank. This is a binary form result, not topological Bott periodicity itself.
