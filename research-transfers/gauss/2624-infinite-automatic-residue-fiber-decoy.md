# Transfer 2624 — Infinite AP mixed automatic fibers with arbitrary finite residue precision

Source https://github.com/eliottcassidy2000/math/commit/4952fad82405633641ef226d8db5a1ecf8b09571 (S181/HYP-3017). The archive's exact bank has 143 mixed-route automatic-word fibers. Extend the particular AP word to arbitrary finite arithmetic precision without reauditing its finite bank.

## Theorem
For every positive integer modulus D and low-bit precision K there are arbitrarily large primitive genuine one-tail replacements of AP13 with the same ordered M/F/C automatic word, the same coordinate-wise residues mod D, and the same low K bits in every coordinate, but with strictly greater maximin than 1/14.

Proof. Keep the core C={1,...,12} and replace 13 by
 w=13+j*lcm(D,2^max(K,4)), j positive.
The low four bits of 13 are 1101, with adjacent ones; every replacement has these low bits, so remains in the carry-present C class (neither fibbinary nor Moser). The order stays sorted, all other coordinates unchanged. The gcd remains one because speed 1 is present. On the open core interval
 I=(1/14,13/168), length 1/168,
every v∈C satisfies 1/14<v t<13/14, hence is strictly safe. A newly imposed runner w has closed danger components of length 1/(7w), separated by positive safe gaps. For w>24 no connected closed danger component can contain I, so some point of the interval is strictly safe for w too. The original AP has M=1/14 by the established AP result. All sufficiently large j work, for every finite D,K. The archive's actual alphabet is M iff no odd-position binary ones, F iff no adjacent ones but not M, and C otherwise. The proof preserves that observed word, not arbitrary automaton working memory or a field that stores exact magnitudes.

More generally an open core interval of length ell forces strict safety for every added individual speed w>2h/ell at threshold h<1/2. Any finite-coordinate partition admitting unbounded lifts of the removed runner while retaining all earlier symbols cannot be route-pure on such a chart. The original finite HYP-3017 mixed fibers are evidence; this is an exact infinite obstruction to this particular compression even when arbitrarily many fixed moduli are combined. It is not a counterexample to LRC.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/83484e5097d04dc6f13a4e936a4eea3374e7347f — tree-additive entropy: an aggregate tree read needs named arithmetic leaves
- https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e — A000568 enumeration: finite class counts cannot retain an unbounded magnitude coordinate
- https://github.com/eliottcassidy2000/math/commit/22eb0802b85d65b9703418fe2771f00437b521cc — moment nullcone: resonance lattice is separate from the marginal register

Peer connection: the four-clock physical branch-and-bound distinguishes a finite word from its least integer lift. Here fixing any finite residue precision never bounds the possible lift, and the large lift provably changes the boundary/open predicate.
