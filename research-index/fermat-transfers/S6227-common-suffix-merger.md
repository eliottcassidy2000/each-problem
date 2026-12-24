# S6227 — exact common-suffix merger obstruction for the apex machine

[Source interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_computational_interfaces_fractran_20261127/README.md): (x,c) ↦ (2x+b,c+(1−b)ceil(x/2)), with x read mod 2M and c mod M. The earlier sharp observable-state census is 2M²; a different question is whether two states can actually coalesce by receiving the SAME suffix.

Write M=2^a u, u odd, Δ=x−y, E=c−d, J=ceil(x/2)−ceil(y/2), g=gcd(Δ,M), using representatives modulo 2M. There exists a common suffix ending in 0 taking both states to the same state iff
* u | Δ, and
* g | E OR g | E+J.

Moreover every mergeable pair can merge using exactly L=2+ceil(log₂ M) appended bits ending in 0. For any fixed length L≥2 there is an exact finite test: 2M | 2^L Δ, and one of E+εJ+AΔ≡0 mod M has a solution with ε∈{0,1}, 2^{L−2}≤A<2^{L−1}.

Proof. First bit b₁ contributes εJ with ε=1−b₁. After t≥1 bits, x_t=2^t x+prefix, so ceil(x_t/2)−ceil(y_t/2)=2^{t−1}Δ. Hence c_L−d_L=E+εJ+AΔ mod M, A=Σ_{i=2}^L (1−b_i)2^{i−2}. All coefficients are independently realizable by suffix choices; ending 0 means the highest digit of A is 1. Address difference is 2^L Δ mod 2M. This proves the finite test. The eventual conditions are necessary and sufficient because the interval for A has ≥M consecutive values at the asserted length, and 2^L annihilates the two-primary part of 2M while preserving the odd obstruction. Choice of representatives changes none of the congruences.

A full state bank can never merge: distinct c values over an identical x remain distinct forever. For odd M, the only address ambiguity that can disappear is the lift x↔x+M; the two possible register differences modulo M are 0 and −J. Thus exact address synchronization is not equivalent to Hamilton-state synchronization. This is a semigroup result, not undecidability of the physical Collatz map nor a Chan–Pak proof.

Independent replay: reverse BFS from every diagonal ordered pair in the product graph, using the two common-bit transitions. Compare predicted mergeability with reachability for every ordered pair of all 2M² states, M=2,...,24. 7,052,076 comparisons, no mismatch. Ending in 0 is automatic after any equality by appending 0.

Archive inputs: [guarded machines](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/guarded_moore_pollock_collatz_cullen_machines_20261127/README.md), [local word inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_decimal_kernel_20261122/LOCAL-WORDS.md), [odd-modulus tournament selection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_modular_multiplication_tournament_classes_20261127/README.md). Compare [Hardy's missing alphabet stratum](https://github.com/eliottcassidy2000/each-problem/commit/8e343a1c46b40acb6374e0970e586f75d0155771): named top-digit choices matter; here the *first* bit controls the ceiling jump while all later bits range over a single arithmetic progression.
