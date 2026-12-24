# Rotation 375 — Paley illegal-step matrix, exact integral root-quotient torsion

Source [Opus S39](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1). Its Fourier-v3 correction correctly retains forbidden-face cancellation, but the sampled claim “C-phase disappears at order≥9” is false by the exact interval H1 theorem. This session resolves a distinct arithmetic root-quotient feature without assuming higher Paley homology predictions.

Let p≡3 mod4 be prime, p≥7, QR connection set Q, m=(p−1)/2. The doubly regular identity A²=(p+1)J/4−A−(p+1)I/4 (equivalently (A−Aᵀ)²=−pI+J and regularity) implies exact ordered two-step multiplicities:
- for sum d in Q, (p−3)/4;
- for nonzero d outside Q, (p+1)/4;
- for d=0, zero.
In particular the forbidden merged-step set is exactly QNR; every nonresidue has a nonempty fiber and every residue an allowed transitive 2-path fiber. The degree-2 forbidden constraint per root is one row of −1s for each nonresidue, disjoint from all other rows. Thus Ω2 is a free Z[C_p]-module of rank m²−m: keep all allowed-shortcut paths, and differences against one reference path in each forbidden fiber. No division or Fourier field assumption.

## Root coinvariant H1 is exactly Z/p, despite parent H1=0
By the [DRT cone theorem](https://github.com/eliottcassidy2000/each-problem/commit/2c1f26cac0ea581f5dc961d0eebb0156db82cc4b), H1(Paley(p);Z)=0 for p≥7; H0=Z with trivial action. Because C_p acts freely on vertices, both Ω0 and Ω1 are free R=Z[C_p]-modules. So is Ω2 by the explicit forbidden fiber basis above. Consequently the augmented chain segment

    Ω2 → Ω1 → Ω0 → Z → 0

is exact at Ω1, Ω0 and Z, and is the beginning of a free R-resolution of the trivial module. Extend on the left by arbitrary free modules surjecting onto successive kernels; this does not change degree1 homology after tensoring. The chain coinvariants are tensor by the trivial right module Z. Therefore H1 of the actual coinvariant path chain complex is Tor_1^R(Z,Z)=H1(C_p;Z)=Z/p, not zero. The last equality follows directly from the standard alternating periodic resolution of a cyclic group, where augmentation of z−1 is 0 and augmentation of the norm is p.

More generally for any finite group G acting freely on vertices of a connected tournament with integral parent H1=0, the same argument gives coinvariant H1=G_ab. Ω2 is free because the literal missing-shortcut blocks have named root representatives and integral basis; free vertex action ensures their orbit copies have no stabilizers. No assumptions on H2 or on higher chain freeness are required. This is a precise low-degree instance of the peer's [norm defect/coinvariant warning](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): passage to coinvariants manufactures homology from the group resolution even when the parent group vanishes.

In the special Paley case the resulting Z/p class is the total labelled step displacement: assign d mod p to each arc in the root quotient; allowed two-step boundaries conserve displacement and forbidden differences do too. Unit step1 gives surjectivity, so this is a primitive detector of exactly the root torsion, not an integral parent H1 generator. In characteristic p the coinvariant H1 is one-dimensional, while the actual parent H1 remains zero (integral cone fillings work over all fields). Prime-to-p characteristics see neither. This describes one concrete arithmetic part of the circulant Paley dictionary; no conjecture on β4, β8 or all-degree duality is established.

Three old roots: S39 Fourier kernel correction, [interval H1 persistence](https://github.com/eliottcassidy2000/each-problem/commit/2f80b8f15fd762b9095e17c493e1f82cf4c8ece8), [zero-sum forbidden face blocks](https://github.com/eliottcassidy2000/each-problem/commit/1382f4228a0318c535ac5c29efb6016197b6f176). The prior anti-aligned shore quotient H1=Z/m is a direct instance of this general resolution explanation.
