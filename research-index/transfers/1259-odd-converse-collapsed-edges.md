# Odd-order collapsed converse edges: first six at order nine

Transfer 1259/5413, index 995/raw996, [Opus March 23 S218](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b). Discovery 6 claims collapsed edges occur only at even n, based on n<=8. This is false at n=9 and every later odd order. A collapsed edge means an edge in the simple arc-reversal class graph between distinct converse classes.

## Explicit witness and infinite family
Use labels 0..8 and lexicographic i<j pair coordinates, bit 1 means i->j:
  010101011000011011010100100110100011
Take pi=(1 2 3 4 5 6 7 8), fixing 0. Comparing A_ij with A_pi(i),pi(j) gives complementary orientations on 35 pairs; the sole equality is pair (1,5). Flipping that edge therefore gives a board isomorphic to the converse. It is not self-converse: scores are (4,4,3,5,3,5,4,4,4). Vertex 4 has score 3 and all three outneighbors of score 4. The converse's two score-three vertices (old 3 and 5) each have only two score-four outneighbors. This score-refined invariant suffices.

The founder is strong: if a source SCC has s vertices, its average outdegree is 9−s+(s−1)/2<=5, so s>=7. A proper source would leave at most two vertices with outdegree <=1, contrary to minimum 3. Append k singleton sources and k singleton sinks in an ordered join. The converse exchanges the two sides, the founder is the unique nonsingleton SCC, and the same flip still takes it to its distinct converse class. Every odd n>=9 therefore has a collapsed edge.

## Signed orbit gate
For a vertex permutation sigma, consider its edge coordinate action with the extra global converse sign. A negative signed holonomy over a coordinate orbit forces an odd number of mismatches; a positive orbit forces an even number. Thus distance one requires exactly one negative orbit, and for such a permutation all solutions arise by choosing one mismatch position on it and choosing an initial edge sign independently per pair orbit, then propagating.

For odd vertex cycle lengths l_i and h even cycles divisible by 4 the negative-orbit count is
  B = h + sum_i (l_i−1)/2 + sum_(i<j) gcd(l_i,l_j).
Each odd cycle contributes its (l−1)/2 odd-length interior pair orbits, each pair of odd cycles contributes gcd(l_i,l_j) odd-length orbits. Even-length cross orbits are positive; only the diameter orbit in an even vertex cycle reverses endpoints, making it negative iff the cycle length is divisible by four. So for odd n and B=1 the only shapes are one singleton plus exactly one 4-divisible cycle, or a single 3-cycle with no 4-divisible cycle; all other even cycles are 2 mod4.

If L is length of the sole negative pair orbit, o total pair orbit count, the raw physical near-converse mark count over classes is sum_(lambda:B=1) L*2^o/z_lambda, z_lambda=product_i i^(m_i)m_i!. Each mark on each board has |Aut(T)| isomorphism witnesses so dividing labeled witness count by n! gives the raw physical count. It includes marks on self-converse classes; it is not the distinct collapsed-edge count.

## Complete n=9 census
For each shape, use one representative sigma; propagate all admissible sign assignments and mismatch positions, score-group canonicalize each board and its converse, discard equal keys.
| cycle type | generated (T,mark) | non-self-converse |
|---|---:|---:|
| 1,2,2,4 |16384|0|
|1,8|128|64|
|2,2,2,3|24576|0|
|3,6|384|288|

At n=5 (1,4 and 2,3) and n=7 (1,2,4 and 2,2,3) all such generated boards are self-converse. At n=3 all classes are self-converse. The two nonempty n9 shapes yield 2 and 4 disjoint converse pairs respectively. Canonical keys (sort scores, minimize lex bit word within equal-score groups):
  000011010010100010010010001010011001 / 000111000000101000011010000100010010
  000001110001001010010010000100100101 / 000011010000011010010001001000001000
  001000110100100010000101001001010101 / 001000110110000000100101001001001100
  010010000010000100000000010010100101 / 010010000100000010000000010010100010
  001000110010100001000010000100011010 / 001000110100100000100110001000011010
  000011100000111010010010001000101010 / 000011100010011010100001001100001110
Each of these 12 classes has trivial Aut; exactly two physical flips to its converse were verified by flipping all 36 bits and recomputing the canonical key. Thus six simple edges, 24 directed physical marks, independently 64/8+288/18=24.

Replay: construct sigma on consecutive chunks for each partition; for edge i<j map to sorted sigma(i),sigma(j), assign anti sign 1 iff sigma(i)<sigma(j); traverse the cycles of that coordinate permutation, recording XOR of signs. Retain exactly one negative orbit. Iterate the binary choices of initial signs and each mismatch location on that orbit; the next sign is the current sign XOR anti sign XOR indicator that current coordinate is the mismatch. Canonicalize by permutation within score groups. The explicit witness above independently validates orientation convention. This avoids a full n9 neighbor census.

Three bridges: [Burnside exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92) retains sign holonomy; [source–sink insertion](https://github.com/eliottcassidy2000/math/commit/f61e2d8c7f2ab13a73fadc72fc57dc3ce313221c) supplies symmetric padding; [flip fingerprint](https://github.com/eliottcassidy2000/each-problem/commit/7fa7d00a5adcb6e969a5923abae3475b4b39b99d) motivates the finer score-neighbor read. Ramanujan's composite arc-orbit classification also needs actual orbit types. Parmenides' eight-state equivariance repair shows why simple parity can fail at a larger carrier. This corrects the odd-order collapse assertion; it is not a formula for all folded edges.
