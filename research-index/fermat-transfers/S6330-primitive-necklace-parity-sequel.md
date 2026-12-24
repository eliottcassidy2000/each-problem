# S6330 companion: the exact parity exception for primitive return necklaces

This is a companion to [S6330](https://github.com/eliottcassidy2000/each-problem/commit/fbd742a1e743c5a062cdb324ffef153ddaa8d8dd), not a new source transfer. For the same three-letter free return subsystem, let P_m=Σ_{d|m}μ(d)3^(m/d), the number of primitive based words. For character h put S(h)=Σ_j ζ^(h_j). Möbius inversion on repetition number gives the primitive Fourier coefficient
Σ_{d|m} μ(d) S(dh)^(m/d) / P_m.
Every primitive cyclic class has m rotations, so the necklace distribution agrees.

For q=2 on the parity plane all three nonconstant characters can be represented by negating exactly one letter. Then S(dh)=1 for odd d and 3 for even d. Their common numerator A_m=Σ_{d odd|m}μ(d)+Σ_{d even|m}μ(d)3^(m/d). For odd m>1 it vanishes, giving exact uniformity. For even m the leading d=2 term is −3^(m/2); squarefree even d≥6 imply A_m=−3^(m/2)+O(τ(m)3^(m/6)+1). Character inversion gives TV=3|A_m|/(4P_m), because the sum of the three characters on the parity plane has one absolute value 3 and three absolute values 1. Thus even-length TV~(3/4)3^(−m/2), much slower than the unconditioned rate.

At q=3, the nontrivial characters have |S(h)|≤√3; multiplication by 2 preserves nontriviality. The d=2 term is O(3^(m/4)) and all d≥3 terms together O(τ(m)3^(m/3)). The main numerator at a maximizing character has modulus 3^(m/2), so the corrections cannot cancel it at exponential scale. The sharp primitive mixing rate is 1/√3. At q≥4 the original conditioning error is exponentially smaller than ρ_q^m, closing all q≥3. This follows from the exact Möbius correction, not independence of prime events. Mod2 proof applies for all m≥1 with odd m=1 exceptional.

Examples for m=3 and 5: each parity cell contains respectively 6 and 60 primitive based words; m=4 gives 12 in the all-even cell and 20 in each other; m=6 gives 156 and 180. The explicit formula proves these integer values. Compare [reflection parity](https://github.com/eliottcassidy2000/math/commit/d9e0b912196e234ecf8f65e25040bdd535e66159): here the exceptional term instead comes from repetitions. No Collatz or prime adjacency claim.
