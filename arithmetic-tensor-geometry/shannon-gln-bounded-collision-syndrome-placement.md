# Bounded-collision placement: exact binary syndrome register
Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Complete modules AbcConjecture/Foundations/DiagonalArgument/Diagonalization/SimulatingNet.lean and SimulatingNet/{Control,Factors,Form,LocalControl}.lean individually read. LocalControl.moved_apply_of_injective and carries_arr_dite use literal injection of the placement psi, and moved_miss checks the empty fiber. Control.placement_net_forces_moved_records then forces each entire arrival record. Form/Factors eliminate uniquely determined records; no multiplicity is permitted.

A distinct finite binary model allows at most h sources to reach the same target, while each source retains a unique m-bit label. Ordinary XOR transport loses source names. The following exact replacement preserves the entire unordered source set with ~h times the label width, rather than assuming pairwise tests suffice.

## Collision syndrome
Take K=F_(2^m), assign each possible source a distinct label a in K. For a present source transport the binary encoding of
```
(1, a, a^3, a^5, ..., a^(2h-1)).
```
At a target XOR the transported records. For every source set S with |S|<=h this syndrome identifies S uniquely. Proof: if two sets give the same syndrome, let V be their symmetric difference, size r<=2h. All odd power sums through 2h-1 vanish, their squares give all even power sums through 2h-2, and the parity bit gives p0=0 in K. Thus sum_{v in V} v^j=0 for 0<=j<r. The Vandermonde matrix of the distinct labels is invertible, so a nonempty V would give a nonzero vector of ones in its kernel. Contradiction. This works even if label zero is present, because the parity bit is retained.

The register costs 1+hm bits per target. Every injective binary syndrome of subsets up to size h must use at least ceil(log2(sum_{j=0}^h binom(N,j))) bits for N possible labels, by pigeonhole; for fixed h and N=2^m this is hm-log2(h!)+o(1). Thus the construction is within a fixed h-dependent additive constant of optimal. All finite decoding is bounded, e.g. enumerate at most sum binom(N,j) subsets, or use polynomial root finding.

## Recover named payloads
If each source also carries a binary bit beta_a, transport h field coordinates beta_a a^j (j=0,...,h-1). Once the source set is known, the XOR output's first |S| equations form an invertible Vandermonde system for the actual named beta values in K. Multiple payload bits are processed independently. This is a bounded linear recovery and has unique output whenever the syndrome arises from a legal fiber. In the original injective case the presence bit plus named source suffices; at multiplicity2, the three coordinates (1,a,a^3) already distinguish every pair.

This describes a new binary placement model with bounded unordered collisions. It does NOT show the source's IsValidPlacement may be dropped: all its placement, balanced-cell, size and downstream advice-network hypotheses would have to be re-proved for the richer syndrome. Nor is arbitrary integer-sum collision detection implied. The exact finite source witnesses only motivated the alternate register.

Archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [Frobenius and gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The Frobenius square is the reason one half of the power-sum coordinates can be removed without losing the named collided sources.
