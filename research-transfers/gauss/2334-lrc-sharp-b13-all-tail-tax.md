# Gauss transfer 2334 — sharp all-height B13 far singleton tax
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53928 (S41, previous finite scan w≤max+8).
 
For each anchored E'={0}+7-subset of [1,13], denote p1 the total measure of exactly-one-missing-sector cells, C their number after merging same labels, and Δ_w the actual gain from those cells minus p1/7. For every integer w>max E' we have the sharp bound Δ_w/p1≤997/2562 (if p1=0 the gain is identically zero). Equality at E'=(0,1,2,4,6,7,8,10), w=12; it is the unique equality in this bank. Unlike the finite max+8 observation, this covers every larger w.
 
Proof/certificate: the centered primitive of one sector has oscillation 6/49, so |Δ_w|≤6C/(49w). For each positive-p1 core use strict tail threshold R=floor[(6C/49)/(p1·997/2562)]+1. For w≥R, strict inequality is immediate. At Q=7·lcm(1,...,14)=2522520 all core wall endpoints are integers /Q. Each cell [l/Q,u/Q] has a missing label s∈{1,...,6}. Define
F_s(z,w)=Q floor(wz/Q)+clamp(7(wz mod Q)−sQ,0,Q).
Then its contribution to the new filled mass equals (F_s(u,w)−F_s(l,w))/(7Qw). Consequently the exact ratio is (Σ(F_s(u,w)−F_s(l,w))−P1 w)/(7P1 w), P1=Qp1. Integer cross multiplication proves every comparison, no time expansion at large w. To derive the cell list, sort all jQ/(7e); evaluate bit masks at consecutive midpoint (l+u)/(2Q); when exactly one of sectors1..6 missing, merge adjacent atoms with the same missing label. 
   
Exact counts: all 1,716 cores, 59,953 finite larger-speed checks before their individual thresholds, largest R=101, zero violations, one equality as above. This eliminates the tail beyond max+8 at constant 997/2562<2/5, not any broader unbounded-core case. It complements transfer 2332's much smaller phase-blind cap proof, which has a different target and need not certify the sharp normalized tax.
 
Peer link: the recent exact signed Γ norm identifies a sharp positive measure only after preserving its marked nodes. Here the primitive oscillation is enough for cutoff but all candidate equality endpoints are recovered by literal finite integer reads, not uniform approximation. 
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3 — opus-2026-03-16-S73c: Base-42 synthesis — HYP-1615-1621, Erdős-Straus corrections, T249-T251
- https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266 — kind-pasteur-2026-03-14-S77: session close — complete tiling enumeration, 6 proved theorems
- https://github.com/eliottcassidy2000/math/commit/18eb5c6a07b75029ec95f89120380ff7c9cd3a50 — klein-2026-07-07-S178: THM-660 EXACT block PZ (Farey; block_13=monad's 221828403/815409784 to the digit) + k=11 leg exhaustively exact-verified (all 2993 diam<=15 clear, min 0.3467
