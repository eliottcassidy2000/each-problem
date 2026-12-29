# S289: self-converse Burnside count and its first rare-cycle correction

Archive [S289 n=8,9,10 structures](https://github.com/eliottcassidy2000/math/commit/b89daa0cc6888137119085c6d0a9bd696db5f077). The ordinary/converse-merged class counts in the archive can be recovered exactly, together with an all-order asymptotic explaining the disappearance of the self-converse (SC) skeleton in the simple metagraph.

Write n=2m+ε, ε∈{0,1}, S_n for the number of ordinary self-converse tournament classes, T_n for all ordinary tournament classes, and V_mrg=(T_n+S_n)/2. Here S_n is a count, distinct from the symmetric group notation. Let the partitions of m under consideration have all parts a_i odd, multiplicity r_a, k parts. Then
`S_n=Σ_{partitions} 2^{m+2Σ_{i<j}gcd(a_i,a_j)+εk}/[∏_a (2a)^{r_a} r_a!].`
Moreover
`S_n = [2^{m²+εm}/(2^m m!)]·[1+(4/3)(m)_3·2^{−4m+6−2ε}+O(m^6 2^{-8m})].`
The leading term is the anti-involution sector, the explicit correction a single six-cycle replacing three transpositions. This is a class count, not the number of labeled graphs admitting an anti-symmetry.

## Exact Burnside formula

For a vertex permutation π to send a tournament to its converse, the signs around each unordered pair orbit must satisfy the alternating consistency condition: the product of the relabeling orientation signs must be (−1)^(orbit length). Cross-cycle orbits and nonantipodal internal pair orbits are positive (their endpoints do not exchange); the antipodal orbit of an even vertex cycle has negative sign. Any odd cycle of length ≥3 contains a positive odd-length pair orbit, so is impossible. At most one vertex can be fixed. An even cycle of length 2a has an antipodal negative orbit of length a, so a must be odd. Conversely these conditions are sufficient: all other orbits have even length and positive sign, including inter-cycle pairs and pairs with the optional fixed point. Thus admissible permutations have cycles exactly 2a_i with a_i odd and ε singletons.

Within the 2a cycle there are a unordered pair orbits (one per distance along its cyclic order, including the antipodal orbit). Between cycles 2a_i,2a_j there are gcd(2a_i,2a_j) orbits. Each even cycle gives one orbit with the optional fixed point. Hence the orbit count is the exponent o in the formula. Each orbit leaves a single binary choice of orientation. Counting all pairs (labeled tournament T, permutation carrying T to converse), every ordinary SC class contributes exactly n! (the number of labeled boards n!/Aut times the number of anti-isomorphisms Aut for each). The number of permutations of the indicated cycle type is n! divided by its cycle denominator. Divide the sum by n!, giving the displayed exact formula.

## Dominant sector and remainder

All a_i=1 gives o=m²+εm, cycle denominator 2^m m!. One a=3 and m−3 ones gives k=m−2 and all intercycle gcd values 1, so orbit deficit from the dominant sector is 4m−6+2ε. Its denominator 6·2^{m−3}(m−3)! yields the coefficient (4/3)(m)_3.

For any remaining partition write d=m−k=Σ(a_i−1) even, with d≥4, and t≤d/2 nontrivial parts. The inequality gcd(a,b)≤1+min(a−1,b−1) gives
`Σ_{i<j}gcd(a_i,a_j)≤binom(k,2)+(t−1)d/2.`
Thus the deficit in o from the all-ones value is at least d(2m−d−t+ε)≥d(2m−3d/2+ε). The independent inequality gcd(a,b)≤(a+b)/2 gives the alternative deficit ≥(m+ε)d. The sum of the nontrivial a_i is d+t≤3d/2, so the cycle denominator ratio relative to all ones is at most (2m)^{3d/2}, dropping nontrivial factors in the denominator and bounding the falling factorial. There are at most 2^d possible partitions for a given d (encode the positive differences a_i−1 as a composition, an overcount).

For 4≤d≤m/2 the logarithm of the relative contribution bound is at most d+(3d/2)log₂(2m)−2md+3d²/2, convex in d. Its secant between 4 and m/2 has negative slope −Ω(m), so the sum is bounded by a constant times its d=4 term, O(m^6 2^{-8m}). For d≥m/2 use the independent deficit ≥md, which gives a superexponentially small sum. This proves the expansion.

## Consequences for the SC skeleton

The ordinary tournament class count is T_n~2^M/n!, M=binom(n,2): from Burnside, T_n/(2^M/n!)=E|Aut(T)| for a uniform labeled tournament, with E(|Aut|−1)=O(n²2^-n) by the signed unordered-pair rank estimate in the [Eulerian entropy theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57). Thus
`S_n/V_mrg ∼ (2n!/(2^m m!))·2^{m²+εm−M},`
where exponent m²+εm−M is −m²+m for even n and −m² for odd n. In particular the class fraction is 2^{−n²/4+O(n log n)}. Since the merged simple metagraph is connected and degree at most M (every class has at most M per-representative possible distinct physical flip outputs; [support equivalence](https://github.com/eliottcassidy2000/proven-conjectures/commit/38f0f5a9fa85ffb271c2a77d9e57589e37c94552)), its total distinct edge count is at least V_mrg−1 and SC-incident edge count at most M S_n. Hence almost all simple edges are NS–NS, with exceptional fraction also at most 2^{−n²/4+O(n log n)}. This all-order quantitative upper bound does not equate the edge fraction to the vertex fraction, nor cover an arbitrary weighting convention.

## Exact finite replay

Ordinary Burnside: T_n=Σ over odd vertex-cycle partitions of n, 2^{Σ floor(l_i/2)+Σ gcd(l_i,l_j)}/∏ l^{r_l} r_l!, since every even vertex cycle admits a negative antipodal pair orbit incompatible with preserving orientations. Evaluate both class formulas by summing integer n! times the terms, then dividing by n!. The integer table (n,T_n,S_n,V_mrg) through n=16:
3, 2, 2, 2
4, 4, 2, 3
5, 12, 8, 10
6, 56, 12, 34
7, 456, 88, 272
8, 6880, 176, 3528
9, 191536, 2752, 97144
10, 9733056, 8784, 4870920
11, 903753248, 279968, 452016608
12, 154108311168, 1492288, 77054901728
13, 48542114686912, 95458560, 24271105072736
14, 28401423719122304, 872687552, 14200712295904928
15, 31021002160355166848, 111698291584, 15510501136026729216
16, 63530415842308265100288, 1787154671104, 31765207922047709885696.
In particular 3528,97144,4870920 merged classes at 8,9,10 match the archive, and SC counts 176,2752,8784 match. The Petersen graph chart contributes one merged class but two ordinary rigid converses as corrected in [S288](https://github.com/eliottcassidy2000/proven-conjectures/commit/b7a5b827d44ed61326eda0f41826057cf1183b36).

Three distinct lenses: [Petersen's rigid converse pair](https://github.com/eliottcassidy2000/proven-conjectures/commit/b7a5b827d44ed61326eda0f41826057cf1183b36), [ordinary class automorphism rarity and entropy](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), and [merged converse gauge frustration](https://github.com/eliottcassidy2000/proven-conjectures/commit/68ac6c698c1ba1e03f4c5b5926b214cb130a2bec). The dominant anti-involution and its first six-cycle correction are orbit data, not the adjacency of a particular labeled class. No Chan–Pak or Fermat prime conclusion.
