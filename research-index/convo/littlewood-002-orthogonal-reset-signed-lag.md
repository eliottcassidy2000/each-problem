# Convo passage 2 (lines 226–439): orthogonal reset and signed lag

The passage juxtaposes successive quarter-turns, recurrence of orientation at a different height, a negative reset ray, two independent axes and an interaction at lag three. These motivate a specific algebraic model, not an empirical claim about people or an identification with Bott K-theory.

## The signed-clock theorem
Let T be real orthogonal with T^4=−I and J be a second orthogonal quarter-turn (J²=−I). Suppose the new turn reverses the signed time clock, JT=−TJ. Then:

1. Dimension is divisible by four. Up to orthogonal change of basis the pair is a direct sum of identical four-dimensional blocks, with T=diag(R_(π/4),−R_(π/4)) and J=[[0,−I₂],[I₂,0]].
2. The intrinsic two real spectral shores are the eigenspaces of S=(T+T⁻¹)/√2. Each has half the dimension. The reversing turn J exchanges them and T preserves each. If instead JT=TJ, J preserves both shores, and an independent quarter-turn alone need not exchange anything.
3. The scalar autocorrelations obey c₂(x)=0 and c₃(x)=−c₁(x) for every vector x, regardless of J. The marked cross-register at the odd lags satisfies b₃(x)=−b₁(x), where b_k(x)=<x,T^k Jx>. The even cross-register b₂ need not vanish: T²J is a symmetric orthogonal involution with equally large + and − spaces. Thus two hidden axes can differ even though a scalar time-lag comparison sees just a sign. No unmarked lag-three *magnitude advantage* can follow from these axioms.

Proof: T⁻²=−T²; hence S²=I, S is real symmetric, and anticommution makes JS=−SJ. E+ and E− are orthogonal and isomorphic via J. T² acts on each as an orthogonal complex structure; every real complex structure has an orthonormal paired basis, so each shore has even dimension. On E+, T+T⁻¹=√2 I and multiplying by T gives T=(I+T²)/√2. Choosing complex pairs gives R_(π/4). Transporting that basis by J gives −R_(π/4) on E− and the specified block of J. Conversely these matrices satisfy all relations.

For c₂ use skew symmetry of T², and for c₃ use T³=−T⁻¹. For b_k, (T^k J)^t=(−1)^(k+1)T^(−k)J. At k=1,3 its symmetric part is respectively ±SJ/√2. At k=2 the operator itself is symmetric, (T²J)²=I; conjugation by S sends it to its negative, proving equal multiplicities. In particular b₁ can be maximal while b₂=0, or b₂ can be maximal while b₁=0: since SJ and T²J anticommute and are symmetric involutions, an eigenvector of one has zero expectation for the other. This last relation follows directly from S T²=T² S, SJ=−JS, JT²=T²J, J²=−I.

The finite clock T has order eight on every nonzero orbit; the lifted clock (h,x)↦(h+1,Tx) on Z×V is bijective but never periodic. Thus repeated angle and repeated state are literally different in the lifted model. No conclusion about Collatz recurrence follows from a periodic projection.

## Connections
* [Gray-cycle marked antipodes](https://github.com/eliottcassidy2000/each-problem/commit/a41b5ed3b9bfa24bf8d72b819dd1e0c3d4dcbe4f): lag three identifies antipodes in Q3 only with its parity and cyclic adjacency retained.
* [Two-coordinate Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9): splitting named axes is stronger than a combined scalar read, here over R rather than an integral lattice.
* [Signed chain-resolvent parity basis](https://github.com/eliottcassidy2000/each-problem/commit/9be9b17fa865617bc1f86acd1b45a87f7dd0eee8): parity can split an exact transfer without identifying the full tail. Here the sign flip at lag three is exact, with no claim of a privileged empirical interaction.
