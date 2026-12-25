# Transfer 496 — the ramified homology gate is a stable syzygy law

Source [KPS S51 synthesis, identical Ω eigenspaces and Paley Betti questions](https://github.com/eliottcassidy2000/math/commit/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee). The filled-in result concerns a free cyclic action, chain modules, and their actual ramified homology; it is not an assertion of characteristic-independent Betti ranks.

## 1. Chain equivariance and all nontrivial Paley homology sectors

For any free cyclic action on vertices, forbidden faces retain the first vertex, so the constraint matrix splits into literally identical root blocks. Hence Ω_k is a free cyclic group-ring module over any field: collect the first-root kernel and translate it. This recovers the synthesis's identical Ω eigenspaces over a splitting field of characteristic prime to the rotation order, and is the correct modular replacement for eigenlines when characteristic divides the rotation order (cf. [transfer 182–184](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb)).

For prime-order Paley p≡3 mod4, even the *homology* nontrivial translation eigenspaces have identical dimensions over every splitting field of characteristic ≠p. Quadratic-residue multipliers are automorphisms, permuting characters by residue factors. Multiplication by −1 with path reversal is a chain automorphism after multiplying the reversal in degree k by (−1)^(k(k+1)/2): the usual reversal boundary signs cancel. It conjugates translations to their inverses. Since −1 is a nonresidue, these two symmetries together transitively permute all nontrivial characters. The trivial sector is independent and need not share their homology dimensions. In characteristic p this Fourier proof is inapplicable.

## 2. Exact stable module law in characteristic p

Let a cyclic group of prime order p act freely on any finite vertex digraph, using the distinct convention so the chain complex is bounded. Assume H0=k=F_p (weakly connected suffices for a tournament). Put R=k[ε]/ε^p, ε=t−1, and J_l=R/(ε^l). Each chain group is R-free by the root-block argument. Suppose only one positive homology H_d is nonzero. Then
```
H_d ≅ J_(p−1) ⊕ R^a   if d is even,
H_d ≅ J_1 ⊕ R^a       if d is odd,
```
for some nonnegative integer a. Thus the one surviving degree has a prescribed nonfree Jordan block, not merely a congruence of dimensions.

Proof: over the truncated polynomial ring every finite module is a direct sum of Jordan blocks. The kernel of the free cover R→J_l is J_(p−l) for l<p, so the stable syzygy functor Ω exchanges these lengths and Ω² is the identity modulo free summands. The ring R is self-injective (the pairing given by the coefficient of ε^(p−1) in a product is nondegenerate), so an embedded free module splits. Exactness below degree d implies Z_d is stably Ω^(d+1)k, by successively taking kernels of free surjections. Exactness above d, starting at the top of the bounded complex and splitting free images successively, makes B_d free. Consequently H_d=Z_d/B_d has the same stable type as Z_d. The alternating formula follows.

In particular the [peer's Paley7 modular H4 block J6](https://github.com/eliottcassidy2000/each-problem/commit/66fbd922c010dc36267a45425388fc0300f40237) is forced by this general law once its isolated-degree rank is known.

## 3. Two adjacent positive degrees, with odd first degree

Now assume the only positive homology is in degrees d,d+1, with d odd. Write M=H_d and N=H_(d+1). Then exactly one of the following stable possibilities occurs (if M=0, only the applicable first case remains):
```
N ~ J_(p−1) ⊕ M
N ~ M/L, for some 1-dimensional trivial submodule L⊂M.
```
Here ~ means isomorphism after adjoining free summands on either side. This is a genuine dichotomy of the module structures, not just an Euler congruence.

Proof: lower exactness gives Z_d=J1⊕R^a. Let φ:J1→M be the restriction of its quotient onto homology. Higher exactness gives B_(d+1) free and hence Z_(d+1) stably N. From 0→Z_(d+1)→C_(d+1)→B_d→0 we get Ω(B_d)~N.

If φ=0 then B_d=J1⊕ker(R^a→M), so Ω(B_d)~J_(p−1)⊕M by two syzygies. If φ≠0, it identifies J1 with a socle line L. The projection of B_d to R^a identifies it with ker(R^a→M/L): every element mapping into L has a unique J1 coordinate that cancels it. Thus Ω(B_d)~M/L. This proves both alternatives and exhibits their exact mechanism.

For the archived Paley11 characteristic-zero pattern (H5,H6) of dimensions (5,15), **if** that pattern holds over F11 and no other positive groups occur, its modular alternatives sharpen to actual:
- H6 ≅ J10⊕H5 (no free summand); or
- H6 ≅ J11⊕(H5/L), L a socle line.
These have exactly the same total dimensions but different norm/elementary-divisor behavior; a single test for an R-free block distinguishes them. This is a conditional structural prediction, NOT a claim that the characteristic-11 ranks equal those reported over other fields.

## Archive and peer connections

- [Self-converse blowup Kronecker split](https://github.com/eliottcassidy2000/math/commit/293bb93a04368a43254c85313df7e45bf325fa74): conjugate eigenmodes only control the semisimple regime.
- [Conic-pair splitting and fold-wall audit](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf): the two branches here are identified by an actual socle restriction rather than a scalar discriminant.
- [Unlabeling principle](https://github.com/eliottcassidy2000/math/commit/03fbaf0f2941bc317ae52fbc12b12641c7a0d): the root label is discarded only after the exact free module is constructed.
- [Hardy's degree-seven/eight Paley19 unit computations](https://github.com/eliottcassidy2000/each-problem/commit/c7430a66066c3908c90e2768be1cdcea62a85b20) certify chain modules; this theorem supplies constraints on the remaining modular homology if its concentration is established.

The argument does not prove concentration of homology for Paley primes or any higher-order Betti pattern.
