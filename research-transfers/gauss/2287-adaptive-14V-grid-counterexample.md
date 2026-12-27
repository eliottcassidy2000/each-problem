# Transfer 2287 — Explicit failure of the proposed 14·V witness grid

Source: https://github.com/eliottcassidy2000/math/commit/6bbb2afa8b866d0d5635bf6b0cdf6e2265bb6ab5 (mac-mini S2f: natural modulus 14·Vmax empirically works, no fixed q universal). The fixed q assertion is easy to disprove by a speed divisible by every q in a finite bank. More importantly, the proposed speed-adaptive modulus **q=14Vmax itself fails on a small primitive covering 13-set**, despite that set being strictly lonely.

## Exact witness
S={1,2,3,4,5,8,9,10,11,12,13,14,15}, V=15, q=210. This is a distinct positive primitive set and all q=2,...,14 are covered (6 by12; 7 by14; 8..14 are present except none of the maximal obligations missing).

Starting with all 210 residues a=0,...,209, retain those with 14 min(va mod210,210−(va mod210))≥210 after each speed in ascending listed order. Counts are:
 1:181, 2:166, 3:148, 4:132, 5:112, 8:96, 9:78, 10:68, 11:48, 12:36, 13:24, 14:0, 15:0.
Thus there is no weak-safe witness on that grid. Its exact grid maximum is 14/210=1/15, attained e.g. at a=29. Direct residue scan of half-grid suffices by reflection.

Yet actual time 4/23 has all distances at least 2/23 (>1/14), and exact M(S)=2/23 (binding-sum scan using transfer 2271; half-circle maxima also at 10/23). So this is not a counterexample to LRC. It corrects the empirical claim even in the two-large regime, which is already known safe. All checks are tiny integer loops; no floating threshold. The set was found by directed AP perturbation sampling, but the literal failure certificate is complete.

The fixed modulus method nevertheless can be useful with a measured true margin: if M≥a+δ for δ>0, sample q≥V/(2δ) so nearest gridpoint to a maximizer changes every distance by at most V/(2q)≤δ. At equality the guarantee is weak. For strict margin choose >. The exact candidate denominator bank v+w≤2V always contains an actual maximum, unlike a single prescribed q=14V. A union-of-grids certificate may use those denominators; it need not use an exponentially large common multiple. This gives sound completeness relative to known max-min, not a proof it exceeds 1/14.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f — oracle-2026-05-31-S2: H=17, H=19 α-tuple enumerations PROVED
- https://github.com/eliottcassidy2000/math/commit/68ec4eb2d8ac5e393bb00a2d37947a8abad049fc — kind-pasteur-2026-07-16-S128c37: checkpoint - LRCLeverageIdentity.lean GREEN kernel-pure (leverage identity + certificate theorem + Bonferroni two-sided + E_s/equilibrium anchors; 
- https://github.com/eliottcassidy2000/math/commit/8fd9e504d1e2a2ad1a07d8af261e5db286b9a65b — opus-2026-07-17-S339: close-out -- THM-956 block-structure reduction + G0 table + entry law + floor transfer + HYP-7220 + session log
The α-tuple enumeration illustrates a literal finite obstruction; leverage identity retains its actual test inequalities; the block-structure reduction distinguishes a certificate stratum from a general proof. Peer Riemann's two-far logarithmic prime ladder is a different, genuinely flexible denominator bank.
