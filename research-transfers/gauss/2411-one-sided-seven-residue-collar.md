# Transfer 2411 — the one-sided seven-residue collar

Source: https://github.com/eliottcassidy2000/math/commit/e440821d72be706ea75ffcb676562f350431bb08 (mac-mini S14). The archived finite non-full-residue estimates do not prove global exclusion; its proposed mechanism needs a left/right correction even at the resonance itself.

## Theorem
For an integer E containing 0 with max E=M>=7, define occupied sectors by floor(7{ex}), with anchored 0 always in sector 0. At x=a/7+delta, a=1,...,6, 0<delta<1/(7M), the occupied sector labels are exactly aE mod 7. At x=a/7-delta they are {0} union {ae-1 mod7:e in E,e>0}. Proof: 7e x=ae±7e delta; the added magnitude is strictly between 0 and 1 for e>0, so the floor is ae or ae-1 before reduction modulo 7. This is exact, not asymptotic.

Consequently the right collar covers iff R=E mod7 is full. The left covers iff aR contains 0,2,3,4,5,6 AND E contains a positive multiple of 7. The left requires no residue 1. If full R, all six left collars cover or none according to the positive multiple-of-7 flag. If R has exactly one missing nonzero residue r and the positive multiple flag is true, exactly one left collar covers, namely a=r^{-1} mod7. If >=2 residues missing, none. The collars are pairwise disjoint (M>=7). Thus the exact covered mass in their union is (6*1[R full]+ number of surviving left collars)/(7M), with the left count as above.

Example E={0,2,3,4,5,6,7,9}, missing residue 1, M=9: a=1 has a *whole* left covering interval of length 1/63, and no right coverage for any a. Full E={0,1,..,6,8} has no left collar but all six right collars. This refutes the literal interpretation that non-full residue shapes cannot cover on resonant arcs; no contradiction to the archived numerical cap follows.

Identical proof for prime q sectors replaces 7 by q and left label condition {0,2,..,q-1}; for composite q the per-a test still holds but inverse counting changes. The endpoint mark 0 is responsible for the asymmetric rule. This is a local physical test, not a global measure bound.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ed00120838bb879a242405844129b98af4792bb1 — opus-2026-03-24-S331: concentric ring codec — 11:1 on center dot, 9.7:1 on gradients!
- https://github.com/eliottcassidy2000/math/commit/5a0aa55b1398f14c9efe2abd014948ec08386812 — opus-2026-03-23-S252: 10 coding applications + developer toolkit specification
- https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498 — opus-2026-03-06-S25: session close-out — THM-030 complete proof + spectral analysis
Peer connection: Euler's periodic prime wheel needs the terminal boundary distinct from interior offsets, and Weil's hard-core peak shape has two different endpoint responses. The anchored sector wall is another exact one-sided register.