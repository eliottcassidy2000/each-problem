# General-base golden digit automata from a conjugate-lattice cut closure

The owner-linked [merged Lean PR #2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2) supplies a 21 ordinary-state counterexample to the proposed base-four lower bound, and reports the exact axiom check. Its affine error variable motivates a uniform construction for every integer base B>=2. I independently derive the cut closure and minimize the machine for the stronger all-Zeckendorf-word output function; I did not independently rerun the Lean proof.

Let phi=(1+sqrt(5))/2, lambda=1-phi and tau=2-phi. For a valid Zeckendorf word with Fibonacci value V and value U after shifting all indices up, define r=B(U-phi V). On appending b=0 or1, the recurrence is r←lambda r+B tau b. The zero state is fixed by leading zeroes. The required output function is floor(-r) mod B = floor(B phi V) mod B, since BU is integral. Thus at V=B^i it returns the next base-B digit. We keep the output on all valid words, not just powers B^i; this distinction matters for lower bounds.

## Finite closure in a genuine rank-two lattice

For words without adjacent ones, use the invariant error intervals indexed by the previous bit:
I0=[B(phi-2), B(2phi-3)], I1=[B(2phi-3), B(phi-1)].
Direct substitution using phi²=phi+1 proves f0(I0∪I1)⊂I0 and f1(I0)⊂I1, and f1 from I1 is forbidden. The initial r=0 lies in I0. Suppress invalid words by a rejecting sink.

In each interval put cuts at its endpoints and every integer in it. Iteratively add f_b^{-1} of every cut in state b to each previous-state interval in which bit b is legal, provided the preimage lies in that interval. Every cut belongs to Z[phi] because lambda is a unit with inverse -phi. Under the nontrivial Galois conjugate, lambda becomes phi and tau becomes phi². A backward update is r'←r'/phi−B phi b, so the invariant bound |r'|<=B phi³ holds starting at all endpoints and integer cuts. Indeed phi³/phi+phi=phi²+phi=phi³. Meanwhile |r|<=B. The two embeddings bound both integer coordinates a,b of r=a+b phi (subtract to bound |b| using phi-phi'=sqrt(5)); only O(B²) lattice points are possible. Hence the backward closure terminates for every B, not merely the four-base case.

Partition each interval into its cut singletons and intervening open cells. The output is constant on each open cell and specified on a singleton. If a legal transition crossed any output partition cut, its preimage would be a missing cut in the source cell, contradicting closure. Therefore this is a deterministic finite output automaton, with O(B²) states and exact acceptance of nonadjacent-one words. Remove unreachable states and refine by output and successor classes to minimize. Every step uses integer arithmetic in Z[phi]; the sign test for a+b phi uses 2a+b+b sqrt(5) and comparison of the squares of 2a+b and 5b² when the signs oppose. Midpoints use denominator 2 only for transition evaluation.

## Exact base-four result and additional bases

For B=4, the two previous-bit cut sets have 14 and 8 points. The reachable machine has 22 states *including its invalid-input sink*, hence exactly 21 ordinary states. Output/successor refinement has successive class counts 5, 11, 14, 17, 19, 21, 22, 22. All reachable states are distinguished as an output machine on the full language, so 21 ordinary states are minimal for **the stronger all-word function**. This is not a lower bound for the original sparse powers-of-four task; such a restricted task could admit further compression. It independently reproduces the merged PR's upper bound.

Here is the reachable full table in BFS numbering, with state 0 initial and state 3 sink (output -1). Each row is (output,next0,next1):
```
0: 0,0,1
1: 2,2,3
2: 0,4,5
3: -1,3,3
4: 3,6,7
5: 1,8,3
6: 0,9,10
7: 2,11,3
8: 1,12,13
9: 3,14,1
10: 2,15,3
11: 0,16,17
12: 3,18,7
13: 1,19,3
14: 0,9,1
15: 1,12,5
16: 3,6,1
17: 2,8,3
18: 0,16,10
19: 1,20,13
20: 3,11,21
21: 3,11,3
```
Exact integer-cut replay yields the following counts including sink (each shown machine minimized by output/transition partition):
B=2,3,4,5,6,7,8,10,13,16,20,32,64 gives
9,14,22,30,45,59,50,98,105,157,362,563,2143.
Nonmonotonicity (7→8) is genuine for this stronger all-word task. The finite algorithm, not an asymptotic fit, proves the construction and minimality for each replayed base. For a base not explicitly checked, only the O(B²) upper bound is claimed.

Archive lenses: [concrete far-count wrapper](https://github.com/eliottcassidy2000/math/commit/ff518c4991277244c6ed9a45da632049238aad44) distinguishes finite state closure and the global statement it encodes; [Fermat/Dudeney clock transport](https://github.com/eliottcassidy2000/math/commit/8136184188ff86f163b4512dcd5ccf33e83dce45) retains incidence and realization guards rather than a scalar state count; [signed Redei join multiplication](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059) is a literal factorization under an actual composition, analogous to the affine carry composition here. The [residue-tree atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) emphasizes retaining the carry-seam state. Our [Zeckendorf marked Ferrers minor addresses](https://github.com/eliottcassidy2000/math/commit/8b1270a8ae2a0fd4d5695651825624871f33d97c) encode actual physical row/column selections, whereas this automaton only reads one output residue of the ordinal numeral.

Scope: all-base construction and exact finite replay; not an independently checked Lean certificate or a solution of the powers-only minimality question for every base.