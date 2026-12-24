# S67 transfer 471: every admissible residue occurs at one strong order

Source [S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) records source padding and finite modular barriers. Its extrapolation to an exact global Hamilton-count moat from finite checks is not justified; [S64](https://github.com/eliottcassidy2000/each-problem/commit/4c5097a2645cfaba89cf35e58f40b77dfe63b384) separately establishes the exclusions 7,21. Here we prove full modular coverage, not full integer coverage.

## Theorem
Let M=2^r q, q odd, r≥0. Set T=q·2^max(r−1,0) and choose L≥max(1,r) such that 2^L≡1 mod q (vacuous for q=1). At the single order N=2TL+1, strong tournaments with one feedback vertex realize every residue modulo M if M is odd, and every odd residue if M is even.

For q odd, L can be the smallest positive multiple of ord_q(2) at least r. At M=7, T=7 and L=3, hence N=43 already realizes all seven residues strongly. This is a uniform upper bound, not a minimum-order claim.

## Literal construction and proof
Use the [one-feedback binary chart](https://github.com/eliottcassidy2000/each-problem/commit/5a9546f026139678690d31290af249f0b27854c5): v is the root and the remaining vertices form a transitive shore, with bit b_i=1 meaning v→i. The Hamilton count is H=1+2 alpha_1, with twice the odd-cycle pair-endpoint weights equal to 2 for distance 1 and 2^(d−1) for d≥2. Thus, scanning successive bits, put P=0, H=1, prev=0; for current bit z update
- if z=0, H←H+P+prev;
- P←2P+z; prev←z.
This is exact over the integers (P before j equals Σ_{i<j} b_i 2^(j−i−1)).

For t=1,...,T use a word of 2T constant blocks of length L: the first 2t blocks alternate 1,0, and the remainder are zero. First bit 1 and final bit 0 guarantee strong connectivity. Exactly t adjacent macro boundaries are 1→0.

Modulo q, P is 0 at every macro boundary: constant z contributes z(2^L−1) and multiplies P by 2^L. Each zero block therefore contributes precisely prev, the single adjacent 1→0 boundary bit. Consequently H≡1+t mod q.

Modulo 2^r, at the end of a constant block P≡−z since 2^L≡0 (mod 2^r) for r≥1. A zero block following a one block starts with P≡−1; its sum across L positions is −(2^L−1)≡1, plus the adjacent boundary bit 1, giving increase 2. A zero block following zero contributes 0. Hence H≡1+2t mod 2^r. (At r=0 this second assertion is vacuous.) By CRT, as t traverses 1,...,T, the pair of residues exactly traverses all admissible classes. Oddness is necessary for every tournament and attained here.

This establishes no modular obstruction to the conjectured integer Hamilton spectrum even under a strong-connectivity and feedback-number-one promise. It does not locate any specified H exactly or prove the permanent moat is only {7,21}.

## Exact replay
Run the stated modular recurrence for all odd q≤35 and 0≤r≤5, choosing L as above. All 10,368 constructed charts had the predicted two residues, and for each modulus the distinct residues numbered T.

## Related mechanisms
- [Highest-digit peeling](https://github.com/eliottcassidy2000/each-problem/commit/06993dc8880c8b1777e2530752bbe09ddfd08008): use the highest residual coordinate as an actual extension rather than a mere finite guard.
- [Cyclic shift control](https://github.com/eliottcassidy2000/math/commit/ab8d5bbbc7ee06dcf32259d100ee00eda2049fe): synchronized periodic blocks reset one clock.
- [Depth versus carry](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a): the dyadic carry and odd unit period are different registers.
- [First-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): the only surviving macro contribution is a named first boundary, rather than a pooled interior.

Open: can exact integer control be achieved by varying these macro lengths and replacing homogeneous interiors with a bounded set of marked neutral gadgets?
