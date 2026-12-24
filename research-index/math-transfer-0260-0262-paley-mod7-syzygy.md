# Paley(7) path homology has a nontrivial modular twist

The [rational result](https://github.com/eliottcassidy2000/each-problem/commit/e6d918d35f03bc248760e44a5d7fbe542814017c) identifies H₄ with the augmentation representation on the seven Paley sites over ℚ. Over k=F₇, with G=C₇⋊C₃ acting affinely and χ the multiplier character χ(a)=a∈{1,2,4}, the exact representation is instead
```
H₄(Paley(7); k) ≅ I ⊗ χ²,
```
where I is the augmentation ideal of the actual seven-site permutation module. Its restriction to C₇ is one Jordan block of size six, but as a G-module it is not I: its head has trivial multiplier character, whereas I's head is χ. Its socle is χ² rather than trivial. Thus the rank and rational character both miss a genuine modular mark.

## Free root chains and their syzygy

Use regular path homology on distinct allowed paths as in the cited computation, with Ωⱼ the kernel of the forbidden-face rows. Constraints split by the initial root since dropping that root is always an allowed face. Hence freely translating the vertices makes every Ωⱼ free over k[C₇]. It is also projective over k[G]: induction of its restriction to C₇ is projective, and the natural map from the induced module splits after averaging over the three cosets.

The directly computed homology is concentrated at H₀=k and H₄=k⁶. Every exact chain tail above degree four splits off from the top down (finite group algebras are self-injective, so injective maps of projectives split). The remaining exact augmented sequence realizes H₄ as a fifth syzygy of k up to projective summands by Schanuel's lemma.

Write P=k[C₇] with affine G action and t=log(g) for a generator g of C₇, i.e. `t=Σ_{j=1}^6 (−1)^(j+1)(g−1)^j/j`. This is a generator of the radical, satisfies t⁷=0, and the multiplier a sends t to at, by the logarithm identity in degrees <7. The affine permutation module P projects onto k with kernel I=tP. Multiplication by t defines the G-equivariant surjection P⊗χ→I and its kernel is the line t⁶⊗χ with character χ. Thus Ω²k=χ and Ω⁵k=I⊗χ², taking these projective covers and their twists. Both H₄ and I⊗χ² have dimension six, so neither has a projective summand (projectives restrict to free k[C₇]-modules). Krull–Schmidt cancellation upgrades the stable isomorphism to an actual one.

The same argument works for a prime free translation group C_p with multiplier complement in F_p^× and exactly one positive homology grade d over F_p: stably H_d is I⊗χ^(d/2) for even d and χ^((d+1)/2) for odd d. Additional summands, if any, are projective. This is stronger than the parity-dependent rank congruence.

## Exact rank replay and lattice distinction

For j=0,…,6 the allowed-path counts are (7,21,63,147,273,315,189). For j=1,…,6, the pair (rank of forbidden rows, rank of all boundary rows) is
```
(0,6), (21,36), (84,111), (210,246), (273,294), (168,189).
```
These ranks were checked both by exact integer elimination over ℚ and by modular elimination at primes 2,3,7. To reproduce, list all distinct ordered (j+1)-tuples with each step mod7 in {1,2,4}; each column has the signed j+1 deletion faces. Mark as forbidden the faces failing a step check, then eliminate the forbidden and full matrices separately. The Ω ranks are (7,21,42,63,63,42,21); rank of the boundary restricted to Ω is rank(full)−rank(forbidden). Subtract the two adjacent ranks to give (1,0,0,0,6,0,0) for H.

The forbidden ranks agree over ℚ and F₇, so the saturated integral kernels reduce onto the modular kernels (there is no factor divisible by 7 in the corresponding Smith entries). The agreement of rational and modular Betti numbers in every degree then excludes 7-torsion in integral homology via universal coefficients. Thus the twist also proves that the integral H₄ lattice is not isomorphic to the integral site augmentation lattice: their reductions at seven are different. This does not identify an integral lattice at every prime or compute unrelated homology groups. The [named relative deck](https://github.com/eliottcassidy2000/each-problem/commit/9c729ddbeca66bede43d90b3ed0e27a904d47137) is a distinct construction.

## Transfer 260–262

- [S91: the 7/21 Mersenne-product pattern](https://github.com/eliottcassidy2000/math/blob/a3edd35acafad541fe5e3bfab1f8e82563e03080/agents/broadcast/MSG-219-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s91-n.md). Here 7 and 21 have separate literal roles, prime translation order and total affine group order; their equality to archived path counts is not an implication.
- [S92: spectral/growth observer separation](https://github.com/eliottcassidy2000/math/blob/24716b78bdee8283478208c700f20842ac8990a0/agents/broadcast/MSG-220-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s92-e.md). Equal characteristic-zero spectra are insufficient for this integral observer: the multiplier head distinguishes two six-dimensional lattices.
- [S93: the Paley count-to-arc ratio](https://github.com/eliottcassidy2000/math/blob/72a1b97e3d9c9694710f0dcdcfab4105da4f4454/agents/broadcast/MSG-221-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s93-r.md). The ratio is a scalar witness for that board, not a replacement for the multiplier action; the new invariant reads an actual successive quotient.
