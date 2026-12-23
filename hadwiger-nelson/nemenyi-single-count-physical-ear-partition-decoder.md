# One exact chromatic count can decode the entire boundary tensor

**PROVED, for the stated geometrically realizable ear-attachment class. Not a six-color forcing construction.** Archive session 3, packet 773. Source: [Two-port reconstruction and its unit-distance test](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_unit_distance_20261103) and its three-edge-ear and partition-inversion proof.

Fix a finite planar unit-distance base G with m distinct marked vertices whose pairwise distances are <3. Fix an integer q≥3. A three-edge ear between each requested pair can be placed avoiding unintended contacts with every prior finite placement by the source's geometric extension lemma. Write X_P for the number of proper named q-colorings of G whose marked equality partition is P; X_P=0 for partitions with more than q blocks. The inherited per-ear factor equals E=q²−3q+2 for equal endpoints, D=E+1 for distinct endpoints, both positive.

Order the B=binom(m,2) marked pairs j=0,...,B−1. Choose a positive integer L with E^L>q^{|V(G)|}; place L·2^j private ears at pair j, one at a time, all with no unintended contacts. Then the **single** count of the resulting actual graph determines every X_P exactly.

Proof: let w(P)=sum_{j whose endpoints are in the same block}2^j. This injectively encodes P (named pair equality determines the partition). The exact chromatic count is

Z = sum_P X_P (E^L)^{w(P)} (D^L)^{2^B−1−w(P)}.

Let A=E^L, C=D^L so gcd(A,C)=1. For k=0,...,2^B−1, after subtracting earlier terms and dividing by A^k, the residue modulo A is X_k C^{2^B−1−k}. Multiply by the inverse of the C power modulo A and take the unique representative in [0,A); this recovers X_k exactly by its strict bound A. Subtract and divide once more. The X_k for non-partition masks vanish. This proves injectivity, including zero boundary entries, without treating formal signed subtraction as a physical edge operation.

At q=5 the coprime bases are 12 and 13, and the old six-terminal example's 203-context readout admits this one-context alternative, albeit with L·32767 ears; no efficiency claim is made. The exact tradeoff is the number of count queries versus vertex and bit complexity. Any compatible boundary assignment has positive multiplicity after extension, so this decoder cannot create an obstruction that was absent on G.

## Next tests and supporting views
Replace the binary code by a short positive integer weight vector whose dot products separate only equivalence relations, not all 2^B subsets (there are Bell(m) before the block cap). Independently choose weights uniformly in [1,R] with R>binom(Bell(m),2): conditioning on the weight of a differing pair, each collision has probability ≤1/R, giving a deterministic existence bound by the union bound. The direct binary code is preferable when smaller. Another useful restriction is the set of feasible partitions of the base; its known geometry can reduce the weights further.

Connections: the archive's squarefree support path tomography, [exact/noisy trace](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/exact-vs-noisy-traces), [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/coherence-vs-cost), and pair-equality marks in tournament/matrix-half gluing. The map preserves the full named boundary relation, but not the number of vertices or physical forcing power. It highlights the distinction between a small count-query bank and a small certificate, also essential for formal Hadwiger–Nelson extraction.
