# S312: arbitrary mixed Berggren–Price schedules mix on every odd projective modulus

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/ARITHMETIC.md) distinguishes dyadic precision loss from complete odd-residue memory on named branches. Here we prove that *forgetting the branch address* mixes the arithmetic residue for an arbitrary externally chosen family schedule, uniformly over all schedules at a fixed odd modulus.

Let q>1 odd and X=P^1(Z/q): primitive columns up to a unit scalar, |X|=h=q∏_(p|q)(1+1/p) by CRT. The family matrices in source order are
B0=(0,1;−1,2), B1=(0,1;1,2), B2=(1,0;2,1);
P0=(2,0;1,1), P1=(−1,1;0,2), P2=(1,1;0,2).
All act as permutations of X. For a schedule of families B or P, at each step choose one of its three branches uniformly and independently.

**Theorem:** from every initial state, every target has positive probability after any 2(h−1) consecutive steps, in any schedule. More precisely the total variation distance from uniform after d steps is at most
(1−h·3^(−2(h−1)))^floor(d/(2(h−1))).
This is an address-forgetting distribution, not deterministic orbit convergence or loss of the named odd residue in the source's colored tournament.

## 1. Two levels force support growth unless full

For a subset S of X, each branch is bijective, so the union of its three branch images has size at least |S|. If two consecutive levels do not enlarge S, all three images at the first level coincide and likewise at the second. Thus S is invariant under the first family's relative transformations T_i^(-1)T_j. If A is a chosen first-family matrix, S is also invariant under A^(-1)U_i^(-1)U_j A from the second family.

Both families' relative transformations include R=diag(−1,1) (B0^(-1)B1 or P1^(-1)P2). We show the group acting on S is transitive irrespective of the second family.

First family B: choose A=B2. First-relative transformations include S0=B0^(-1)B2=(0,−1;1,0) and R. The second group therefore supplies A^(-1)RA, so multiplying by R gives A²=(1,0;4,1). Since 4 is a unit modulo q, powers give every lower shear. Conjugate by S0 to get every upper shear. These act transitively on X: from any primitive (m,n), choose a lower shear n+λm unit modulo every prime dividing q (an allowed local choice at each prime, then CRT); then an upper shear sends m to zero. The result is the projective point (0,1).

First family P: choose A=P2, acting as x→(x+1)/2 in affine coordinate x=m/n. Now A^(-1)RA acts as x→−x−2, and its product with R gives translation x→x+2. Its powers give all translations by elements mod q. The first relative P2^(-1)P0 is projectively (3,−1;1,1); after translating a primitive column (m,n) to (m+λn,n), it sends its denominator to m+(λ+1)n. Choose λ by CRT to make this a unit: if n is nonunit modulo a prime, m is already a unit there, and otherwise precisely one λ is forbidden. The resulting point lies in the affine chart where translations act transitively. Hence this group too is transitive on all of X, including mixed CRT charts.

A nonempty invariant S is therefore all of X. Contrapositively each two-level block started from a proper nonempty S increases the support size at least one. Starting from one state proves the support claim after 2(h−1) steps.

## 2. Uniform arbitrary-schedule mixing

Every level is a doubly stochastic transition because it averages permutations. Set K=2(h−1). Each K-level transition entry is at least 3^(−K) since at least one of the 3^K words reaches each target. The kernel decomposes as ε times the uniform resetting kernel plus (1−ε) times a doubly stochastic kernel, ε=h·3^(−K). Iterating this decomposition on consecutive K-level blocks, and using nonexpansiveness on any leftover steps, gives the stated uniform TV bound. This is deliberately a coarse finite-modulus rate, not a claim of an optimal spectral gap, especially as q grows.

## 3. Exact all-unit sibling population in the mixed limit

For a prime p|q, a Berggren parent's raw sibling determinants are proportional to 2mn, n²+m², n²−m². Their forbidden projective states are m=0, n=0, m=±n, and n²=−m². The last adds 1+χ_p(−1) distinct states, where χ is the quadratic character. Thus there are p−4−χ_p(−1) good states among p+1.

For Price, the sibling minors are 4mn−(n²−m²), −(n−m)², −4mn. The excluded projective points are m=0, n=0, m=n, and the roots of x²+4x−1, with x=m/n. The last adds 1+χ_p(5), including the double-root case p=5 (one state). These sets are disjoint at every odd prime. Hence exactly p−3−χ_p(5) states are good. At p=3 the proportions are 0 and 1/4, matching the source's alternation; the Berggren count is also zero at p=5.

At prime powers the unit condition depends only on reduction mod p, and uniform projective measure has equal fibers. CRT now gives the limiting good proportions for the next chosen family:
G_B(q)=∏_(p|q)(p−4−χ_p(−1))/(p+1),
G_P(q)=∏_(p|q)(p−3−χ_p(5))/(p+1).
At each level in an arbitrary schedule the actual proportion of good parents differs from the relevant product by at most the mixing bound above. The difference between the family schedules is arithmetic local geometry, not a tournament readiness condition.

Finite sanity check: all odd q=3,…,25, every start, all four repeated two-family blocks, 2,000 support-growth checks passed; full support reached in at most six levels in those examples. The transitivity proof covers arbitrary composite q and arbitrary schedules, unlike this small check.

## Cross-index
- [S167 honeycomb return maps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md): named transport and averaged phase state are different objects.
- [S236 matrix-orbit rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S236.md): use relative matrices rather than treating the branch order as commutative.
- [S257 primitive-triple decoding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S257.md): arithmetic admissibility is separate from a scalar graph layer.
- [Lagrange's fixed-conductor budget](https://github.com/eliottcassidy2000/each-problem/commit/3c128d895f34b247ac00bc7fafd603261a3866ad) and [Parmenides's wrapped phase scale](https://github.com/eliottcassidy2000/each-problem/commit/055f6dfc250641c5b67e0c7f20f2accd73596b25) emphasize that fixed-modulus mixing is not uniform across an increasing precision register. Here we prove fixed-q mixing for arbitrary schedules, but leave sharp large-q rates open.
