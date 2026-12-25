# S65 — the Hamilton/Euler difference is a positive three-color clock

Source [Kind-Pasteur S65](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8). Its claim that all H≥27 are achievable from a valid formal cubic decomposition is not a realization proof. The two global exclusions are separately established in [S64](https://github.com/eliottcassidy2000/each-problem/commit/b9af8eaa61ff8920cd2612b2d012edc715c29456). Full positive coverage remains open.

For the actual odd-cycle conflict graph G, P(x)=Σα_k x^k, H=P(2), χ~ of its ordinary independence complex is −P(-1) (the unreduced Euler characteristic is 1−P(-1)). Then H≡P(-1) mod3; this arithmetic identity does not refer to tournament path homology. An exact positive refinement is
D = (P(2)+2P(-1)−3)/6 = Σ_(k≥2) w_kα_k,
w_k=(2^k+2(-1)^k)/6.

The weight w_k counts proper three-colorings of a named cyclically ordered k-pack modulo simultaneous permutation of the three color names. Fix a deterministic total order on actual directed odd cycles (e.g. lexicographic rotation-normalized words), and inherit its cyclic order on a chosen pack. Adjacent cycles in this auxiliary circle must have different colors; this is not physical adjacency in G (they are disjoint). For k=2 count the two parallel adjacency constraints as a single inequality. The 3×3 transfer J−I has eigenvalues 2,−1,−1; trace of its k-th power counts cyclic colorings. Every proper coloring uses at least two colors, so the color permutation action is free and division by 6 exact. k=1 contributes zero, k=0 is the subtracted constant 3.

Consequently D≥α2+α3; D=0 iff every pair of odd cycles conflicts. More precisely the first coefficients are 1,1,3,5,11,21,43,85… at k=2,3,..., and each later weight is positive. Thus D equals α2+α3 exactly iff α4=0. This reads more than the one-pair defect in [Littlewood's P(2)P(3)−P(11) expansion](https://github.com/eliottcassidy2000/each-problem/commit/0f049955440701b94e8b0e0dcc272e3d5edf9015), but through a different positive coloring register.

## Exact 3-adic levels

For k≥2,
w_k = (2^(k−1)−(−1)^(k−1))/3,
v_3(w_k)=v_3(k−1), w_k odd.
Proof: (−2)^(k−1)−1 with base −2=1−3, use binomial lifting, or recursively take powers of 3; powers coprime to 3 retain valuation. Thus the contribution of each *specific* packing degree first vanishes mod 3 at k≡1 mod3. It vanishes mod 3^a exactly at k≡1 mod3^a. Moreover w_k≡(k−1)(−1)^(k−2) mod3 (expand 2=−1+3). Hence the scalar D mod3 reads a signed first derivative of the packing polynomial, not simply its support cardinality. Cancellation between different degrees remains possible.

This is the two-eigenvalue version of [Euler's prime-specific Tribonacci norm clocks](https://github.com/eliottcassidy2000/each-problem/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa): exponent valuation appears only after retaining a named phase. It creates an all-order positive observer; does not turn arithmetic coefficient decompositions into tournaments or resolve Chan–Pak.
