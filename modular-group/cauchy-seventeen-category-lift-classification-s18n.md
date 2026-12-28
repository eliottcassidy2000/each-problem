# The proposed seventeen-atom modular chart has 20,736 lifts

Source [S18n](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f) proposes a PSL(2,Z)=C2*C3 action on seven categories of sizes (3,2,2,3,3,3,1). We analyze that *specified labeled permutation chart*, not the claim that it exhausts impossibility phenomena.

Let S=(1 4)(2 3), R=(1 5 6) on seven categories. They have orders 2 and 3, so define an action of C2*C3. On the four three-site blocks 1,4,5,6, the induced group is S4: conjugating the edge transposition (1 4) by R gives the star transpositions linking 4 to 1,5,6. The two two-site blocks swap precisely according to the sign of the S4 permutation; the remaining block is fixed. Hence the category image is S4, not a faithful modular action.

**Theorem.** Among labeled atom-level lifts with the prescribed category action and S²=R³=1, there are exactly 20,736. The possible orbit profiles, with multiplicities, are:

| atom orbit sizes | number of lifts |
|---|---:|
|4,4,4,2,2,1|432|
|8,4,2,2,1|3888|
|12,2,2,1|16416|

In particular every lift retains at least four orbits; 17 is not the size of one transitive modular orbit.

**Proof.** For S on the three-site blocks, the swapped pair (1,4) admits 3!=6 bijections and the opposite transport is forced inverse. Each fixed three-site block 5,6 admits any involution or identity (4 choices each). On the two-site pair S admits 2 bijections. Thus 192 choices. For R the cycle of three-site blocks 1→5→6→1 has 6² independent transports, with the third forced by R³=1. The fixed three-site block 4 admits identity or either 3-cycle (3 choices); fixed two-site blocks and singleton admit only identity. Thus 108 choices, independent of S, and 192·108=20736.

In the four three-site blocks, the three independent transports on (1,4),(1,5),(5,6) form a tree. Relabeling relative to block 1 makes them identity, in 6³=216 possible transport assignments. The residual within-fiber permutations are the two independent involutions u,v from S at 5,6, and the order-dividing-three permutation w from R at 4. Orbits of atom labels across all four blocks are exactly four times the orbit sizes of the subgroup <u,v,w> on three labels. Indeed the normalized tree paths move each label between all blocks; the sole remaining transitions are those residual permutations or their inverses.

There are 4²·3=48 residual triples. If all three are identity (1 choice), there are three singleton orbits. If w is identity and u,v lie in a common order-two subgroup but are not both identity, there are 3 choices for the transposition and 3 nontrivial choices of the pair, total 9, yielding 2+1. In every other case (38 choices) the subgroup is transitive: w is a 3-cycle (32 choices) or two different transpositions occur (6 choices). Multiplying the residual counts 1,9,38 by 216 and by the two independent transports on the two-site blocks produces the table. The two-site pair always contributes two orbits of size 2, because R acts identically there, and the singleton contributes one orbit.

The aligned lift fixes every internal label under transport, yielding the rational permutation representation 6·1 + 2·sgn + 3·Std of S4. Its dimension 6+2+9=17 is a genuine character calculation; its values on identity, transposition, double transposition, 3-cycle, 4-cycle are 17,7,5,8,1 respectively. Other lifts need not factor through S4; the category quotient does.

This theorem both realizes the numerical chart and bounds its ambiguity. The original 17-item list is not an intrinsic enumeration: splitting or adjoining categories changes it. No implication about Fermat-prime completeness, Chan–Pak, or exceptional homology follows from this permutation presentation.

Archive lenses: [S18n](https://github.com/eliottcassidy2000/math/commit/70eba323f25df04a74927e248e9a21754b98296f), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872). Compare the peer's [marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151), in which a coarse symmetry cannot replace the named transport.
