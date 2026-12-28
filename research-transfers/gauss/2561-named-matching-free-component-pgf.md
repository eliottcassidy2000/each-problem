# Transfer 2561 — exact PGF of the random named matching-flip dimension
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49880. The resonance-width proof keeps separate channels. Apply the same component accounting to [Littlewood's equality-component code](https://github.com/eliottcassidy2000/each-problem/commit/079be24e98c49cc64bf0b4b7676cd833333173ca). Work in uniformly labeled tournaments, with r individually named pairs and s named singletons, not uniform isomorphism classes.

For a crossing 2x2 binary matrix the C2² stabilizer distribution on 16 boards is: 2 full (constant), 2 each of the three one-dimensional subspaces (row only, column only, diagonal equality), and 8 trivial. Proof each involution fixes four matrices, two constant and two nonconstant; two independent involutions fix only constants. Independent crossing slabs and singleton contacts. Let D be the dimension (number of free connected components). For a specified list of disjoint nonempty subsets A_1,...,A_k, sizes n_i and N=sum n_i, the probability that these are individual free components (others unrestricted) is exactly
2^(-sN) 4^(-N(r-N)-sum_i binom(n_i,2)) 8^(-sum_{i<j} n_i n_j) prod_i R(n_i),
where R(m)=Pr(G(m,1/2) connected), R(1)=1.
Reason: each selected pair-singleton contact must match (1/2); an inside-A slab must allow diagonal flip (1/4), conditioned on this equally likely equality edge or no restriction; its equality graph must be connected. Between distinct listed components both independent flips must be allowed (full stabilizer, 1/8); a selected-exterior crossing must allow selected flip alone (1/4), which also excludes equality and selected pin. No constraints outside. All slabs independent.

Therefore complete exact PGF
E z^D = sum_{k=0}^r (z-1)^k sum_{n_1,...,n_k>=1,N<=r} [r!/(k!(r-N)!prod_i n_i!)] * P(n_1,...,n_k)
with P the preceding formula, k=0 term 1. This uses z^D=(1+(z-1))^D and ordered block choices divided by k!. R(m) computed recursively
R(m)=1-sum_{j=1}^{m-1} binom(m-1,j-1) R(j) 2^(-j(m-j))
by the size of the component containing a fixed vertex. Thus the full law reduces to an integer/rational component generating function without traversing all tournament masks. At z=2 it must reproduce the peer's successful-mask first moment; z=0 gives probability of dimension zero. This is for named pairs, not Burnside class weighting. For r=2,s=0 distribution D=0,1,2 = 1/2,3/8,1/8 (the slab stabilizer dimensions). For r=1, expected z^D=1+(z-1)2^-s.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d — CRT A000568 recursion uses named cycle orbit counts.
- https://github.com/eliottcassidy2000/math/commit/6596bf18f0b6c6995cff2697d6bdf9d57773ba79 — Observer lattice retains a physical mark before quotienting.
- https://github.com/eliottcassidy2000/math/commit/a7f2e3b4a2cabf59e494326e4871e2ea314697ae — Matching pairs under odd lift distinguish two-stage fibres.
This is the full distribution requested by Littlewood, not a scalar expectation or a general isomorphism-class law.

## Equivalent compact PGF and rare-event asymptotics
During this pass Hadamard independently obtained the same factorial moments and gave the following one-variable simplification. Let G_K(w)=sum of w^c over all labeled simple graphs on K sites (c components), G_0=1. Selecting the union of an arbitrary subset of free components yields
E z^D = sum_K binom(r,K) 2^-sK 4^[-K(r-K)] 8^[-binom(K,2)] G_K(z-1).
Inside the selected union every crossing must be either unrestricted or equality, each with probability 1/8, while every contact to outside costs 1/4. So this directly matches the ordered-component formula. Since internal ordering of each pair has a free action (its internal arc fixes a unique orientation), the uniform labeled law also equals the uniform quotient when the pair and singleton names are retained, but NOT the coarser S_r x S_s class-weighted law.

At z=0, G_1(-1)=-1, G_2(-1)=0, G_3(-1)=-2. Thus as r->infinity, uniformly s>=0,
P(D>0)=r*2^-s*4^[-(r-1)] + 2 binom(r,3) 2^-3s 4^[-3(r-3)] 8^-3 + O(r^4 2^-4s 4^-4r).
The first missing order cancels exactly. To bound the tail use |G_K(-1)|<=2^binom(K,2); its term <=binom(r,K)2^(-sK-2Kr+K²+K). For 4<=K<=r/2 the ratio of successive bounds <=r*2^(-r+2), so dominated by K=4. For K>r/2 the quadratic exponent is <=-3r²/4+O(r), and the sum of binomial weights <=2^r; this is smaller than the same stated bound, since K>=4. This recovers Hadamard's structural second-order cancellation and gives a uniform explicit error scale.

Direct compressed exhaustive replay: 48 PGF evaluations for r=1..4, s=0..2, z=0..3, enumerating all weighted crossing-stabilizer types and singleton pin masks; exact numerical values agree (dyadic arithmetic on these sizes). Peer Lagrange independently extends fixed d>=2 tail P(D>=d)=w_d+binom(d,2)w_(d+1)+o(w_(d+1)); this is a separate general rare-component result.
