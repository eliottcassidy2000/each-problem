# Transfer S56 (198): full prime-circulant symmetry classification and exact Fermat-prime equivalence

[Historical opus S56](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712), transfer 487. The source [THM-127](https://github.com/eliottcassidy2000/math/blob/272058e51ff21369e5efb37f01165b90c80f4712/01-canon/theorems/THM-127-dihedral-antiautomorphism.md) identifies rotation and reflection but gives Paley-specific meaning to a UNIVERSAL cyclic-tournament symmetry. This transfer supplies the complete marked group and exact isomorphism census at prime order, and a literal Fermat-prime equivalence.

Let p be odd prime, S a skew choice of one member of each antipodal pair of F_p^*. For any such circulant tournament, translation preserves arcs. Negation reverses them, since −S is its complement. This is true also for ANY odd composite cyclic-tournament order; no Legendre symbol required. Thus the dihedral symmetry cannot select Paley as a Hamilton extremizer.

## Exact signed symmetry group at prime order

By Burnside's prime-degree theorem (see [Müller's short proof](https://arxiv.org/abs/math/0310200)), a transitive group of prime degree is doubly transitive or lies in the one-dimensional affine group with its normal translation subgroup. A tournament automorphism group cannot be doubly transitive, since it preserves orientation of ordered pairs. It contains the translations, so here the affine description is in the given prime coordinates (the regular p-subgroup is the translation group). Consequently
    Aut(T_S) = C_p semidirect H,
    H={a in F_p^*: aS=S}.
H is a cyclic odd-order subgroup: it does not contain −1, which exchanges S and its complement. The full arc-preserving/reversing group is
    C_p semidirect (H union −H),
since composing any reversing map with negation gives an ordinary automorphism. In particular there are exactly p reversing involutions x↦b−x, and each has exactly one fixed vertex. The dihedral subgroup is generally strict, even in the signed symmetry group.

Two such circulants are isomorphic iff their S labels differ by a multiplier: an isomorphism conjugates the unique Sylow-p translation subgroup to that of the target and hence normalizes the cyclic translations. This establishes the precise quotient, not just an orbit upper bound.

## All-order stabilizer census

Write p-1=2^s m with m odd, s>=1. For each h|m let F_h=2^((p-1)/(2h)). This is exactly the number of named S invariant under the unique multiplicative subgroup of order h: its orbits on nonzero elements have size h and are paired by negation; choose one orbit from each paired bundle independently. Then the number of named S with stabilizer EXACTLY h is
    N_h = sum_(h|d|m) mu(d/h) F_d.
The number of corresponding isomorphism classes is N_h h/(p-1), the orbit quotient. (This is the classical divisor inversion, here retaining stabilizer size as a label.) In particular the largest automorphism group order achievable is p m, and the number of isomorphism classes attaining it is
    2^(2^(s-1)) / 2^s.
For p≡3 mod4 there is exactly one such class, Paley (the two sets of quadratic residue/nonresidue are its labels). This is maximal **symmetry**, not maximal Hamilton count; p=19 already refutes the archived spectral/H extrapolation.

Examples: p7 has one class with h=3 and one h=1; p11 one h=5 and three h=1; p13 one h=3 and five h=1; p19 one h=9, one h=3 and 28 h=1. The p19 count of 30 is independently the signed-shift orbit count in [the S58 Held–Karp replay](https://github.com/eliottcassidy2000/each-problem/commit/d8452718f7ecbba557f972b86f90d277d5060033).

The inherited [THM-4644 Fermat/Wieferich circulant rigidity theorem](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md) (with Akin's original multiplier invariant-set theorem) is thus recovered, not claimed anew. The extra output here is the *exact stabilizer-size distribution*, full signed normalizer, and its orbit quotient:
    p is an odd Fermat prime
    iff EVERY prime-order circulant tournament on p vertices has Aut=C_p
    iff every multiplier orbit on named connection sets has size p−1.
Indeed triviality for all S means m=1 by the invariant-set formula, so p−1=2^s. Primality then forces s a power of two (factor 2^(uv)+1 for odd v>1). Conversely a Fermat prime has no odd nontrivial multiplier subgroup. The exact number of classes at a Fermat prime is 2^((p−1)/2)/(p−1). This is a rigorous equivalence of the user's tournament symmetry and Fermat-prime themes, not a proof there are exactly five Fermat primes. At p=3,5,17,257,65537 it applies as stated.

## Marked Hamilton-path divisibility, keeping anti-symmetry honest
As in the historical THM-4747 recalled in [the Fermat/Monster Hamilton count atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_monster_hamiltonian_counts_prime_classes_20261102/README.md), automorphisms act freely on complete directed Hamilton paths (fixing the ordered list fixes every vertex). Hence p h divides H(T). The order-two anti-automorphism acts on paths only after reversing their list. In the signed affine group C_p⋊(±H) only identity automorphism or reversing involutions can fix paths; if a reversing map fixes a path, its square fixes the ordered sequence and is therefore identity. Thus if F is the number of paths fixed by one reflection (all p reflections conjugate by translations), the number of full signed-symmetry orbits on paths is
    (H(T)+p F)/(2 p h).
This supplies an exact orbit and divisibility register with F named separately. Ordinary automorphism orbit count is H/(p h); it is not the dihedral order 2p quotient written in the archive. No proposed Hamilton-count lower bound is implied by this formula.

The [S59c Pfaffian coefficient ladder](https://github.com/eliottcassidy2000/each-problem/commit/42af0ad7f87c8a6bef4bd13a1e991adc062ba5ac) independently controls the spectral product. Distinguish group stabilizer maximum, flat spectrum, and Hamilton extremality, even when these happen to coincide at p7.
