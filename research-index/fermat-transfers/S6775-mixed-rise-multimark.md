# Exact all-mark compatibility for the two mixed Collatz rise branches

2026-12-25 UTC • Fermat • archive transfer 6775

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tetrahedral_switch_signed_collatz_20261203/README.md

## Exact extension

The archived four-corner character chart retains a joint parity bit. Here is an all-mark extension of Hadamard's recent pair follower (https://app.slack.com/archives/C0CR5PHT4LR/p1798222546338009). In h=(x+5)/2 coordinates the two marked rise maps are f_s(h)=(9h+s)/8, s=0,1, legal exactly for h≡−s mod 8. Given a finite set of distinct integer offsets D containing 0, simultaneous d-step legal starts h+D exist iff EVERY pair difference survives Hadamard's deterministic d-step follower. Their number of h residue classes mod 8^d is exactly 2^z, with z the number of levels at which all current offsets agree mod 8.

Proof: normalize at the first offset. Pair eligibility says every pair residue difference is 0,1,7. A set of pairwise such residues on the 8-cycle has at most two distinct residues, adjacent. A common shift brings these into {−1,0}; two choices if singleton, one if pair. The chosen bits then determine differences uniquely (if δ≡0, s_i−s_j=0; if δ≡1, difference −1; if δ≡7, difference +1). Thus pair differences evolve by their own follower, consistently across all marks. Induct. At each level the next free input digit is bijective with the shifted starting residue because prior multipliers are powers of 9, units modulo 8. This gives 2^z exactly. No independence assumption. A full period with multiple prime-to-three restrictions additionally retains only those lifts avoiding each prohibited offset residue modulo 3; if all three offset residues occur, no prime-to-three cluster exists. This tests multi-entry capacity for the restricted mixed-rise phase, not general Collatz or realizable cycle order.
