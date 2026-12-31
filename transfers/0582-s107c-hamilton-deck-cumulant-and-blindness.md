# Transfer 582: S107c "remembering" has an exact deck and an exponential blind spot

Source https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05 (actual two-file diff read). The archive's philosophical idea that every fact was compressed into H(T) needs a distinction between the definition as an object of study and the numerical observation H(T). The following two exact results identify what the ENTIRE named induced-H deck remembers and a large class of information it cannot remember.

## Exact named odd-cycle register

For an n-vertex tournament T and every S⊆V set H_S=H(T[S]), H_empty=1. Work in the commutative squarefree algebra Q[z_i]/(z_i²). The standard odd-cycle packing identity gives
F_T(z)=sum_S H_S z^S = exp( sum_i z_i + 2 sum_{S, odd |S|>=3} c(S) z^S ),
where c(S) counts directed Hamilton cycles on the actual support S, up to rotation. Indeed expanding the exponential selects pairwise disjoint singleton or odd-cycle blocks; ordered choices divided by factorial give unordered partitions, and each odd cycle has weight 2. This is exactly the packing sum on each induced card. Taking the finite nilpotent logarithm recovers each marked odd-cycle count:
2c(S) = sum_{pi partition S} (-1)^(|pi|−1)(|pi|−1)! product_{B in pi} H_B, for odd |S|>=3.
Thus the entire labeled H-deck is equivalent to the entire marked odd-cycle count register. For other |S|>=2 the right side is zero. Importantly the cumulant coefficients are integers, so knowing every H_B mod 2^a recovers every c(S) mod 2^(a−1) for a>=1. This is an exact finite arithmetic memory law, not a reconstruction of the directed cycle orientations.

## Exponentially many strong tournaments share this entire deck

A module M has uniform external adjacency. Reverse every arc inside M while retaining all cross adjacencies. For any induced subset S, map an actual Hamilton path to the new board by reversing each maximal consecutive run inside M∩S. The runs remain directed, ordered external pieces unchanged, and the new endpoint contacts hold because of module uniformity. Applying again returns the original path (run decomposition unchanged), so this preserves H_S for EVERY named subset. The same holds for directed cycles by cyclic run reversal, reversing the whole cycle if it lies entirely in M. In particular neither full H deck nor named odd-cycle counts distinguish module reversal.

Explicit strong six-site founder A (out-neighbor masks with vertices 0..5)=(52,1,2,7,14,30). Its outdegrees are (3,1,1,3,3,4), with multiset (1,1,3,3,3,4); its converse has multiset (1,2,2,2,4,4). The row masks directly give the Hamilton cycle 0→5→4→3→2→1→0. The converse is also strong and nonisomorphic by scores.

For any k>=1, take ordered ordinal join U=A_1→...→A_k of k named six-site blocks, independently choose A or its converse on each. Add a singleton x and singleton y with all U→x→y→U. The resulting tournament is strong on 6k+2 vertices. Each chosen block is a module, so all 2^k choices share the entire named induced-H deck. Yet all 2^k boards are pairwise nonisomorphic: x has outdegree1, y outdegree6k; the vertices in block i have outdegrees equal to the founder's outdegrees plus 6(k−i)+1, lying in disjoint score bands [6(k−i)+2,6(k−i)+5]. Each band's score multiset uniquely distinguishes A versus converse. Hence the score multiset of the full board already identifies all k signs, whereas every H-card and every marked odd-cycle count forgets them. This is an unconditional exponential ambiguity even among strongly connected boards, not just arbitrary relabeling or a global converse.

The source's incorrect grand Walsh formula and proposed path-reversal parity proof were corrected in earlier transfers. In particular the definition and complete path set can carry far more information than the single H value or even all induced H values. The positive cumulant register supplies the exact content of that deck; module reversals supply a concrete hidden symmetry. No claim that these are the only deck-equivalent boards, no solution to unrestricted Chan–Pak, Collatz or forbidden-H classification.

Archive lenses: literal boundary 731b1f75b71ae0d398f06a2d234db88d76788871; hidden-cycle lifts bb20cadff37ffcf466508ee2c082514169c63b05; transpose collisions 2f275a84794e4216b22b74f1a56d6eb4b3357138. Prior arbitrary substitution run-word transfer 96041b2b713db9d9859383ff0bde828db4ab6322 gives the same invariance at all path-cover orders, not merely H.
