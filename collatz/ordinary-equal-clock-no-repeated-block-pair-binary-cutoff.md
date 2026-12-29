# Physical equal-clock cycles have no repeated ordered block pair; complete binary-block cutoff

2026-12-29. Extends [the equal-clock mechanical block-swap theorem](https://github.com/eliottcassidy2000/each-problem/commit/00d6e50fe2642912791c05e68e5558ddcc01b359) and [Euler's short cyclic edit windows](https://github.com/eliottcassidy2000/each-problem/commit/7dc5665104ff2de67d6e4371dd270ddffc4314ff). The following bound uses both the actual input and output of each block and does not assume a mechanical word.

Write a positive odd accelerated Collatz cycle as q equal-clock blocks, h odd steps and exponent sum K per block, common E=2^K, B=3^h. Each block type j has map x↦(Bx+N_j)/E. Assume the block endpoint cycle is primitive, so endpoint integers x_i are pairwise distinct. As before E>B, all N_j are positive odd integers with N_j<EB/4.

**Theorem.** If p distinct block types occur, then q≤p², and each directed consecutive block-type pair occurs at most once. In fact when p=2 no primitive q≥3 occurs. Thus every periodic tape built from two equal-clock blocks which differ by a single adjacent valuation swap, of ANY gap and ANY binary order of types, is excluded as a nontrivial positive cycle. The same holds for any two distinct equal-clock blocks of length h≤3. A binary equal-clock block tape with both types can only survive as a two-block cycle, and even that requires the separate arithmetic divisor condition. For three distinct types the primitive order search is at most nine blocks, independently of h,K.

## Two-ended physical address
At a block endpoint x_i, let j be the previous type and k the next type. Actual affine equations imply both
    E x_i ≡ N_j (mod B),
    B x_i ≡ −N_k (mod E).
Because gcd(E,B)=1 this determines a single residue mod EB, retaining both sides of the endpoint. On the other hand the maximum and minimum endpoint heights in a genuine cycle satisfy
    N_min/(E−B) ≤ x_i ≤ N_max/(E−B).
Indeed the endpoint attaining the maximum is the image of another endpoint no larger than it; the minimum is analogous. Thus endpoint spread ≤W/(E−B), W=N_max−N_min<EB/4, less than EB. Two occurrences of the same ordered pair would put two endpoints in the same residue mod EB and within a range shorter than EB; they must be equal. This contradicts primitivity, since the ordinary accelerated map is deterministic. Hence q≤p². This turns the type word into a closed trail in the directed p-vertex graph of block pairs, never reusing an edge, including loops.

## Complete binary case
If both types X,Y occur, q≤4. At q=3 the cyclic words are AAB or ABB up to rotation, and a rotation interchanges one adjacent pair of distinct blocks. The [earlier adjacent-block divisor](https://github.com/eliottcassidy2000/each-problem/commit/00d6e50fe2642912791c05e68e5558ddcc01b359) excludes q≥3 in that case. At q=4 all four ordered pairs AA,AB,BB,BA must occur exactly once, hence word AABB up to rotation (ABAB repeats pairs). Compare this word with BBAA. Their total numerator difference is
    ±(N_X−N_Y)(E+B)^2(E−B).
The full denominator E^4−B^4=(E−B)(E+B)(E²+B²) must divide this. Since E+B is odd and coprime to EB, gcd(E+B,E²+B²)=1, so E²+B² divides N_X−N_Y. Distinct equal-clock block numerators are distinct integers by the recursive 2-valuation recovery from the earlier proof, and their difference is smaller than EB/4<E²+B². Contradiction. Thus q=2 is the only possible primitive binary order.

For q=2, E+B must divide N_X−N_Y. If their internal valuations differ by only an adjacent swap of entries a,b, this difference is a 2/3 monomial times 2^|a−b|−1, with the latter less than E+B. Since E+B is coprime to 6, impossible. For h≤3 the previous numerator width bound and odd parity give the same exclusion for arbitrary distinct words. Constant-type repetition reduces to a fixed point of a single block affine map rather than a primitive several-block cycle; no claim is made about the remaining arbitrary internal single-block valuation cycle.

## Refined shared-lift spacing
Let G=gcd of all nonzero numerator differences N_j−N_k. All physical endpoints share one residue mod g_E=gcd(G,E), from their next block congruence, and one residue mod g_B=gcd(G,B), from their previous one. Thus all lie in a single residue class mod g_Eg_B, and
    q≤1+floor(W/((E−B)g_Eg_B)).
For a fixed type the inputs lie in a residue class mod E g_B; the number of occurrences of that type is at most 1+floor(W/((E−B)E g_B)), and an analogous output bound uses B g_E. These can be sharper than p² in degenerate near-identical block families. An actual fixed positive block multiplier λ=B/E is required; possible modular words need not satisfy any of these height-spacing restrictions.

Next: classify the finite p=3 directed trail grammar (q≤9), and ask which of its cyclic comparison polynomials force divisors larger than the joint physical numerator spread. No claim about arbitrary odd Collatz cycles or divergence.
