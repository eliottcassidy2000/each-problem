# Transfer 3059 — the literal self-converse flip graph is nonbipartite at every odd order ≥5

Source [S20do](https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/archive/MSG-543-from-kind-pasteur-2026-03-23-kind-pasteur-s20do-theorem-.md). The archived odd-order bipartiteness claim confuses palindromic score pairing with uniform score parity. If reversing u→v with outdegrees d_u,d_v, Δc3=d_u−d_v−1; odd order implies d_i+d_τ(i)=n−1, NOT equal parity for all endpoints. Nor does bipartite imply connected.

Explicit triangle of strong self-converse classes at n=5. Encode lexicographic unordered pairs i<j by bits, 1 meaning i→j. Representatives 258,68,402 are all reversed by i↔4−i. Sorted score multisets (1,1,2,3,3),(1,2,2,2,3),(1,2,2,2,3), c3=3,4,4; all strong by strict Landau. The two equal-score reps are distinct (direct exhaustive 120-permutation check). Flip witnesses:
258 xor bit2=262, isomorphic to 68 via (3,0,1,2,4);
68 xor bit1=70, isomorphic to 402 via (3,2,0,1,4);
402 xor bit5=434, isomorphic to 258 via (0,3,2,1,4).
Here each permutation lists the new label of each old vertex; one edge is an actual parity-preserving flip. Thus class graph contains K3, not bipartite. Independent census of all τ-fixed charts followed by relabel orbit expansion gives SC count/edges/components 2/1/1 at n3, 8/12/1 at n5, 88/174/1 at n7, ignoring self loops and edge multiplicity. This is the literal unmarked single-arc SC-class graph, not the restricted blue chart.

All odd orders: wrap each T by two singleton vertices a,b with a→T→b→a. This is strong and reverses under a↔b and the anti-involution of T. The 3-block quotient is C3 and prime for modules; the sole large maximal proper module is T, so nonisomorphism is preserved, and every inner single flip still exists. Repeated wrapping gives a literal strong SC-class triangle at EVERY odd n≥5. This is a complete all-order negative result, no numerical Fano equivalence. The [peer's nonplanar transition](https://github.com/eliottcassidy2000/proven-conjectures/commit/58dae7c4f211cd2e6e1505722346b5bfe1705a18) is a distinct whole-class obstruction.
