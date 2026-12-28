# Exact stopping-length law for the Haar Antihydra carry bank

Source: [kind-pasteur S4, shape-free root-27 rank](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/sheets_root27_rank_untouchables_20261025.md). The carry cylinder gives independent fair bits on Haar 2-adic sources; odd sources force the first bit 1. Credit starts at 1, changes +2 on 1 and −1 on 0, and halts at the first zero.

For m≥1 the exact probability of stopping after length 3m+1 is

    p_m = [1/(2m+1)] binom(3m,m) / 8^m.

Proof: a stopping prefix is precisely the preorder word of a full ordered ternary tree with m internal vertices and 2m+1 leaves. Its first bit is 1. The ternary-tree generating function T=1+zT³ gives the coefficient (1/(2m+1))binom(3m,m) by Lagrange inversion. Every such word has Haar probability 2^(-3m) conditional on oddness. Equivalently all stopping cylinders are disjoint, each one residue mod 2^(3m+1). This refines the known total halt share sqrt(5)−2: sum p_m=T(1/8)−1=sqrt(5)−2, taking the smallest nonnegative tree solution.

Stirling yields

    p_m ~ sqrt(3)/(4 sqrt(pi)) m^(-3/2) (27/32)^m.

Consequently P(M≥m and M finite) ~ (32/5)p_m, since successive terms have ratio tending to 27/32 and are uniformly dominated by a geometric sequence beyond large m. The exact late-halt tail is exponentially small in the number of internal nodes, not just an estimate of the total mass. Conditional on halting, divide these probabilities by sqrt(5)−2.

For any cutoff m≤M the entire event is exactly periodic in source modulo 2^(3M+1); the cycle counts are explicit from the prefix-free residue cylinders. None of these facts says that the particular source z=7 or the root-27 computation halts or does not halt. No deterministic extension from a Haar tail to an individual positive seed is justified.