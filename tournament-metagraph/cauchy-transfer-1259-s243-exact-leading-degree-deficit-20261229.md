# Transfer 1259 — sharp leading simple-metagraph degree deficit

Source [Opus S243 big-n asymptotic](https://github.com/eliottcassidy2000/math/commit/0928b696d85d9fb1c3e0022fbb41482d34261213). The archived factorial/derangement fit misses the true main correction, and near-regular degree does not imply expansion.

Let N=binom(n,2), V the number of ordinary isomorphism classes, E the simple ordinary edge count, T the oriented transition orbit count, R=R_{n−1} the rooted count. Let Q denote undirected physical cube-edge orbits, L the true self-loop orbit count, P the parallel excess between distinct classes. By [transfer 1256](https://github.com/eliottcassidy2000/each-problem/commit/d6970308cdea43ebc9e9647d213c3758a51375ad), Q=(T+R)/2 and E=Q−L−P. By [transfer 1258](https://github.com/eliottcassidy2000/each-problem/commit/036f0bdff44094ea46d9792c091467546bd24b85), L=R+o(R).

**New theorem.** P=o(R) (indeed exponentially smaller). Consequently
E=T/2−(1/2+o(1))R,
1−2E/(N V) ~ 2^(−(n−2)).
The same leading relative average-degree deficit holds for the converse-merged simple graph. This is an all-order asymptotic statement, not an exact finite estimate.

Proof of parallel bound. Count ordered quadruples (labeled T,e,f,σ) where e≠f are two physical pair coordinates, T^e and T^f are isomorphic to each other but not T, and σ maps T^e to T^f with σT≠T. Let Z be their total divided by n!. For a fixed class C and different target D, the k≥2 distinct undirected physical-edge orbits between C and D correspond to k orbits of directed transitions from C to D under Aut(C). For any unordered pair of these k orbits choose one representative arc from each. There are at least |Aut(D)| witness permutations for these arcs, and all of them have σT≠T because otherwise the two arcs are in the same transition orbit. Multiplying by n!/|Aut(C)| labeled copies of C and dividing by n! gives at least |Aut(D)|/|Aut(C)| per pair. Repeat at D, yielding at least the reciprocal contribution; the sum is ≥2. In particular Z≥2∑binom(k,2)≥2P. The endpoint direction and pair of distinct transition orbits keep contributions disjoint.

For each counted quadruple, σT differs from T exactly at the two pair coordinates σ(e),f: equality is excluded. Thus σ cannot be the identity or a single transposition (the latter always changes an odd number of arcs, one fixed swapped pair plus paired differences). It moves s≥3 labels. Its signed permutation action on pair coordinates has at most 2^{p(σ)} compatible binary assignments after fixing the two violated equations, where p is the number of pair orbits; at most N² choices of mismatches, and at most two choices of e,f once they are fixed. Therefore
Z≤(2N²/n!)∑_{σ: support≥3}2^{p(σ)}.

Estimate p: if s moved labels form c nontrivial cycles, at least (s−c)(n−s) pair bits are lost from interactions between moved and fixed labels. Always c≤s/2. At s=3,4, s−c≥2 so the loss is ≥2(n−4). For 5≤s≤n/4 the loss is ≥3sn/8. For s>n/4, pair orbits of length one number at most binom(n−s,2)+s/2, so N−p≥s(2n−s−2)/4=Ω(n²). There are at most n^s permutations of support s. Summing these three regimes gives ∑_{support≥3}2^{p(σ)}≤2^N·2^{−(15/8−o(1))n}; e.g. the first regime contributes a polynomial times 2^{−2n}, the middle a geometric tail dominated by its first possible s, and the last exp(−Ω(n²)). Since R≥2^{N−n+1}/(n−2)! by the identity term of the rooted Burnside formula, Z/R≤2^{−(7/8−o(1))n}. Hence P=o(R). Combining Q and L proves the first formula.

**Mean-degree asymptotic.** For ordinary V standard Burnside identity term gives V~2^N/n!, and for rooted classes R~2^{N−n+1}/(n−2)!. For completeness, fixed tournament permutations have odd cycle lengths only. A nonidentity one moves s≥3 labels, with c≤s/3. The pair-orbit loss is ≥2s(n−s)/3, hence ≥sn/2 if s≤n/4; for larger s the preceding Ω(n²) bound suffices. Thus nonidentity Burnside terms are ≤2^{N−(3/2−o(1))n} before dividing by n!, and the same argument applies to rooted boards with n−1 vertices. Each nonrigid class contributes (|Aut|−1)/|Aut|≥2/3 to the nonidentity Burnside sum after division by n!, so V_nonrigid=O(2^{N−(3/2−o(1))n}/n!). A rigid class has all N directed transition orbits distinct, whereas any class has at most N. Thus 0≤N V−T≤N V_nonrigid=o(R). Finally N V−2E~R and R/(N V)~2^(−(n−2)).

By [transfer 1253](https://github.com/eliottcassidy2000/each-problem/commit/3b7d4ca4b4ce0c4f03c8597bd3099e7ea74df157), E_merged/E=1/2+O(2^{−N/2+O(n log n)}); V_merged/V has the same exponential precision by the near-converse rarity bound there. The relative deficit of mean degree in the merged graph therefore has the same leading term, rather than a parity-dependent one. The [prior normalized spectral-gap test](https://github.com/eliottcassidy2000/each-problem/commit/90d5847735732ac88294704ef0b5fdc8912f8ca7) shows mean near-regularity does not furnish a uniform expander family.

Finite data, ordinary exact (n, average-degree deficit, asymptotic prediction):
3, 0.6666666666666667, 0.5
4, 0.5833333333333333, 0.25
5, 0.5, 0.125
6, 0.30952380952380953, 0.0625
7, 0.14661654135338342, 0.03125
These are finite checks only; the asymptotic follows from the proof, not numerical extrapolation. This resolves the first correction asked in S243; the leading term of P alone is still open.

Archive lenses: [Pfaffian support vs Hamilton height](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655) separates two invariant observers; [diameter floor and support regime](https://github.com/eliottcassidy2000/math/commit/d48843bdb171b91aa5f33fa20eb11f2774a8f99e) suggests splitting the high-support tail; [U-spectrum sees flip-rank excess](https://github.com/eliottcassidy2000/math/commit/29df8ab3cd0ad42cbe0dc0d0064dda75370e4449) distinguishes local degree from an actual spectral bound. [Peer anti-involution conjugacy](https://github.com/eliottcassidy2000/each-problem/commit/162530fb9920db90cb4797dc9322d8ab7d9c4ad5) uses the odd-order restriction on Aut as well.

Scope: exact leading average-degree deficit, exponential bound on parallel collisions relative to rooted loops. Not an exact finite edge-count formula, not unrestricted Chan–Pak.
