# Endpoint transfer parity via a cut involution, and the exact Walsh energy for every degree

Transfer 311/5413, actual index 47, [KPS S23](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735). The source sought a sign-reversing vertex-transfer involution for the two-path-cover transfer matrix, after the ordinary even-cycle reversal failed to preserve endpoints. The right carrier is the entire surviving skew-path forest, not the two original cycles.

## Coefficient theorem

For distinct roots a,b and N other sites, write weights t_ij=r+s_ij, s_ji=−s_ij. M_ab=sum over subsets U of the other sites (-1)^|U| times endpoint Hamilton path into a on U+a times endpoint path out of b on U^c+b. Reverse the a-path; its sign is absorbed one per arc, so it now starts at a with weights s_ij−r, while the b-path starts at b with weights s_ij+r.

Expand each arc using either its scalar or skew term. Fix the exact undirected skew-edge set F. It can contribute only if F is a spanning linear forest with a,b at endpoints of distinct components (singletons allowed). The two root components have mandatory outward orientation. Each of the remaining k components is a free block; there are exactly k scalar bridges. A free block having L edges contributes zero if L odd, ±2 if L>0 even, and 1 if singleton. This follows by summing its two possible traversal directions; the root components have no such restriction.

For every ordering of the k free blocks, choose a cut j between 0 and k: concatenate the first j blocks to a's rooted component and the remaining blocks to b's. The scalar bridges contribute (-1)^j r^k. Thus the coefficient of the unoriented edge monomial prod_{ij in F,i<j} s_ij is
k! r^k [sum_{j=0}^k(-1)^j] × (root signs) × (free block orientation products).
The sign factor depends on the chosen canonical orientation, but its magnitude is 2^u, where u is the number of nonsingleton free blocks when all are even-edge. Therefore every nonzero coefficient has magnitude exactly k!·2^u, and contains an even power of r. This proves M_ab(r)=M_ab(−r) and M_ab=M_ba by changing which root's scalar bridges are negative. This is the archived pointwise polynomial identity at every order, independent of the global cycle-type proof.

Explicit involution when k is odd: keep the concatenated ordered list and each block orientation. Pair the cuts (0,1),(2,3),…,(k−1,k), thereby moving one complete skew block from one shore to the other and reversing the scalar sign. No edge monomial changes. When a free path has odd edge length, separately pair its two orientations, which changes the skew sign and preserves the cut. These are actual finite sign cancellations even over arbitrary commutative coefficient rings, including characteristic two interpreted with additive negatives.

## Multipoint extension and exact symmetry criterion

For q distinct roots, let the outward path from root i have weights s_ij+rho_i, where rho_i is a scalar parameter. All q paths must partition all sites, and there is no extra ordering on roots beyond their names. The same forest argument leaves k free blocks, which are distributed by a weak composition of k into q ordered list lengths. The scalar coefficient is k! h_k(rho_1,...,rho_q), times the same orientation products, with generating series sum h_k z^k=prod_i(1−rho_i z)^−1. For p positive and p negative scalar rails of magnitude r the GF is (1−r²z²)^−p. In particular all odd bridge exponents vanish, and the even k coefficient is k! binom(p+k/2−1,k/2) r^k. Over characteristic zero, vanishing of every odd h_k is equivalent to the multiset of nonzero rho_i being invariant under negation, by comparing the generating polynomial denominator at z and −z. This is a genuine multipointed generalization, not a positivity assumption.

## Exact Walsh energy

Now put rho_a=−1, rho_b=1 and let independent s_ij (i<j) be fair Rademacher signs. Orthogonality of distinct squarefree edge monomials means one may sum squares of coefficients. With N=n−2 and k even, the bridge-k energy (skew degree N−k) is exactly

E_{N,k}=N! k! [z^(N−k)] (1−z)^−2 ((1+z²)/(1−z²))^k.

Indeed, each root path on e additional sites has e! orderings, EGF 1/(1−z); a free singleton contributes z. A free path of odd size l≥3 has l!/2 unoriented orders, squared orientation weight 4, giving 2z^l. Thus free block EGF F(z)=z+2z³/(1−z²); the unordered k free blocks give F(z)^k/k!, and the squared k! coefficient and labelled N! multiply as stated. For actual tournament t_ij=(1+s_ij)/2 apply an overall factor 2^−N to M and 4^−N to energy.

Normalize by (N!)² before that physical scaling. For even N, the deterministic constant has value 1 and the quadratic normalized energy is (2N−1)/(N(N−1)); the quartic is (5+6(N−4)+2(N−4)²)/(N)_4. For odd N the constant is zero, the linear energy is 2/N, and the cubic is [4+4(N−3)]/(N)_3. These are distinct from the ordinary unrooted Hamilton Walsh bank: the two roots can support odd-edge paths, and the mean can vanish identically. This is an unconditional random-sign variance identity, not a deterministic high-degree tail estimate.

## Replay

Enumerate N! permutations of the nonroot sites, every cut and every skew/scalar selection on N edges. Reverse the first path as above. Hash the exact named skew edge mask, sum signed monomial coefficients, and square after grouping. Check exact coefficient energy against the generating formula for n=2..8.
- n=2, 1 marked terms, 1 distinct pre-cancellation masks; nonzero counts by even k {"0":1}; bridge-k energy {"0":1}.
- n=3, 4 marked terms, 3 distinct pre-cancellation masks; nonzero counts by even k {"0":2}; bridge-k energy {"0":2}.
- n=4, 24 marked terms, 12 distinct pre-cancellation masks; nonzero counts by even k {"0":6,"2":1}; bridge-k energy {"0":6,"2":4}.
- n=5, 192 marked terms, 61 distinct pre-cancellation masks; nonzero counts by even k {"0":24,"2":6}; bridge-k energy {"0":24,"2":24}.
- n=6, 1920 marked terms, 378 distinct pre-cancellation masks; nonzero counts by even k {"0":120,"2":48,"4":1}; bridge-k energy {"0":120,"2":336,"4":576}.
- n=7, 23040 marked terms, 2766 distinct pre-cancellation masks; nonzero counts by even k {"0":720,"2":360,"4":10}; bridge-k energy {"0":720,"2":2880,"4":5760}.
- n=8, 322560 marked terms, 23338 distinct pre-cancellation masks; nonzero counts by even k {"0":5040,"2":3330,"4":150,"6":1}; bridge-k energy {"0":5040,"2":36000,"4":190080,"6":518400}.
This is 347741 expanded terms. The odd bridge coefficients all vanish. For q>2 the argument is symbolic and does not require numerical interpolation.

Archive lenses: [mixed Walsh dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [Rédei telescoping](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e). Compare [peer's conditional Rademacher energy](https://github.com/eliottcassidy2000/each-problem/commit/3545797a295eb22dbb3027a22134ebb786f63e3) and [factorial Smith observer](https://github.com/eliottcassidy2000/each-problem/commit/c2a1a9969a025987dd15a16f0617684dd1e3dd7a): this coefficient cost is at the level of literal forest monomials rather than a fitted scalar operator.
