# Finite valuation-tree collision for prime-grid lonely witnesses (S541o)

Transfer 1832: [Oracle S541o](https://github.com/eliottcassidy2000/math/commit/5aee6d0ba35e2752f8416f2cac751a68fa536138). Independently audited by arithmetic_bridges. This is a sharp distinction between rational-grid witness registers, not a counterexample to LRC.

## Exact small-denominator gate

For a reduced rational time t=a/q, observed runner i at relative speed v_i has distance ||a v_i/q||. When q≤n, every nonzero residue is at distance at least 1/q≥1/n, so the entire system is lonely iff no v_i is divisible by q. This holds for all q≤n, not only prime powers. Thus a p-adic observer's tie-free state at level p^K≤n is genuinely sufficient for a witness at every reduced numerator on that grid.

For q>n, p-adic equality classes (or a composite divisibility register) do not generally determine the nearest-residue magnitude. A geometric monotone reparameterization does not change the threshold graph when threshold transforms consistently; it also does not supply oriented edges by itself, since any symmetric distance lacks handedness. Those are separate information reads.

## All-order collision, even with extra valuation trees

For any n≥3 choose a prime p>n such that the integer safe residue set
R={ceil(p/n),...,p−ceil(p/n)}
has at least n−1 elements. Such primes exist since p−2ceil(p/n)+1 grows without bound. Consider bank A=(1,2,...,n−1), with observer0. From the exact [AP polygon law](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6), its lonely times are precisely the primitive fractions j/n mod1. There is no lonely time on the reduced prime p grid.

Choose n−1 distinct members of R, one called r_0. Multiply them by r_0^{-1} modulo p to obtain distinct nonzero speed residues, including 1. Call the new bank B. It is primitive by retaining speed1 exactly, with distinct positive remaining representatives. At t=r_0/p every phase has a residue in R, so it is lonely. Yet the complete labeled p-adic distance matrices of A and B, including the observer, are identical: all off-diagonal differences are units, hence all valuations zero.

In fact for *any finite bank of additional primes* ℓ≠p, pick K_ℓ such that ℓ^{K_ℓ}>n−1. Use CRT to impose the new speed residues at p and at each auxiliary prime impose B_i≡i mod ℓ^{K_ℓ}, indexed so B_1=1. Choose positive pairwise distinct representatives; all pair differences i−j including observer have nonzero magnitude<n, hence valuation less than K_ℓ. Congruence preserves its exact valuation at every auxiliary prime. There is therefore no fixed finite family of these valuation-only trees, even with all labels and the observer marked, that distinguishes the existence of a prime-denominator lonely time. The two systems differ at the chosen grid, but both can have lonely times elsewhere.

Small example n=3,p=7: A=(1,2) has no seventh-grid lonely time; B=(1,6) has t=3/7, phases3/7 and4/7. Both distinguished p-adic trees are the same three-leaf star.

## Exact finite orbit length and game symmetry

At reduced t=a/q a repeatedly sampled difference phase has period q/gcd(q,v_i−v_j), not |v_i−v_j|. Thus this rational phase period register *is* determined by the prime-power valuations of q, although actual position along its cyclic orbit is not. In the Grundy proposal, two impartial games have N-position iff their nim-values xor nonzero. This is symmetric in the two games, so it cannot itself be the antisymmetric orientation of a tournament. A separate orientation must be specified. The archive's structural analogies need these distinctions to be valid.

Cross-connections: [S534o exact harmonic density](https://github.com/eliottcassidy2000/each-problem/commit/6ef66050a7fd35e1f380cd04efa46d337858f50c), [S535o universal CRT clock](https://github.com/eliottcassidy2000/each-problem/commit/9852379e751a8cab8e06c2f1d315c7eff67c2a23), and [S541 Farey cutoff](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6). The new comparison separates exact residue-free tree data, cyclic period length, and the positional prime-grid witness itself.
